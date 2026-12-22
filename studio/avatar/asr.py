import sys, librosa
from transformers import pipeline
p = pipeline("automatic-speech-recognition", model="openai/whisper-small", device="cpu")
for f in sys.argv[1:]:
    a,_ = librosa.load(f, sr=16000)
    r = p(a, generate_kwargs={"language":"vi","task":"transcribe"}, chunk_length_s=30, return_timestamps=True)
    print("==", f); print(r["text"])
    for c in r["chunks"]: print(c["timestamp"], c["text"])
