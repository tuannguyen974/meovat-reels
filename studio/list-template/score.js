// SCORE cho mẫu danh sách / đúng-sai. Thời lượng tự tính từ content.js.
(function () {
  const node = typeof require !== 'undefined';
  const U = node ? require('./engine/util') : globalThis.U;
  const MU = node ? require('./engine/music') : globalThis.MUSIC;
  const C = node ? require('./content') : globalThis.CONTENT;
  const { m, makeClock, placeBar, makeChords } = MU;
  const FPS = 30;
  const FORMAT = U.pickFormat('9:16');
  const [W, H] = U.formatSize(FORMAT);
  const SAFE = U.safeArea(W, H);
  const WIDE = W / H > 1.2;
  const STYLE = 'flat';
  const clock = makeClock({ bpm: 120, offset: 0 });
  const { T, BEAT } = clock;
  const quiz = C.kind === 'quiz';
  // bars: hook 1, then each item 2 bars (list) or 4 bars (quiz: 2 question + 2 reveal), then CTA 2
  const per = quiz ? 4 : 2;
  const segs = [];
  let bar = 1;
  C.items.forEach((it, i) => { segs.push({ i, t0: T(bar), t1: T(bar + per), reveal: quiz ? T(bar + 2) : null }); bar += per; });
  const ctaBar = bar;
  const DURATION = T(ctaBar + 2);
  const ev = { hook: 0, cta: T(ctaBar), end: DURATION };
  const S = { hook: [0, T(1)], body: [T(1), T(ctaBar)], cta: [T(ctaBar), DURATION] };
  const prog = ['F', 'C', 'Dm', 'Bb'];
  const rows = []; for (let b = 0; b <= ctaBar + 1; b++) rows.push([b, 0, 4, prog[b % 4]]);
  const { chords, chordAt } = makeChords(clock, {
    F: { notes: ['A3', 'C4', 'F4'], bass: 'F2' }, C: { notes: ['G3', 'C4', 'E4'], bass: 'C2' },
    Dm: { notes: ['A3', 'D4', 'F4'], bass: 'D2' }, Bb: { notes: ['Bb3', 'D4', 'F4'], bass: 'Bb1' },
  }, rows);
  const HOOKS = [
    [['C5', 0, 1], ['A4', 1, 1], ['C5', 2, 1], ['F5', 3, 2], ['E5', 5, 1], ['D5', 6, 2]],
    [['E5', 0, 1], ['D5', 1, 1], ['C5', 2, 2], ['G4', 4, 2], ['C5', 6, 2]],
  ];
  const lead = [];
  for (let b = 1; b < ctaBar + 2; b++) lead.push(...placeBar(clock, HOOKS[b % 2], b));
  const countdown = quiz ? segs.flatMap((s) => [s.t0 + 2 * BEAT * 2, s.t0 + 2 * BEAT * 2 + BEAT, s.t0 + 2 * BEAT * 2 + 2 * BEAT]) : [];
  const markers = { hook: { t: 0 } };
  segs.forEach((s, i) => { markers['item' + (i + 1)] = { t: s.t0, sync: 'av' }; if (quiz) markers['reveal' + (i + 1)] = { t: s.reveal, sync: 'av' }; });
  markers.cta = { t: ev.cta, sync: 'av' };
  const SCORE = { FPS, FORMAT, W, H, SAFE, WIDE, STYLE, DURATION, clock, T, BEAT, S, m, chords, chordAt, lead, ev, segs, countdown, markers, C, quiz };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();
