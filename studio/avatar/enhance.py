# GFPGAN on a fixed face region of every frame (much faster than full-frame detection)
import sys, cv2, os
from gfpgan import GFPGANer
src, dst = sys.argv[1], sys.argv[2]
x0, y0, x1, y1 = [int(v) for v in sys.argv[3].split(',')] if len(sys.argv) > 3 else (190, 400, 990, 1300)
W = '/home/user/work/SadTalker/gfpgan/weights'
os.chdir('/home/user/work/SadTalker')
r = GFPGANer(model_path=f'{W}/GFPGANv1.4.pth', upscale=1, arch='clean', channel_multiplier=2, bg_upsampler=None)
cap = cv2.VideoCapture(src); fps = cap.get(cv2.CAP_PROP_FPS)
w, h = int(cap.get(3)), int(cap.get(4))
out = cv2.VideoWriter(dst, cv2.VideoWriter_fourcc(*'mp4v'), fps, (w, h)); n = 0
while True:
    ok, f = cap.read()
    if not ok: break
    crop = f[y0:y1, x0:x1].copy()
    _, _, res = r.enhance(crop, has_aligned=False, only_center_face=True, paste_back=True, weight=0.6)
    if res is not None: f[y0:y1, x0:x1] = res
    out.write(f); n += 1
    if n % 100 == 0: print(n, flush=True)
out.release(); print('frames', n)
