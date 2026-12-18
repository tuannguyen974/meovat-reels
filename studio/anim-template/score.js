(function () {
  const node = typeof require !== 'undefined';
  const U = node ? require('./engine/util') : globalThis.U;
  const MU = node ? require('./engine/music') : globalThis.MUSIC;
  const C = node ? require('./content') : globalThis.CONTENT;
  const { m, makeClock, placeBar, makeChords } = MU;
  const FPS = 30, FORMAT = U.pickFormat('9:16');
  const [W, H] = U.formatSize(FORMAT);
  const SAFE = U.safeArea(W, H), WIDE = W / H > 1.2, STYLE = 'flat';
  const clock = makeClock({ bpm: 120, offset: 0 });
  const { T, BEAT } = clock;
  const steps = C.steps.map((s, i) => ({ i, t0: T(2 + i * 2), t1: T(4 + i * 2), hits: [T(2 + i * 2, 1), T(2 + i * 2, 2), T(2 + i * 2, 3), T(3 + i * 2, 0)] }));
  const sb = 2 + C.steps.length * 2;
  const ev = { hook: 0, problem: T(0, 2), steps: T(2), breath: T(sb - 1, 3.5), reveal: T(sb), cta: T(sb + 2), end: T(sb + 4) };
  const DURATION = ev.end;
  const S = { hook: [0, ev.steps], steps: [ev.steps, ev.breath], breath: [ev.breath, ev.reveal], reveal: [ev.reveal, ev.cta], cta: [ev.cta, DURATION] };
  const prog = ['F', 'C', 'Dm', 'Bb'];
  const rows = []; for (let b = 0; b < sb + 4; b++) rows.push([b, 0, 4, prog[b % 4]]);
  const { chords, chordAt } = makeChords(clock, {
    F: { notes: ['A3', 'C4', 'F4'], bass: 'F2' }, C: { notes: ['G3', 'C4', 'E4'], bass: 'C2' },
    Dm: { notes: ['A3', 'D4', 'F4'], bass: 'D2' }, Bb: { notes: ['Bb3', 'D4', 'F4'], bass: 'Bb1' },
  }, rows);
  const HK = [
    [['C5', 0, 1], ['A4', 1, 1], ['C5', 2, 1], ['F5', 3, 2], ['E5', 5, 1], ['D5', 6, 2]],
    [['E5', 0, 1], ['D5', 1, 1], ['C5', 2, 2], ['G4', 4, 2], ['C5', 6, 2]],
    [['D5', 0, 1], ['F5', 1, 1], ['A5', 2, 2], ['G5', 4, 1], ['F5', 5, 1], ['D5', 6, 2]],
    [['F5', 0, 2], ['E5', 2, 1], ['D5', 3, 1], ['C5', 4, 3]],
  ];
  const lead = [];
  for (let b = 2; b < sb + 4; b++) lead.push(...placeBar(clock, HK[b % 4], b, b >= sb ? 12 : 0).filter((n) => n.t < ev.breath - 0.01 || n.t >= ev.reveal));
  const markers = { reveal: { t: ev.reveal, sync: 'av' }, cta: { t: ev.cta, sync: 'av' } };
  steps.forEach((s) => { markers['step' + (s.i + 1)] = { t: s.t0, sync: 'av' }; });
  const SCORE = { FPS, FORMAT, W, H, SAFE, WIDE, STYLE, DURATION, clock, T, BEAT, S, m, chords, chordAt, lead, ev, steps, markers, C };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();
