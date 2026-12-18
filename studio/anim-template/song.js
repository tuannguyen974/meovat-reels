const path = require('path');
const { SR, Bus, reverb } = require('./engine/audio/dsp');
const I = require('./engine/audio/instruments');
const MIX = require('./engine/audio/mix');
const Genre = require('./engine/audio/genres');
const sc = require('./score');
const { DURATION, ev, clock, steps } = sc;
const N = Math.ceil(DURATION * SR);
const bus = () => new Bus(N);
const drums = bus(), bass = bus(), pad = bus(), keys = bus(), lead = bus(), fx = bus(), verb = bus();
const kicks = [];
const B = (t) => Math.round(t / clock.BAR);
Genre.play('afrobeats', { clock, from: 2, to: B(ev.reveal), chordAt: sc.chordAt, buses: { drums, bass, pad: keys, keys }, kicks });
Genre.play('afrobeats', { clock, from: B(ev.reveal), to: B(ev.end), chordAt: sc.chordAt, buses: { drums, bass, pad: keys, keys }, kicks, gain: 1.1 });
clock.eachStep(0, 2, 8, (t, b, s) => fx.addMono(I.shaker(s % 2 ? 0.4 : 1, 20 + s), t, 0.1, 0.3));
clock.eachStep(0, 2, 4, (t) => { const c = sc.chordAt(t); for (const n of c.notes) keys.addMono(I.pluck(n + 12, { decay: 0.25 }), t, 0.08); });
for (const c of sc.chords) for (const n of c.notes) { const { L, R } = I.padNote(n, c.t1 - c.t0, { cutoff: 1400, attack: 0.3, release: 0.8 }); pad.addStereo(L, R, c.t0, 0.05); }
for (const n of sc.lead) { const x = I.marimba(n.midi, { thock: 0.2 }); lead.addMono(x, n.t, 0.36); verb.addMono(x, n.t, 0.13); }
fx.addMono(I.boing(), 0.02, 0.3);
fx.addMono(I.bwomp(), ev.problem, 0.35);
for (const s of steps) { fx.addMono(I.thwack(), s.t0, 0.5); fx.addMono(I.paperFwip(1, Math.round(s.t0 * 10)), s.t0 - 0.02, 0.25); s.hits.slice(0, 3).forEach((t, k) => fx.addMono(I.pop(0.9 + k * 0.15), t, 0.35)); }
fx.addMono(I.noiseSweep(ev.breath - (ev.reveal - clock.BAR), 300, 7000, { q: 0.9, shape: (x) => x * x, pink: true }), ev.reveal - clock.BAR, 0.3);
drums.addMono(I.crash(18), ev.reveal, 0.4); fx.addMono(I.subBoom(1.6), ev.reveal, 0.6);
[0, 1, 2, 3].forEach((k) => { const g = I.bell(2600 + k * 300, 0.5, 1.5, 4); fx.addMono(g, ev.reveal + 0.5 + k * 0.5, 0.15); verb.addMono(g, ev.reveal + 0.5 + k * 0.5, 0.2); });
fx.addMono(I.thwack(), ev.cta, 0.5); fx.addMono(I.pop(1), ev.cta + 0.5, 0.45); fx.addMono(I.pop(1.2), ev.cta + 1, 0.45);
MIX.sidechain([pad, bass], kicks, { depth: 0.4 });
const stems = { drums, bass, pad, keys, lead, fx, verb: reverb(verb, { room: 0.8, damp: 0.3 }) };
const GAIN = { drums: 0.55, bass: 0.8, pad: 2.0, keys: 0.9, lead: 1.0, fx: 0.9, verb: 1 };
const mix = MIX.mixdown(stems, GAIN, {});
MIX.highpass(mix, 25); MIX.gate(mix, ev.breath, ev.reveal); MIX.fadeOut(mix, DURATION - 1.2, DURATION);
const M = MIX.master(mix, 0.8, undefined, { lufs: -14 });
MIX.writeWav(path.join(__dirname, 'out', 'music.wav'), mix);
console.log(`wrote out/music.wav (${DURATION.toFixed(2)}s, ${M.lufs.toFixed(1)} LUFS)`);
