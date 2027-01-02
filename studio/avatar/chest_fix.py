# repaint the bare neckline area as a modest crew-neck top
import sys, numpy as np, torch
from PIL import Image, ImageFilter
from diffusers import StableDiffusionInpaintPipeline, DPMSolverMultistepScheduler
src, segf, out = sys.argv[1:4]
img = Image.open(src).convert('RGB'); s = np.load(segf)
m = np.zeros(s.shape, bool); m[1180:1560, 260:960] = True
m &= (s != 2)  # leave the hair alone
mask = Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(6))
box = (140, 900, 1080, 1840); crop = img.crop(box); mc = mask.crop(box); W = H = 640
pipe = StableDiffusionInpaintPipeline.from_pretrained('Uminosachi/realisticVisionV51_v51VAE-inpainting', torch_dtype=torch.float32, safety_checker=None)
pipe.scheduler = DPMSolverMultistepScheduler.from_config(pipe.scheduler.config, use_karras_sigmas=True)
r = pipe(prompt="RAW photo, woman wearing a white crew-neck cotton t-shirt under a light blue apron, high round neckline covering the collarbones, soft light, photorealistic",
         negative_prompt="bare chest, cleavage, skin, low neckline, strapless, nsfw, deformed, blurry",
         image=crop.resize((W, H)), mask_image=mc.resize((W, H)), height=H, width=W, num_inference_steps=28, guidance_scale=7,
         generator=torch.Generator().manual_seed(3)).images[0].resize(crop.size, Image.LANCZOS)
img.paste(Image.composite(r, crop, mc), box[:2]); img.save(out, quality=95)
