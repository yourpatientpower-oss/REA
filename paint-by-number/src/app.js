// ---------- The workbook app ----------
(function () {
  const $ = (s, el = document) => el.querySelector(s);
  const app = $('#app');
  const STORE = 'ayoc-progress-v2';
  let state = { p: {}, done: {}, last: null };
  try { const raw = localStorage.getItem(STORE); if (raw) state = Object.assign(state, JSON.parse(raw)); } catch (e) {}
  let saveT = null;
  const save = () => { clearTimeout(saveT); saveT = setTimeout(() => { try { localStorage.setItem(STORE, JSON.stringify(state)); } catch (e) {} }, 250); };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const SHAPES = {
    flake: c => `<svg viewBox="-12 -12 24 24"><g stroke="${c}" stroke-width="2.2" stroke-linecap="round" fill="none">${[0, 60, 120].map(a => `<path transform="rotate(${a})" d="M0-11V11M-3.5-8 0-5 3.5-8M-3.5 8 0 5 3.5 8"/>`).join('')}</g></svg>`,
    dot: c => `<svg viewBox="-10 -10 20 20"><circle r="8" fill="${c}"/></svg>`,
    strip: c => `<svg viewBox="-10 -10 20 20"><rect x="-4" y="-9" width="8" height="18" rx="2" fill="${c}"/></svg>`,
    star: c => `<svg viewBox="-12 -12 24 24"><path d="M0-11 3.2-3.5 11-3.4 4.8 1.6 7 9.5 0 5 -7 9.5-4.8 1.6-11-3.4-3.2-3.5Z" fill="${c}"/></svg>`,
    heart: c => `<svg viewBox="-12 -12 24 24"><path d="M0 10C-10 3-11-3-8-7c3-3 6-2 8 1 2-3 5-4 8-1 3 4 2 10-8 17Z" fill="${c}"/></svg>`,
    leaf: c => `<svg viewBox="-12 -12 24 24"><path d="M0-11C8-5 8 5 0 11-8 5-8-5 0-11Z" fill="${c}"/><path d="M0-9V10" stroke="rgba(0,0,0,.25)" stroke-width="1.4"/></svg>`,
    clover: c => `<svg viewBox="-12 -12 24 24"><g fill="${c}"><circle cx="0" cy="-5" r="5"/><circle cx="-5" cy="2" r="5"/><circle cx="5" cy="2" r="5"/></g><path d="M0 2 3 11" stroke="${c}" stroke-width="2"/></svg>`,
    egg: c => `<svg viewBox="-12 -12 24 24"><ellipse rx="7.5" ry="10" fill="${c}"/><path d="M-7 0 -3.5-3 0 0 3.5-3 7 0" stroke="#fff" stroke-width="1.6" fill="none"/></svg>`,
    flower: c => `<svg viewBox="-12 -12 24 24"><g fill="${c}">${[0, 72, 144, 216, 288].map(a => `<ellipse transform="rotate(${a}) translate(0 -5.5)" rx="3.6" ry="5.5"/>`).join('')}</g><circle r="3" fill="#f5cd3d"/></svg>`,
    pumpkin: c => `<svg viewBox="-12 -12 24 24"><g fill="${c}"><ellipse cx="-4" cy="2" rx="6" ry="8"/><ellipse cx="4" cy="2" rx="6" ry="8"/><ellipse cx="0" cy="2" rx="5" ry="8.5"/></g><rect x="-1.2" y="-9" width="2.4" height="4" fill="#5e3b24"/></svg>`,
    spark: c => `<svg viewBox="-12 -12 24 24"><path d="M0-12C1 -3 3-1 12 0 3 1 1 3 0 12-1 3-3 1-12 0-3-1-1-3 0-12Z" fill="${c}" stroke="#f5cd3d" stroke-width=".8"/></svg>`,
  };
  const PARTY = {
    jan: { shapes: ['flake', 'flake', 'star', 'dot'], cols: ['#ffffff', '#cfe8fb', '#a8d5f2', '#c4aee6', '#f5cd3d'], cheer: 'Beautiful work, Mommy!' },
    feb: { shapes: ['heart', 'heart', 'dot', 'strip'], cols: ['#d8403e', '#f4a1b8', '#e86f86', '#ffffff', '#c43f86'], cheer: 'Beautiful work, Mommy! ♥' },
    mar: { shapes: ['clover', 'clover', 'dot', 'strip'], cols: ['#5ea85a', '#3e8a4b', '#a9d05b', '#f5cd3d'], cheer: 'Lucky you, Mommy! Beautiful!' },
    apr: { shapes: ['egg', 'flower', 'dot'], cols: ['#f4a1b8', '#a8d5f2', '#fbe682', '#c4aee6', '#cdebc8'], cheer: 'Beautiful work, Mommy!' },
    may: { shapes: ['flower', 'flower', 'heart', 'dot'], cols: ['#f4a1b8', '#e86f86', '#c4aee6', '#f5cd3d', '#ffffff'], cheer: 'Beautiful work, Mommy!' },
    jun: { shapes: ['star', 'dot', 'strip', 'flower'], cols: ['#f5cd3d', '#5ec4e0', '#4a8ed8', '#ee8732', '#ffffff'], cheer: 'Beautiful work, Mommy!' },
    jul: { shapes: ['star', 'star', 'strip', 'dot'], cols: ['#d8403e', '#ffffff', '#283f86', '#4a8ed8'], cheer: 'Beautiful work, Mommy!' },
    aug: { shapes: ['star', 'dot', 'strip', 'flower'], cols: ['#5ec4e0', '#94d8c8', '#f5cd3d', '#ee8732', '#f4a1b8'], cheer: 'Beautiful work, Mommy!' },
    sep: { shapes: ['leaf', 'leaf', 'dot'], cols: ['#ee8732', '#d8403e', '#dfa12a', '#a94a24', '#5ea85a'], cheer: 'Beautiful work, Mommy!' },
    oct: { shapes: ['pumpkin', 'leaf', 'star', 'dot'], cols: ['#ee8732', '#7f4fbf', '#a9d05b', '#de6420', '#f5cd3d'], cheer: 'Spooktacular, Mommy!' },
    nov: { shapes: ['leaf', 'leaf', 'dot', 'strip'], cols: ['#ee8732', '#a94a24', '#dfa12a', '#d8403e', '#91603a'], cheer: 'Beautiful work, Mommy!' },
    dec: { shapes: ['flake', 'flake', 'flake', 'star', 'dot'], cols: ['#ffffff', '#ffffff', '#cfe8fb', '#a8d5f2', '#d8403e', '#5ea85a', '#f5cd3d'], cheer: 'Merry & beautiful, Mommy!' },
    def: { shapes: ['dot', 'strip', 'star'], cols: ['#e86f86', '#f5cd3d', '#5ec4e0', '#a9d05b'], cheer: 'Beautiful work, Mommy!' },
  };
  const picId = (m, i) => m.key + '-' + (i + 1);
  const cache = {};
  function getPic(m, i, withAnalysis) {
    const id = picId(m, i);
    let p = cache[id];
    if (!p) { p = buildPicture(id, m.pics[i][1], i / 19); p.id = id; p.title = m.pics[i][0]; p.month = m; p.index = i; cache[id] = p; }
    if (withAnalysis) analyze(p);
    return p;
  }
  const fillsOf = id => new Set(state.p[id] || []);
  const level = i => i < 7 ? 'Easy' : i < 14 ? 'Medium' : 'Detailed';
  const monthDone = m => m.pics.filter((_, i) => state.done[picId(m, i)]).length;
  const nowMonth = new Date().getMonth();

  // ---------- routing ----------
  function route() {
    const h = (location.hash || '').slice(1);
    const mm = MONTHS.find(m => m.key === h);
    const pm = h.match(/^([a-z]{3})-(\d{1,2})$/);
    stopPaint();
    if (pm) { const m = MONTHS.find(x => x.key === pm[1]); const i = +pm[2] - 1; if (m && i >= 0 && i < m.pics.length) return paintView(m, i); }
    if (mm) return monthView(mm);
    homeView();
  }
  const go = h => { if (location.hash === '#' + h) route(); else location.hash = h; };

  // ---------- one matching icon set ----------
  const ico = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">${d}</g></svg>`;
  const IC = {
    back: ico('<path d="M15 5l-7 7 7 7"/>'),
    undo: ico('<path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 010 12h-3"/>'),
    find: ico('<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/>'),
    out: ico('<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21M7.5 10.5h6"/>'),
    in: ico('<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21M7.5 10.5h6M10.5 7.5v6"/>'),
    whole: ico('<rect x="4" y="4" width="16" height="16" rx="2.5"/><path d="M4 15l4.5-4.5 4 4 2.5-2.5L20 17"/>'),
    hints: ico('<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>'),
    restart: ico('<path d="M4 12a8 8 0 108-8 8.5 8.5 0 00-6 2.5L4 8.5"/><path d="M4 4v4.5h4.5"/>'),
    tools: ico('<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>'),
  };

  // ---------- full screen ----------
  const FS_IN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const FS_OUT = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const root = document.documentElement;
  const fsOK = () => !!(document.fullscreenEnabled || document.webkitFullscreenEnabled);
  const fsOn = () => !!(document.fullscreenElement || document.webkitFullscreenElement);
  function fsButtons() {
    document.querySelectorAll('.fs-btn').forEach(b => {
      b.hidden = !fsOK();
      b.querySelector('.fsi').innerHTML = fsOn() ? FS_OUT : FS_IN;
      const short = b.classList.contains('tool'); b.querySelector('.fsl').textContent = fsOn() ? (short ? 'Exit full' : 'Exit full screen') : (short ? 'Full' : 'Full screen');
      b.setAttribute('aria-pressed', fsOn());
      b.setAttribute('aria-label', fsOn() ? 'Exit full screen' : 'Full screen'); b.title = fsOn() ? 'Exit full screen' : 'Full screen';
    });
  }
  function toggleFS(onFail) {
    const fail = () => onFail && onFail();
    try {
      const r = fsOn() ? (document.exitFullscreen || document.webkitExitFullscreen).call(document)
                       : (root.requestFullscreen || root.webkitRequestFullscreen).call(root);
      if (r && r.catch) r.catch(fail);
    } catch (e) { fail(); }
  }
  document.addEventListener('fullscreenchange', fsButtons);
  document.addEventListener('webkitfullscreenchange', fsButtons);
  const fsBtnHTML = cls => `<button class="${cls} fs-btn" type="button" hidden><span class="fsi">${FS_IN}</span><small class="fsl">Full screen</small></button>`;
  window.addEventListener('hashchange', route);

  // ---------- home ----------
  function homeView() {
    document.title = 'A Year of Color';
    const last = state.last && state.last.match(/^([a-z]{3})-(\d+)$/);
    let cont = '';
    if (last) {
      let m0 = MONTHS.find(x => x.key === last[1]), i0 = +last[2] - 1;
      if (m0 && state.done[picId(m0, i0)]) { // suggest the next unfinished picture instead
        for (let k = 1; k <= 240; k++) { const mi = (MONTHS.indexOf(m0) + Math.floor((i0 + k) / 20)) % 12, ii = (i0 + k) % 20; if (!state.done[picId(MONTHS[mi], ii)]) { m0 = MONTHS[mi]; i0 = ii; break; } }
      }
      const m = m0;
      if (m) { const i = i0; const p = getPic(m, i, true); const pct = Math.round(fillsOf(p.id).size / p.paintable * 100);
        cont = `<a class="continue" href="#${p.id}"><div class="thumb">${picSVG(p, fillsOf(p.id), false, 'ct')}</div><div class="cbody"><span class="eyebrow">${fillsOf(p.id).size ? 'Pick up where you left off' : 'Up next'}</span><strong>${esc(p.title)}</strong><span class="muted">${m.name} · ${state.done[p.id] ? 'Finished' : pct + '% painted'}</span><span class="btn primary">${fillsOf(p.id).size ? 'Keep painting' : 'Start painting'}</span></div></a>`; }
    }
    app.innerHTML = `
      <header class="hero"><div class="wrap">
        <div class="herotools">${fsBtnHTML("btn homefs")}</div>
        <div class="floaters" aria-hidden="true">${['#e86f86', '#f5cd3d', '#c4aee6', '#5ec4e0', '#f4a1b8', '#5ea85a', '#ee8732', '#e86f86'].map((c, k) => `<i style="--c:${c};--x:${8 + k * 12}%;--d:${(k * 1.3) % 7}s;--s:${.7 + (k % 3) * .25}"></i>`).join('')}</div>
        <p class="dedic"><span class="write">Made for Mommy</span><svg class="swash" viewBox="0 0 400 30" aria-hidden="true"><path d="M6 20 C 90 6, 180 28, 260 14 S 370 8, 394 18"/></svg></p>
        <h1>A Year of Color</h1>
        <p class="lede">Twenty paint-by-number pictures for every month, with holidays all year long. Tap a color, then tap the spaces with the same number.</p>
        <p class="sign"><span class="write late">love, Shell</span> <span class="beat" aria-hidden="true">♥</span></p>
      </div></header>
      <main class="wrap">
        ${cont}
        <details class="howto"${state.last ? '' : ' open'}><summary>How to paint</summary>
          <ol>
            <li><b>Pick a color</b> along the bottom. The spaces for that number turn gray.</li>
            <li><b>Tap a gray space</b> to paint it. If the number doesn't match, nothing gets painted. A note tells you its number.</li>
            <li><b>Zoom in</b> with two fingers or the <b>+</b> button. Tap <b>Find</b> to jump to a space you missed.</li>
            <li>Tap <b>Hints</b> to turn the gray shading and tips off for more of a challenge, or back on.</li>
            <li>Your painting saves by itself. Come back any time.</li>
          </ol></details>
        <h2 class="sect">Choose a month</h2>
        <div class="months">${MONTHS.map((m, mi) => { const d = monthDone(m); return `
          <a class="month${mi === nowMonth ? ' now' : ''}" href="#${m.key}">
            <div class="thumb" data-cover="${mi}"></div>
            <div class="mbody"><span class="mname">${m.name}${mi === nowMonth ? ' <span class="pill">This month</span>' : ''}</span>
            <span class="muted">${esc(m.theme)}</span>
            <span class="bar" aria-hidden="true"><i style="width:${d / 20 * 100}%"></i></span>
            <span class="small">${d} of 20 finished</span></div></a>`; }).join('')}</div>
      </main>`;
    // covers drawn progressively
    let mi = 0;
    const next = () => { if (mi >= MONTHS.length || !document.querySelector('[data-cover]')) return; const el = document.querySelector(`[data-cover="${mi}"]`); const m = MONTHS[mi]; if (el) el.innerHTML = picSVG(getPic(m, m.cover), null, true, 'cv' + mi); mi++; requestAnimationFrame(next); };
    requestAnimationFrame(next);
    fsButtons(); app.querySelector('.homefs').onclick = e => toggleFS(() => { e.currentTarget.querySelector('.fsl').textContent = 'Not available here'; });
    window.scrollTo(0, 0);
  }

  // ---------- month ----------
  function monthView(m) {
    document.title = m.name + ' · A Year of Color';
    const d = monthDone(m);
    app.innerHTML = `
      <div class="topbar"><div class="wrap row"><a class="btn ghost back" href="#">${IC.back}<span>All months</span></a></div></div>
      <main class="wrap">
        <div class="mhead"><div><h1>${m.name}</h1><p class="muted">${esc(m.theme)} · ${d} of 20 finished</p></div></div>
        <div class="pics">${m.pics.map((p, i) => `
          <a class="pic" href="#${picId(m, i)}"><div class="thumb" data-pi="${i}"><span class="loading">Loading…</span></div><div class="peek" data-pk="${i}" aria-hidden="true"></div>
          <div class="pbody"><span class="pnum">${i + 1}</span><span class="ptitle">${esc(p[0])}</span>
          <span class="pmeta"><span class="lvl lvl${level(i)}">${level(i)}</span><span class="status" data-st="${i}"></span></span></div></a>`).join('')}</div>
        <p class="muted center">Pictures get a little more detailed as you go.</p>
      </main>`;
    let i = 0;
    const next = () => {
      if (i >= m.pics.length) return; const el = document.querySelector(`[data-pi="${i}"]`); if (!el) return;
      const id0 = picId(m, i), p = getPic(m, i, !!(state.p[id0] && state.p[id0].length && !state.done[id0])), f = fillsOf(p.id), st = document.querySelector(`[data-st="${i}"]`);
      el.innerHTML = picSVG(p, f, !!state.done[p.id], 'mt' + i);
      const pk = document.querySelector(`[data-pk="${i}"]`); if (pk) { if (state.done[p.id]) pk.remove(); else pk.innerHTML = picSVG(p, null, true, 'pk' + i); }
      st.className = 'status ' + (state.done[p.id] ? 'done' : f.size ? 'going' : 'new');
      st.textContent = state.done[p.id] ? 'Finished ✓' : f.size ? 'In progress · ' + Math.round(f.size / p.paintable * 100) + '%' : 'New';
      i++; setTimeout(next, 0);
    };
    setTimeout(next, 30);
    window.scrollTo(0, 0);
  }

  // ---------- painting ----------
  let P = null; // live paint session
  function stopPaint() { if (P) { P.cleanup(); P = null; } document.body.classList.remove('painting'); }
  function paintView(m, i) {
    const pic = getPic(m, i, true);
    document.title = pic.title + ' · A Year of Color';
    document.body.classList.add('painting');
    state.last = pic.id; save();
    const fills = fillsOf(pic.id), undo = [];
    const regionsByColor = pic.palette.map(() => []);
    pic.regions.forEach((r, ri) => { if (!pic.auto.has(ri)) regionsByColor[r.n - 1].push(ri); });
    const remaining = n => regionsByColor[n - 1].filter(ri => !fills.has(ri)).length;
    let sel = 1; while (sel <= pic.palette.length && !remaining(sel)) sel++; if (sel > pic.palette.length) sel = 1;

    app.innerHTML = `
      <div class="paint">
        <div class="ptopwrap">
          <div class="ptop">
            <a class="btn ghost back" href="#${m.key}">${IC.back}<span>${m.name}</span></a>
            <div class="ptitlebox"><strong>${esc(pic.title)}</strong><span class="muted" id="pct"></span></div>
            <button class="tool" id="undo" title="Undo"><span class="ic">${IC.undo}</span><small>Undo</small></button>
            <button class="tool toolsbtn" id="toolsbtn" aria-expanded="false" aria-controls="drawer"><span class="ic">${IC.tools}</span><small id="toolslbl">Tools ▾</small></button>
          </div>
          <div class="drawer" id="drawer" inert>
            <div class="tools">
              <button class="tool" id="find" title="Find a space"><span class="ic">${IC.find}</span><small>Find</small></button>
              <button class="tool" id="zout" title="Zoom out"><span class="ic">${IC.out}</span><small>Out</small></button>
              <button class="tool" id="zin" title="Zoom in"><span class="ic">${IC.in}</span><small>In</small></button>
              <button class="tool" id="fit" title="Whole picture"><span class="ic">${IC.whole}</span><small>Whole</small></button>
              ${fsBtnHTML('tool')}
              <button class="tool hint-tog" id="hints" title="Turn hints on or off" aria-pressed="true"><span class="ic">${IC.hints}</span><small id="hintlbl">Hints on</small></button>
              <span class="gap" aria-hidden="true"></span>
              <button class="tool restart" id="reset" title="Start over"><span class="ic">${IC.restart}</span><small>Restart</small></button>
            </div>
          </div>
          <div class="toast" id="toast" role="status" aria-live="polite"></div>
        </div>
        <div class="stage" id="stage"></div>
        <div class="palette" id="palette" role="toolbar" aria-label="Paint colors"></div>
        <div class="sheet" id="sheet" hidden></div>
      </div>`;
    const stage = $('#stage'), palEl = $('#palette'), toastEl = $('#toast'), sheet = $('#sheet');

    // build live svg
    const pre = 'lv';
    let svg = `<svg id="art" viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet"><defs>${clipDefs(pic, pre)}
      <pattern id="hatch" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="14" height="14" fill="#e9e6ef"/><rect width="6" height="14" fill="#cfc9da"/></pattern>
      <clipPath id="${pre}all"><rect width="1000" height="1000"/></clipPath></defs><rect width="1000" height="1000" fill="#fff"/><g clip-path="url(#${pre}all)">`;
    pic.shapes.forEach(sh => {
      const cp = sh.k >= 0 ? ` clip-path="url(#${pre}c${sh.k})"` : '';
      if (sh.line) svg += `<path class="ln" d="${sh.d}" stroke-width="${sh.w}"${cp}/>`;
      else { const on = pic.auto.has(sh.ri) || fills.has(sh.ri); svg += `<path class="rg" data-i="${sh.ri}" d="${sh.d}" fill="${on ? COLORS[sh.c] : '#fff'}"${cp}/>`; }
    });
    svg += `</g><g class="labels">${pic.labels.map(l => { const n = pic.regions[l.ri].n; const fs = Math.min(l.r * (n > 9 ? .78 : 1), 46); l.fs = fs; const off = fills.has(l.ri) || pic.auto.has(l.ri) ? ' off' : ''; return `<circle class="dot${off}" data-l="${l.ri}" cx="${l.x.toFixed(1)}" cy="${l.y.toFixed(1)}" r="3"/><text class="num${off}" data-l="${l.ri}" x="${l.x.toFixed(1)}" y="${l.y.toFixed(1)}" font-size="${fs.toFixed(1)}">${n}</text>`; }).join('')}</g></svg>`;
    stage.innerHTML = svg;
    const art = $('#art'), paths = {}; art.querySelectorAll('.rg').forEach(el => paths[el.dataset.i] = el);
    const labelsOf = {}; art.querySelectorAll('[data-l]').forEach(t => (labelsOf[t.dataset.l] = labelsOf[t.dataset.l] || []).push(t));

    // palette
    const lum = hex => { const v = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255); return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]; };
    palEl.innerHTML = pic.palette.map((c, i) => `<button class="sw" data-n="${i + 1}" style="--c:${COLORS[c]};--t:${lum(COLORS[c]) > .5 ? '#2a2233' : '#fff'}" aria-label="Color ${i + 1}"><span class="n">${i + 1}</span><span class="ck" aria-hidden="true">✓</span><span class="left"></span></button>`).join('');
    const swEls = [...palEl.querySelectorAll('.sw')];
    function refreshPalette() {
      swEls.forEach(b => { const n = +b.dataset.n, r = remaining(n); b.classList.toggle('sel', n === sel); b.classList.toggle('complete', r === 0); b.classList.toggle('none', regionsByColor[n - 1].length === 0); b.querySelector('.left').textContent = r ? r : ''; });
      const total = pic.paintable, done = [...fills].filter(ri => !pic.auto.has(ri)).length;
      $('#pct').textContent = `${Math.round(done / total * 100)}% painted · ${total - done} spaces left`;
    }
    const hintsOn = () => state.hints !== false;
    function showHints() { const on = hintsOn(); const b = $('#hints'); b.setAttribute('aria-pressed', on); b.classList.toggle('off', !on); $('#hintlbl').textContent = on ? 'Hints on' : 'Hints off'; }
    function highlight() {
      const on = hintsOn();
      for (const ri in paths) { const r = pic.regions[ri]; const el = paths[ri]; if (fills.has(+ri) || pic.auto.has(+ri)) continue; el.setAttribute('fill', on && r.n === sel ? 'url(#hatch)' : '#fff'); }
    }
    function select(n, quiet) { sel = n; refreshPalette(); highlight(); const b = swEls[n - 1]; if (b && !quiet) b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' }); }
    palEl.addEventListener('click', e => { const b = e.target.closest('.sw'); if (b) select(+b.dataset.n); });

    let toastT;
    function toast(msg, kind) { toastEl.textContent = msg; toastEl.className = 'toast show ' + (kind || ''); clearTimeout(toastT); toastT = setTimeout(() => toastEl.className = 'toast', 2600); }

    function paint(ri) {
      fills.add(ri); undo.push(ri); paths[ri].setAttribute('fill', COLORS[pic.regions[ri].c]);
      paths[ri].classList.remove('pop'); void paths[ri].getBBox(); paths[ri].classList.add('pop');
      (labelsOf[ri] || []).forEach(t => t.classList.add('off'));
      state.p[pic.id] = [...fills]; save();
      const n = pic.regions[ri].n;
      if ([...fills].filter(x => !pic.auto.has(x)).length >= pic.paintable) { refreshPalette(); return finish(); }
      if (!remaining(n)) {
        let nx = 0; for (let k = 1; k <= pic.palette.length; k++) { const c = ((n - 1 + k) % pic.palette.length) + 1; if (remaining(c)) { nx = c; break; } }
        if (nx) { toast(`All the ${n}s are done! Now color ${nx}.`, 'good'); select(nx); }
      }
      refreshPalette();
    }
    const isTiny = ri => { const k = ppu(); const ls = pic.labels.filter(l => l.ri === ri); return ls.length > 0 && ls.every(l => l.fs * k < MINPX); };
    function tapAt(cx, cy) {
      const pt = art.createSVGPoint(); pt.x = cx; pt.y = cy; const q = pt.matrixTransform(art.getScreenCTM().inverse());
      const ri = regionAt(pic, q.x, q.y);
      if (ri < 0) return;
      if (pic.auto.has(ri) || fills.has(ri)) return;
      const n = pic.regions[ri].n;
      if (n === sel) paint(ri);
      else if (isTiny(ri)) {
        const big = pic.labels.filter(l => l.ri === ri).sort((a, b) => b.r - a.r)[0], r = art.getBoundingClientRect(), md = Math.min(r.width, r.height);
        const w = Math.max(60, Math.min(V.w, md * big.fs / 18)); animateTo(big.x - w / 2, big.y - w / 2, w);
        toast('Zoomed in so you can read the number.');
      }
      else {
        const el = paths[ri]; el.classList.remove('nope'); void el.getBBox(); el.classList.add('nope');
        if (hintsOn()) toast(remaining(sel) ? `That space is number ${n}. You have color ${sel}.` : `That space is number ${n}.`);
        else toast('That space needs a different color.');
        if (!remaining(sel)) select(n);
      }
    }
    $('#undo').onclick = () => { const ri = undo.pop(); if (ri == null) return toast('Nothing to undo yet.'); fills.delete(ri); state.p[pic.id] = [...fills]; delete state.done[pic.id]; save(); (labelsOf[ri] || []).forEach(t => t.classList.remove('off')); paths[ri].setAttribute('fill', '#fff'); select(pic.regions[ri].n); };

    // ---- zoom & pan ----
    const V = { x: 0, y: 0, w: 1000 };
    const apply = () => { V.w = Math.max(60, Math.min(1000, V.w)); const m = V.w * .5; V.x = Math.max(-m, Math.min(1000 - V.w + m, V.x)); V.y = Math.max(-m, Math.min(1000 - V.w + m, V.y)); if (V.w >= 999) { V.x = 0; V.y = 0; } art.setAttribute('viewBox', `${V.x.toFixed(1)} ${V.y.toFixed(1)} ${V.w.toFixed(1)} ${V.w.toFixed(1)}`); art.classList.toggle('zoomed', V.w < 600); scheduleDots(); };
    // numbers too small to read at this zoom show as dots instead
    const MINPX = 11; let dotsQ = false;
    const ppu = () => { const r = art.getBoundingClientRect(); return Math.min(r.width, r.height) / V.w; };
    const dotEls = [...art.querySelectorAll('circle.dot')], numEls = [...art.querySelectorAll('text.num')];
    function updateDots() {
      dotsQ = false; const k = ppu(); if (!k) return;
      pic.labels.forEach((l, j) => { const tiny = l.fs * k < MINPX; numEls[j].classList.toggle('tiny', tiny); dotEls[j].classList.toggle('show', tiny); if (tiny) dotEls[j].setAttribute('r', Math.min(l.r * .55, 4.5 / k).toFixed(2)); });
    }
    function scheduleDots() { if (!dotsQ) { dotsQ = true; requestAnimationFrame(updateDots); } }
    window.addEventListener('resize', scheduleDots);
    const toSvg = (cx, cy) => { const pt = art.createSVGPoint(); pt.x = cx; pt.y = cy; return pt.matrixTransform(art.getScreenCTM().inverse()); };
    function zoomAround(f, sx, sy) { const nw = Math.max(60, Math.min(1000, V.w * f)); V.x = sx - (sx - V.x) * nw / V.w; V.y = sy - (sy - V.y) * nw / V.w; V.w = nw; apply(); }
    let anim = null;
    function animateTo(x, y, w) { cancelAnimationFrame(anim); const s = { ...V }, t0 = performance.now(), D = matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 420;
      const step = t => { const k = Math.min(1, (t - t0) / D), e = 1 - Math.pow(1 - k, 3); V.x = s.x + (x - s.x) * e; V.y = s.y + (y - s.y) * e; V.w = s.w + (w - s.w) * e; apply(); if (k < 1) anim = requestAnimationFrame(step); }; anim = requestAnimationFrame(step); }
    $('#zin').onclick = () => { const c = [V.x + V.w / 2, V.y + V.w / 2]; const nw = Math.max(60, V.w / 1.6); animateTo(c[0] - nw / 2, c[1] - nw / 2, nw); };
    $('#zout').onclick = () => { const c = [V.x + V.w / 2, V.y + V.w / 2]; const nw = Math.min(1000, V.w * 1.6); animateTo(c[0] - nw / 2, c[1] - nw / 2, nw); };
    $('#fit').onclick = () => animateTo(0, 0, 1000);
    $('#find').onclick = () => {
      let n = sel; if (!remaining(n)) { for (let k = 1; k <= pic.palette.length; k++) if (remaining(k)) { n = k; break; } select(n); }
      const left = regionsByColor[n - 1].filter(ri => !fills.has(ri)); if (!left.length) return toast('Everything is painted!');
      // pick the smallest remaining space (the easiest one to miss)
      let best = null; pic.labels.forEach(l => { if (left.includes(l.ri) && (!best || l.r < best.r)) best = l; });
      if (!best) { const b = paths[left[0]].getBBox(); best = { x: b.x + b.width / 2, y: b.y + b.height / 2, ri: left[0], r: 20 }; }
      const w = Math.max(180, Math.min(520, best.r * 14)); animateTo(best.x - w / 2, best.y - w / 2, w);
      const el = paths[best.ri]; el.classList.remove('ping'); void el.getBBox(); el.classList.add('ping');
      toast(`Here's a space for color ${n}.`);
    };
    $('#hints').onclick = () => { state.hints = !hintsOn(); save(); showHints(); highlight(); toast(hintsOn() ? 'Hints are on. Spaces for your color are shaded gray.' : 'Hints are off. Find the numbers on your own!'); };
    $('#reset').onclick = () => {
      sheet.hidden = false;
      sheet.innerHTML = `<div class="card"><h3>Start this picture over?</h3><p>All the paint on “${esc(pic.title)}” will be cleared.</p><div class="row"><button class="btn" id="keep">Keep my painting</button><button class="btn danger" id="wipe">Yes, start over</button></div></div>`;
      $('#keep').onclick = () => { sheet.hidden = true; };
      $('#wipe').onclick = () => { delete state.p[pic.id]; delete state.done[pic.id]; save(); sheet.hidden = true; paintView(m, i); };
    };

    // pull-down toolbar: hidden until "Tools" is tapped, slides back up on its own
    const drawer = $('#drawer'), toolsBtn = $('#toolsbtn'); let drawerT;
    function setDrawer(open) {
      drawer.classList.toggle('open', open); open ? drawer.removeAttribute('inert') : drawer.setAttribute('inert', '');
      toolsBtn.setAttribute('aria-expanded', open); toolsBtn.classList.toggle('on', open); $('#toolslbl').textContent = open ? 'Tools ▴' : 'Tools ▾';
      clearTimeout(drawerT); if (open) drawerT = setTimeout(() => setDrawer(false), 5000);
    }
    toolsBtn.onclick = () => setDrawer(!drawer.classList.contains('open'));
    drawer.addEventListener('click', e => { if (e.target.closest('#reset')) return setDrawer(false); if (drawer.classList.contains('open')) setDrawer(true); });
    stage.addEventListener('pointerdown', () => { if (drawer.classList.contains('open')) setDrawer(false); });

    // pointer handling: tap to paint, drag to pan, pinch to zoom
    const pts = new Map(); let start = null, pinch = null, moved = false;
    stage.addEventListener('pointerdown', e => { stage.setPointerCapture(e.pointerId); pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pts.size === 1) { start = { x: e.clientX, y: e.clientY, vx: V.x, vy: V.y, t: Date.now() }; moved = false; }
      if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), w: V.w, c: toSvg((a.x + b.x) / 2, (a.y + b.y) / 2), vx: V.x, vy: V.y }; moved = true; } });
    stage.addEventListener('pointermove', e => { if (!pts.has(e.pointerId)) return; pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pts.size >= 2 && pinch) { const [a, b] = [...pts.values()]; const d = Math.hypot(a.x - b.x, a.y - b.y); const nw = Math.max(60, Math.min(1000, pinch.w * pinch.d / Math.max(10, d)));
        V.x = pinch.c.x - (pinch.c.x - pinch.vx) * nw / pinch.w; V.y = pinch.c.y - (pinch.c.y - pinch.vy) * nw / pinch.w; V.w = nw; apply(); return; }
      if (start && pts.size === 1) { const dx = e.clientX - start.x, dy = e.clientY - start.y; if (!moved && Math.hypot(dx, dy) > 10) moved = true;
        if (moved && V.w < 1000) { const sc = V.w / art.getBoundingClientRect().width * (art.getBoundingClientRect().width / Math.min(art.getBoundingClientRect().width, art.getBoundingClientRect().height)); V.x = start.vx - dx * sc; V.y = start.vy - dy * sc; apply(); } } });
    const end = e => { const was = pts.has(e.pointerId); pts.delete(e.pointerId); if (!was) return;
      if (pts.size === 0) { if (!moved && start && Date.now() - start.t < 900 && e.type === 'pointerup') tapAt(e.clientX, e.clientY); start = null; pinch = null; }
      else if (pts.size === 1) { const [a] = [...pts.values()]; start = { x: a.x, y: a.y, vx: V.x, vy: V.y, t: 0 }; pinch = null; } };
    stage.addEventListener('pointerup', end); stage.addEventListener('pointercancel', end);
    stage.addEventListener('wheel', e => { e.preventDefault(); const q = toSvg(e.clientX, e.clientY); zoomAround(Math.exp(e.deltaY * .0015), q.x, q.y); }, { passive: false });
    const onKey = e => { if (e.key === '+' || e.key === '=') $('#zin').click(); else if (e.key === '-') $('#zout').click(); else if ((e.metaKey || e.ctrlKey) && e.key === 'z') { e.preventDefault(); $('#undo').click(); } else if (/^[1-9]$/.test(e.key) && +e.key <= pic.palette.length) select(+e.key); };
    window.addEventListener('keydown', onKey);

    // keep the screen awake while painting
    let lock = null; const wake = () => { try { navigator.wakeLock && navigator.wakeLock.request('screen').then(l => lock = l).catch(() => {}); } catch (e) {} };
    wake(); const vis = () => { if (document.visibilityState === 'visible') wake(); }; document.addEventListener('visibilitychange', vis);

    function finish() {
      state.done[pic.id] = 1; save();
      clearTimeout(toastT); toastEl.className = 'toast';
      const nextI = i + 1 < m.pics.length ? i + 1 : null;
      const mi = MONTHS.indexOf(m), nm = nextI == null ? MONTHS[(mi + 1) % 12] : m, ni = nextI == null ? 0 : nextI;
      const th = PARTY[m.key] || PARTY.def;
      // full-screen themed confetti, two waves
      const party = document.createElement('div'); party.className = 'party'; party.setAttribute('aria-hidden', 'true');
      let html = '';
      for (let k = 0; k < 70; k++) {
        const shape = th.shapes[k % th.shapes.length], c = th.cols[(k * 3) % th.cols.length], sz = 16 + Math.random() * 30;
        html += `<i style="--x:${(Math.random() * 100).toFixed(1)}%;--d:${(Math.random() * 2.6).toFixed(2)}s;--t:${(3.8 + Math.random() * 3).toFixed(2)}s;--sz:${sz.toFixed(0)}px;--sw:${(Math.random() * 120 - 60).toFixed(0)}px;--r:${(Math.random() * 720 - 360).toFixed(0)}deg">${SHAPES[shape](c)}</i>`;
      }
      party.innerHTML = html; app.querySelector('.paint').appendChild(party);
      setTimeout(() => party.remove(), 10500);
      const sparkles = Array.from({ length: 9 }, (_, k) => `<b class="spark" style="--sx:${[12, 82, 50, 24, 74, 40, 90, 8, 62][k]}%;--sy:${[14, 10, 46, 70, 78, 22, 50, 44, 90][k]}%;--sd:${(k * .37).toFixed(2)}s;--ss:${[1, .7, 1.2, .8, 1, .6, .9, .7, .8][k]}">${SHAPES.spark('#fff7c2')}</b>`).join('');
      sheet.hidden = false;
      sheet.innerHTML = `<div class="card done">
        <p class="dedic small">${th.cheer}</p><h3>You finished “${esc(pic.title)}”</h3>
        <div class="finished"><div class="shine"></div>${picSVG(pic, null, true, 'fin')}${sparkles}</div>
        <div class="row"><a class="btn" href="#${m.key}">Back to ${m.name}</a><a class="btn primary" href="#${picId(nm, ni)}">Next picture →</a></div></div>`;
    }

    fsButtons(); app.querySelector('.paint .fs-btn').onclick = () => toggleFS(() => toast('Full screen isn\'t available here. Try adding the page to your Home Screen.'));
    showHints(); select(sel, true); apply();
    P = { cleanup() { window.removeEventListener('keydown', onKey); document.removeEventListener('visibilitychange', vis); try { lock && lock.release(); } catch (e) {} cancelAnimationFrame(anim); } };
    if (state.done[pic.id]) setTimeout(() => toast('You finished this one! Tap Restart to paint it again.', 'good'), 300);
    else if (!fills.size && hintsOn()) setTimeout(() => toast(`Start with color ${sel}. The gray spaces are color ${sel}.`), 400);
  }

  route();
})();
