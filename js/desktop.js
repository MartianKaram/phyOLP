/* Desktop mode: three scrolling columns, a fixed header and footer bar, floating action buttons. Toggle in the header; saved on this device. */
(() => {
  const $ = id => document.getElementById(id), main = document.querySelector('main'), head = document.querySelector('header');
  const kids = [...main.children]; // Notes, Paper, Subchapters, Sessions, Size, Make, Result, Page design, Corrections
  const [notes, paper, subs, sess, size, make, result, design, fixes] = kids;
  const KEY = 'phy0972.desktop';
  const saved = (() => { try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; } })();
  const btn = (text, onclick, cls = '') => { const b = document.createElement('button'); b.type = 'button'; b.textContent = text; b.className = cls; b.onclick = onclick; return b; };
  const toggle = btn('Desktop mode', () => set(!document.body.classList.contains('desk')), 'small'); toggle.id = 'deskToggle'; head.append(toggle);
  const fab = document.createElement('div'); fab.id = 'fab';
  fab.append(
    btn('Make paper', () => $('make').click(), 'primary'),
    btn('Question paper PDF', () => document.querySelector('[data-pdf=qp]').click()),
    btn('Mark scheme PDF', () => document.querySelector('[data-pdf=ms]').click()),
    btn('Export notes', () => $('notesOpen').click()),
    btn('Top', () => document.querySelectorAll('.col').forEach(c => c.scrollTo({ top: 0, behavior: 'smooth' })), 'small'));
  const bar = document.createElement('div'); bar.id = 'deskbar'; bar.innerHTML = '<span id="deskAvail"></span><span id="deskSum"></span>';
  document.body.append(fab, bar);
  const mirror = (from, to) => { const f = () => { $(to).textContent = $(from).textContent; }; new MutationObserver(f).observe($(from), { childList: true, characterData: true, subtree: true }); f(); };
  mirror('avail', 'deskAvail'); mirror('summary', 'deskSum');
  let cols = [];
  function set(on) {
    document.body.classList.toggle('desk', on);
    toggle.textContent = on ? 'Phone layout' : 'Desktop mode';
    try { localStorage.setItem(KEY, JSON.stringify(on)); } catch {}
    if (on && !cols.length) {
      cols = [0, 1, 2].map(() => { const c = document.createElement('div'); c.className = 'col'; return c; });
      cols[0].append(subs); cols[1].append(notes, paper, sess, size, make); cols[2].append(result, design, fixes);
      main.append(...cols);
    } else if (!on && cols.length) {
      main.append(...kids); cols.forEach(c => c.remove()); cols = [];
    }
    document.documentElement.style.setProperty('--hh', head.offsetHeight + 'px');
  }
  // first visit on a wide screen: start in desktop mode
  set(saved === null ? window.innerWidth >= 1200 : !!saved);
  addEventListener('resize', () => document.documentElement.style.setProperty('--hh', head.offsetHeight + 'px'));
})();
