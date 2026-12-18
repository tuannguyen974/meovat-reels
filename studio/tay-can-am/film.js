// FILM: Mẹo tẩy cặn ấm. Pure function of t.
(function () {
  const U = globalThis.U, G = globalThis.G, S = globalThis.SCORE, Studio = globalThis.Studio;
  const { ev, BEAT, clock } = S;
  const { clamp, lerp, ease, pulse } = U;
  const W = G.W, H = G.H, SAFE = G.SAFE;
  const CX = SAFE.x + SAFE.w / 2;
  const COUNTER = Math.round(H * 0.70);
  const FAM = 'Inter';
  const INK = '#1E2433';

  // ---------- helpers ----------
  const since = (t, t0) => t - t0;
  const popIn = (t, t0, d = 0.3) => ease.outBack(clamp((t - t0) / d), 2.2);

  function bigText(ctx, lines, x, y, size, t, t0, { color = '#FFFFFF', stroke = INK, lh = 1.18 } = {}) {
    const k = popIn(t, t0);
    if (k <= 0) return;
    ctx.save();
    ctx.translate(x, y); ctx.scale(k, k); ctx.translate(-x, -y);
    lines.forEach((ln, i) => G.text(ctx, ln, x, y + i * size * lh, { size, fam: FAM, weight: 800, color, align: 'center', stroke, strokeW: size * 0.11, boil: 0.2 }));
    ctx.restore();
  }

  function banner(ctx, label, t, t0, color) {
    // step pill: "BƯỚC 1"
    const k = popIn(t, t0, 0.25);
    if (k <= 0) return;
    const w = 300, h = 92, x = CX - w / 2, y = SAFE.y + 10;
    ctx.save(); ctx.translate(CX, y + h / 2); ctx.scale(k, k); ctx.translate(-CX, -(y + h / 2));
    G.rrect(ctx, x, y, w, h, 46, { fill: color, lw: 6, stroke: INK });
    G.text(ctx, label, CX, y + 66, { size: 56, fam: FAM, weight: 800, color: '#FFFFFF', align: 'center', boil: 0.2 });
    ctx.restore();
  }

  function background(ctx, t) {
    G.bg(ctx, '#FFF2DC');
    // wall tiles
    ctx.save(); ctx.strokeStyle = 'rgba(200,170,130,0.35)'; ctx.lineWidth = 3;
    for (let y = 0; y < COUNTER; y += 120) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    for (let x = 0; x < W; x += 120) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, COUNTER); ctx.stroke(); }
    ctx.restore();
    // counter
    G.rrect(ctx, -20, COUNTER, W + 40, 60, 8, { fill: '#B97A4A', lw: 6, stroke: INK, seed: 2 });
    G.rrect(ctx, -20, COUNTER + 60, W + 40, H, 0, { fill: '#8C5A36', lw: 6, stroke: INK, seed: 3, hatch: { color: 'rgba(0,0,0,0.12)', gap: 14 } });
  }

  // ---------- the kettle (cutaway window shows the inside) ----------
  function kettle(ctx, cx, base, s, o) {
    const { scale = 1, water = 0.7, boil = 0, lemons = 0, lemonT = [], t = 0, scrub = -1, sparkle = 0, on = false, vinegar = 0 } = o;
    const bw = 400 * s, bh = 460 * s, bx = cx - bw / 2, by = base - 70 * s - bh;
    // power base
    G.rrect(ctx, cx - 240 * s, base - 70 * s, 480 * s, 70 * s, 26 * s, { fill: '#3B3F4A', lw: 6, stroke: INK });
    G.ellipse(ctx, cx + 170 * s, base - 35 * s, 14 * s, 14 * s, { fill: on ? '#FF5A4E' : '#6B6F7A', lw: 3, stroke: INK });
    // handle (left)
    G.line(ctx, [[bx + 20 * s, by + 70 * s], [bx - 80 * s, by + 90 * s], [bx - 100 * s, by + 240 * s], [bx - 70 * s, by + 380 * s], [bx + 20 * s, by + 400 * s]], { color: INK, lw: 44 * s, seed: 5 });
    G.line(ctx, [[bx + 20 * s, by + 70 * s], [bx - 80 * s, by + 90 * s], [bx - 100 * s, by + 240 * s], [bx - 70 * s, by + 380 * s], [bx + 20 * s, by + 400 * s]], { color: '#2E3340', lw: 30 * s, seed: 5 });
    // spout (right)
    G.poly(ctx, [[bx + bw - 10 * s, by + 70 * s], [bx + bw + 110 * s, by - 20 * s], [bx + bw + 130 * s, by + 10 * s], [bx + bw - 10 * s, by + 170 * s]], { fill: '#C4CFD9', lw: 6, stroke: INK, seed: 6 });
    // body
    G.rrect(ctx, bx, by, bw, bh, 70 * s, { fill: '#D3DCE5', lw: 7, stroke: INK, seed: 7 });
    // lid
    G.rrect(ctx, bx + 40 * s, by - 34 * s, bw - 80 * s, 46 * s, 20 * s, { fill: '#BFC9D3', lw: 6, stroke: INK, seed: 8 });
    G.rrect(ctx, cx - 40 * s, by - 64 * s, 80 * s, 34 * s, 14 * s, { fill: '#3B3F4A', lw: 5, stroke: INK, seed: 9 });
    // window
    const wx = bx + 50 * s, wy = by + 50 * s, ww = bw - 100 * s, wh = bh - 100 * s;
    ctx.save();
    ctx.beginPath(); ctx.roundRect(wx, wy, ww, wh, 40 * s); ctx.clip();
    ctx.fillStyle = '#2C3446'; ctx.fillRect(wx, wy, ww, wh);
    const wl = wy + wh * (1 - water);
    if (water > 0.01) {
      ctx.fillStyle = vinegar > 0 ? `rgba(150,215,235,0.9)` : 'rgba(120,200,232,0.9)';
      ctx.beginPath(); ctx.moveTo(wx, wl);
      for (let x = 0; x <= ww; x += 10) ctx.lineTo(wx + x, wl + Math.sin(x * 0.04 + t * 6) * (4 + boil * 10) * s);
      ctx.lineTo(wx + ww, wy + wh); ctx.lineTo(wx, wy + wh); ctx.closePath(); ctx.fill();
    }
    // limescale crust: bumpy white blobs on the floor and walls
    if (scale > 0.01) {
      ctx.globalAlpha = clamp(scale);
      for (let i = 0; i < 70; i++) {
        const r1 = G.rnd(i, 1), r2 = G.rnd(i, 2), r3 = G.rnd(i, 3);
        let px, py;
        if (i < 40) { px = wx + r1 * ww; py = wy + wh - r2 * 34 * s; }
        else if (i < 55) { px = wx + r2 * 22 * s; py = wy + wh * (0.35 + r1 * 0.65); }
        else { px = wx + ww - r2 * 22 * s; py = wy + wh * (0.35 + r1 * 0.65); }
        const rr = (8 + r3 * 16) * s;
        ctx.fillStyle = r3 > 0.5 ? '#F4F1E8' : '#E2DDCF';
        ctx.beginPath(); ctx.ellipse(px, py, rr * 1.3, rr, r1 * 3, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
    // lemon slices floating
    for (let i = 0; i < lemons; i++) {
      const t0 = lemonT[i] ?? -10;
      const a = clamp((t - t0) / 0.35);
      const tx = wx + ww * (0.25 + i * 0.25), ty = wl + 10 * s + Math.sin(t * 3 + i) * 6 * s + boil * Math.sin(t * 9 + i * 2) * 10 * s;
      const y = a < 1 ? lerp(wy - 120 * s, ty, ease.inQuad(a)) : ty;
      lemon(ctx, tx, y, 42 * s, t * 0.5 + i);
    }
    // bubbles when boiling
    if (boil > 0) {
      for (let i = 0; i < 26; i++) {
        const sp = 0.6 + G.rnd(i, 7) * 0.8;
        const ph = ((t * sp + G.rnd(i, 8)) % 1);
        const px = wx + 20 * s + G.rnd(i, 9) * (ww - 40 * s) + Math.sin(t * 5 + i) * 6 * s;
        const py = lerp(wy + wh - 10 * s, wl + 10 * s, ph);
        ctx.strokeStyle = `rgba(255,255,255,${0.8 * boil})`; ctx.lineWidth = 3 * s;
        ctx.beginPath(); ctx.arc(px, py, (5 + G.rnd(i, 10) * 8) * s, 0, Math.PI * 2); ctx.stroke();
      }
    }
    // sponge scrubbing
    if (scrub >= 0) {
      const sx = wx + ww / 2 + Math.sin(scrub * Math.PI) * ww * 0.3, sy = wy + wh - 70 * s;
      G.rrect(ctx, sx - 70 * s, sy - 40 * s, 140 * s, 50 * s, 10 * s, { fill: '#F2D24B', lw: 5, stroke: INK });
      G.rrect(ctx, sx - 70 * s, sy + 10 * s, 140 * s, 30 * s, 8 * s, { fill: '#4CAF6A', lw: 5, stroke: INK });
      for (let i = 0; i < 8; i++) { ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.beginPath(); ctx.arc(sx + (G.rnd(i, 11) - 0.5) * 200 * s, sy - 50 * s - G.rnd(i, 12) * 40 * s, (6 + G.rnd(i, 13) * 10) * s, 0, Math.PI * 2); ctx.fill(); }
    }
    // shine
    ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.lineWidth = 16 * s;
    ctx.beginPath(); ctx.moveTo(wx + 40 * s, wy + 40 * s); ctx.lineTo(wx + 40 * s, wy + wh * 0.5); ctx.stroke();
    ctx.restore();
    G.rrect(ctx, wx, wy, ww, wh, 40 * s, { fill: null, lw: 6, stroke: INK, seed: 10 });
    // steam from the spout
    if (boil > 0.2) {
      for (let i = 0; i < 3; i++) {
        const ph = (t * 0.8 + i / 3) % 1;
        const x0 = bx + bw + 120 * s, y0 = by - 30 * s - ph * 220 * s;
        const pts = []; for (let k = 0; k < 6; k++) pts.push([x0 + Math.sin(k * 1.2 + t * 4 + i) * 18 * s + k * 6 * s, y0 - k * 22 * s]);
        G.line(ctx, pts, { color: `rgba(255,255,255,${(1 - ph) * 0.9})`, lw: 10 * s, seed: 20 + i });
      }
    }
    // sparkles
    if (sparkle > 0) {
      for (let i = 0; i < 6; i++) {
        const tw = 0.6 + 0.4 * Math.sin(t * 8 + i * 1.7);
        G.star(ctx, bx + G.rnd(i, 30) * bw, by + G.rnd(i, 31) * bh, (22 + G.rnd(i, 32) * 22) * s * sparkle * tw, { fill: '#FFE36B', rot: t + i });
      }
    }
  }

  function lemon(ctx, x, y, r, rot) {
    G.ellipse(ctx, x, y, r, r, { fill: '#F7D531', lw: 4, stroke: INK });
    G.ellipse(ctx, x, y, r * 0.78, r * 0.78, { fill: '#FFF2A0', lw: 0 });
    ctx.save(); ctx.strokeStyle = '#F7D531'; ctx.lineWidth = r * 0.12;
    for (let i = 0; i < 8; i++) { const a = rot + (i / 8) * Math.PI * 2; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * r * 0.78, y + Math.sin(a) * r * 0.78); ctx.stroke(); }
    ctx.restore();
  }

  function timer(ctx, x, y, r, t, t0, t1) {
    const p = clamp((t - t0) / (t1 - t0));
    G.ellipse(ctx, x, y, r, r, { fill: '#FFFFFF', lw: 7, stroke: INK });
    ctx.save(); ctx.fillStyle = 'rgba(255,140,60,0.55)';
    ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, r * 0.85, -Math.PI / 2, -Math.PI / 2 + p * Math.PI * 2); ctx.closePath(); ctx.fill(); ctx.restore();
    const a = -Math.PI / 2 + p * Math.PI * 2;
    G.line(ctx, [[x, y], [x + Math.cos(a) * r * 0.75, y + Math.sin(a) * r * 0.75]], { color: INK, lw: 8 });
    G.text(ctx, '30 phút', x, y + r + 62, { size: 54, fam: FAM, weight: 800, color: INK, align: 'center', boil: 0.2 });
  }

  // ---------- scenes ----------
  const KS = 1.12, KBASE = COUNTER + 10;

  function sceneHook(ctx, t) {
    const zoom = 1 + 0.06 * clamp(t / 4);
    ctx.save(); ctx.translate(CX, KBASE); ctx.scale(zoom, zoom); ctx.translate(-CX, -KBASE);
    kettle(ctx, CX - 20, KBASE, KS, { scale: 1, water: 0.45, t });
    ctx.restore();
    // red circle around the crust on beat 2 of bar 0
    const c = clamp((t - S.T(0, 2)) / 0.4);
    if (c > 0) {
      ctx.save(); ctx.strokeStyle = '#E8423A'; ctx.lineWidth = 12; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.ellipse(CX - 20, KBASE - 140, 240, 90, -0.05, 0, Math.PI * 2 * c); ctx.stroke(); ctx.restore();
    }
    bigText(ctx, ['Ấm đun nước', 'nhà bạn có lớp', 'CẶN TRẮNG này?'], CX, SAFE.y + 110, 92, t, ev.hook, { color: '#FFFFFF' });
  }

  function sceneStep1(ctx, t) {
    const vin = clamp((t - S.pour) / 0.5);
    const nL = S.lemons.filter((x) => t >= x - 0.35).length;
    kettle(ctx, CX - 20, KBASE, KS, { scale: 1, water: lerp(0.45, 0.72, clamp((t - ev.s1) / 0.6)), lemons: nL, lemonT: S.lemons.map((x) => x - 0.35), t, vinegar: vin });
    // vinegar bottle pours on bar 3
    if (t >= S.pour - 0.4) {
      const a = clamp((t - (S.pour - 0.4)) / 0.4), out = clamp((t - (S.pour + 1.2)) / 0.4);
      const bx = lerp(W + 150, CX + 210, ease.outCubic(a) - ease.inCubic(out) * 1.2), by = KBASE - 640;
      ctx.save(); ctx.translate(bx, by); ctx.rotate(-1.9 * ease.inOutQuad(clamp((t - S.pour + 0.2) / 0.3)) * (1 - out));
      G.rrect(ctx, -45, -140, 90, 200, 20, { fill: 'rgba(230,240,245,0.95)', lw: 6, stroke: INK });
      G.rrect(ctx, -20, -190, 40, 55, 8, { fill: '#C93C3C', lw: 5, stroke: INK });
      G.rrect(ctx, -40, -80, 80, 70, 8, { fill: '#FFFFFF', lw: 4, stroke: INK });
      G.text(ctx, 'GIẤM', 0, -34, { size: 26, fam: FAM, weight: 800, color: INK, align: 'center', boil: 0 });
      ctx.restore();
    }
    banner(ctx, 'BƯỚC 1', t, ev.s1, '#F29A2E');
    bigText(ctx, ['Thêm vài lát chanh', 'hoặc 1/2 chén giấm'], CX, SAFE.y + 210, 70, t, ev.s1 + 0.1);
  }

  function sceneStep2(ctx, t) {
    const boil = clamp((t - ev.s2 - 0.3) / 1.2);
    const fade = clamp((t - S.ding) / 0.6);
    kettle(ctx, CX - 20, KBASE, KS, { scale: lerp(1, 0.55, clamp((t - ev.s2) / 4)), water: 0.72, lemons: 3, t, boil: boil * (1 - fade * 0.5), on: t < S.ding });
    timer(ctx, SAFE.x + SAFE.w - 130, SAFE.y + 390, 85, t, ev.s2 + 0.2, S.ding);
    if (t >= S.ding) { const k = pulse(t, S.ding, 5); G.rays(ctx, SAFE.x + SAFE.w - 130, SAFE.y + 390, { n: 12, r0: 100, r1: 140 + 30 * k, color: '#F29A2E', lw: 8 }); }
    banner(ctx, 'BƯỚC 2', t, ev.s2, '#E8604A');
    bigText(ctx, ['Đun sôi rồi', 'ngâm 30 phút'], CX - 70, SAFE.y + 210, 74, t, ev.s2 + 0.1);
  }

  function sceneStep3(ctx, t) {
    const n = S.scrubs.filter((x) => t >= x).length;
    const drain = clamp((t - ev.s3) / 0.45);
    const scrubPhase = t >= S.scrubs[0] ? (t - S.scrubs[0]) / BEAT : -1;
    kettle(ctx, CX - 20, KBASE, KS, { scale: 0.55 * (1 - n / S.scrubs.length), water: 0.72 * (1 - drain), lemons: 0, t, scrub: scrubPhase });
    banner(ctx, 'BƯỚC 3', t, ev.s3, '#3C9D6B');
    bigText(ctx, ['Đổ ra, chà nhẹ', 'tráng sạch 2 lần'], CX, SAFE.y + 210, 72, t, ev.s3 + 0.1);
  }

  function sceneReveal(ctx, t) {
    const s = 0.62, y = KBASE;
    G.rays(ctx, CX + 230, y - 260, { n: 16, r0: 160, r1: 520, color: 'rgba(255,214,90,0.45)', lw: 22, spin: t * 0.3 });
    kettle(ctx, CX - 250, y, s, { scale: 1, water: 0.4, t });
    kettle(ctx, CX + 250, y, s, { scale: 0, water: 0.4, t, sparkle: popIn(t, ev.reveal, 0.4) });
    const lab = (txt, x, col, t0) => { const k = popIn(t, t0, 0.25); if (k <= 0) return; ctx.save(); ctx.translate(x, y + 70); ctx.scale(k, k); G.rrect(ctx, -120, -10, 240, 80, 40, { fill: col, lw: 6, stroke: INK }); G.text(ctx, txt, 0, 50, { size: 46, fam: FAM, weight: 800, color: '#FFFFFF', align: 'center', boil: 0.2 }); ctx.restore(); };
    lab('TRƯỚC', CX - 250, '#8A8F99', ev.reveal + 0.05);
    lab('SAU', CX + 250, '#3C9D6B', ev.reveal + 0.15);
    bigText(ctx, ['SẠCH BONG', 'như mới!'], CX, SAFE.y + 130, 110, t, ev.reveal, { color: '#FFE36B' });
    for (const sp of S.sparkles) { const k = pulse(t, sp, 6); if (k > 0.05 && t >= sp) G.star(ctx, CX + 250 + 120 * Math.cos(sp * 3), y - 300 + 80 * Math.sin(sp * 5), 40 * k + 10, { fill: '#FFFFFF', rot: sp }); }
  }

  function sceneCta(ctx, t) {
    kettle(ctx, CX - 20, KBASE, 0.7, { scale: 0, water: 0.4, t, sparkle: 0.6 });
    bigText(ctx, ['Nhà bạn hay dùng', 'chanh hay giấm?'], CX, SAFE.y + 110, 82, t, ev.cta);
    const btn = (txt, x, col, t0) => { const k = popIn(t, t0, 0.3); if (k <= 0) return; ctx.save(); ctx.translate(x, SAFE.y + 400); ctx.scale(k, k); G.rrect(ctx, -200, -60, 400, 120, 30, { fill: col, lw: 7, stroke: INK }); G.text(ctx, txt, 0, 22, { size: 60, fam: FAM, weight: 800, color: '#FFFFFF', align: 'center', boil: 0.2 }); ctx.restore(); };
    btn('1 = CHANH', CX - 215, '#E8B423', S.ctaPops[0]);
    btn('2 = GIẤM', CX + 215, '#4A90C8', S.ctaPops[1]);
    const a = clamp((t - S.T(10, 3)) / 0.4);
    if (a > 0) {
      G.text(ctx, 'Comment cho mình biết nhé!', CX, SAFE.y + 580, { size: 56, fam: FAM, weight: 800, color: INK, align: 'center', alpha: a, boil: 0.2 });
      const bob = Math.sin(t * 6) * 10;
      G.text(ctx, 'Theo dõi để xem mẹo mới mỗi tối 20h', CX, SAFE.y + 660 + bob * 0, { size: 40, fam: FAM, weight: 700, color: '#6B4A2E', align: 'center', alpha: a, boil: 0.2 });
    }
  }

  Studio.film({
    draw(ctx, t) {
      const shake = (t0) => (t >= t0 && t < t0 + 0.4 ? 14 * Math.exp(-(t - t0) * 10) : 0);
      const sh = Math.max(shake(ev.reveal), shake(ev.s1) * 0.5);
      ctx.save(); ctx.translate(U.noise1(t * 30, 1) * sh, U.noise1(t * 30, 2) * sh);
      background(ctx, t);
      if (t < ev.s1) sceneHook(ctx, t);
      else if (t < ev.s2) sceneStep1(ctx, t);
      else if (t < ev.s3) sceneStep2(ctx, t);
      else if (t < ev.reveal) sceneStep3(ctx, t);
      else if (t < ev.cta) sceneReveal(ctx, t);
      else sceneCta(ctx, t);
      ctx.restore();
      if (t >= ev.breath && t < ev.reveal) { ctx.fillStyle = 'rgba(20,15,10,0.35)'; ctx.fillRect(0, 0, W, H); }
      // white flash on every cut (the visible half of each sync hit)
      for (const c of [ev.s1, ev.s2, ev.s3, ev.reveal, ev.cta]) {
        const f = t >= c ? 0.75 * Math.exp(-(t - c) * 14) : 0;
        if (f > 0.01) { ctx.fillStyle = `rgba(255,255,255,${f})`; ctx.fillRect(0, 0, W, H); }
      }
    },
    post: { paper: 0.25, vignette: 0.2, grain: 0.03 },
  });
})();
