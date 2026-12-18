// FILM hoạt hình nhanh: đạo cụ là emoji, chuyển động theo nhịp, mọi chữ từ content.js.
(function () {
  const U = globalThis.U, G = globalThis.G, S = globalThis.SCORE, Studio = globalThis.Studio;
  const { ev, BEAT, C } = S;
  const { clamp, lerp, ease, pulse } = U;
  const W = G.W, H = G.H, SAFE = G.SAFE;
  const CX = SAFE.x + SAFE.w / 2;
  const COUNTER = Math.round(H * 0.72);
  const FAM = 'Inter', INK = '#1E2433', ACC = C.color || '#E8604A';
  const popIn = (t, t0, d = 0.3) => ease.outBack(clamp((t - t0) / d), 2.2);
  const lastHit = (hits, t) => hits.filter((h) => h <= t).pop();

  function emoji(ctx, ch, x, y, size, { rot = 0, sx = 1, sy = 1, alpha = 1 } = {}) {
    if (!ch) return;
    ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sx, sy);
    ctx.font = `${size}px "Noto Color Emoji"`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(ch, 0, 0); ctx.restore();
  }
  function shadow(ctx, x, y, w) { ctx.save(); ctx.fillStyle = 'rgba(0,0,0,0.15)'; ctx.beginPath(); ctx.ellipse(x, y, w, w * 0.18, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
  function wrap(ctx, str, size, maxW) {
    const words = str.split(' '); const lines = []; let cur = '';
    for (const w of words) { const nx = cur ? cur + ' ' + w : w; if (G.measure(ctx, nx, size, FAM, 800) > maxW && cur) { lines.push(cur); cur = w; } else cur = nx; }
    if (cur) lines.push(cur); return lines;
  }
  function bigText(ctx, lines, x, y, size, t, t0, color = '#FFFFFF') {
    const k = popIn(t, t0); if (k <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.translate(-x, -y);
    lines.forEach((ln, i) => G.text(ctx, ln, x, y + i * size * 1.18, { size, fam: FAM, weight: 800, color, align: 'center', stroke: INK, strokeW: size * 0.11, boil: 0.15 }));
    ctx.restore();
  }
  function pill(ctx, label, x, y, color, k, size = 52) {
    if (k <= 0) return; const w = G.measure(ctx, label, size, FAM, 800) + 70, h = size * 1.7;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    G.rrect(ctx, -w / 2, -h / 2, w, h, h / 2, { fill: color, lw: 6, stroke: INK });
    G.text(ctx, label, 0, size * 0.36, { size, fam: FAM, weight: 800, color: '#FFFFFF', align: 'center', boil: 0 });
    ctx.restore();
  }

  function background(ctx) {
    G.bg(ctx, '#FFF2DC');
    ctx.save(); ctx.strokeStyle = 'rgba(200,170,130,0.35)'; ctx.lineWidth = 3;
    for (let y = 0; y < COUNTER; y += 120) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    for (let x = 0; x < W; x += 120) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, COUNTER); ctx.stroke(); }
    ctx.restore();
    G.rrect(ctx, -20, COUNTER, W + 40, 60, 8, { fill: '#B97A4A', lw: 6, stroke: INK, seed: 2 });
    G.rrect(ctx, -20, COUNTER + 60, W + 40, H, 0, { fill: '#8C5A36', lw: 6, stroke: INK, seed: 3, hatch: { color: 'rgba(0,0,0,0.12)', gap: 14 } });
  }

  function hook(ctx, t) {
    const y = COUNTER - 230;
    const bad = t >= ev.problem;
    const wob = bad ? Math.sin(t * 18) * 0.08 * Math.exp(-(t - ev.problem) * 2) : 0;
    const k = popIn(t, 0, 0.4);
    shadow(ctx, CX, COUNTER + 5, 170);
    emoji(ctx, bad ? (C.heroBad || C.hero) : C.hero, CX, y, 400 * k, { rot: wob });
    if (bad) {
      const q = popIn(t, ev.problem, 0.3);
      ctx.save(); ctx.translate(CX + 210, y - 210); ctx.scale(q, q);
      G.ellipse(ctx, 0, 0, 70, 70, { fill: '#E8423A', lw: 6, stroke: INK });
      G.text(ctx, '?', 0, 32, { size: 96, fam: FAM, weight: 800, color: '#FFFFFF', align: 'center', boil: 0 });
      ctx.restore();
    }
    bigText(ctx, C.hook, CX, SAFE.y + 110, 92, t, 0.05);
  }

  function step(ctx, t, s) {
    const st = C.steps[s.i];
    const [tool, obj] = st.props;
    const ox = CX, oy = COUNTER - 200, size = 300;
    const h = lastHit(s.hits, t); const hp = h != null ? pulse(t, h, 9) : 0;
    const bob = Math.sin((t - s.t0) / BEAT * Math.PI) * 10;
    shadow(ctx, ox, COUNTER + 5, 150);
    const enter = popIn(t, s.t0, 0.35);
    switch (st.motion) {
      case 'chop': {
        emoji(ctx, obj, ox, oy, size * enter, { sy: 1 - 0.15 * hp, sx: 1 + 0.1 * hp });
        const lift = h != null ? clamp((t - h) / (BEAT * 0.6)) : 1;
        emoji(ctx, tool, ox + 150, oy - 120 - 160 * ease.outQuad(lift), 220 * enter, { rot: -0.6 + 0.9 * (1 - lift) });
        break;
      }
      case 'drop': {
        emoji(ctx, tool, ox, oy + 20, size * enter, { sy: 1 - 0.1 * hp });
        s.hits.slice(0, 3).forEach((hh, k) => { const a = clamp((t - (hh - 0.35)) / 0.35); if (a > 0 && a < 1) emoji(ctx, obj, ox - 60 + k * 60, lerp(oy - 650, oy - 80, ease.inQuad(a)), 130); });
        if (t >= s.hits[0]) emoji(ctx, obj, ox + 120, oy - 170 + bob, 120);
        break;
      }
      case 'cover': {
        emoji(ctx, obj, ox, oy, size * enter);
        const a = ease.outCubic(clamp((t - s.hits[0]) / (BEAT * 2)));
        emoji(ctx, tool, lerp(ox + 500, ox, a), lerp(oy - 300, oy - 160, a), 260, { rot: (1 - a) * 0.5 });
        break;
      }
      case 'wipe': {
        emoji(ctx, obj, ox, oy, size * enter);
        if (t >= s.hits[0]) emoji(ctx, tool, ox + Math.sin((t - s.hits[0]) / BEAT * Math.PI) * 170, oy - 20, 200, { rot: Math.sin(t * 10) * 0.2 });
        for (let i = 0; i < 6; i++) { const a = (t * 1.5 + i / 6) % 1; if (t > s.hits[0]) { ctx.fillStyle = `rgba(255,255,255,${0.9 * (1 - a)})`; ctx.beginPath(); ctx.arc(ox - 150 + G.rnd(i, 5) * 300, oy - 100 - a * 200, 14 + G.rnd(i, 6) * 14, 0, Math.PI * 2); ctx.fill(); } }
        break;
      }
      case 'pour': {
        emoji(ctx, obj, ox, oy, size * enter, { sy: 1 - 0.08 * hp });
        const tilt = ease.inOutQuad(clamp((t - s.hits[0] + 0.3) / 0.4));
        emoji(ctx, tool, ox + 170, oy - 330, 200 * enter, { rot: -1.4 * tilt });
        if (tilt > 0.9) for (let i = 0; i < 5; i++) { const a = (t * 2 + i / 5) % 1; emoji(ctx, '💧', ox + 90 - a * 40, oy - 280 + a * 200, 50, { alpha: 1 - a }); }
        break;
      }
      case 'spin': {
        emoji(ctx, obj, ox, oy, size * enter, { rot: (t - s.t0) * 2 });
        emoji(ctx, tool, ox + 210, oy - 220 - 40 * hp, 160 * enter);
        break;
      }
      default: {
        emoji(ctx, obj, ox - 120, oy - 30 * hp, 240 * enter);
        emoji(ctx, tool, ox + 150, oy - 40 + bob, 220 * enter);
      }
    }
    pill(ctx, 'BƯỚC ' + (s.i + 1), CX, SAFE.y + 56, ACC, popIn(t, s.t0, 0.25));
    bigText(ctx, wrap(ctx, st.text, 74, SAFE.w - 60), CX, SAFE.y + 210, 74, t, s.t0 + 0.08);
  }

  function reveal(ctx, t) {
    const y = COUNTER - 200;
    G.rays(ctx, CX + 200, y, { n: 16, r0: 140, r1: 520, color: 'rgba(255,214,90,0.45)', lw: 22, spin: t * 0.3 });
    shadow(ctx, CX - 220, COUNTER + 5, 110); shadow(ctx, CX + 220, COUNTER + 5, 110);
    emoji(ctx, C.before.emoji, CX - 220, y, 230, { alpha: 0.85 });
    const k = popIn(t, ev.reveal, 0.4);
    emoji(ctx, C.after.emoji, CX + 220, y, 260 * k, { rot: Math.sin(t * 3) * 0.05 });
    for (let i = 0; i < 5; i++) { const tw = 0.5 + 0.5 * Math.sin(t * 7 + i * 1.3); G.star(ctx, CX + 220 + Math.cos(i * 1.26) * 180, y + Math.sin(i * 1.26) * 160, 26 * tw * k + 4, { fill: '#FFE36B', rot: t + i }); }
    pill(ctx, C.before.label || 'TRƯỚC', CX - 220, COUNTER + 110, '#8A8F99', popIn(t, ev.reveal + 0.05, 0.25), 44);
    pill(ctx, C.after.label || 'SAU', CX + 220, COUNTER + 110, '#3C9D6B', popIn(t, ev.reveal + 0.15, 0.25), 44);
    bigText(ctx, C.win, CX, SAFE.y + 130, 110, t, ev.reveal, '#FFE36B');
  }

  function cta(ctx, t) {
    shadow(ctx, CX, COUNTER + 5, 130);
    emoji(ctx, C.after.emoji, CX, COUNTER - 170, 240, { rot: Math.sin(t * 3) * 0.06 });
    bigText(ctx, C.ask, CX, SAFE.y + 110, 82, t, ev.cta);
    const bw = SAFE.w - 120;
    const btn = (txt, y, col, t0) => { const k = popIn(t, t0, 0.3); if (k <= 0) return; ctx.save(); ctx.translate(CX, y); ctx.scale(k, k); G.rrect(ctx, -bw / 2, -55, bw, 110, 30, { fill: col, lw: 7, stroke: INK }); G.text(ctx, txt, 0, 20, { size: 54, fam: FAM, weight: 800, color: '#FFFFFF', align: 'center', boil: 0 }); ctx.restore(); };
    btn(C.a, SAFE.y + 380, '#E8B423', ev.cta + 0.5);
    btn(C.b, SAFE.y + 520, '#4A90C8', ev.cta + 1);
    const a = clamp((t - ev.cta - 1.5) / 0.4);
    if (a > 0) G.text(ctx, 'Comment 1 hoặc 2 nhé!', CX, SAFE.y + 660, { size: 52, fam: FAM, weight: 800, color: INK, align: 'center', alpha: a, boil: 0 });
  }

  Studio.film({
    draw(ctx, t) {
      const sh = t >= ev.reveal && t < ev.reveal + 0.4 ? 14 * Math.exp(-(t - ev.reveal) * 10) : 0;
      ctx.save(); ctx.translate(U.noise1(t * 30, 1) * sh, U.noise1(t * 30, 2) * sh);
      background(ctx);
      const s = S.steps.find((x) => t >= x.t0 && t < x.t1);
      if (t < ev.steps) hook(ctx, t);
      else if (s && t < ev.reveal) step(ctx, t, s);
      else if (t < ev.reveal) step(ctx, t, S.steps[S.steps.length - 1]);
      else if (t < ev.cta) reveal(ctx, t);
      else cta(ctx, t);
      ctx.restore();
      if (t >= ev.breath && t < ev.reveal) { ctx.fillStyle = `rgba(20,15,10,${0.35 * clamp((t - ev.breath) / 0.25)})`; ctx.fillRect(0, 0, W, H); }
      for (const c of [...S.steps.map((x) => x.t0), ev.reveal, ev.cta]) { const f = t >= c ? 0.7 * Math.exp(-(t - c) * 14) : 0; if (f > 0.01) { ctx.fillStyle = `rgba(255,255,255,${f})`; ctx.fillRect(0, 0, W, H); } }
    },
    post: { paper: 0.2, vignette: 0.2, grain: 0.02 },
    fadeOut: 0.8,
  });
})();
