/* Export notes: pop-up to choose notes (chapters or subchapters), design and pages, then make the PDF */
(() => {
  const NS = { theme: 'dark', size: 'normal', cover: true, coverTitle: 'IGCSE Physics Notes', coverSub: 'Cambridge IGCSE (9–1) Physics 0972', coverName: '', coverList: true, coverListTitle: 'In this book',
    contents: true, contentsTitle: 'Contents', sepChapter: true, sepSub: false, sepNote: '', logo: 'maker', logoCover: true, logoHead: false, headL: '{name}', headR: '{chapter}', footL: '{subchapter}', footR: '{page} / {pages}', hfSize: '8.5', ...store.get('notes', {}) };
  const picked = new Set(store.get('notesPick', []));
  const cat = NotesPDF.catalogue(), dlg = $('notesDlg');
  const save = () => { store.set('notes', NS); store.set('notesPick', [...picked]); };

  // tree of chapters > sections > slides
  const tree = $('notesTree');
  cat.forEach(c => {
    const set = el('fieldset'), cb = el('input', { type: 'checkbox', className: 'group' });
    set.append(el('label', { className: 'check sub main' }, cb, el('b', { textContent: c.chapter.tips ? c.chapter.t : `Chapter ${c.chapter.n} ${c.chapter.t}` }), el('span', { className: 'count' })));
    c.sections.forEach(s => {
      const mk = (sl, cls) => { const i = el('input', { type: 'checkbox', checked: picked.has(sl.key) }); i.dataset.k = sl.key; return el('label', { className: cls }, i, `${sl.slide.num} ${sl.slide.title}`); };
      if (s.slides.length === 1) { set.append(mk(s.slides[0], 'check sub single')); return; }
      // a section with several slides: its own box selects them all
      const g = el('input', { type: 'checkbox', className: 'secbox' }), box = el('div', { className: 'sec' });
      s.slides.forEach(sl => box.append(mk(sl, 'check sub inner')));
      g.onchange = () => { box.querySelectorAll('input[data-k]').forEach(x => x.checked = g.checked); sync(); };
      set.append(el('label', { className: 'check sechead' }, g, el('b', { textContent: `${s.sec.lab || s.sec.id} ${s.sec.t}` })), box);
    });
    cb.onchange = () => { set.querySelectorAll('input[data-k]').forEach(x => x.checked = cb.checked); sync(); };
    tree.append(set);
  });
  function sync() {
    picked.clear(); tree.querySelectorAll('input[data-k]:checked').forEach(i => picked.add(i.dataset.k));
    tree.querySelectorAll('fieldset').forEach(set => {
      const bs = [...set.querySelectorAll('input[data-k]')], g = set.querySelector('.group');
      g.checked = bs.every(b => b.checked); g.indeterminate = !g.checked && bs.some(b => b.checked);
      set.querySelector('.count').textContent = bs.filter(b => b.checked).length + ' / ' + bs.length;
    });
    tree.querySelectorAll('.sec').forEach(box => { const bs = [...box.querySelectorAll('input[data-k]')], g = box.previousElementSibling.querySelector('.secbox'); g.checked = bs.every(b => b.checked); g.indeterminate = !g.checked && bs.some(b => b.checked); });
    $('notesCount').textContent = picked.size ? `${picked.size} subchapter${picked.size > 1 ? 's' : ''} chosen` : 'Nothing chosen yet';
    $('notesGo').disabled = !picked.size; $('notesGo').textContent = picked.size ? 'Make notes PDF' : 'Choose notes first (tick at least one subchapter)'; save();
  }
  tree.addEventListener('change', e => { if (!e.target.classList.contains('group')) sync(); });
  $('notesAll').onclick = () => { tree.querySelectorAll('input').forEach(i => i.checked = true); sync(); };
  $('notesNone').onclick = () => { tree.querySelectorAll('input').forEach(i => i.checked = false); sync(); };

  document.querySelectorAll('[data-n]').forEach(i => {
    const k = i.dataset.n, check = i.type === 'checkbox';
    i[check ? 'checked' : 'value'] = NS[k];
    i.addEventListener('input', () => { NS[k] = check ? i.checked : i.value; save(); showFields(); });
  });
  // the logo of the notes: the Paper Maker logo, no logo, or a picture chosen here (saved on this device)
  function toCanvas(src) {
    return new Promise(done => {
      const img = new Image();
      img.onload = () => { const k = Math.min(1, 600 / Math.max(img.width, img.height)), c = el('canvas', { width: Math.round(img.width * k), height: Math.round(img.height * k) }), g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height); done(c); };
      img.onerror = () => done(null); img.src = src;
    });
  }
  const ownLogo = async () => { const src = store.get('notesLogo', ''); return src ? toCanvas(src) : null; };
  $('notesLogoFile').onchange = () => {
    const f = $('notesLogoFile').files[0]; if (!f) return;
    const r = new FileReader();
    r.onload = async () => { const c = await toCanvas(r.result); if (!c) return say('The logo could not be read. Choose a JPG or PNG picture.'); store.set('notesLogo', c.toDataURL('image/jpeg', .9)); NS.logo = 'own'; document.querySelector('[data-n=logo]').value = 'own'; save(); showFields(); };
    r.readAsDataURL(f); $('notesLogoFile').value = '';
  };
  function showFields() {
    $('notesLogoBox').hidden = NS.logo === 'none'; $('notesLogoPick').hidden = NS.logo !== 'own';
    $('notesLogoPreview').hidden = NS.logo !== 'own' || !store.get('notesLogo', ''); if (!$('notesLogoPreview').hidden) $('notesLogoPreview').src = store.get('notesLogo', '');
    $('notesCoverBox').hidden = !NS.cover; $('notesContentsBox').hidden = !NS.contents; $('notesSepBox').hidden = !NS.sepChapter;
    $('notesListBox').hidden = !NS.coverList || !NS.cover;
  }
  showFields(); sync();

  $('notesOpen').onclick = () => { if (!NS.coverName && settings.teacher) $('notesName').placeholder = settings.teacher; dlg.showModal(); };
  $('notesClose').onclick = () => dlg.close();
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  $('notesGo').onclick = async () => {
    const sel = cat.map(c => ({ chapter: c.chapter, slides: c.sections.flatMap(s => s.slides).filter(sl => picked.has(sl.key)) })).filter(c => c.slides.length);
    if (!sel.length) return say('No PDF made: choose at least one subchapter.');
    const b = $('notesGo'); b.disabled = true; $('notesMsg').textContent = 'Making the notes PDF. This can take a minute for many chapters...'; $('notesMsg').scrollIntoView({ block: 'nearest' });
    try {
      await brandReady;
      const S = { ...NS, coverName: NS.coverName || settings.teacher };
      const logo = NS.logo === 'none' ? null : NS.logo === 'own' ? await ownLogo() : logoImage;
      const blob = await NotesPDF.make(sel, S, { name: settings.teacher.trim(), logo });
      const name = `${(NS.coverTitle || 'Notes').replace(/[\\/:*?"<>|]+/g, '-')}.pdf`;
      $('notesOut').replaceChildren();
      const url = URL.createObjectURL(blob);
      $('notesOut').append(el('a', { href: url, download: name, textContent: `Download: ${name} (${(blob.size / 1048576).toFixed(1)} MB)` }));
      const file = new File([blob], name, { type: 'application/pdf' });
      if (navigator.canShare?.({ files: [file] })) $('notesOut').append(el('button', { type: 'button', className: 'primary', textContent: `Share or save: ${name}`, onclick: () => navigator.share({ files: [file] }).catch(() => {}) }));
      $('notesMsg').textContent = 'PDF ready. Tap the Download button above.';
      $('notesOut').firstChild.scrollIntoView({ block: 'nearest' });

    } catch (e) { $('notesMsg').textContent = 'The notes PDF was not made. ' + (e && e.message || e) + ' Try fewer chapters, or close other tabs.'; $('notesMsg').scrollIntoView({ block: 'nearest' }); console.error(e); }
    b.disabled = !picked.size;
  };
})();
