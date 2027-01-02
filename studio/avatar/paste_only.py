# re-run SadTalker preprocessing for crop_info, then paste an existing face video back
import sys, os
sys.path.insert(0, os.getcwd())
from src.utils.preprocess import CropAndExtract
from src.utils.init_path import init_path
from src.utils.paste_pic import paste_pic
face_video, pic, audio, out, tmpdir = sys.argv[1:6]
paths = init_path('./checkpoints', os.path.join(os.getcwd(), 'src/config'), 256, False, 'full')
pm = CropAndExtract(paths, 'cpu')
os.makedirs(tmpdir, exist_ok=True)
_, _, crop_info = pm.generate(pic, tmpdir, 'full', source_image_flag=True, pic_size=256)
paste_pic(face_video, pic, crop_info, audio, out, extended_crop=False)
