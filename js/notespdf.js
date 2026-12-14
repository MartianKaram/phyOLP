// Notes export: builds a PDF of the chosen notes (chapters or subchapters) with the fonts, colours and
// diagrams of the notes site. Uses PDF.doc from pdf.js; the notes come from data/notes.js and the fonts from js/fonts.js.
const NotesPDF = (() => {
  'use strict';
  const NOTES = window.NOTES, FONTSRC = window.NFONTS;
  const LET = /^(?:§\s*)?\(([a-h])\)\s+/;
  const SUBM = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9', 'ₖ': 'k', 'ₚ': 'p', 'ₙ': 'n', 'ₓ': 'x', '₊': '+', '₋': '−' };
  const SUPM = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '−', '⁺': '+' };
  const SUBR = '[₀-₉ₖₚₙₓ₊₋]+', SUPR = '[⁰¹²³⁴-⁹⁻⁺]+', NUCR = '‹[^›]*›';
  const SCR = new RegExp('(' + SUBR + '|' + SUPR + '|' + NUCR + ')', 'g');
  const isSub = new RegExp('^' + SUBR + '$'), isSup = new RegExp('^' + SUPR + '$');
  const itemT = x => typeof x === 'string' ? x : x.t;
  const hex = n => Math.round(Math.max(0, Math.min(255, n))).toString(16).padStart(2, '0');
  const mix = (a, b, t) => '#' + [1, 3, 5].map(i => hex(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t)).join('');

  /* ---------- TrueType fonts ---------- */
  function parseTTF(data) {
    const dv = new DataView(data.buffer, data.byteOffset, data.byteLength), n = dv.getUint16(4), T = {};
    for (let i = 0; i < n; i++) { const o = 12 + i * 16; T[String.fromCharCode(...data.subarray(o, o + 4))] = { off: dv.getUint32(o + 8), len: dv.getUint32(o + 12) }; }
    const upem = dv.getUint16(T.head.off + 18);
    const bbox = [dv.getInt16(T.head.off + 36), dv.getInt16(T.head.off + 38), dv.getInt16(T.head.off + 40), dv.getInt16(T.head.off + 42)];
    const asc = dv.getInt16(T.hhea.off + 4), desc = dv.getInt16(T.hhea.off + 6), nh = dv.getUint16(T.hhea.off + 34);
    const adv = g => dv.getUint16(T.hmtx.off + 4 * Math.min(g, nh - 1));
    const cm = T.cmap.off, nt = dv.getUint16(cm + 2), map = new Map();
    let best = null;
    for (let i = 0; i < nt; i++) {
      const pid = dv.getUint16(cm + 4 + i * 8), eid = dv.getUint16(cm + 6 + i * 8), off = cm + dv.getUint32(cm + 8 + i * 8), fmt = dv.getUint16(off);
      const score = (pid === 3 && eid === 10 && fmt === 12) ? 4 : (pid === 3 && eid === 1 && fmt === 4) ? 3 : (pid === 0 && (fmt === 4 || fmt === 12)) ? 2 : 0;
      if (score && (!best || score > best.score)) best = { score, off, fmt };
    }
    if (best && best.fmt === 4) {
      const o = best.off, sc = dv.getUint16(o + 6) / 2, end = o + 14, start = end + sc * 2 + 2, delta = start + sc * 2, ro = delta + sc * 2;
      for (let s = 0; s < sc; s++) {
        const e = dv.getUint16(end + s * 2), st = dv.getUint16(start + s * 2), d = dv.getInt16(delta + s * 2), r = dv.getUint16(ro + s * 2);
        for (let c = st; c <= e && c < 0xFFFF; c++) {
          let g;
          if (r === 0) g = (c + d) & 0xFFFF;
          else { const p = ro + s * 2 + r + (c - st) * 2; g = p + 2 <= dv.byteLength ? dv.getUint16(p) : 0; if (g) g = (g + d) & 0xFFFF; }
          if (g) map.set(c, g);
        }
      }
    } else if (best && best.fmt === 12) {
      const o = best.off, ng = dv.getUint32(o + 12);
      for (let i = 0; i < ng; i++) { const st = dv.getUint32(o + 16 + i * 12), e = dv.getUint32(o + 20 + i * 12), g0 = dv.getUint32(o + 24 + i * 12); for (let c = st; c <= e; c++) map.set(c, g0 + c - st); }
    }
    return { upem, bbox, asc, desc, adv, map };
  }
  function mkFont(b64) {
    const data = Uint8Array.from(atob(b64), c => c.charCodeAt(0)), t = parseTTF(data);
    return { data, ...t, used: new Map(), idx: -1,
      has(cp) { return t.map.has(cp); },
      gid(cp) { return t.map.get(cp) ?? t.map.get(63) ?? 0; },
      width(str, size) { let s = 0; for (const ch of str) s += t.adv(this.gid(ch.codePointAt(0))); return s * size / t.upem; } };
  }

  /* ---------- themes ---------- */
  const THEMES = {
    dark: { bg: '#1A0F18', text: '#E2E3D5', muted: '#b9b9ad', head: '#E2E3D5', accent: '#B03A4E', accent2: '#A2CEC5', rule: '#4b5d68', title: '#E2E3D5',
      card: ['#243D4F', '#221D2E', '#2B4A5C', '#443E4F'], acc: ['#549B97', '#B03A4E', '#A2CEC5', '#c9798a'], eqFill: '#8B3F57', eqEdge: '#7FB5AD', eqText: '#E2E3D5', star: '#E2E3D5', orbit: '#A2CEC5', glow: '#B03A4E', glow2: '#549B97', sTag: '#1A0F18',
      fig: { l: '#E2E3D5', a: '#B03A4E', t: '#549B97', q: '#A2CEC5', ac: '#A2CEC5', cr: '#F08A9B', fq: '#A2CEC5' } },
    light: { bg: '#E2E3D5', text: '#231F31', muted: '#4A4455', head: '#231F31', accent: '#B03A4E', accent2: '#285369', rule: '#a9b3a8', title: '#231F31',
      card: ['#C1DDD4', '#F4F5EC', '#D5D7C6', '#EEE0E3'], acc: ['#285369', '#B03A4E', '#549B97', '#4A4455'], eqFill: '#B03A4E', eqEdge: '#231F31', eqText: '#ffffff', star: '#285369', orbit: '#285369', glow: '#B03A4E', glow2: '#549B97', sTag: '#E2E3D5',
      fig: { l: '#1F1F1F', a: '#B03A4E', t: '#285369', q: '#2f8f86', ac: '#285369', cr: '#B03A4E', fq: '#2f8f86' } }
  };

  /* ---------- diagrams: SVG strings from the notes, drawn to pictures ---------- */
  const svgFix = s => {
    if (typeof s !== 'string') return s;
    return s.replace(/(<text[^>]*>)([^<]*)(<\/text>)/g, (m, a, t, c) => {
      if (t.indexOf('‹') >= 0) t = t.replace(/‹([^,›]*),([^›]*)›/g, (mm, A, Z) => '<tspan dy="-5" font-size="70%">' + A + '</tspan><tspan dy="9" dx="-' + (A.length * .4) + 'em" font-size="70%">' + Z + '</tspan><tspan dy="-4" dx="' + Math.max(0, (A.length - Z.length) * .4).toFixed(2) + 'em">​</tspan>');
      if (!new RegExp(SUBR + '|' + SUPR).test(t)) return a + t + c;
      let out = '';
      t.split(new RegExp('(' + SUBR + '|' + SUPR + ')')).forEach(p => {
        if (!p) return;
        if (isSub.test(p)) out += '<tspan dy="3" font-size="75%">' + [...p].map(ch => SUBM[ch]).join('') + '</tspan><tspan dy="-3">​</tspan>';
        else if (isSup.test(p)) out += '<tspan dy="-4" font-size="75%">' + [...p].map(ch => SUPM[ch]).join('') + '</tspan><tspan dy="4">​</tspan>';
        else out += p;
      });
      return a + out + c;
    });
  };
  const figCSS = th => {
    const f = th.fig;
    return `.l{stroke:${f.l};fill:none;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}.a{stroke:${f.a};fill:none;stroke-width:2.2;stroke-linecap:round}` +
      `.t{stroke:${f.t};fill:none;stroke-width:2.2;stroke-linecap:round}.q{stroke:${f.q};fill:none;stroke-width:2;stroke-linecap:round}.d{stroke-dasharray:5 4}.th{stroke-width:3}` +
      `.fa{fill:${f.a};stroke:none}.ft{fill:${f.t};stroke:none}.fq{fill:${f.fq};stroke:none}.fl{fill:${f.t};fill-opacity:.28;stroke:${f.t};stroke-width:1.4}.fx{fill:${f.l};stroke:none}` +
      `text{fill:${f.l};font-family:Offside,sans-serif;font-size:12px}text.c{text-anchor:middle}text.r{text-anchor:end}text.ac{fill:${f.ac}}text.cr{fill:${f.cr}}` +
      `text.cap{font-family:'Crafty Girls',cursive;font-size:13px;fill:${f.ac}}text.sm{font-size:8.2px}text.s{font-size:10px}text.b{font-size:14px;font-family:Chewy,cursive}` +
      (th.name === 'light' ? `[stroke="#A2CEC5"]{stroke:#2f8f86}[fill="#A2CEC5"]{fill:#2f8f86}[stroke="#E2E3D5"]{stroke:#1F1F1F}[fill="#E2E3D5"]{fill:#1F1F1F}` : '');
  };
  const markers = th => [['ah', th.fig.l], ['ahA', '#B03A4E'], ['ahT', th.fig.t], ['ahQ', th.fig.q]].map(([id, c]) =>
    `<marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="4.6" markerHeight="4.6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${c}"/></marker>`).join('');
  let fontsLoaded = null;
  function loadPageFonts() {
    return fontsLoaded ??= Promise.all([['Offside', 'body'], ['Crafty Girls', 'hand'], ['Chewy', 'num']].map(async ([n, k]) => {
      try { const ff = new FontFace(n, Uint8Array.from(atob(FONTSRC[k]), c => c.charCodeAt(0))); await ff.load(); document.fonts.add(ff); } catch (e) { /* the picture still draws with a fallback font */ }
    }));
  }
  // the circuit-symbol sheet is a grid of small pictures with captions in HTML: draw it as one picture
  function symSheet(html) {
    const box = document.createElement('div'); box.innerHTML = html;
    const cells = [...box.querySelectorAll('.sym > div')], cols = 4, cw = 150, ch = 78, g = 8, rows = Math.ceil(cells.length / cols);
    let out = '';
    cells.forEach((c, i) => {
      const x = (i % cols) * (cw + g), y = Math.floor(i / cols) * (ch + g), sv = c.querySelector('svg'), label = (c.querySelector('span') || {}).textContent || '';
      out += `<rect class="fl" x="${x}" y="${y}" width="${cw}" height="${ch}" rx="10" style="fill-opacity:.12;stroke-width:1"/>`;
      if (sv) out += `<svg x="${x + 10}" y="${y + 6}" width="130" height="46" viewBox="0 0 130 46">${sv.innerHTML}</svg>`;
      out += `<text class="c s" x="${x + cw / 2}" y="${y + 68}">${label.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</text>`;
    });
    const w = cols * cw + (cols - 1) * g, h = rows * ch + (rows - 1) * g;
    return `<svg viewBox="-6 -6 ${w + 12} ${h + 12}" width="${w + 12}" role="img">${out}</svg>`;
  }
  // some figures are not strict XML (the page's HTML parser accepts them); round-trip them so they can be drawn as pictures
  function xmlSafe(str) {
    try {
      const probe = new DOMParser().parseFromString(str.replace(/^<svg\b/, '<svg xmlns="http://www.w3.org/2000/svg"'), 'image/svg+xml');
      if (!probe.querySelector('parsererror')) return str;
      const box = document.createElement('div'); box.innerHTML = str;
      const svg = box.querySelector('svg'); if (!svg) return str;
      return new XMLSerializer().serializeToString(svg);
    } catch (e) { return str; }
  }
  async function figPicture(d, svg, th, cache, panel) {
    const key = th.name + svg;
    if (cache.has(key)) return cache.get(key);
    let res = null;
    try {
      let s = xmlSafe(svgFix(/^<div class="sym"/.test(svg) ? symSheet(svg) : svg)).replace(/\sdata-crop="1"/, '').replace(/\sdata-wide="1"/, '');
      const vb = /viewBox="([-\d.]+) ([-\d.]+) ([-\d.]+) ([-\d.]+)"/.exec(s);
      if (vb && !/<(div|span)\b/.test(s)) {
        let [x, y, w, h] = vb.slice(1).map(Number);
        const css = figCSS(th), ns = ' xmlns="http://www.w3.org/2000/svg"';
        s = (/^<svg[^>]*\sxmlns=/.test(s) ? s : s.replace(/^<svg\b/, '<svg' + ns)).replace(/^<svg[^>]*>/, t => t.replace(/\swidth="[^"]*"/, '').replace(/\sheight="[^"]*"/, ''));
        const fonts = `@font-face{font-family:Offside;src:url(data:font/ttf;base64,${FONTSRC.body})}` +
          (/class="[^"]*\bcap\b/.test(s) ? `@font-face{font-family:'Crafty Girls';src:url(data:font/ttf;base64,${FONTSRC.hand})}` : '') +
          (/class="[^"]*\bb\b/.test(s) ? `@font-face{font-family:Chewy;src:url(data:font/ttf;base64,${FONTSRC.num})}` : '');
        s = s.replace(/viewBox="[^"]*"/, `viewBox="${[x, y, w, h].map(n => Math.round(n * 10) / 10).join(' ')}" width="${w}" height="${h}"`)
          .replace(/^(<svg[^>]*>)/, m => `${m}<defs>${markers(th)}</defs><style>${fonts}${css}</style>`);
        // `--bg` colours used inline by some figures
        s = s.replace(/var\(--bg\)/g, panel).replace(/var\(--text\)/g, th.fig.l);
        const img = new Image();
        img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s);
        await img.decode();
        const k = 2, c = document.createElement('canvas');
        c.width = Math.round(w * k); c.height = Math.round(h * k);
        const g = c.getContext('2d'); g.fillStyle = panel; g.fillRect(0, 0, c.width, c.height);
        g.drawImage(img, 0, 0, c.width, c.height);
        // trim empty margins by looking at the finished picture, so no text or line is ever cut off
        const px = g.getImageData(0, 0, c.width, c.height).data, bg = [px[0], px[1], px[2]];
        let x0 = c.width, y0 = c.height, x1 = -1, y1 = -1;
        for (let yy = 0; yy < c.height; yy++) for (let xx = 0; xx < c.width; xx++) {
          const o = (yy * c.width + xx) * 4;
          if (Math.abs(px[o] - bg[0]) + Math.abs(px[o + 1] - bg[1]) + Math.abs(px[o + 2] - bg[2]) > 40) { if (xx < x0) x0 = xx; if (xx > x1) x1 = xx; if (yy < y0) y0 = yy; if (yy > y1) y1 = yy; }
        }
        let out = c, ow = w, oh = h;
        if (x1 > x0 && y1 > y0) {
          const m = 12 * k;
          x0 = Math.max(0, x0 - m); y0 = Math.max(0, y0 - m); x1 = Math.min(c.width, x1 + m); y1 = Math.min(c.height, y1 + m);
          if ((x1 - x0) * (y1 - y0) < c.width * c.height * .97) {
            out = document.createElement('canvas'); out.width = x1 - x0; out.height = y1 - y0;
            out.getContext('2d').drawImage(c, x0, y0, x1 - x0, y1 - y0, 0, 0, out.width, out.height);
            ow = out.width / k; oh = out.height / k;
          }
        }
        res = { id: d.jpeg(out, .85), w: ow, h: oh };
        // free the big pictures at once: phones run out of memory on a long book
        if (out !== c) out.width = out.height = 0;
        c.width = c.height = 0;
      }
    } catch (e) { res = null; console.warn('figure failed', e && e.message); }
    cache.set(key, res);
    return res;
  }

  /* ---------- the document ---------- */
  async function make(sel, S, brand) {
    const th = { ...THEMES[S.theme === 'light' ? 'light' : 'dark'], name: S.theme === 'light' ? 'light' : 'dark' };
    const d = PDF.doc(595.28, 841.89), W = d.W, H = d.H;
    const F = {};
    for (const [k, name] of [['head', 'head'], ['body', 'body'], ['num', 'num'], ['hand', 'hand'], ['big', 'big'], ['serif', 'serif'], ['serifB', 'serifB'], ['serifI', 'serifI']]) { F[k] = mkFont(FONTSRC[name]); F[k].idx = d.addFont(F[k]); }
    const rgb = PDF.rgb, f2 = PDF.f;
    const MX = 44, TOP = 70, BOTTOM = H - 58, CW = W - 2 * MX;
    const SZ = { small: 10, normal: 11, large: 12.2 }[S.size] || 11, LH = SZ * 1.55;
    const panel = mix(th.card[1], th.bg, th.name === 'dark' ? .5 : .35);
    const cache = new Map();
    await loadPageFonts();

    /* low-level drawing (coordinates measured from the top of the page) */
    const Y = y => H - y;
    const alphaOp = (a, body) => a < 1 ? `q ${d.gs(a)} gs ${body} Q` : body;
    const fw = (name, str, size) => {
      let w = 0;
      for (const p of pieces(name, str)) w += p.f.width(p.s, size);
      return w;
    };
    function pieces(name, str) {
      const f = F[name], out = [];
      for (const ch of str) {
        const cp = ch.codePointAt(0), use = f.has(cp) ? f : F.serif.has(cp) ? F.serif : f;
        if (out.length && out[out.length - 1].f === use) out[out.length - 1].s += ch; else out.push({ f: use, s: ch });
      }
      return out;
    }
    function text(name, str, x, base, size, col, o = {}) {
      if (!str) return 0;
      const w = fw(name, str, size);
      if (o.align === 'center') x -= w / 2; else if (o.align === 'right') x -= w;
      let cx = x;
      for (const p of pieces(name, str)) {
        let h = '';
        for (const ch of p.s) { const cp = ch.codePointAt(0), g = p.f.gid(cp); p.f.used.set(g, cp); h += g.toString(16).padStart(4, '0'); }
        d.raw(alphaOp(o.alpha ?? 1, `BT /N${p.f.idx} ${f2(size)} Tf ${rgb(col)} rg ${f2(cx)} ${f2(Y(base))} Td <${h}> Tj ET`));
        cx += p.f.width(p.s, size);
      }
      return w;
    }
    const fillRect = (x, y, w, h, col, a = 1) => d.raw(alphaOp(a, `${rgb(col)} rg ${f2(x)} ${f2(Y(y + h))} ${f2(w)} ${f2(h)} re f`));
    const ellPath = (cx, cy, rx, ry) => { const k = .5523; cy = Y(cy); return `${f2(cx + rx)} ${f2(cy)} m ${f2(cx + rx)} ${f2(cy + k * ry)} ${f2(cx + k * rx)} ${f2(cy + ry)} ${f2(cx)} ${f2(cy + ry)} c ${f2(cx - k * rx)} ${f2(cy + ry)} ${f2(cx - rx)} ${f2(cy + k * ry)} ${f2(cx - rx)} ${f2(cy)} c ${f2(cx - rx)} ${f2(cy - k * ry)} ${f2(cx - k * rx)} ${f2(cy - ry)} ${f2(cx)} ${f2(cy - ry)} c ${f2(cx + k * rx)} ${f2(cy - ry)} ${f2(cx + rx)} ${f2(cy - k * ry)} ${f2(cx + rx)} ${f2(cy)} c h`; };
    const fillCircle = (cx, cy, r, col, a = 1) => d.raw(alphaOp(a, `${rgb(col)} rg ${ellPath(cx, cy, r, r)} f`));
    const strokeCircle = (cx, cy, r, col, w = 1, a = 1) => d.raw(alphaOp(a, `${rgb(col)} RG ${f2(w)} w ${ellPath(cx, cy, r, r)} S`));
    const rrPath = (x, y, w, h, r) => { r = Math.min(r, w / 2, h / 2); const k = r * .5523, t = Y(y), b = Y(y + h);
      return `${f2(x + r)} ${f2(t)} m ${f2(x + w - r)} ${f2(t)} l ${f2(x + w - r + k)} ${f2(t)} ${f2(x + w)} ${f2(t - r + k)} ${f2(x + w)} ${f2(t - r)} c ${f2(x + w)} ${f2(b + r)} l ${f2(x + w)} ${f2(b + r - k)} ${f2(x + w - r + k)} ${f2(b)} ${f2(x + w - r)} ${f2(b)} c ${f2(x + r)} ${f2(b)} l ${f2(x + r - k)} ${f2(b)} ${f2(x)} ${f2(b + r - k)} ${f2(x)} ${f2(b + r)} c ${f2(x)} ${f2(t - r)} l ${f2(x)} ${f2(t - r + k)} ${f2(x + r - k)} ${f2(t)} ${f2(x + r)} ${f2(t)} c h`; };
    const fillRR = (x, y, w, h, r, col, a = 1) => d.raw(alphaOp(a, `${rgb(col)} rg ${rrPath(x, y, w, h, r)} f`));
    const strokeRR = (x, y, w, h, r, col, lw = 1, a = 1) => d.raw(alphaOp(a, `${rgb(col)} RG ${f2(lw)} w ${rrPath(x, y, w, h, r)} S`));
    const line = (x1, y1, x2, y2, col, w = 1, a = 1, dash = '') => d.raw(alphaOp(a, `${rgb(col)} RG ${f2(w)} w ${dash ? `[${dash}] 0 d ` : ''}${f2(x1)} ${f2(Y(y1))} m ${f2(x2)} ${f2(Y(y2))} l S`));
    const poly = (pts, col, a = 1) => d.raw(alphaOp(a, `${rgb(col)} rg ${pts.map((p, i) => `${f2(p[0])} ${f2(Y(p[1]))} ${i ? 'l' : 'm'}`).join(' ')} h f`));
    // tilted ellipse outline (orbits)
    const orbit = (cx, cy, rx, ry, ang, col, w, a) => {
      const c = Math.cos(ang), s = Math.sin(ang), py = Y(cy);
      d.raw(alphaOp(a, `q ${f2(c)} ${f2(s)} ${f2(-s)} ${f2(c)} ${f2(cx)} ${f2(py)} cm ${rgb(col)} RG ${f2(w)} w ${ellPath(0, 0, rx, ry).replace(/(-?[\d.]+) (-?[\d.]+) (m|c|l)/g, (m, x, y, o) => `${x} ${-y} ${o}`)} S Q`));
    };
    function ellOrbit(cx, cy, rx, ry, ang, col, w, a) {
      const c = Math.cos(ang), s = Math.sin(ang), py = Y(cy), k = .5523;
      const body = `${rgb(col)} RG ${f2(w)} w ${f2(rx)} 0 m ${f2(rx)} ${f2(k * ry)} ${f2(k * rx)} ${f2(ry)} 0 ${f2(ry)} c ${f2(-k * rx)} ${f2(ry)} ${f2(-rx)} ${f2(k * ry)} ${f2(-rx)} 0 c ${f2(-rx)} ${f2(-k * ry)} ${f2(-k * rx)} ${f2(-ry)} 0 ${f2(-ry)} c ${f2(k * rx)} ${f2(-ry)} ${f2(rx)} ${f2(-k * ry)} ${f2(rx)} 0 c h S`;
      d.raw(alphaOp(a, `q ${f2(c)} ${f2(s)} ${f2(-s)} ${f2(c)} ${f2(cx)} ${f2(py)} cm ${body} Q`));
    }
    void orbit;
    const sparkle = (x, y, r, col, a) => poly([[x, y - r], [x + r * .22, y - r * .22], [x + r, y], [x + r * .22, y + r * .22], [x, y + r], [x - r * .22, y + r * .22], [x - r, y], [x - r * .22, y - r * .22]], col, a);

    /* page background: the same stars and orbits on every page */
    function background() {
      fillRect(0, 0, W, H, th.bg);
      const ga = th.name === 'dark' ? .1 : .12;
      for (let i = 0; i < 5; i++) { fillCircle(W - 40, 40, 300 - i * 55, th.glow, ga * (i + 1) / 5 * .8); fillCircle(30, H - 30, 260 - i * 50, th.glow2, ga * (i + 1) / 5 * .8); }
      ellOrbit(W * .72, H * .36, 330, 95, -.42, th.orbit, 0.9, th.name === 'dark' ? .13 : .16);
      ellOrbit(W * .2, H * .78, 260, 70, .5, th.orbit, 0.9, th.name === 'dark' ? .1 : .13);
      ellOrbit(W * .5, H * .08, 220, 40, .12, th.glow, 0.8, th.name === 'dark' ? .14 : .16);
      let seed = 20260;
      const rnd = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
      for (let i = 0; i < 110; i++) {
        const x = rnd() * W, y = rnd() * H, big = rnd() > .93, r = big ? 2 + rnd() * 1.6 : .35 + rnd() * .75, a = (th.name === 'dark' ? .3 : .22) + rnd() * .45;
        if (big) sparkle(x, y, r * 1.8, th.star, a); else fillCircle(x, y, r, th.star, a);
      }
    }

    /* text layout */
    function toSegs(str) {
      let ms = false;
      if (str.startsWith('§ ')) { ms = true; str = str.slice(2); }
      str = str.replace(/\s*§\s*$/, '');
      const out = [];
      const plain = t => t.split(SCR).forEach(p => {
        if (!p) return;
        if (isSub.test(p)) out.push({ k: 'sub', t: [...p].map(c => SUBM[c]).join('') });
        else if (isSup.test(p)) out.push({ k: 'sup', t: [...p].map(c => SUPM[c]).join('') });
        else if (p[0] === '‹') { const q = p.slice(1, -1).split(','); out.push({ k: 'nuc', a: q[0] || '', z: q[1] || '' }); }
        else out.push({ k: 't', t: p });
      });
      let last = 0;
      for (const m of str.matchAll(/\{\{(.+?)\}\}/g)) { plain(str.slice(last, m.index)); const inner = []; const sv = out.splice(0, out.length); plain(m[1].trim()); inner.push(...out.splice(0, out.length)); out.push(...sv, { k: 'eq', inner }); last = m.index + m[0].length; }
      plain(str.slice(last));
      return { segs: out, ms };
    }
    const segW = (sg, font, size, bold) => {
      const fn = bold && font === 'serif' ? 'serifB' : font;
      if (sg.k === 't') return fw(fn, sg.t, size);
      if (sg.k === 'sub' || sg.k === 'sup') return fw(fn, sg.t, size * .68);
      if (sg.k === 'nuc') return Math.max(fw(fn, sg.a, size * .66), fw(fn, sg.z, size * .66)) + 1;
      if (sg.k === 'eq') return sg.inner.reduce((a, x) => a + segW(x, 'num', size * .98), 0) + 10;
      if (sg.k === 'ms') return 21;
      return 0;
    };
    function atomsOf(segs, font, size, bold) {
      const atoms = []; let cur = null;
      const push = a => { a.w = a.segs.reduce((s, x) => s + segW(x, font, size, bold), 0); atoms.push(a); };
      const flush = () => { if (cur) { push(cur); cur = null; } };
      for (const sg of segs) {
        if (sg.k === 't') {
          for (const part of sg.t.split(/(\s+)/)) {
            if (!part) continue;
            if (/^\s+$/.test(part)) { flush(); push({ segs: [{ k: 't', t: ' ' }], space: true }); }
            else (cur ??= { segs: [] }).segs.push({ k: 't', t: part });
          }
        } else if (sg.k === 'eq') { flush(); push({ segs: [sg] }); }
        else (cur ??= { segs: [] }).segs.push(sg);
      }
      flush();
      return atoms;
    }
    function breakLines(atoms, width) {
      const lines = []; let ln = { atoms: [], w: 0 };
      for (const a of atoms) {
        if (a.space) { if (ln.atoms.length) { ln.atoms.push(a); ln.w += a.w; } continue; }
        if (ln.atoms.length && ln.w + a.w > width + .01) {
          while (ln.atoms.length && ln.atoms[ln.atoms.length - 1].space) { ln.w -= ln.atoms.pop().w; }
          lines.push(ln); ln = { atoms: [], w: 0 };
        }
        ln.atoms.push(a); ln.w += a.w;
      }
      while (ln.atoms.length && ln.atoms[ln.atoms.length - 1].space) { ln.w -= ln.atoms.pop().w; }
      lines.push(ln);
      return lines;
    }
    function drawSegs(segs, x, base, font, size, col, bold) {
      const fn = bold && font === 'serif' ? 'serifB' : font;
      for (const sg of segs) {
        const w = segW(sg, font, size, bold);
        if (sg.k === 't') text(fn, sg.t, x, base, size, col);
        else if (sg.k === 'sub') text(fn, sg.t, x, base + size * .24, size * .68, col);
        else if (sg.k === 'sup') text(fn, sg.t, x, base - size * .4, size * .68, col);
        else if (sg.k === 'nuc') { text(fn, sg.a, x, base - size * .36, size * .66, col); text(fn, sg.z, x, base + size * .2, size * .66, col); }
        else if (sg.k === 'eq') {
          fillRR(x, base - size * .98, w, size * 1.36, 5, th.eqFill);
          strokeRR(x, base - size * .98, w, size * 1.36, 5, th.eqEdge, .8, .8);
          drawSegs(sg.inner, x + 5, base, 'num', size * .98, th.eqText, false);
        } else if (sg.k === 'ms') {
          fillRR(x + 1, base - size * .8, 19, size * .98, 3, th.accent2);
          text('num', 'MS', x + 10.5, base - size * .08, size * .68, th.sTag, { align: 'center' });
        }
        x += w;
      }
    }
    // a paragraph made of lines; returns {lines, h}. o: font,size,col,bold,w
    function para(str, o) {
      const { segs, ms } = toSegs(str), size = o.size || SZ, font = o.font || 'serif';
      if (ms) segs.push({ k: 't', t: ' ' }, { k: 'ms' });
      const lines = breakLines(atomsOf(segs, font, size, o.bold), o.w);
      return { lines, size, font, lh: o.lh || size * 1.55 };
    }
    const drawLine = (ln, x, base, p, col, bold) => { let cx = x; for (const a of ln.atoms) { drawSegs(a.segs, cx, base, p.font, p.size, col, bold); cx += a.w; } };

    /* rows: pieces of a card that can sit on either side of a page break */
    const rowsOfPara = (p, x, col, o = {}) => p.lines.map((ln, i) => ({
      h: p.lh + (i === p.lines.length - 1 ? (o.after ?? 5) : 0),
      draw(y, ctx) { if (o.under) o.under(y, this.h, i, p.lines.length, ctx); if (i === 0 && o.marker) o.marker(y, p.lh); drawLine(ln, x, y + p.lh * .74, p, col, o.bold); }
    }));

    function bulletRows(list, level, x, w, acc, ol, out) {
      list = list.filter(it => (it && it.cards) || itemT(it).trim() !== '§');
      const colText = th.text;
      const mk = (it, marker, inset, extra = {}) => {
        const t = itemT(it), box = (typeof it === 'string' && /^(Exceptions?|Definition|Syllabus)\b/.test(it)) || (typeof it !== 'string' && it.box);
        const bx = x + inset, bw = w - inset;
        const p = para(t, { w: bw - (box ? 20 : 0) - (extra.pad || 0), bold: box });
        const under = box ? (y, h, i, n) => { fillRect(x + inset - 4, y - (i === 0 ? 2 : 0), bw + 4, h + (i === 0 ? 2 : 0), th.accent2, .16); line(x + inset - 4, y, x + inset - 4, y + h, th.accent2, 2); } : extra.under;
        out.push(...rowsOfPara(p, bx + (box ? 6 : 0) + (extra.pad || 0), colText, { marker: marker && ((y, lh) => marker(x, y, lh)), under, bold: box, after: typeof it !== 'string' && it.sub && it.sub.length ? 2 : 6 }));
        if (typeof it !== 'string' && it.sub && it.sub.length) bulletRows(it.sub, level + 1, x + inset - 2 + 6, w - inset + 2 - 6, acc, it.ol, out);
      };
      const bullet = (it) => mk(it, (bx, y, lh) => {
        const cy = y + lh * .5;
        if (level === 0) { strokeCircle(bx + 6.5, cy, 4, acc, 1.2); fillCircle(bx + 6.5, cy, 1.6, acc); }
        else if (level === 1) sparkle(bx + 6.5, cy, 4.2, acc, 1);
        else { line(bx + 2, cy, bx + 11, cy, acc, 1.2); line(bx + 8, cy - 2.6, bx + 11, cy, acc, 1.2); line(bx + 8, cy + 2.6, bx + 11, cy, acc, 1.2); }
      }, level === 0 ? 20 : 18);
      const chain = (items) => items.forEach((it, n) => {
        const t = itemT(it), m = LET.exec(t), badge = /^§/.test(t) ? '§ ' : '', rest = m ? badge + t.replace(/^(?:§\s*)?\([a-h]\)\s+/, '') : t;
        const label = m ? m[1] : String(n + 1);
        const it2 = typeof it === 'string' ? rest : { ...it, t: rest };
        const p = para(itemT(it2), { w: w - 38 - 20 });
        out.push(...rowsOfPara(p, x + 38 + 8, colText, { after: typeof it !== 'string' && it.sub && it.sub.length ? 2 : 8,
          under: (y, h, i, nl) => { fillRR(x + 38, y - (i === 0 ? 1 : 0), w - 38, h + (i === 0 ? 1 : 0) - 3, i === 0 ? 8 : 0, acc, .13); },
          marker: (y, lh) => { const cx = x + 17, cy = y + lh * .5, r = 11; poly([...Array(6)].map((_, k) => [cx + r * Math.cos(Math.PI / 3 * k), cy + r * .95 * Math.sin(Math.PI / 3 * k)]), acc); text('num', label, cx, cy + 4.4, 13, th.name === 'dark' ? '#ffffff' : '#ffffff', { align: 'center' }); } }));
        if (typeof it !== 'string' && it.sub && it.sub.length) bulletRows(it.sub, level + 1, x + 38, w - 38, acc, it.ol, out);
      });
      if (list.some(it => it && it.cards)) {
        list.forEach(it => {
          if (it && it.cards) it.cards.forEach(c => {
            const hp = para(c.h, { font: 'body', size: SZ + .5, w: w - 10 });
            out.push(...rowsOfPara(hp, x + 4, th.accent2, { after: 3 }));
            out.push(...rowsOfPara(para('Advantages', { font: 'body', size: SZ - 1.5, w }) , x + 6, th.muted, { after: 1 }));
            bulletRows(c.adv, 1, x + 6, w - 6, acc, false, out);
            out.push(...rowsOfPara(para('Disadvantages', { font: 'body', size: SZ - 1.5, w }), x + 6, th.muted, { after: 1 }));
            bulletRows(c.dis, 1, x + 6, w - 6, acc, false, out);
          }); else bullet(it);
        });
        return;
      }
      if (ol && list.length >= 2) { chain(list); return; }
      if (ol) { list.forEach(bullet); return; }
      let i = 0;
      while (i < list.length) {
        if (LET.test(itemT(list[i]))) { let j = i; while (j < list.length && LET.test(itemT(list[j]))) j++; chain(list.slice(i, j)); i = j; continue; }
        bullet(list[i]); i++;
      }
    }

    /* pages */
    const pageInfo = [];
    let y = TOP, cur = null;
    function newPage(info) { d.add(); background(); y = TOP; cur = { page: d.pages.length, ...info }; pageInfo[d.pages.length - 1] = cur; return cur; }
    const room = () => BOTTOM - y;

    function placeCard(headRows, bodyRows, ci, info) {
      const acc = th.acc[ci], tint = th.card[ci], PAD = 11, GAP = 14;
      const rows = [...headRows, ...bodyRows], total = rows.reduce((a, r) => a + r.h, 0) + PAD * 2;
      const avail = BOTTOM - TOP;
      if (!cur || (total > room() && total <= Math.min(avail, avail * 0.62 + 40))) newPage(info);
      let i = 0;
      while (i < rows.length) {
        // rows that fit on this page; keep the heading with at least two lines of text
        let h = PAD * 2, j = i;
        while (j < rows.length && h + rows[j].h <= room()) { h += rows[j].h; j++; }
        const need = Math.min(rows.length - i, headRows.length + 2);
        if (j - i < need && !(j >= rows.length) && room() < avail - 1) { newPage(info); continue; }
        // do not leave a single short line alone on the next page
        if (j < rows.length && rows.length - j === 1 && j - i > 3) { h -= rows[j - 1].h; j--; }
        if (j === i) { if (room() < avail - 1) { newPage(info); continue; } j = i + 1; h = PAD * 2 + rows[i].h; }
        const x = MX, w = CW;
        fillRR(x, y, w, h, 14, acc, 1);
        fillRR(x + 5, y, w - 5, h, 12, tint, 1);
        strokeRR(x + 5, y, w - 5, h, 12, th.rule, .6, .55);
        let cy = y + PAD;
        for (let k = i; k < j; k++) { rows[k].draw(cy); cy += rows[k].h; }
        y += h + GAP;
        i = j;
        if (i < rows.length) newPage(info);
      }
    }

    function slideHeader(sec, slide, chapter, info) {
      const w = CW, numW = fw('num', slide.num, 26) + 14;
      const tp = para(slide.title, { font: 'head', size: 17, w: w - numW, lh: 24 });
      const h = tp.lines.length * 24 + 34;
      if (!cur || room() < h + 120) newPage(info);
      text('num', slide.num, MX, y + 26, 26, th.accent);
      tp.lines.forEach((ln, i) => drawLine(ln, MX + numW, y + 6 + i * 24 + 17, tp, th.head));
      y += tp.lines.length * 24 + 4;
      text('body', `${chName(chapter).replace('  ', '  ·  ')}  ·  ${sec.lab || sec.id} ${sec.t}`, MX, y + 10, 8.6, th.muted, { max: w });
      y += 20;
      fillRR(MX, y, 90, 2.4, 1.2, th.accent);
      y += 16;
      if (chapter.tips) { y += 4; return; }
      // legend
      const x0 = MX; let lx = x0;
      const tag = (label, solid, col) => { const tw = fw('num', label, 9.5) + 14; if (solid) fillRR(lx, y, tw, 15, 7.5, col); else strokeRR(lx, y, tw, 15, 7.5, col, 1.1); text('num', label, lx + 7, y + 11.4, 9.5, solid ? th.sTag : col); lx += tw + 5; };
      tag('Core', false, th.acc[0]); text('serif', 'all candidates', lx + 2, y + 11, 8.6, th.muted); lx += fw('serif', 'all candidates', 8.6) + 16;
      tag('Extended', true, th.acc[0]); text('serif', 'Extended candidates only', lx + 2, y + 11, 8.6, th.muted);
      y += 30;
    }

    /* data: blocks of a slide with their diagrams */
    // one block can hold several drawings in one string: split them so each is drawn
    const splitFigs = str => {
      if (typeof str !== 'string' || /^\s*<div class="sym"/.test(str) || (str.match(/<svg\b/g) || []).length < 2) return [str];
      const box = document.createElement('div'); box.innerHTML = str;
      const parts = [...box.children].filter(e => e.tagName.toLowerCase() === 'svg').map(e => e.outerHTML);
      return parts.length ? parts : [str];
    };
    const seenFigs = new Map(); // per slide: a drawing already shown on an earlier block of the slide is not repeated
    const figsOf = (slide, b) => {
      const f = NOTES.FIGS[slide.num + '|' + b.id], out = !f ? [] : Array.isArray(f) ? f.slice() : [f];
      if (b.fig) out.push(...[].concat(b.fig));
      if (b.raw && /^\s*<div class="sym"/.test(b.raw)) out.push(b.raw.trim());
      const seen = seenFigs.get(slide) || new Set(); seenFigs.set(slide, seen);
      const res = [];
      for (const str of out.flatMap(splitFigs)) { const k = str.replace(/\s+/g, ' '); if (!seen.has(k)) { seen.add(k); res.push(str); } }
      return res;
    };
    // a plain HTML table (formula sheets, grade thresholds, symbols and units) drawn as rows of text
    function tableRows(tb, iw, x, acc) {
      const trs = [...tb.rows].map(tr => [...tr.cells].map(c => ({ t: c.textContent.replace(/\s+/g, ' ').trim(), th: c.tagName === 'TH' })));
      const n = Math.max(...trs.map(r => r.length)), tsz = SZ - 1.2, lh = tsz * 1.42;
      const wt = Array.from({ length: n }, (_, i) => Math.max(5, Math.min(34, ...[0].map(() => 99), Math.max(...trs.map(r => (r[i] ? Math.min(r[i].t.length, 34) : 0)))) + 3));
      const tot = wt.reduce((a, b) => a + b, 0), cw = wt.map(v => v / tot * iw), cx = cw.map((_, i) => x + cw.slice(0, i).reduce((a, b) => a + b, 0));
      return trs.map((r, ri) => {
        const ps = r.map((c, i) => para(c.t, { w: cw[i] - 10, size: tsz, lh, font: c.th ? 'body' : 'serif', bold: c.th }));
        const h = Math.max(...ps.map(p => p.lines.length)) * lh + 8, head = r.some(c => c.th);
        return { h, draw(yy) {
          if (head) fillRect(x, yy, iw, h, acc, .22); else if (ri % 2 === 0) fillRect(x, yy, iw, h, th.text, .05);
          line(x, yy + h, x + iw, yy + h, th.rule, .5, .7);
          ps.forEach((p, i) => p.lines.forEach((ln, li) => drawLine(ln, cx[i] + 5, yy + 4 + li * lh + lh * .76, p, head ? th.title : th.text, head)));
        } };
      });
    }
    async function blockRows(slide, b, ci) {
      const acc = th.acc[ci], iw = CW - 5 - 2 * 14, x = MX + 5 + 14;
      const tagText = b.id ? (b.lbl || ((b.lv === 'S' ? 'Extended ' : 'Core ') + b.id.slice(1))) : '', solid = b.lv === 'S';
      const tagW = tagText ? fw('num', tagText, 9.5) + 16 : 0;
      const np = para(b.name, { font: 'body', size: SZ + .8, w: iw - (tagW ? tagW + 8 : 0), lh: (SZ + .8) * 1.45 });
      const head = np.lines.map((ln, i) => ({ h: np.lh + (i === np.lines.length - 1 ? 7 : 0), draw(yy) {
        if (i === 0 && tagText) { if (solid) fillRR(x, yy + 1, tagW, 16, 8, acc); else strokeRR(x, yy + 1, tagW, 16, 8, acc, 1.2); text('num', tagText, x + 8, yy + 12.4, 9.5, solid ? th.sTag : acc); }
        drawLine(ln, x + (tagW ? tagW + 8 : 0), yy + np.lh * .74, np, th.text);
      } }));
      const body = [];
      bulletRows(b.bullets || [], 0, x, iw, acc, false, body);
      if (b.raw && !/^\s*<div class="sym"/.test(b.raw)) { const hb = document.createElement('div'); hb.innerHTML = b.raw; hb.querySelectorAll('table').forEach((tb, ti) => { if (ti) body.push({ h: 10, draw() {} }); body.push(...tableRows(tb, iw, x, acc)); }); body.push({ h: 6, draw() {} }); }
      // diagrams under the text, as in the notes
      const pics = [];
      for (const s of figsOf(slide, b)) { const pic = await figPicture(d, s, th, cache, panel); if (pic) pics.push(pic); }
      let k = Math.min(.82, 1);
      const maxH = (BOTTOM - TOP) * .55;
      const sized = pics.map(p => { let s = Math.min(k, iw / p.w); if (p.h * s > maxH) s = maxH / p.h; return { ...p, dw: p.w * s, dh: p.h * s }; });
      let rowPics = [], rw = 0;
      const flushRow = () => {
        if (!rowPics.length) return;
        const rp = rowPics, tw = rp.reduce((a, p) => a + p.dw + 16, -16), mh = Math.max(...rp.map(p => p.dh));
        body.push({ h: mh + 22, draw(yy) {
          let px = x + (iw - tw) / 2;
          for (const p of rp) {
            fillRR(px - 6, yy + 3, p.dw + 12, p.dh + 12, 9, panel); strokeRR(px - 6, yy + 3, p.dw + 12, p.dh + 12, 9, th.rule, .6, .8);
            NotesPDF.stats.figs++; d.use(d.cur()); d.cur().used.add(p.id); d.raw(`q ${f2(p.dw)} 0 0 ${f2(p.dh)} ${f2(px)} ${f2(Y(yy + 9 + p.dh))} cm /I${p.id} Do Q`);
            px += p.dw + 16;
          }
        } });
        rowPics = []; rw = 0;
      };
      for (const p of sized) { if (rowPics.length && rw + p.dw + 28 > iw) flushRow(); rowPics.push(p); rw += p.dw + 16; }
      flushRow();
      return { head, body };
    }

    /* separator, cover and contents pages */
    function bigOrbits(cx, cy, scale = 1) {
      ellOrbit(cx, cy, 190 * scale, 62 * scale, -.38, th.orbit, 1.3, .55);
      ellOrbit(cx, cy, 250 * scale, 88 * scale, -.38, th.orbit, .9, .3);
      ellOrbit(cx, cy, 130 * scale, 40 * scale, -.38, th.accent, 1.1, .6);
      fillCircle(cx, cy, 34 * scale, th.accent, 1); fillCircle(cx - 9 * scale, cy - 9 * scale, 12 * scale, '#ffffff', .18);
      fillCircle(cx + 168 * scale * Math.cos(.38) * .75, cy - 60 * scale, 7 * scale, th.accent2, 1);
      fillCircle(cx - 190 * scale * .75, cy + 55 * scale, 5 * scale, th.acc[0], 1);
    }
    const wrapPara = (str, font, size, w, lh) => para(str, { font, size, w, lh: lh || size * 1.3 });
    function centred(p, cx, top, col, lh) { p.lines.forEach((ln, i) => { const x = cx - ln.w / 2; drawLine(ln, x, top + i * lh + lh * .74, p, col); }); return p.lines.length * lh; }
    const fill = (str, ctx) => String(str || '').replace(/\{(\w+)\}/g, (m, k) => ctx[k] ?? '');

    function coverPage(chs) {
      newPage({ kind: 'cover' });
      bigOrbits(W / 2, 250, 1);
      let cy = 420;
      if (brand.logo && S.logoCover !== false) { const k = Math.min(150 / brand.logo.width, 80 / brand.logo.height), lw = brand.logo.width * k, lh = brand.logo.height * k, id = d.jpeg(brand.logo); d.cur().used.add(id); d.raw(`q ${f2(lw)} 0 0 ${f2(lh)} ${f2((W - lw) / 2)} ${f2(Y(80 + lh))} cm /I${id} Do Q`); }
      const tp = wrapPara(S.coverTitle || 'IGCSE Physics Notes', 'big', 38, CW - 20, 46);
      cy += centred(tp, W / 2, cy, th.title, 46) + 6;
      if (S.coverSub) cy += centred(wrapPara(S.coverSub, 'hand', 20, CW - 40, 26), W / 2, cy, th.accent2, 26) + 8;
      if (S.coverName) { fillRR(W / 2 - 60, cy + 4, 120, 2.4, 1.2, th.accent); cy += 22; cy += centred(wrapPara(S.coverName, 'head', 12, CW - 40, 18), W / 2, cy, th.text, 18) + 4; }
      if (S.coverList) {
        cy = Math.max(cy + 16, 640);
        const items = chs.map(c => `${c.n}  ${c.t}`);
        text('body', S.coverListTitle || 'In this book', W / 2, cy, 10, th.accent2, { align: 'center' }); cy += 8;
        const colw = (CW - 20) / 2, half = Math.ceil(items.length / 2);
        items.forEach((t, i) => { const px = MX + (i < half ? 0 : colw + 20), py = cy + 14 + (i % half) * 15; text('body', t, px, py, 9.5, th.text, { }); });
      }
    }
    function separatorPage(kind, title, num, over, lines, note) {
      newPage({ kind: 'sep' });
      bigOrbits(W / 2, 250, kind === 'chapter' ? 1 : .8);
      let cy = 420;
      text(kind === 'chapter' ? 'big' : 'num', num, W / 2, cy + 24, kind === 'chapter' ? 80 : 54, th.accent, { align: 'center' }); cy += kind === 'chapter' ? 56 : 42;
      if (over) { text('body', over, W / 2, cy + 14, 11, th.muted, { align: 'center', max: CW }); cy += 26; }
      cy += centred(wrapPara(title, 'head', kind === 'chapter' ? 26 : 22, CW - 40, kind === 'chapter' ? 34 : 29), W / 2, cy, th.title, kind === 'chapter' ? 34 : 29) + 10;
      fillRR(W / 2 - 55, cy, 110, 2.6, 1.3, th.accent); cy += 22;
      if (note) cy += centred(wrapPara(note, 'hand', 17, CW - 60, 22), W / 2, cy, th.accent2, 22) + 6;
      lines.forEach((t, i) => text('body', t, W / 2, cy + 14 + i * 15, 9.5, th.text, { align: 'center', max: CW }));
    }

    /* contents page(s), filled in after the layout */
    const chName = c => c.tips ? c.t : `Chapter ${c.n}  ${c.t}`, chShort = c => c.tips ? c.t : `Chapter ${c.n}`, chNum = c => c.tips ? (c.n === 'tips' ? 'T' : 'AP') : String(c.n);
    const rows = [];
    sel.forEach(c => { rows.push({ head: true, text: chName(c.chapter), chapter: c.chapter.n }); c.slides.forEach(sl => rows.push({ text: `${sl.slide.num}  ${sl.slide.title}`, key: sl.key })); });
    // contents as a two-column table: each chapter is a shaded bar, each subchapter a row with its page number
    const RH = 15.5, CAP = Math.floor((BOTTOM - TOP - 40) / RH), COLW = (CW - 22) / 2, pos = [];
    { let slot = 0; rows.forEach((r, k) => { if (r.head && slot % CAP >= CAP - 2 && slot % CAP !== 0) slot += CAP - (slot % CAP); pos[k] = slot++; }); }
    const nContents = S.contents ? Math.max(1, Math.ceil((pos.length ? pos[pos.length - 1] + 1 : 1) / (CAP * 2))) : 0;

    /* ---- build ---- */
    if (S.cover) coverPage(sel.map(c => c.chapter));
    const contentsAt = d.pages.length;
    for (let i = 0; i < nContents; i++) newPage({ kind: 'contents' });
    const pageOf = {};
    for (const ch of sel) {
      if (S.sepChapter) { separatorPage('chapter', ch.chapter.t, chNum(ch.chapter), chShort(ch.chapter), ch.slides.map(s => `${s.slide.num}  ${s.slide.title}`).slice(0, 14), fill(S.sepNote, { chapter: ch.chapter.t, n: ch.chapter.n })); pageOf['c' + ch.chapter.n] = d.pages.length; }
      else pageOf['c' + ch.chapter.n] = d.pages.length + 1;
      for (const sl of ch.slides) {
        const { slide, sec } = sl, info = { kind: 'notes', tips: !!ch.chapter.tips, chapter: ch.chapter.t, n: ch.chapter.n, sub: `${slide.num} ${slide.title}` };
        if (S.sepSub) { separatorPage('sub', slide.title, slide.num, chName(ch.chapter).replace('  ', ' · '), [], ''); pageOf[sl.key] = d.pages.length; }
        else pageOf[sl.key] = d.pages.length + 1;
        newPage(info);
        slideHeader(sec, slide, ch.chapter, info);
        if (!S.sepSub) pageOf[sl.key] = cur.page;
        for (let k = 0; k < slide.blocks.length; k++) {
          const b = slide.blocks[k], ci = b.cls ? (parseInt(String(b.cls).replace(/\D/g, ''), 10) || 0) % 4 : k % 4;
          const { head, body } = await blockRows(slide, b, ci);
          placeCard(head, body, ci, info);
        }
      }
    }
    /* contents */
    if (nContents) {
      rows.forEach((r, k) => {
        const g = pos[k], pageI = Math.floor(g / (CAP * 2)), col = Math.floor((g % (CAP * 2)) / CAP), slot = g % CAP, pg = d.pages[contentsAt + pageI];
        const x0 = MX + col * (COLW + 22), yy = TOP + 40 + slot * RH;
        d.use(pg);
        if (col === 0 && slot === 0) text('head', S.contentsTitle || 'Contents', MX, TOP + 10, 20, th.title);
        const pn = String(r.head ? pageOf['c' + r.chapter] : pageOf[r.key]);
        if (r.head) {
          fillRR(x0, yy - 11, COLW, 15, 4, th.accent, .2);
          let t = r.text; const mw = COLW - 40; while (t.length > 4 && fw('body', t, 10.5) > mw) t = t.slice(0, -2);
          text('body', t === r.text ? t : t + '…', x0 + 6, yy, 10.5, th.title);
          text('num', pn, x0 + COLW - 6, yy, 10, th.accent, { align: 'right' });
        } else {
          let t = r.text; const mw = COLW - 48; while (t.length > 4 && fw('serif', t, 9.6) > mw) t = t.slice(0, -2);
          text('serif', t === r.text ? t : t + '…', x0 + 8, yy, 9.6, th.text);
          text('num', pn, x0 + COLW - 6, yy, 9.6, th.accent, { align: 'right' });
          line(x0 + 4, yy + 3.6, x0 + COLW - 4, yy + 3.6, th.rule, .4, .6);
        }
      });
    }
    /* headers and footers */
    const total = d.pages.length, hlId = brand.logo && S.logoHead ? d.jpeg(brand.logo) : null;
    d.pages.forEach((pg, i) => {
      const info = pageInfo[i];
      if (!info || info.kind === 'cover' || info.kind === 'sep') return;
      d.use(pg);
      const ctx = { name: brand.name || '', chapter: info.chapter ? (info.tips ? info.chapter : `Chapter ${info.n}: ${info.chapter}`) : '', subchapter: info.sub || '', page: i + 1, pages: total, title: S.coverTitle || '' };
      const fs = +S.hfSize || 8.5, hy = 34, fy = H - 30;
      const hl = fill(S.headL, ctx), hr = fill(S.headR, ctx), fl = fill(S.footL, ctx), fr = fill(S.footR, ctx);
      if (hl || hr) { line(MX, hy + 7, W - MX, hy + 7, th.accent, 1.2, .8); line(MX, hy + 9.5, W - MX, hy + 9.5, th.accent2, .5, .6); }
      let hx = MX;
      if (hlId !== null && S.logoHead) { const lh = 16, lw = brand.logo.width * lh / brand.logo.height, id = hlId; d.cur().used.add(id); d.raw(`q ${f2(lw)} 0 0 ${f2(lh)} ${f2(MX)} ${f2(Y(hy + 5))} cm /I${id} Do Q`); hx = MX + lw + 6; }
      if (hl) text('body', hl, hx, hy, fs, th.muted, { });
      if (hr) text('body', hr, W - MX, hy, fs, th.muted, { align: 'right' });
      if (fl || fr) line(MX, fy - 12, W - MX, fy - 12, th.accent2, .6, .7);
      if (fl) text('body', fl, MX, fy, fs, th.muted, {});
      if (fr) text('body', fr, W - MX, fy, fs, th.muted, { align: 'right' });
    });
    return d.blob();
  }

  /* slides and chapters offered for choosing */
  function catalogue() {
    return NOTES.CHAPTERS.map(c => ({
      chapter: c,
      sections: c.sections.filter(s => NOTES.SLIDES[s.id] && !/\.E$/.test(s.id)).map(s => ({ sec: s, slides: NOTES.SLIDES[s.id].map((slide, i) => ({ slide, sec: s, key: s.id + '|' + i })) }))
    }));
  }
  // test hook: draw one figure to a canvas
  async function _fig(svg, theme) {
    const th = { ...THEMES[theme], name: theme };
    const r = await figPicture({ jpeg: c => c }, svg, th, new Map(), mix(th.card[1], th.bg, theme === 'dark' ? .5 : .35));
    return r;
  }
  return { make, catalogue, _fig, stats: { figs: 0 } };
})();
