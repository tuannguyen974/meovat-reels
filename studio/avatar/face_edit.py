# low-strength img2img on the face crop to refine features, then blend back
import sys, numpy as np, torch
from PIL import Image, ImageFilter, ImageDraw
from diffusers import StableDiffusionInpaintPipeline, DPMSolverMultistepScheduler
src, out, seed, strength = sys.argv[1], sys.argv[2], int(sys.argv[3]), float(sys.argv[4])
img = Image.open(src).convert('RGB')
box = (330, 420, 1030, 1220)  # face + some hair, 700x800
crop = img.crop(box); W, H = 512, 576
m = Image.new('L', crop.size, 0); d = ImageDraw.Draw(m)
d.ellipse((90, 180, 610, 790), fill=255); m = m.filter(ImageFilter.GaussianBlur(25))
pipe = StableDiffusionInpaintPipeline.from_pretrained('Uminosachi/realisticVisionV51_v51VAE-inpainting', torch_dtype=torch.float32, safety_checker=None)
pipe.scheduler = DPMSolverMultistepScheduler.from_config(pipe.scheduler.config, use_karras_sigmas=True)
prompt = ("RAW photo, close-up portrait of a beautiful young eurasian woman, half vietnamese half european features, "
          "soft double eyelids, defined nose bridge, light natural makeup, glowing smooth skin, gentle smile, "
          "soft studio light, sharp focus, photorealistic, 8k")
neg = "deformed, asymmetric eyes, cartoon, painting, plastic skin, heavy makeup, blurry, lowres, old, child"
r = pipe(prompt=prompt, negative_prompt=neg, image=crop.resize((W, H)), mask_image=m.resize((W, H)), height=H, width=W,
         strength=strength, num_inference_steps=30, guidance_scale=6.0, generator=torch.Generator().manual_seed(seed)).images[0]
r = r.resize(crop.size, Image.LANCZOS)
crop2 = Image.composite(r, crop, m)
img.paste(crop2, box[:2]); img.save(out, quality=95)
