# TTS each line with the cloned voice, join with short pauses, write wav + subtitle timings
import sys, json, numpy as np, soundfile as sf
from vieneu import Vieneu
spec, ref, out_wav, out_subs = sys.argv[1:5]
d = json.load(open(spec, encoding='utf-8'))
tts = Vieneu(); sr = None; parts = []; subs = []; t = 0.3
for line in d['lines']:
    a = tts.infer(line, ref_audio=ref, denoise=True, temperature=0.8)
    a = np.asarray(a, dtype=np.float32).squeeze()
    sr = sr or getattr(tts, 'sample_rate', 48000)
    # trim leading/trailing near-silence
    idx = np.where(np.abs(a) > 0.02)[0]
    if len(idx): a = a[max(0, idx[0] - int(0.05 * sr)): idx[-1] + int(0.08 * sr)]
    if not parts: parts.append(np.zeros(int(0.3 * sr), np.float32))
    dur = len(a) / sr; subs.append(f"{t:.2f}|{t + dur:.2f}|{line}"); t += dur + 0.25
    parts += [a, np.zeros(int(0.25 * sr), np.float32)]
sf.write(out_wav, np.concatenate(parts), sr)
open(out_subs, 'w', encoding='utf-8').write('\n'.join(subs) + '\n'); print('ok', round(t, 1), 's', sr)
