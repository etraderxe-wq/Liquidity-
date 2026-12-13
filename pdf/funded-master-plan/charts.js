// EMULLAX educational chart engine — deterministic candles + ICT annotations (SVG)
(function () {
  const COL = { bull: '#93F9FF', bear: '#1F4590', bearS: '#57A1EF', cy: '#93F9FF', lb: '#57A1EF', bl: '#3977D5', tx: '#FCFCFC', sv: '#B8C4D6' };
  function rng(seed) { let s = seed % 2147483647; if (s <= 0) s += 2147483646; return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }

  function gen(cfg) {
    const r = rng(cfg.seed || 11), wp = cfg.wp, n = wp[wp.length - 1][0] + 1, noise = cfg.noise ?? 1.6, w = cfg.wick ?? 0.9;
    const tgt = new Array(n), isWp = {};
    for (let k = 0; k < wp.length - 1; k++) {
      const [ia, pa] = wp[k], [ib, pb] = wp[k + 1];
      for (let i = ia; i <= ib; i++) tgt[i] = pa + (pb - pa) * (i - ia) / (ib - ia);
    }
    wp.forEach(([i]) => (isWp[i] = 1));
    const C = [];
    for (let i = 0; i < n; i++) {
      const c = tgt[i] + (isWp[i] ? 0 : (r() - 0.5) * noise);
      const o = i === 0 ? c - 1.2 : C[i - 1].c;
      let h = Math.max(o, c) + r() * w + 0.2, l = Math.min(o, c) - r() * w - 0.2;
      C.push({ o, h, l, c });
    }
    Object.entries(cfg.mod || {}).forEach(([i, m]) => {
      const k = C[+i]; Object.assign(k, m);
      k.h = Math.max(k.h, k.o, k.c); k.l = Math.min(k.l, k.o, k.c);
      if (C[+i + 1] && m.c !== undefined) C[+i + 1].o = k.c;
    });
    return C;
  }

  function fvg(C, i) {
    const a = C[i - 1], b = C[i + 1];
    if (b.l > a.h) return { lo: a.h, hi: b.l, dir: 1 };
    if (b.h < a.l) return { lo: b.h, hi: a.l, dir: -1 };
    return { lo: a.h, hi: b.l, dir: 0 };
  }

  function render(svg, cfg) {
    const C = gen(cfg), n = C.length, W = 1000, H = cfg.h || 470;
    const pl = 14, pr = cfg.pr ?? 150, pt = 34, pb = 26;
    const R = (v) => {
      if (typeof v === 'number') return v;
      if (typeof v === 'string') { const [, i, k] = v.split(':'); const z = fvg(C, +i); return k === 'ce' ? (z.lo + z.hi) / 2 : z[k]; }
      return C[v[0]][v[1]] + (v[2] || 0);
    };
    let mn = Math.min(...C.map((c) => c.l)), mx = Math.max(...C.map((c) => c.h));
    (cfg.ann || []).forEach((a) => ['p', 'p1', 'p2', 'sl', 'tp'].forEach((k) => { if (a[k] !== undefined) { const v = R(a[k]); mn = Math.min(mn, v); mx = Math.max(mx, v); } }));
    const pad = (mx - mn) * 0.08; mn -= pad; mx += pad;
    const cw = (W - pl - pr) / n, X = (i) => pl + (i + 0.5) * cw, Y = (p) => pt + (mx - p) / (mx - mn) * (H - pt - pb);
    let s = '';
    // grid
    for (let g = 0; g <= 6; g++) { const y = pt + g * (H - pt - pb) / 6; s += `<line x1="${pl}" x2="${W - pr + 40}" y1="${y}" y2="${y}" stroke="rgba(147,249,255,.06)"/>`; }
    const lbl = (x, y, t, col = COL.cy, anchor = 'start', size = 15) => `<text x="${x}" y="${y}" fill="${col}" font-family="Michroma" font-size="${size}" text-anchor="${anchor}" dominant-baseline="middle">${t}</text>`;
    const back = [], front = [];
    (cfg.ann || []).forEach((a) => {
      const col = a.col || COL.cy;
      if (a.t === 'sh') { const x1 = X(a.i1) - cw / 2, x2 = X(a.i2) + cw / 2; back.push(`<rect x="${x1}" y="${pt - 6}" width="${x2 - x1}" height="${H - pt - pb + 6}" fill="${a.fill || 'rgba(87,161,239,.08)'}" stroke="rgba(147,249,255,.18)" stroke-dasharray="4 5"/>` + lbl((x1 + x2) / 2, pt + 10, a.label, a.col || COL.sv, 'middle', 13)); }
      if (a.t === 'vl') back.push(`<line x1="${X(a.i) - cw / 2}" x2="${X(a.i) - cw / 2}" y1="${pt - 8}" y2="${H - pb}" stroke="rgba(252,252,252,.25)" stroke-dasharray="3 6"/>` + (a.label ? lbl(X(a.i) - cw / 2 + 6, pt + 4, a.label, COL.sv, 'start', 12) : ''));
      if (a.t === 'zone' || a.t === 'fvg' || a.t === 'box') {
        let p1, p2, i1, i2 = a.i2 ?? n - 1;
        if (a.t === 'zone') { p1 = R(a.p1); p2 = R(a.p2); i1 = a.i1; }
        if (a.t === 'fvg') { const z = fvg(C, a.i); p1 = z.lo; p2 = z.hi; i1 = a.i - 1; }
        if (a.t === 'box') { const k = C[a.i]; const parts = { full: [k.l, k.h], body: [Math.min(k.o, k.c), Math.max(k.o, k.c)], ol: [k.l, k.o], oh: [k.o, k.h] }; [p1, p2] = parts[a.part || 'full']; i1 = a.i; }
        const y1 = Y(Math.max(p1, p2)), y2 = Y(Math.min(p1, p2)), x1 = X(i1) - cw / 2, x2 = X(i2) + cw / 2;
        const fill = a.fill || (a.t === 'fvg' ? 'rgba(147,249,255,.16)' : 'rgba(57,119,213,.30)');
        back.push(`<rect x="${x1}" y="${y1}" width="${x2 - x1}" height="${Math.max(2, y2 - y1)}" fill="${fill}" stroke="${col}" stroke-opacity=".7" stroke-dasharray="6 5"/>`);
        if (a.ce) back.push(`<line x1="${x1}" x2="${x2}" y1="${(y1 + y2) / 2}" y2="${(y1 + y2) / 2}" stroke="${col}" stroke-opacity=".6" stroke-dasharray="2 4"/>`);
        front.push(lbl(x2 + 8, (y1 + y2) / 2, a.label ?? 'FVG', col));
      }
      if (a.t === 'lvl') {
        const p = R(a.p), y = Y(p), x1 = X(a.i1 ?? 0) - cw / 2, x2 = X(a.i2 ?? n - 1) + cw / 2;
        back.push(`<line x1="${x1}" x2="${x2}" y1="${y}" y2="${y}" stroke="${col}" stroke-width="${a.sw || 2}" ${a.solid ? '' : 'stroke-dasharray="8 6"'} opacity=".95"/>`);
        if (a.label) front.push(lbl(a.lx === 'start' ? x1 + 4 : x2 + 8, y + (a.dy || 0), a.label, col, 'start'));
      }
      if (a.t === 'fib') {
        const lo = R(a.lo), hi = R(a.hi), x1 = X(a.i1) - cw / 2, x2 = X(a.i2 ?? n - 1) + cw / 2;
        const z1 = hi - (hi - lo) * 0.62, z2 = hi - (hi - lo) * 0.79;
        back.push(`<rect x="${x1}" y="${Y(z1)}" width="${x2 - x1}" height="${Y(z2) - Y(z1)}" fill="rgba(147,249,255,.14)"/>`);
        back.push(`<rect x="${x1}" y="${Y(hi)}" width="${x2 - x1}" height="${Y((hi + lo) / 2) - Y(hi)}" fill="rgba(252,252,252,.04)"/>`);
        [[1, '0 · HIGH'], [0.5, '50% · EQ'], [0.38, '62%'], [0.295, '70.5%'], [0.21, '79%'], [0, '100 · LOW']].forEach(([f, t]) => {
          const p = lo + (hi - lo) * f, y = Y(p);
          back.push(`<line x1="${x1}" x2="${x2}" y1="${y}" y2="${y}" stroke="${f === 0.5 ? COL.tx : COL.lb}" stroke-dasharray="${f === 0.5 ? '0' : '5 6'}" opacity=".75"/>`);
          front.push(lbl(x2 + 8, y, t, f === 0.5 ? COL.tx : COL.lb, 'start', 13));
        });
        front.push(lbl(x1 + 8, Y(hi - (hi - lo) * 0.2), 'PREMIUM', COL.sv, 'start', 14), lbl(x1 + 8, Y(lo + (hi - lo) * 0.12), 'DISCOUNT', COL.cy, 'start', 14), lbl(x1 + 8, Y((z1 + z2) / 2), 'OTE', COL.cy, 'start', 14));
      }
      if (a.t === 'tag') {
        const k = C[a.i], up = (a.at || 'h') === 'h', y = up ? Y(k.h) - 18 : Y(k.l) + 20;
        front.push(lbl(X(a.i), y, a.text, col, 'middle', a.size || 14));
        if (a.dot !== false) front.push(`<circle cx="${X(a.i)}" cy="${up ? Y(k.h) - 5 : Y(k.l) + 5}" r="3.2" fill="${col}"/>`);
      }
      if (a.t === 'arr') {
        const x1 = X(a.from[0]), y1 = Y(R(a.from[1])), x2 = X(a.to[0]), y2 = Y(R(a.to[1]));
        const ang = Math.atan2(y2 - y1, x2 - x1), L = 12;
        front.push(`<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${col}" stroke-width="2.4" fill="none" ${a.dash ? 'stroke-dasharray="6 6"' : ''}/><path d="M${x2} ${y2} L${x2 - L * Math.cos(ang - 0.45)} ${y2 - L * Math.sin(ang - 0.45)} L${x2 - L * Math.cos(ang + 0.45)} ${y2 - L * Math.sin(ang + 0.45)}Z" fill="${col}"/>`);
        if (a.label) front.push(lbl((x1 + x2) / 2 + (a.lx || 0), (y1 + y2) / 2 + (a.ly || -16), a.label, col, 'middle', 13));
      }
      if (a.t === 'trade') {
        const e = R(a.entry), sl = R(a.sl), tp = R(a.tp), x1 = X(a.i1) - cw / 2, x2 = X(a.i2 ?? n - 1) + cw / 2;
        back.push(`<rect x="${x1}" y="${Y(tp)}" width="${x2 - x1}" height="${Y(e) - Y(tp)}" fill="rgba(147,249,255,.13)" stroke="rgba(147,249,255,.5)"/>`);
        back.push(`<rect x="${x1}" y="${Y(e)}" width="${x2 - x1}" height="${Y(sl) - Y(e)}" fill="rgba(184,196,214,.16)" stroke="rgba(184,196,214,.55)"/>`);
        front.push(lbl(x2 + 8, Y(tp), a.tpLabel || 'TP', COL.cy), lbl(x2 + 8, Y(e), 'ENTRY', COL.tx), lbl(x2 + 8, Y(sl), 'SL', COL.sv));
        const rr = Math.abs(tp - e) / Math.abs(e - sl);
        front.push(lbl(x1 + 10, Y(tp) + 20, 'R:R 1 : ' + rr.toFixed(1), COL.cy, 'start', 15));
      }
    });
    let cs = '';
    C.forEach((k, i) => {
      const x = X(i), bw = Math.max(3, cw * 0.62), up = k.c >= k.o, yb = Y(Math.max(k.o, k.c)), hb = Math.max(1.5, Math.abs(Y(k.o) - Y(k.c)));
      cs += `<line x1="${x}" x2="${x}" y1="${Y(k.h)}" y2="${Y(k.l)}" stroke="${up ? COL.bull : COL.bearS}" stroke-width="1.6"/>`;
      cs += `<rect x="${x - bw / 2}" y="${yb}" width="${bw}" height="${hb}" rx="1.5" fill="${up ? COL.bull : COL.bear}" stroke="${up ? COL.bull : COL.bearS}" stroke-width="1.2"/>`;
    });
    const title = cfg.title ? lbl(pl + 4, 14, cfg.title, COL.sv, 'start', 13) : '';
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.innerHTML = back.join('') + cs + front.join('') + title;
  }
  window.EMXCharts = { render };
})();
