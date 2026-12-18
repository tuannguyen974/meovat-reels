import sys, numpy as np, torch
from PIL import Image
from transformers import SegformerImageProcessor, AutoModelForSemanticSegmentation
m='mattmdjaga/segformer_b2_clothes'
proc=SegformerImageProcessor.from_pretrained(m); model=AutoModelForSemanticSegmentation.from_pretrained(m)
img=Image.open(sys.argv[1]).convert('RGB')
with torch.no_grad(): logits=model(**proc(images=img,return_tensors='pt')).logits
up=torch.nn.functional.interpolate(logits,size=img.size[::-1],mode='bilinear')
seg=up.argmax(1)[0].numpy().astype(np.uint8)
np.save(sys.argv[2],seg); print(model.config.id2label); print(np.unique(seg,return_counts=True))
