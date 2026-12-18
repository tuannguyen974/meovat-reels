const path = require('path');
const { SR, Bus, reverb } = require('./engine/audio/dsp');
const I = require('./engine/audio/instruments');
const MIX = require('./engine/audio/mix');
const Genre = require('./engine/audio/genres');
const sc = require('./score');
const { DURATION, ev, clock, segs } = sc;
const N = Math.ceil(DURATION * SR);
const bus = () => new Bus(N);
const drums = bus(), bass = bus(), pad = bus(), keys = bus(), lead = bus(), fx = bus(), verb = bus();
const kicks = [];
const ctaBar = Math.round(ev.cta / clock.BAR);
Genre.play('afrobeats', { clock, from: 0, to: ctaBar + 2, chordAt: sc.chordAt, buses: { drums, bass, pad: keys, keys }, kicks });
for (const c of sc.chords) for (const n of c.notes) { const { L, R } = I.padNote(n, c.t1 - c.t0, { cutoff: 1400, attack: 0.3, release: 0.8 }); pad.addStereo(L, R, c.t0, 0.05); }
for (const n of sc.lead) { const x = I.marimba(n.midi, { thock: 0.2 }); lead.addMono(x, n.t, 0.32); verb.addMono(x, n.t, 0.12); }
fx.addMono(I.boing(), ev.hook, 0.3);
for (const s of segs) { fx.addMono(I.thwack(), s.t0, 0.5); fx.addMono(I.paperFwip(1, Math.round(s.t0 * 10)), s.t0 - 0.02, 0.25); if (s.reveal != null) { fx.addMono(I.subBoom(0.8), s.reveal, 0.5); fx.addMono(I.bell(1760, 0.6, 2, 3.5), s.reveal, 0.3); } }
for (const t of sc.countdown) fx.addMono(I.woodTick(1.2), t, 0.4);
fx.addMono(I.thwack(), ev.cta, 0.5); fx.addMono(I.pop(1.1), ev.cta + 0.25, 0.4);
MIX.sidechain([pad, bass], kicks, { depth: 0.4 });
const stems = { drums, bass, pad, keys, lead, fx, verb: reverb(verb, { room: 0.8, damp: 0.3 }) };
const GAIN = { drums: 0.55, bass: 0.8, pad: 2.0, keys: 0.9, lead: 1.0, fx: 0.9, verb: 1 };
const mix = MIX.mixdown(stems, GAIN, {});
MIX.highpass(mix, 25); MIX.fadeOut(mix, DURATION - 1.2, DURATION);
const M = MIX.master(mix, 0.8, undefined, { lufs: -14 });
MIX.writeWav(path.join(__dirname, 'out', 'music.wav'), mix);
console.log(`wrote out/music.wav (${DURATION.toFixed(2)}s, ${M.lufs.toFixed(1)} LUFS)`);
