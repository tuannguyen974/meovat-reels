# Video avatar AI (nhép môi) – chạy hoàn toàn trên CPU, công cụ miễn phí

Ảnh mẫu, giọng mẫu và file mô tả `avatar-mau.yaml` **không** nằm trong kho này (kho Public).
Chúng ở máy của Tuấn: `Documents\MeoVat-Avatar\` và trong thư mục dự án `/mnt/project-files/avatar-data/`.
`avatar-mau.yaml` là nguồn chuẩn cho mọi video avatar.

Mỗi video phải bật nhãn "Nội dung AI" khi đăng (FB, TikTok, YouTube) và có chữ "Nội dung tạo bằng AI" trên khung hình.

## Cài đặt (một lần)
- SadTalker (`git clone https://github.com/OpenTalker/SadTalker`), checkpoints + gfpgan weights từ GitHub releases,
  venv Python 3.10: torch 2.0.1, torchvision 0.15.2, numpy 1.23.5, librosa 0.9.2, basicsr 1.4.2, facexlib, gfpgan, `setuptools<70`, transformers 4.36.2.
  Vá `src/utils/paste_pic.py`: dán mặt bằng mặt nạ elip mờ + đệm viền (thay seamlessClone, tránh lỗi khi mặt sát mép ảnh).
- Giọng: venv Python 3.12, `pip install vieneu "tokenizers<0.23"` (VieNeu-TTS v3 Turbo, Apache-2.0).
- Ảnh: venv `torch diffusers transformers`, model `Uminosachi/realisticVisionV51_v51VAE-inpainting`, `mattmdjaga/segformer_b2_clothes`.
- Hugging Face: đặt `HF_HUB_DISABLE_XET=1` nếu mạng chặn máy chủ xet.

## Mỗi video
1. Viết `content/avatar/<ngày>-2000-<slug>.json` (title, series, card, lines: 5–6 câu, tổng ~19 giây).
2. `gen_audio.py <json> giong-mau-ref.wav av/<ngày>.wav av/<ngày>.subs` → giọng nhân bản + mốc phụ đề.
3. `overlay.py "<title>" "<series>" "<card>" av/<ngày>-overlay.png`
4. Âm 16 kHz rồi `render_list.sh <mau_v2.jpg> av/<ngày>-16k.wav` (~13 phút/video trên 4 nhân CPU).
5. `enhance.py <raw.mp4> <sharp.mp4>` (GFPGAN vùng mặt).
6. `compose.py <sharp.mp4> av/<ngày>.wav av/<ngày>.subs av/<ngày>-overlay.png videos/<ngày>-2000-<slug>.mp4`
