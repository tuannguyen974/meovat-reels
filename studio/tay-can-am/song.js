// SONG: bouncy afrobeat-ish backing + marimba hook, every sfx tied to a score event.
const path = require('path');
const { SR, Bus, reverb } = require('./engine/audio/dsp');
const I = require('./engine/audio/instruments');
const MIX = require('./engine/audio/mix');
const Genre = require('./engine/audio/genres');
const sc = require('./score');
const { T, DURATION, m, ev, clock } = sc;

const N = Math.ceil(DURATION * SR);
const bus = () => new Bus(N);
const drums = bus(), bass = bus(), pad = bus(), keys = bus(), lead = bus(), fx = bus(), verb = bus();

// backing groove from the step cards to the end (hook bars stay light)
const kicks = [];
Genre.play('afrobeats', { clock, from: 2, to: 8, chordAt: sc.chordAt, buses: { drums, bass, pad: keys, keys }, kicks });
Genre.play('afrobeats', { clock, from: 8, to: 12, chordAt: sc.chordAt, buses: { drums, bass, pad: keys, keys }, kicks, gain: 1.1 });
// the held breath before the reveal: silence
// intro: just shaker + pluck stabs
clock.eachStep(0, 2, 8, (t, b, s) => { fx.addMono(I.shaker(s % 2 ? 0.4 : 1, 20 + s), t, 0.1, 0.3); });
clock.eachStep(0, 2, 4, (t) => { const c = sc.chordAt(t); for (const n of c.notes) keys.addMono(I.pluck(n + 12, { decay: 0.25 }), t, 0.08); });

for (const c of sc.chords) {
  if (c.t0 >= ev.cta + 4) continue;
  for (const n of c.notes) { const { L, R } = I.padNote(n, c.t1 - c.t0, { cutoff: 1400, attack: 0.3, release: 0.8 }); pad.addStereo(L, R, c.t0, 0.06); }
}

for (const n of sc.lead) { const x = I.marimba(n.midi, { thock: 0.2 }); lead.addMono(x, n.t, 0.42); verb.addMono(x, n.t, 0.15); }

// sfx
fx.addMono(I.boing(), ev.hook, 0.35);
for (const t of [ev.s1, ev.s2, ev.s3, ev.cta]) { fx.addMono(I.thwack(), t, 0.5); fx.addMono(I.paperFwip(1, Math.round(t * 10)), t - 0.02, 0.25); }
sc.lemons.forEach((t, i) => fx.addMono(I.pop(0.8 + i * 0.15), t, 0.5));
fx.addMono(I.noiseSweep(0.4, 1500, 300, { q: 1, pink: true }), sc.pour, 0.3);
fx.addMono(I.bell(1760, 0.8, 2, 3.5), sc.ding, 0.35);
sc.scrubs.forEach((t, i) => fx.addMono(I.noiseSweep(0.18, 2500 + i * 200, 5000, { q: 1.5 }), t, 0.2));
fx.addMono(I.noiseSweep(ev.breath - T(7), 300, 7000, { q: 0.9, shape: (x) => x * x, pink: true }), T(7), 0.3);
drums.addMono(I.crash(18), ev.reveal, 0.4);
fx.addMono(I.subBoom(1.6), ev.reveal, 0.6);
sc.sparkles.forEach((t, i) => { const g = I.bell(2600 + i * 300, 0.5, 1.5, 4); fx.addMono(g, t + 0.01, 0.18); verb.addMono(g, t, 0.2); });
sc.ctaPops.forEach((t, i) => fx.addMono(I.pop(1 + i * 0.2), t, 0.5));
bass.addMono(I.bass(m('F2'), 3, { bright: 0.3, sub: 1 }), T(12), 0.5);

MIX.sidechain([pad, bass], kicks, { depth: 0.4 });
const stems = { drums, bass, pad, keys, lead, fx, verb: reverb(verb, { room: 0.8, damp: 0.3 }) };
const GAIN = { drums: 0.55, bass: 0.8, pad: 2.0, keys: 0.9, lead: 1.0, fx: 0.9, verb: 1 };
const out = path.join(__dirname, 'out');
const mix = MIX.mixdown(stems, GAIN, { stemDir: process.env.STEMS ? out : null });
MIX.highpass(mix, 25);
MIX.gate(mix, ev.breath, ev.reveal);
MIX.fadeOut(mix, DURATION - 1.5, DURATION);
const M = MIX.master(mix, 0.8, undefined, { lufs: parseFloat(process.env.LUFS || '-14') });
MIX.writeWav(path.join(out, 'music.wav'), mix);
console.log(`wrote out/music.wav (${DURATION.toFixed(2)}s, ${M.lufs.toFixed(1)} LUFS)`);
