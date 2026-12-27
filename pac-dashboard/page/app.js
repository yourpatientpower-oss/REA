{
  /* ---------- numbers worked out from the FEC data ---------- */
  dash.calc('facts', {
    title: 'Headline numbers', description: 'Totals and counts across every PAC on the page.',
    inputs: ['pacs', 'year_totals', 'top_donors'],
    fn: (pacs, year_totals, top_donors) => {
      const sum = (f) => year_totals.reduce((t, r) => t + (+r[f] || 0), 0);
      const adelson = top_donors.filter((d) => d.donor === 'Miriam Adelson' || d.donor === 'Sheldon Adelson').reduce((t, d) => t + +d.amount, 0);
      const sheet = pacs.filter((p) => !p.added);
      return [{total: pacs.length, active: pacs.filter((p) => p.status === 'Active').length, closed: pacs.filter((p) => p.status !== 'Active').length,
        raised: sum('raised'), spent: sum('spent'), ads: sum('ads'), adelson, adelsonCents: Math.round(100 * adelson / sum('raised')),
        sheet: sheet.length, differs: sheet.filter((p) => p.sheet_status && p.status !== p.sheet_status).length, blank: sheet.filter((p) => !p.sheet_status).length, added: pacs.length - sheet.length}];
    }
  });
  dash.calc('cycles', {
    title: 'Money per election cycle', description: 'Raised and spent by all PACs, added up for each two-year cycle.',
    inputs: ['year_totals'],
    fn: (year_totals) => {
      const by = {};
      for (const r of year_totals) { const c = by[r.cycle] ??= {cycle: r.cycle, raised: 0, spent: 0}; c.raised += +r.raised || 0; c.spent += +r.spent || 0; }
      return Object.values(by).sort((a, b) => a.cycle - b.cycle);
    }
  });
  dash.calc('pacTotals', {
    title: 'Totals per PAC', description: 'Each PAC’s money raised and spent, added up over every cycle.',
    inputs: ['pacs', 'year_totals'],
    fn: (pacs, year_totals) => pacs.map((p) => {
      const ys = year_totals.filter((r) => r.id === p.id), sum = (f) => ys.reduce((t, r) => t + (+r[f] || 0), 0);
      return {id: p.id, name: p.name, raised: sum('raised'), spent: sum('spent')};
    }).sort((a, b) => b.raised - a.raised)
  });
  dash.calc('patternCounts', {
    title: 'PACs by activity pattern', description: 'How many PACs fit each pattern of opening, spending and closing.',
    inputs: ['profiles'],
    fn: (profiles) => ['One-election', 'Dormant', 'Revived after a gap', 'Long-running', 'Steady', 'Closed'].map((pattern) => ({pattern, count: profiles.filter((p) => p.pattern === pattern).length}))
  });
  dash.calc('kindCounts', {
    title: 'Connections by type', description: 'How many shared details were found of each type.',
    inputs: ['links'],
    fn: (links) => { const o = {}; for (const l of links) if (l.generic !== 'yes') o[l.kind] = (o[l.kind] || 0) + 1; return Object.entries(o).map(([kind, count]) => ({kind, count})); }
  });

  /* ---------- helpers ---------- */
  const $ = (s) => [...document.querySelectorAll(s)];
  const val = (id) => document.getElementById(id)?.value || '';
  const el = (tag, cls, ...kids) => { const e = document.createElement(tag); if (cls) e.className = cls; e.append(...kids.filter((k) => k !== null && k !== undefined && k !== '')); return e; };
  const short = (v) => { const n = +v || 0; return n >= 1e9 ? '$' + (n / 1e9).toFixed(2) + 'B' : n >= 999500 ? '$' + (n / 1e6).toFixed(n >= 9.995e7 ? 0 : 1) + 'M' : n >= 1e3 ? '$' + Math.round(n / 1e3) + 'K' : '$' + Math.round(n); };
  const full = (v) => '$' + Math.round(+v || 0).toLocaleString('en-US');
  const cyc = (c) => `${c - 1}–${String(c).slice(2)}`;
  const fmt = d3.utcFormat('%b %-d, %Y');
  const day = (v) => (v ? fmt(new Date(v.slice(0, 10) + 'T00:00:00Z')) : '');
  const mark = (e, source, field, where) => { e.dataset.source = source; e.dataset.field = field; e.dataset.where = Object.entries(where).map(([k, v]) => k + '=' + encodeURIComponent(v)).join('&'); return e; };
  const web = (url, text) => { if (!/^https:\/\//.test(url || '')) return null; const a = el('a', 'lk', text); a.href = url; a.target = '_blank'; a.rel = 'noopener'; return a; };
  const pacLink = (id, name) => { const b = el('button', 'lk', name); b.dataset.pac = id; return b; };
  const pill = (active, text) => el('span', 'pill ' + (active ? 'on' : 'off'), text || (active ? 'Active' : 'Closed'));
  const tr = (cells) => { const r = document.createElement('tr'); r.append(...cells.map((c) => { const d = document.createElement('td'); d.textContent = c; return d; })); return r; };
  const facts = (pairs) => { const d = el('dl'); for (const [k, v] of pairs) if (v) d.append(el('dt', '', k), el('dd', '', v)); return d; };
  const rowsOf = (id) => { const d = dash.data(id); return d.status === 'ok' ? d.data : null; };
  const waiting = (e, ...ids) => {
    const st = ids.map((i) => dash.data(i).status), bad = st.find((s) => s !== 'ok');
    if (!bad) return false;
    if (bad === 'error') e.replaceChildren(el('p', 'dim', 'This part couldn’t load. Reload the page to try again.'));
    else { const s = el('div', 'skel', ...[0, 1, 2, 3].map(() => el('i'))); s.setAttribute('role', 'status'); s.setAttribute('aria-label', 'Loading'); e.replaceChildren(s); }
    return true;
  };

  const S = {tab: 'overview', pac: '', cycle: '', back: 'overview', donors: 'People', tier: '', side: 'in', kind: '', pattern: ''};
  const limit = {}, open = {};
  /* A list of short rows. Tapping one opens its details; 25 show at a time. */
  const list = (box, key, rows, make, {step = 25, empty = 'Nothing matches.', foot = true} = {}) => {
    limit[key] ??= step; open[key] ??= new Set();
    const shown = rows.slice(0, limit[key]);
    box.replaceChildren(...shown.map((r, i) => {
      const m = make(r, i), row = el('div', 'row'), b = el('button', '', el('span', 't', m.title, m.sub ? el('span', 's', m.sub) : null), m.right || el('span'), el('span', 'ch'));
      b.type = 'button';
      if (m.bar) { const f = el('i'); f.style.width = Math.max(.5, 100 * m.bar[0]) + '%'; f.style.background = m.bar[1]; f.style.color = m.bar[1]; b.append(el('span', 'bar', f)); }
      if (m.under) b.append(m.under);
      row.append(b);
      const show = () => { const on = open[key].has(m.id); b.setAttribute('aria-expanded', on); row.querySelector('.more')?.remove(); if (on) row.append(el('div', 'more', ...m.more())); };
      b.onclick = () => { open[key].has(m.id) ? open[key].delete(m.id) : open[key].add(m.id); show(); };
      show();
      return row;
    }));
    if (!rows.length) { box.append(el('p', 'dim', empty)); return; }
    if (foot) {
      const f = el('div', 'foot', `Showing ${shown.length} of ${rows.length}`);
      if (rows.length > shown.length) { const b = el('button', 'btn ghost', `Show ${Math.min(step, rows.length - shown.length)} more`); b.onclick = () => { limit[key] += step; list(box, key, rows, make, {step, empty, foot}); }; f.append(b); }
      box.append(f);
    }
  };

  /* Paired bars, one pair per cycle */
  const pairs = (box, rows, {pick, onPick, label}) => {
    box.replaceChildren(); box.classList.toggle('picked', !!pick);
    if (!rows.length) { box.append(el('p', 'dim', 'No yearly totals are on file for this PAC.')); return; }
    const first = d3.min(rows, (r) => +r.cycle), last = d3.max(rows, (r) => +r.cycle), by = new Map(rows.map((r) => [+r.cycle, r]));
    const all = d3.range(first, last + 2, 2), W = box.clientWidth || 320, H = W < 560 ? 240 : 300, top = 14, bot = 26;
    const max = d3.max(rows, (r) => Math.max(+r.raised || 0, +r.spent || 0)) || 1, y = d3.scaleLinear().domain([0, max]).nice(4).range([H - bot, top]);
    const svg = d3.select(box).append('svg').attr('width', W).attr('height', H).attr('role', 'img').attr('aria-label', label);
    const ticks = y.ticks(4).filter((t) => t > 0), texts = svg.selectAll('text.y').data(ticks).join('text').attr('class', 'y').attr('x', 0).attr('y', (t) => y(t) + 4).text((t) => short(t).replace('.0M', 'M'));
    const L = Math.ceil(d3.max(texts.nodes(), (n) => n.getComputedTextLength()) || 34) + 8;
    const x = d3.scaleBand().domain(all).range([L, W]).paddingInner(.28).paddingOuter(.1);
    if (x.bandwidth() > 64) x.paddingInner(1 - 64 / x.step());
    svg.selectAll('line').data([0, ...ticks]).join('line').attr('x1', L).attr('x2', W).attr('y1', (t) => y(t)).attr('y2', (t) => y(t)).style('stroke', (t) => (t ? 'var(--cds-chart-grid)' : 'var(--cds-chart-axis)'));
    const bw = Math.max(2, x.bandwidth() / 2 - 1), h = (v) => (v > 0 ? Math.max(1.5, y(0) - y(v)) : 0);
    const g = svg.selectAll('g.g').data(all).join('g').attr('class', (c) => 'g' + (String(c) === String(pick) ? ' pick' : ''));
    g.append('rect').attr('x', (c) => x(c) - x.step() * .14).attr('width', x.step()).attr('y', top).attr('height', H - top - bot).style('fill', 'transparent');
    for (const [k, cls, off, col] of [['raised', 'bi', 0, 'var(--in)'], ['spent', 'bo', bw + 2, 'var(--out)']])
      g.append('rect').attr('class', cls).attr('x', (c) => x(c) + off).attr('width', bw).attr('rx', Math.min(3, bw / 2)).attr('height', (c) => h(+by.get(c)?.[k] || 0)).attr('y', (c) => y(0) - h(+by.get(c)?.[k] || 0)).style('fill', col);
    const every = Math.ceil(38 / x.step());
    svg.selectAll('text.x').data(all.filter((c, i) => (all.length - 1 - i) % every === 0)).join('text').attr('class', 'x').attr('x', (c) => Math.min(x(c) + x.bandwidth() / 2, W - 15)).attr('y', H - 7).attr('text-anchor', 'middle').text((c) => c);
    const tip = el('div', 'tip'); tip.hidden = true; box.append(tip);
    const at = (e) => { const [px] = d3.pointer(e, svg.node()); const c = d3.least(all, (q) => Math.abs(x(q) + x.bandwidth() / 2 - px)); g.classed('hot', (q) => q === c); const r = by.get(c) || {};
      tip.replaceChildren(el('b', '', cyc(c)), el('span', 'cin', full(r.raised) + ' in'), el('br'), el('span', 'cout', full(r.spent) + ' out')); tip.hidden = false;
      tip.style.left = Math.max(0, Math.min(W - tip.offsetWidth, x(c) + x.bandwidth() / 2 - tip.offsetWidth / 2)) + 'px'; tip.style.top = Math.max(0, Math.min(y(+r.raised || 0), y(+r.spent || 0)) - tip.offsetHeight - 10) + 'px'; return c; };
    svg.on('pointermove pointerdown', at).on('pointerleave', () => { tip.hidden = true; g.classed('hot', false); }).on('click', (e) => { const c = at(e); if (onPick && by.has(c)) onPick(String(c)); });
  };

  /* ---------- header and headline numbers ---------- */
  const fact = (name, field, f = String) => dash.draw(name, (e) => { const r = rowsOf('facts'); e.textContent = r ? f(r[0][field]) : '—'; });
  fact('k-total', 'total'); fact('f-amt', 'adelson', short); fact('f-cents', 'adelsonCents'); fact('k-raised', 'raised', short); fact('k-spent', 'spent', short); fact('k-ads', 'ads', short);
  fact('k-active', 'active'); fact('k-closed', 'closed'); fact('s-listed', 'sheet'); fact('s-diff', 'differs'); fact('s-added', 'added'); fact('s-blank', 'blank');

  dash.draw('hits', (box) => {
    const s = val('q').trim().toLowerCase(), pacs = rowsOf('pacs'); box.replaceChildren();
    if (!s || !pacs) return;
    const prof = new Map((rowsOf('profiles') || []).map((p) => [p.id, p]));
    const m = pacs.filter((p) => (p.name + ' ' + p.id + ' ' + (prof.get(p.id)?.fec_name || '')).toLowerCase().includes(s));
    box.append(...m.slice(0, 7).map((p) => { const b = el('button', '', el('span', '', p.name), pill(p.status === 'Active')); b.dataset.pac = p.id; return b; }));
    if (!m.length) box.append(el('p', 'dim', 'No PAC on this page matches. Try “Not on the list”.'));
  });

  /* ---------- overview ---------- */
  dash.draw('main-chart', (box) => { if (!waiting(box, 'cycles')) pairs(box, rowsOf('cycles'), {label: 'Money raised and spent by all PACs in each two-year election cycle'}); });
  dash.draw('jump', (e) => {
    const r = rowsOf('cycles'), a = r?.find((c) => +c.cycle === 2018), b = r?.find((c) => +c.cycle === 2020);
    e.textContent = a && b ? `Money in jumped from ${short(a.raised)} in ${cyc(2018)} to ${short(b.raised)} in ${cyc(2020)}.` : '';
  });
  dash.draw('all-rows', (b) => b.replaceChildren(...[...(rowsOf('cycles') || [])].reverse().map((y) => tr([cyc(+y.cycle), full(y.raised), full(y.spent)]))));
  dash.draw('donors', (box) => {
    if (waiting(box, 'top_donors', 'pacs')) return;
    const names = new Map(rowsOf('pacs').map((p) => [p.id, p.name])), rows = rowsOf('top_donors').filter((r) => r.group === S.donors), max = +rows[0]?.amount || 1;
    list(box, 'donors-' + S.donors, rows.slice(0, 10), (r) => ({
      id: r.donor, title: r.donor, sub: `${r.pac_count} PAC${+r.pac_count > 1 ? 's' : ''}, ${r.first}–${r.last}`,
      right: mark(el('span', 'v num cin', short(r.amount)), 'top_donors', 'amount', {donor: r.donor}), bar: [r.amount / max, 'var(--in)'],
      more: () => [el('div', '', ...JSON.parse(r.pacs).map(([id, v]) => el('div', 'foot', pacLink(id, names.get(id) || id), el('span', 'num cin', full(v)))))]
    }), {foot: false});
  });
  const pacMore = (p, pr) => [
    facts([['FEC says', p.fec_status], ['Opened', day(p.opened)], ['Closed', day(p.closed_through)], ['Type', (p.committee_type || '').split(' - ')[0]], ['Treasurer', pr?.treasurer], ['Address', pr?.address], ['Parent group', pr?.connected_org], ['Candidate money', pr ? (pr.area_detail || 'None found') : ''], ['Biggest races', pr?.top_races]]),
    el('div', 'links', Object.assign(el('button', 'btn', 'See donors and payments'), {onclick: () => openPac(p.id)}), Object.assign(web(p.fec_url, 'FEC page') || el('span'), {className: 'btn ghost'}))];
  const adsOnly = (id) => id.startsWith('C9');
  const raisedCell = (id, v) => (v || !(adsOnly(id) || v === 0) ? mark(el('span', 'v num cin', short(v)), 'pacTotals', 'raised', {id}) : el('span', 's', 'Not reported'));
  const activeText = (id, q) => (isDormant(q) ? (adsOnly(id) ? 'Active, no recent ads reported' : 'Active, but dormant') : 'Active');
  const isDormant = (pr) => pr?.pattern === 'Dormant';
  dash.draw('bigpacs', (box) => {
    if (waiting(box, 'pacTotals', 'pacs')) return;
    const P = new Map(rowsOf('pacs').map((p) => [p.id, p])), pr = new Map((rowsOf('profiles') || []).map((p) => [p.id, p])), rows = rowsOf('pacTotals'), max = rows[0]?.raised || 1;
    list(box, 'big', rows.slice(0, 11), (r) => ({id: r.id, title: r.name, sub: el('span', '', pill(P.get(r.id).status === 'Active')), right: mark(el('span', 'v num cin', short(r.raised)), 'pacTotals', 'raised', {id: r.id}), bar: [r.raised / max, 'var(--in)'], more: () => pacMore(P.get(r.id), pr.get(r.id))}), {foot: false});
  });

  /* ---------- all PACs ---------- */
  const ST = {AL: 'Alabama', AZ: 'Arizona', CA: 'California', FL: 'Florida', IL: 'Illinois', MN: 'Minnesota', NJ: 'New Jersey', NY: 'New York', OH: 'Ohio', PA: 'Pennsylvania', SC: 'South Carolina'};
  dash.draw('area-opts', (s) => {
    const keep = s.value, p = rowsOf('profiles') || [], n = d3.rollup(p, (v) => v.length, (r) => r.area);
    s.replaceChildren(new Option('Money spent anywhere', ''), ...[...n].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([a, c]) => new Option(`${ST[a] ? 'Mostly ' + ST[a] : a === 'National' ? 'Many states' : ST[a] || a} (${c})`, a)));
    s.value = keep;
  });
  dash.draw('paclist', (box) => {
    if (waiting(box, 'pacTotals', 'pacs', 'profiles')) return;
    const T = new Map(rowsOf('pacTotals').map((r) => [r.id, r])), pr = new Map(rowsOf('profiles').map((p) => [p.id, p])), s = val('pq').trim().toLowerCase(), st = val('pst'), ar = val('par'), so = val('pso');
    const rows = rowsOf('pacs').filter((p) => { const q = pr.get(p.id) || {}; return (!st || (st === 'Dormant' ? isDormant(q) : p.status === st)) && (!ar || q.area === ar) && (!s || [p.name, p.id, q.fec_name, q.treasurer, q.custodian, q.address, q.connected_org].join(' ').toLowerCase().includes(s)); });
    const by = {raised: (a, b) => T.get(b.id).raised - T.get(a.id).raised, name: (a, b) => a.name.localeCompare(b.name), new: (a, b) => (b.opened || '').localeCompare(a.opened || ''), old: (a, b) => (a.opened || '9').localeCompare(b.opened || '9'), closed: (a, b) => (b.closed_through || '').localeCompare(a.closed_through || '')};
    rows.sort(by[so] || by.raised);
    list(box, 'paclist', rows, (p) => { const q = pr.get(p.id), on = p.status === 'Active', y = (v) => (v || '').slice(0, 4);
      return {id: p.id, title: p.name, sub: el('span', '', pill(on, on ? activeText(p.id, q) : 'Closed ' + day(p.closed_through)), y(p.opened) ? ` · opened ${y(p.opened)}` : ''), right: raisedCell(p.id, T.get(p.id).raised), more: () => pacMore(p, q)}; });
  });

  /* ---------- connections ---------- */
  const KIND = {
    'Money between PACs on your list': ['Money between PACs', 'One PAC here gave money to another PAC here. Largest first.'],
    'Same treasurer': ['Same treasurer', 'The same person signs the reports for more than one PAC.'],
    'Same records custodian': ['Same record keeper', 'The same person keeps the books for more than one PAC.'],
    'Same mailing address': ['Same address', 'More than one PAC gets its mail at the same place.'],
    'Launched together': ['Opened together', 'These PACs registered within 45 days of each other.'],
    'Closed together': ['Closed together', 'These PACs shut down within 45 days of each other.'],
    'Shared donor': ['Same donors', 'The same donor name from the same state gave to two or more of these PACs since 2019.'],
    'Shared vendor': ['Same companies hired', 'More than one PAC paid the same firm, such as a media buyer or a printer.']};
  const ORDER = Object.keys(KIND);
  dash.draw('kinds', (box) => {
    const k = rowsOf('kindCounts') || [], n = new Map(k.map((r) => [r.kind, r.count]));
    box.replaceChildren(...ORDER.filter((o) => n.has(o)).map((o) => { const b = el('button', '', `${KIND[o][0]} (${n.get(o)})`); b.setAttribute('aria-pressed', (S.kind || ORDER[0]) === o); b.onclick = () => { S.kind = o; for (const d of ['kinds', 'conns', 'kind-note']) dash.draw(d); }; return b; }));
  });
  dash.draw('kind-note', (e) => { e.textContent = KIND[S.kind || ORDER[0]][1]; });
  const conn = (l, names, showKind) => {
    const ids = l.ids.split(' '), money = l.kind === ORDER[0], date = /together/.test(l.kind);
    const [a, z] = date ? l.value.split(' to ') : [];
    return {id: l.key, title: money ? `${names.get(ids[0])} gave to ${names.get(ids[1])}` : date ? (a === z ? day(a) : `${day(a)} to ${day(z)}`) : l.value,
      sub: (showKind ? KIND[l.kind][0] + (money ? '' : ' · ') : '') + (money ? '' : `${ids.length} PACs`), right: +l.amount ? mark(el('span', 'v num ' + (l.kind === 'Shared vendor' ? 'cout' : 'cin'), short(l.amount)), 'links', 'amount', {key: l.key}) : null,
      more: () => [el('div', 'links', ...ids.map((i) => { const b = pacLink(i, names.get(i) || i); b.style.marginRight = '14px'; return b; }))]};
  };
  const names = () => new Map((rowsOf('pacs') || []).map((p) => [p.id, p.name]));
  dash.draw('conns', (box) => {
    if (waiting(box, 'links', 'pacs')) return;
    const k = S.kind || ORDER[0], s = val('cq').trim().toLowerCase(), nm = names();
    const rows = rowsOf('links').filter((l) => l.generic !== 'yes' && (s || l.kind === k) && (!s || (l.value + ' ' + l.pacs).toLowerCase().includes(s)))
      .sort((a, b) => ORDER.indexOf(a.kind) - ORDER.indexOf(b.kind) || (/together/.test(a.kind) ? b.value.localeCompare(a.value) : 0) || (k === ORDER[0] ? 0 : b.pac_count - a.pac_count) || b.amount - a.amount);
    list(box, 'conns-' + k + s, rows, (l) => conn(l, nm, !!s), {empty: 'No connection matches that search.'});
  });

  /* ---------- timeline ---------- */
  dash.draw('opened', (box) => {
    if (waiting(box, 'pacs')) return;
    box.replaceChildren();
    const rows = rowsOf('pacs').map((p) => ({...p, y: +(p.opened || p.registered || '').slice(0, 4)})).filter((p) => p.y).sort((a, b) => a.y - b.y || a.status.localeCompare(b.status)), k = {};
    rows.forEach((p) => { p.k = k[p.y] = (k[p.y] ?? -1) + 1; });
    const W = box.clientWidth || 320, a = d3.min(rows, (p) => p.y), z = d3.max(rows, (p) => p.y), step = W / (z - a + 1), h = Math.max(9, Math.min(16, step)), H = (d3.max(rows, (p) => p.k) + 1) * (h + 2) + 34, x = (y) => (y - a) * step;
    const svg = d3.select(box).append('svg').attr('width', W).attr('height', H).attr('role', 'img').attr('aria-label', 'PACs by the year they opened, colored by whether they are still active');
    svg.append('line').attr('x1', 0).attr('x2', W).attr('y1', H - 24).attr('y2', H - 24).style('stroke', 'var(--cds-chart-axis)');
    svg.selectAll('rect').data(rows).join('rect').attr('x', (p) => x(p.y) + 1).attr('width', Math.max(3, step - 2)).attr('height', h).attr('rx', 2).attr('y', (p) => H - 26 - (p.k + 1) * (h + 2)).style('fill', (p) => (p.status === 'Active' ? 'var(--on)' : 'var(--off)'));
    svg.selectAll('text').data(d3.range(1980, z + 1, 10)).join('text').attr('x', (t) => Math.max(14, x(t) + step / 2)).attr('y', H - 7).attr('text-anchor', 'middle').text((t) => t);
    const tip = el('div', 'tip'); tip.hidden = true; box.append(tip);
    svg.on('pointermove pointerdown', (e) => { const [px, py] = d3.pointer(e, svg.node()), cy = (p) => H - 26 - (p.k + .5) * (h + 2), p = d3.least(rows, (q) => Math.hypot(x(q.y) + step / 2 - px, cy(q) - py));
      svg.selectAll('rect').style('filter', (q) => (q === p ? 'drop-shadow(0 0 6px ' + (p.status === 'Active' ? 'var(--on)' : 'var(--off)') + ')' : null));
      tip.replaceChildren(el('b', '', p.name), `Opened ${day(p.opened) || p.y}`, el('br'), p.status === 'Active' ? 'Active today' : p.closed_through ? 'Closed ' + day(p.closed_through) : 'Closed'); tip.hidden = false;
      tip.style.left = Math.max(0, Math.min(W - tip.offsetWidth, x(p.y) - tip.offsetWidth / 2)) + 'px'; tip.style.top = Math.max(0, cy(p) - tip.offsetHeight - 14) + 'px';
    }).on('pointerleave', () => { tip.hidden = true; svg.selectAll('rect').style('filter', null); });
  });
  const PAT = {'One-election': ['One election only', 'Opened, spent money for one or two cycles, then closed.'], Dormant: ['Dormant', 'Still open, with almost no spending since 2023.'], 'Revived after a gap': ['Came back', 'Went quiet for at least one cycle, then started again.'], 'Long-running': ['Long-running', 'Active for 20 years or more.'], Steady: ['Steady', 'Active every cycle since it opened, for under 20 years.'], Closed: ['Closed', 'Ran for longer than two cycles, then closed.']};
  dash.draw('patterns', (box) => {
    if (waiting(box, 'patternCounts')) return;
    box.replaceChildren(...rowsOf('patternCounts').map((r) => { const b = el('button', '', mark(el('span', 'n', String(r.count)), 'patternCounts', 'count', {pattern: r.pattern}), PAT[r.pattern][0], el('small', '', PAT[r.pattern][1])); b.setAttribute('aria-pressed', S.pattern === r.pattern); b.onclick = () => { S.pattern = S.pattern === r.pattern ? '' : r.pattern; dash.draw('patterns'); dash.draw('heat'); }; return b; }));
  });
  const CY = d3.range(1980, 2028, 2);
  dash.draw('hxaxis', (box) => box.replaceChildren(...CY.map((c) => el('span', '', c % 10 === 0 ? String(c) : ''))));
  dash.draw('heat', (box) => {
    if (waiting(box, 'year_totals', 'profiles', 'pacs')) return;
    const P = new Map(rowsOf('pacs').map((p) => [p.id, p])), Y = d3.group(rowsOf('year_totals'), (r) => r.id);
    const rows = rowsOf('profiles').filter((p) => !S.pattern || p.pattern === S.pattern).map((p) => ({...p, m: new Map((Y.get(p.id) || []).map((r) => [+r.cycle, +r.spent || 0]))})).sort((a, b) => (a.registered || '9').localeCompare(b.registered || '9'));
    const a = d3.scaleLog().domain([3e3, 2e7]).range([.18, 1]).clamp(true);
    list(box, 'heat-' + S.pattern, rows, (p) => { const hx = el('span', 'hx', ...CY.map((c) => { const i = el('i'), v = p.m.get(c) || 0; if (v > 0) { i.style.background = 'var(--out)'; i.style.opacity = a(v); } return i; }));
      return {id: p.id, title: p.name, right: pill(P.get(p.id)?.status === 'Active'), under: hx, more: () => { const ys = [...p.m].filter(([, v]) => v > 0); return [facts([['Pattern', PAT[p.pattern]?.[0]], ['Spent the most', ys.length ? (([c, v]) => `${full(v)} in ${cyc(c)}`)(d3.greatest(ys, (q) => q[1])) : 'Nothing reported']]), el('div', 'links', Object.assign(el('button', 'btn', 'See donors and payments'), {onclick: () => openPac(p.id)}))]; }}; });
  });

  /* ---------- not on the list, sheet check ---------- */
  dash.draw('missing-rows', (box) => {
    if (waiting(box, 'related')) return;
    const rows = rowsOf('related').filter((r) => !S.tier || r.tier_rank === S.tier).sort((a, b) => a.tier_rank - b.tier_rank || (b.status === 'Active') - (a.status === 'Active') || a.name.localeCompare(b.name));
    list(box, 'missing-' + S.tier, rows, (r) => ({id: r.id, title: r.name, sub: r.why, right: pill(r.status === 'Active'), more: () => [facts([['Opened', day(r.opened)], ['Type', (r.type || '').split(' - ')[0]], ['State', r.state], ['FEC ID', r.id]]), web(r.fec_url, 'FEC page')]}));
  });
  dash.draw('sheet-rows', (box) => {
    if (waiting(box, 'pacs')) return;
    const say = (s) => (s === 'Terminated' ? 'closed' : s ? s.toLowerCase() : 'blank');
    const rows = rowsOf('pacs').filter((p) => !p.added && p.status !== p.sheet_status).sort((a, b) => a.status === b.status ? (b.closed_through || '').localeCompare(a.closed_through || '') : a.status === 'Active' ? 1 : -1);
    list(box, 'sheet', rows, (p) => ({id: p.id, title: p.name, sub: `Spreadsheet: ${say(p.sheet_status)}`, right: pill(p.status === 'Active', 'FEC: ' + say(p.status)), more: () => [facts([['Opened', day(p.opened)], ['Closed', day(p.closed_through)]]), el('div', 'links', pacLink(p.id, 'See donors and payments'), web(p.fec_url, 'FEC page'))]}), {foot: false});
  });

  /* ---------- one PAC ---------- */
  const mine = (id) => { const r = rowsOf(id); return r ? r.filter((x) => x.id === S.pac) : null; };
  const years = () => (mine('year_totals') || []).sort((a, b) => a.cycle - b.cycle);
  const inCycle = (r) => !S.cycle || String(r.cycle) === S.cycle;
  const PD = ['p-head', 'p-kpis', 'p-cycles', 'p-chart', 'p-rows', 'p-foot', 'p-cover', 'p-money', 'p-via', 'p-conns'];
  dash.draw('p-head', (box) => {
    const p = (mine('pacs') || [])[0], q = (mine('profiles') || [])[0]; box.replaceChildren(); if (!p) return;
    const h = el('h2', '', p.name); h.style.fontSize = 'clamp(24px,4vw,34px)';
    const d = el('details', 'fold', el('summary', '', 'Who runs it and where it spends')); d.style.marginTop = '14px';
    d.append(facts([['FEC says', p.fec_status], ['Type', (p.committee_type || '').split(' - ')[0]], ['Treasurer', q?.treasurer], ['Keeps the records', q?.custodian], ['Address', q?.address], ['Parent group', q?.connected_org], ['Candidate money', q?.area_detail], ['Biggest races', q?.top_races], ['Pattern', PAT[q?.pattern]?.join(': ')], ['FEC ID', p.id]]));
    const l = web(p.fec_url, 'FEC page'); if (l) d.append(l);
    box.append(h, el('p', 'dim', pill(p.status === 'Active', p.status === 'Active' ? activeText(p.id, q) : ''), ` · Opened ${day(p.opened) || 'date not on file'}`, p.closed_through ? ` · Closed ${day(p.closed_through)}` : ''), d);
  });
  dash.draw('p-kpis', (box) => {
    if (waiting(box, 'year_totals')) return;
    const y = years().filter(inCycle), sum = (f) => d3.sum(y, (r) => +r[f] || 0), when = S.cycle ? `in ${cyc(+S.cycle)}` : 'in all years';
    if (!years().length) { box.replaceChildren(el('p', 'clue none', adsOnly(S.pac) ? 'This group isn’t registered as a PAC, so it doesn’t have to tell the FEC what it raises or who gave. It only reports ads it buys, and the FEC has none on file for it.' : 'The FEC has no financial reports on file for this PAC.')); return; }
    if (adsOnly(S.pac)) { box.replaceChildren(el('div', 'kpi', el('span', 'n cout', short(sum('ads'))), el('span', 'l', 'spent on ads ' + when)), el('p', 'clue wide', 'This group isn’t registered as a PAC, so it doesn’t have to tell the FEC what it raises or who gave. It only reports ads it buys.')); return; }
    const k = (n, l, c) => el('div', 'kpi', el('span', 'n ' + c, n), el('span', 'l', l));
    box.replaceChildren(k(short(sum('raised')), 'raised ' + when, 'cin'), k(short(sum('spent')), 'spent ' + when, 'cout'), k(short(sum('ads')), 'of that on ads for or against candidates', 'cout'), k(y.length ? short(y[y.length - 1].cash_end) : '$0', S.cycle ? 'left at the end of the cycle' : 'left at last report', ''));
  });
  dash.draw('p-cycles', (s) => { s.replaceChildren(new Option('All years', ''), ...years().reverse().map((y) => new Option(cyc(+y.cycle), y.cycle))); s.value = S.cycle; });
  dash.draw('p-chart', (box) => { if (!waiting(box, 'year_totals')) pairs(box, years(), {pick: S.cycle, onPick: (c) => { S.cycle = S.cycle === c ? '' : c; redraw(PD); }, label: 'Money raised and spent by this PAC in each two-year election cycle'}); });
  dash.draw('p-rows', (b) => b.replaceChildren(...years().reverse().map((y) => tr([cyc(+y.cycle), full(y.raised), full(y.spent), full(y.ads)]))));
  dash.draw('p-foot', (b) => { const y = years(), s = (f) => full(d3.sum(y, (r) => +r[f] || 0)); b.replaceChildren(tr(['All years', s('raised'), s('spent'), s('ads')])); });
  const moneyRows = () => {
    const inn = S.side === 'in', src = mine(inn ? 'money_in' : 'money_out'); if (!src) return null;
    const s = val('mq').trim().toLowerCase(), g = new Map();
    for (const r of src) { if (!inCycle(r)) continue; const n = inn ? r.donor : r.recipient, k = n.toUpperCase() + '|' + r.kind + '|' + (inn ? (r.place || '').slice(-2) : ''); const e = g.get(k) || g.set(k, {k, name: n, kind: r.kind, amount: 0, rows: []}).get(k); e.amount += +r.amount; e.rows.push(r); }
    return [...g.values()].filter((e) => !s || (e.name + ' ' + e.kind + ' ' + e.rows.map((r) => [r.place, r.job, r.via, r.purpose].join(' ')).join(' ')).toLowerCase().includes(s)).sort((a, b) => b.amount - a.amount);
  };
  dash.draw('p-cover', (e) => {
    const r = moneyRows(); if (!r) { e.textContent = ''; return; }
    const tot = d3.sum(years().filter(inCycle), (y) => +y[S.side === 'in' ? 'raised' : 'spent'] || 0), got = d3.sum(r, (x) => x.amount), w = S.cycle ? cyc(+S.cycle) : 'all years';
    e.textContent = !r.length ? '' : `${val('mq') ? 'These matches' : 'The names below'} add up to ${full(got)}` + (tot >= got ? `, out of ${full(tot)} ${S.side === 'in' ? 'raised' : 'spent'} in ${w}.` + (got < tot / 2 ? ` The rest is spread across ${S.side === 'in' ? 'donors' : 'payments'} too small to make these lists.` : '') : S.side === 'out' ? '. That is more than the reported total because some ad buys appear twice: once as a prepayment to a company and once as the ad itself.' : '.');
  });
  dash.draw('p-money', (box) => {
    const inn = S.side === 'in'; if (waiting(box, inn ? 'money_in' : 'money_out')) return;
    const rows = moneyRows(), max = rows[0]?.amount || 1, col = inn ? 'var(--in)' : 'var(--out)';
    list(box, ['m', S.pac, S.side, S.cycle, val('mq')].join('|'), rows, (e) => {
      const big = d3.greatest(e.rows, (r) => +r.amount), cs = e.rows.map((r) => cyc(+r.cycle)).sort(), when = cs.length > 3 ? `${cs[0]} to ${cs[cs.length - 1]}` : cs.join(', ');
      return {id: e.k, title: e.name, sub: [inn ? big.place : e.kind, inn && big.via ? 'through ' + big.via : '', when].filter(Boolean).join(' · '), right: el('span', 'v num ' + (inn ? 'cin' : 'cout'), full(e.amount)), bar: [e.amount / max, col],
        more: () => [facts(inn ? [['Donor type', e.kind], ['Job', big.job]] : [['What for', big.purpose]]),
          el('div', '', ...e.rows.sort((a, b) => b.cycle - a.cycle).map((r) => { const n = +(inn ? r.gifts : r.payments); return el('div', 'foot', el('span', '', `${cyc(+r.cycle)} · ${full(r.amount)} · ${n} ${inn ? 'gift' : 'payment'}${n > 1 ? 's' : ''}`), web(r.filing, 'FEC filing')); }))]};
    }, {empty: inn ? 'No donors listed. Groups that only report ad spending don’t report donors here.' : 'No payments listed.'});
  });
  dash.draw('p-via', (box) => {
    const y = years().filter((r) => inCycle(r) && r.platforms).reverse();
    box.replaceChildren(...(y.length ? y.map((r) => { const a = web(`https://www.fec.gov/data/receipts/individual-contributions/?committee_id=${encodeURIComponent(S.pac)}&two_year_transaction_period=${encodeURIComponent(r.cycle)}`, `${cyc(+r.cycle)}: ${r.platforms}`); a.className = 'btn ghost'; return a; }) : [el('p', 'dim', 'None found among this PAC’s largest donors.')]));
  });
  dash.draw('p-conns', (box) => {
    if (waiting(box, 'links', 'pacs')) return;
    const nm = names(), rows = rowsOf('links').filter((l) => l.generic !== 'yes' && l.ids.split(' ').includes(S.pac)).sort((a, b) => ORDER.indexOf(a.kind) - ORDER.indexOf(b.kind) || b.pac_count - a.pac_count || b.amount - a.amount);
    list(box, 'pc-' + S.pac, rows, (l) => conn(l, nm, true), {step: 8, empty: 'None found.'});
  });

  /* ---------- moving around ---------- */
  const redraw = (a) => a.forEach((n) => dash.draw(n));
  const show = (tab) => {
    if (tab !== 'pac') S.back = tab;
    S.tab = tab;
    $('#pt .tab').forEach((s) => { s.hidden = s.id !== tab; });
    $('#pt [data-tab]').forEach((b) => {
      const sel = b.dataset.tab === (tab === 'pac' ? 'pacs' : tab), w = b.parentElement;
      b.setAttribute('aria-selected', sel); b.tabIndex = sel ? 0 : -1;
      if (sel) w.scrollLeft = b.offsetLeft - (w.clientWidth - b.offsetWidth) / 2;
    });
    $('#hero').forEach((h) => h.classList.toggle('mini', tab !== 'overview'));
    dash.setLink(tab === 'pac' ? 'pac-' + S.pac : tab);
  };
  const press = (k, v) => $(`#pt [data-seg="${k}"]`).forEach((x) => x.setAttribute('aria-pressed', x.dataset.val === v));
  const side = (v) => { S.side = v; press('side', v); $('#side-in').forEach((e) => { e.hidden = v !== 'in'; }); $('#side-out').forEach((e) => { e.hidden = v !== 'out'; }); };
  const toTop = (id) => { const go = () => document.getElementById(id)?.scrollIntoView({block: 'start'}); go(); requestAnimationFrame(() => requestAnimationFrame(go)); };
  const openPac = (id) => {
    S.pac = id; S.cycle = ''; side('in'); $('#q, #mq').forEach((i) => { i.value = ''; });
    show('pac'); redraw(['hits', ...PD]); toTop('pac');
  };
  $('#pt').forEach((root) => root.addEventListener('click', (e) => {
    const p = e.target.closest('[data-pac]'), t = e.target.closest('[data-tab]'), s = e.target.closest('[data-seg]');
    if (p) openPac(p.dataset.pac);
    else if (t) { const low = $('#hero')[0].getBoundingClientRect().bottom < $('#pt .tabs')[0].getBoundingClientRect().top - 1; $('#q').forEach((i) => { i.value = ''; }); dash.draw('hits'); show(t.dataset.tab); if (low) toTop(t.dataset.tab); }
    else if (e.target.closest('[data-back]')) { show(S.back); toTop(S.back); }
    else if (s) {
      const {seg: k, val: v} = s.dataset;
      if (k === 'side') { side(v); $('#mq').forEach((i) => { i.value = ''; }); redraw(['p-cover', 'p-money']); } else { S[k] = v; press(k, v); dash.draw(k === 'donors' ? 'donors' : 'missing-rows'); }
    }
  }));
  const on = (sel, ev, fn) => $(sel).forEach((e) => e.addEventListener(ev, fn));
  on('#pt [role=tablist]', 'keydown', (e) => {
    const t = $('#pt [data-tab]'), i = t.indexOf(e.target), n = {ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: t.length - 1}[e.key];
    if (i < 0 || n === undefined) return;
    e.preventDefault(); const b = t[(n + t.length) % t.length]; b.focus(); b.click();
  });
  on('#search', 'keydown', (e) => {
    const h = [...$('#q'), ...$('#pt .hits [data-pac]')], i = h.indexOf(e.target), n = {ArrowDown: i + 1, ArrowUp: i - 1}[e.key];
    if (n !== undefined && h[n]) { e.preventDefault(); h[n].focus(); }
  });
  on('#q', 'input', () => dash.draw('hits'));
  on('#q', 'keydown', (e) => { if (e.key === 'Enter') $('#pt .hits [data-pac]')[0]?.click(); if (e.key === 'Escape') { e.target.value = ''; dash.draw('hits'); } });
  on('#pq', 'input', () => dash.draw('paclist')); on('#pst, #par, #pso', 'change', () => dash.draw('paclist'));
  on('#cq', 'input', () => dash.draw('conns'));
  on('#mq', 'input', () => redraw(['p-cover', 'p-money']));
  on('#py', 'change', (e) => { S.cycle = e.target.value; redraw(PD); });
  const go = () => { const h = location.hash.slice(1); if (/^pac-C\d+$/.test(h)) openPac(h.slice(4)); else if ($('#pt [data-tab]').some((b) => b.dataset.tab === h)) show(h); };
  go();
  window.addEventListener('beforeprint', () => $('#pt .tab').forEach((s) => { if (s.id !== 'pac') s.hidden = false; }));
  window.addEventListener('afterprint', () => show(S.tab));
}
