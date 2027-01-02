import sys, numpy as np, torch
from PIL import Image, ImageFilter
from diffusers import StableDiffusionInpaintPipeline, DPMSolverMultistepScheduler
src, segf, out, seed = sys.argv[1], sys.argv[2], sys.argv[3], int(sys.argv[4])
img = Image.open(src).convert('RGB'); s = np.load(segf)
keep = np.isin(s, [2, 3, 11]); keep[1120:, :] &= (s[1120:, :] == 2)
mask = Image.fromarray(((~keep) * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(4))
W, H = 576, 1024
pipe = StableDiffusionInpaintPipeline.from_pretrained('Uminosachi/realisticVisionV51_v51VAE-inpainting', torch_dtype=torch.float32, safety_checker=None)
pipe.scheduler = DPMSolverMultistepScheduler.from_config(pipe.scheduler.config, use_karras_sigmas=True)
torch.set_num_threads(4)
prompt = ("RAW photo, young woman standing in a bright modern kitchen, wearing a cute pastel cream linen apron over a modest "
          "light blue short-sleeve home dress with a high round neckline, white kitchen cabinets, plants, wooden countertop, "
          "soft window daylight, cozy, high quality, sharp focus, 8k")
neg = "cleavage, low neckline, revealing, nsfw, deformed, extra arms, bad hands, blurry, lowres, text, watermark, cartoon"
r = pipe(prompt=prompt, negative_prompt=neg, image=img.resize((W, H)), mask_image=mask.resize((W, H)), height=H, width=W,
         num_inference_steps=28, guidance_scale=6.5, generator=torch.Generator().manual_seed(seed)).images[0]
r = r.resize(img.size, Image.LANCZOS)
# paste original face/hair back through the soft mask
m = mask.filter(ImageFilter.GaussianBlur(6))
Image.composite(r, img, m).save(out, quality=95)
