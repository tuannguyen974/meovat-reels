// SCORE: Mẹo tẩy cặn ấm siêu tốc bằng chanh/giấm (9:16 Reel, 26s)
(function () {
  const node = typeof require !== 'undefined';
  const U = node ? require('./engine/util') : globalThis.U;
  const MU = node ? require('./engine/music') : globalThis.MUSIC;
  const { m, makeClock, placeBar, makeChords } = MU;

  const FPS = 30;
  const FORMAT = U.pickFormat('9:16');
  const [W, H] = U.formatSize(FORMAT);
  const SAFE = U.safeArea(W, H);
  const WIDE = W / H > 1.2;
  const STYLE = 'flat';
  const clock = makeClock({ bpm: 120, offset: 0 }); // 1 bar = 2s
  const { T, BEAT } = clock;
  const DURATION = T(13); // 26s

  const ev = {
    hook: 0.15,
    s1: T(2), s2: T(4), s3: T(6),
    breath: T(7, 3.5),
    reveal: T(8),
    cta: T(10),
    end: DURATION,
  };
  const S = {
    hook: [0, ev.s1], step1: [ev.s1, ev.s2], step2: [ev.s2, ev.s3], step3: [ev.s3, ev.breath],
    breath: [ev.breath, ev.reveal], reveal: [ev.reveal, ev.cta], cta: [ev.cta, DURATION],
  };

  const { chords, chordAt } = makeChords(clock, {
    F: { notes: ['A3', 'C4', 'F4'], bass: 'F2' },
    C: { notes: ['G3', 'C4', 'E4'], bass: 'C2' },
    Dm: { notes: ['A3', 'D4', 'F4'], bass: 'D2' },
    Bb: { notes: ['Bb3', 'D4', 'F4'], bass: 'Bb1' },
  }, [
    [0, 0, 4, 'F'], [1, 0, 4, 'C'], [2, 0, 4, 'F'], [3, 0, 4, 'C'], [4, 0, 4, 'Dm'], [5, 0, 4, 'Bb'],
    [6, 0, 4, 'F'], [7, 0, 4, 'C'], [8, 0, 4, 'F'], [9, 0, 4, 'C'], [10, 0, 4, 'Dm'], [11, 0, 4, 'Bb'], [12, 0, 4, 'F'],
  ]);

  const HOOK = {
    a: [['C5', 0, 1], ['A4', 1, 1], ['C5', 2, 1], ['F5', 3, 2], ['E5', 5, 1], ['D5', 6, 2]],
    b: [['E5', 0, 1], ['D5', 1, 1], ['C5', 2, 2], ['G4', 4, 2], ['C5', 6, 2]],
    c: [['D5', 0, 1], ['F5', 1, 1], ['A5', 2, 2], ['G5', 4, 1], ['F5', 5, 1], ['D5', 6, 2]],
    d: [['F5', 0, 2], ['E5', 2, 1], ['D5', 3, 1], ['C5', 4, 3]],
  };
  const lead = [
    ...placeBar(clock, HOOK.a, 2), ...placeBar(clock, HOOK.b, 3), ...placeBar(clock, HOOK.c, 4), ...placeBar(clock, HOOK.d, 5),
    ...placeBar(clock, HOOK.a, 6), ...placeBar(clock, HOOK.b, 7).filter((n) => n.t < ev.breath - 0.01),
    ...placeBar(clock, HOOK.a, 8, 12), ...placeBar(clock, HOOK.b, 9, 12), ...placeBar(clock, HOOK.c, 10), ...placeBar(clock, HOOK.d, 11),
  ];

  // picture events that make sounds
  const lemons = [T(2, 1), T(2, 2), T(2, 3)]; // three lemon slices plop in
  const pour = T(3, 0); // vinegar splash
  const ding = T(5, 3); // timer done
  const scrubs = [T(6, 1), T(6, 2), T(6, 3), T(7, 0), T(7, 1), T(7, 2)];
  const sparkles = [T(8, 0), T(8, 2), T(9, 0), T(9, 2)];
  const ctaPops = [T(10, 1), T(10, 2)];

  const markers = {
    s1: { t: ev.s1, sync: 'av' },
    s2: { t: ev.s2, sync: 'av' },
    s3: { t: ev.s3, sync: 'av' },
    reveal: { t: ev.reveal, sync: 'av' },
    cta: { t: ev.cta, sync: 'av' },
  };

  const SCORE = { FPS, FORMAT, W, H, SAFE, WIDE, STYLE, DURATION, clock, T, BEAT, S, m, chords, chordAt, HOOK, lead, ev, markers, lemons, pour, ding, scrubs, sparkles, ctaPops };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();
