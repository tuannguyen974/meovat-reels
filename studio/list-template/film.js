// FILM cho mẫu danh sách / đúng-sai: mọi chữ lấy từ content.js.
(function () {
  const U = globalThis.U, G = globalThis.G, S = globalThis.SCORE, Studio = globalThis.Studio;
  const { ev, BEAT, C, quiz } = S;
  const { clamp, ease, pulse } = U;
  const W = G.W, H = G.H, SAFE = G.SAFE;
  const CX = SAFE.x + SAFE.w / 2;
  const FAM = 'Inter', INK = '#1E2433';
  const ACC = C.color || '#E8604A';
  const popIn = (t, t0, d = 0.3) => ease.outBack(clamp((t - t0) / d), 2.2);

  function wrap(ctx, str, size, maxW, weight = 800) {
    const words = str.split(' '); const lines = []; let cur = '';
    for (const w of words) { const nx = cur ? cur + ' ' + w : w; if (G.measure(ctx, nx, size, FAM, weight) > maxW && cur) { lines.push(cur); cur = w; } else cur = nx; }
    if (cur) lines.push(cur); return lines;
  }
  function block(ctx, lines, x, y, size, o = {}) {
    lines.forEach((ln, i) => G.text(ctx, ln, x, y + i * size * 1.2, { size, fam: FAM, weight: o.weight || 800, color: o.color || INK, align: 'center', stroke: o.stroke, strokeW: size * 0.11, boil: 0.15, alpha: o.alpha ?? 1 }));
    return y + lines.length * size * 1.2;
  }
  function scaled(ctx, k, x, y, fn) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.translate(-x, -y); fn(); ctx.restore(); }

  function background(ctx, t) {
    G.bg(ctx, '#FFF4E2');
    ctx.save(); ctx.globalAlpha = 0.18; ctx.fillStyle = ACC;
    for (let i = 0; i < 14; i++) { const x = G.rnd(i, 1) * W, y = ((G.rnd(i, 2) * H) + t * 40 * (0.5 + G.rnd(i, 3))) % (H + 200) - 100; ctx.beginPath(); ctx.arc(x, y, 20 + G.rnd(i, 4) * 50, 0, Math.PI * 2); ctx.fill(); }
    ctx.restore();
  }
  function seriesTag(ctx) {
    if (!C.series) return;
    const w = G.measure(ctx, C.series, 44, FAM, 800) + 60;
    G.rrect(ctx, CX - w / 2, SAFE.y + 10, w, 76, 38, { fill: INK, lw: 0 });
    G.text(ctx, C.series, CX, SAFE.y + 63, { size: 44, fam: FAM, weight: 800, color: '#FFE36B', align: 'center', boil: 0 });
  }
  function progress(ctx, i) {
    const n = C.items.length, r = 16, gap = 54, x0 = CX - ((n - 1) * gap) / 2, y = SAFE.y + SAFE.h - 30;
    for (let k = 0; k < n; k++) G.ellipse(ctx, x0 + k * gap, y, r, r, { fill: k <= i ? ACC : '#E4D7C4', lw: 4, stroke: INK });
  }

  function hook(ctx, t) {
    const k = popIn(t, ev.hook, 0.35);
    scaled(ctx, k, CX, H * 0.38, () => {
      if (!quiz) { G.text(ctx, String(C.items.length), CX, SAFE.y + 560, { size: 380, fam: FAM, weight: 800, color: ACC, align: 'center', stroke: INK, strokeW: 16, boil: 0.2 }); }
      else { G.text(ctx, 'ĐÚNG hay SAI?', CX, SAFE.y + 420, { size: 110, fam: FAM, weight: 800, color: ACC, align: 'center', stroke: INK, strokeW: 12, boil: 0.2 }); }
      block(ctx, C.hook, CX, SAFE.y + (quiz ? 600 : 720), 90, { color: INK });
    });
    seriesTag(ctx);
  }

  function card(ctx, t, s) {
    const it = C.items[s.i];
    const k = popIn(t, s.t0, 0.3);
    const cw = SAFE.w - 40, cx = CX - cw / 2, cy = SAFE.y + 160, ch = quiz ? 980 : 780;
    scaled(ctx, k, CX, cy + ch / 2, () => {
      G.rrect(ctx, cx, cy, cw, ch, 50, { fill: '#FFFFFF', lw: 8, stroke: INK, seed: s.i });
      if (!quiz) {
        G.ellipse(ctx, CX, cy + 150, 95, 95, { fill: ACC, lw: 7, stroke: INK });
        G.text(ctx, String(s.i + 1), CX, cy + 190, { size: 120, fam: FAM, weight: 800, color: '#FFFFFF', align: 'center', boil: 0 });
        const y1 = block(ctx, wrap(ctx, it.title, 86, cw - 80), CX, cy + 370, 86, { color: ACC });
        block(ctx, wrap(ctx, it.text, 60, cw - 100, 700), CX, y1 + 40, 60, { weight: 700 });
      } else {
        const rev = t >= s.reveal;
        G.text(ctx, 'Câu ' + (s.i + 1), CX, cy + 120, { size: 64, fam: FAM, weight: 800, color: ACC, align: 'center', boil: 0 });
        block(ctx, wrap(ctx, it.q, 72, cw - 90), CX, cy + 250, 72);
        if (!rev) {
          // 3-2-1 countdown on the beats
          const n = S.countdown.filter((x) => x >= s.t0 && x < s.reveal && t >= x).length;
          if (n === 0) G.text(ctx, 'Đúng hay Sai?', CX, cy + 780, { size: 70, fam: FAM, weight: 800, color: ACC, align: 'center', boil: 0 });
          if (n > 0) { const kk = 1 + 0.25 * pulse(t, S.countdown.filter((x) => x >= s.t0 && x <= t).pop(), 8); scaled(ctx, kk, CX, cy + 760, () => G.text(ctx, String(4 - n), CX, cy + 800, { size: 150, fam: FAM, weight: 800, color: INK, align: 'center', boil: 0 })); }
        } else {
          const good = !!it.a, kk = popIn(t, s.reveal, 0.3);
          scaled(ctx, kk, CX, cy + 640, () => {
            G.rrect(ctx, CX - 220, cy + 570, 440, 130, 65, { fill: good ? '#3C9D6B' : '#E8423A', lw: 7, stroke: INK });
            G.text(ctx, good ? 'ĐÚNG' : 'SAI', CX, cy + 662, { size: 90, fam: FAM, weight: 800, color: '#FFFFFF', align: 'center', boil: 0 });
          });
          const a = clamp((t - s.reveal - 0.3) / 0.3);
          block(ctx, wrap(ctx, it.why, 50, cw - 90, 700), CX, cy + 790, 50, { weight: 700, alpha: a });
        }
      }
    });
    seriesTag(ctx);
    progress(ctx, s.i);
  }

  function cta(ctx, t) {
    const k = popIn(t, ev.cta, 0.35);
    scaled(ctx, k, CX, H * 0.4, () => {
      G.star(ctx, CX, SAFE.y + 330, 130, { fill: '#FFE36B', rot: t * 0.5 });
      block(ctx, C.cta.flatMap((l) => wrap(ctx, l, 72, SAFE.w - 60)), CX, SAFE.y + 600, 72, { color: INK });
      const a = clamp((t - ev.cta - 0.6) / 0.4);
      G.text(ctx, quiz ? 'Bạn trả lời đúng mấy câu? Comment nhé!' : 'Bạn thấy mẹo số mấy hay nhất? Comment nhé!', CX, SAFE.y + 860, { size: 42, fam: FAM, weight: 700, color: ACC, align: 'center', alpha: a, boil: 0 });
    });
  }

  Studio.film({
    draw(ctx, t) {
      background(ctx, t);
      const s = S.segs.find((x) => t >= x.t0 && t < x.t1);
      if (t < S.segs[0].t0) hook(ctx, t);
      else if (s) card(ctx, t, s);
      else cta(ctx, t);
      const cuts = [...S.segs.map((x) => x.t0), ...S.segs.filter((x) => x.reveal != null).map((x) => x.reveal), ev.cta];
      for (const c of cuts) { const f = t >= c ? 0.7 * Math.exp(-(t - c) * 14) : 0; if (f > 0.01) { ctx.fillStyle = `rgba(255,255,255,${f})`; ctx.fillRect(0, 0, W, H); } }
    },
    post: { paper: 0.2, vignette: 0.15, grain: 0.02 },
    fadeOut: 0.8,
  });
})();
