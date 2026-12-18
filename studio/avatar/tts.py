import sys, time
from vieneu import Vieneu
ref, text, out = sys.argv[1], open(sys.argv[2],encoding='utf-8').read().strip(), sys.argv[3]
tts = Vieneu()
t=time.time()
audio = tts.infer(text, ref_audio=ref, denoise=True, temperature=0.8)
tts.save(audio, out); print("done", time.time()-t)
