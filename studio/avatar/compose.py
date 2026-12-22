# build final 9:16 reel: video + overlay png + timed subtitles + clean audio
import sys, subprocess
from PIL import Image, ImageDraw, ImageFont
video, audio, subs, overlay, out = sys.argv[1:6]
B = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
f = ImageFont.truetype(B, 54)
inputs = ['-i', video, '-i', audio, '-i', overlay]; chain = '[0:v][2:v]overlay=0:0[v0]'; last = 'v0'
for i, line in enumerate(open(subs, encoding='utf-8').read().strip().splitlines()):
    a, b, text = line.split('|', 2)
    im = Image.new('RGBA', (1080, 200), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    words, lines, cur = text.split(), [], ''
    for wd in words:
        t = (cur + ' ' + wd).strip()
        if d.textlength(t, font=f) > 960: lines.append(cur); cur = wd
        else: cur = t
    lines.append(cur)
    for j, l in enumerate(lines):
        d.text(((1080 - d.textlength(l, font=f)) / 2, 20 + j * 70), l, font=f, fill=(255, 230, 0), stroke_width=5, stroke_fill=(0, 0, 0))
    p = f'/tmp/sub_{i}.png'; im.save(p); inputs += ['-i', p]
    chain += f';[{last}][{i+3}:v]overlay=0:1290:enable=\'between(t,{a},{b})\'[v{i+1}]'; last = f'v{i+1}'
cmd = ['ffmpeg', '-loglevel', 'error', '-y', *inputs, '-filter_complex', chain, '-map', f'[{last}]', '-map', '1:a',
       '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p', '-r', '25', '-c:a', 'aac', '-b:a', '160k',
       '-shortest', '-movflags', '+faststart', out]
subprocess.run(cmd, check=True); print('ok', out)
