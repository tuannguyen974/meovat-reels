# title bar + bottom tip card + AI label + page name, transparent 1080x1920 png
import sys, json
from PIL import Image, ImageDraw, ImageFont
title, sub, card, out = sys.argv[1:5]
W, H = 1080, 1920; B = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
im = Image.new("RGBA", (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
def fit(t, size, maxw):
    while True:
        f = ImageFont.truetype(B, size)
        if d.textlength(t, font=f) <= maxw or size < 30: return f
        size -= 2
d.rounded_rectangle((40, 110, W - 40, 300), 30, fill=(255, 196, 0, 235))
f = fit(title, 64, W - 140); d.text(((W - d.textlength(title, font=f)) / 2, 130), title, font=f, fill=(30, 30, 30))
f2 = fit(sub, 44, W - 140); d.text(((W - d.textlength(sub, font=f2)) / 2, 215), sub, font=f2, fill=(30, 30, 30))
f3 = fit(card, 46, W - 140)
d.rounded_rectangle((40, 1560, W - 40, 1680), 30, fill=(0, 0, 0, 170))
d.text(((W - d.textlength(card, font=f3)) / 2, 1592), card, font=f3, fill=(255, 255, 255))
f4 = ImageFont.truetype(B, 32)
d.rounded_rectangle((40, 1800, 400, 1860), 20, fill=(0, 0, 0, 150)); d.text((60, 1810), "Nội dung tạo bằng AI", font=f4, fill=(255, 255, 255))
t = "@Mẹo Vặt Mỗi Ngày"; d.text((W - 60 - d.textlength(t, font=f4), 1810), t, font=f4, fill=(255, 255, 255), stroke_width=2, stroke_fill=(0, 0, 0))
im.save(out)
