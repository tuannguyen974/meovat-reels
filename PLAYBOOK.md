# Quy trình tự động Reels "Mẹo Vặt Mỗi Ngày" (T's Blog)

Kế hoạch gốc: https://claude.ai/artifact/7pjGTDZQpVcTvmGt74VFDf

## Tài khoản
- Metricool brand `blogId` 9026399 (Asia/Bangkok): Facebook T's Blog, TikTok @tuannguyen7794, YouTube.
- Windsor.ai `facebook_organic` account 916106075121434 (đọc số liệu Page).
- Video công khai: https://raw.githubusercontent.com/tuannguyen974/meovat-reels/main/videos/<file>.mp4

## Lịch đăng (20:00 giờ VN, mỗi ngày 1 Reels)
| Ngày | Slug | Ý tưởng | Câu mở 3 giây | Hashtag chủ đề | Trạng thái |
|---|---|---|---|---|---|
| 2026-12-21 | tay-can-am | Tẩy cặn ấm bằng chanh/giấm | Ấm đun nước nhà bạn có lớp cặn trắng này không? | #donnhadontet | ĐÃ HẸN (Metricool 474031138) |
| 2026-12-22 | rau-thom | Bảo quản rau thơm tươi 2 tuần | Rau mùi mua về hai hôm đã héo? | #meobepnuc | |
| 2026-12-23 | goi-qua | Gói quà Giáng sinh/Tết bằng giấy báo | Món quà trước/sau khi gói | #tietkiem | |
| 2026-12-24 | giu-am-phong | Giữ ấm phòng ngủ không cần máy sưởi | Phòng lạnh quá? Thử 3 cách này | #meovatcuocsong | |
| 2026-12-25 | boc-toi | Bóc tỏi nhanh trong 10 giây | Đếm ngược 10 giây | #meobepnuc | |
| 2026-12-26 | gap-quan-ao | Gấp quần áo gọn cho tủ nhỏ | Tủ bừa bộn → gọn gàng | #donnhadontet | |
| 2026-12-27 | lam-sach-rem | Làm sạch rèm không cần tháo | Đừng tháo rèm ra giặt nữa! (kết: Tuần sau muốn xem mẹo gì?) | #donnhadontet | |
| 2026-12-28 | tiet-kiem-dien | Tiết kiệm tiền điện mùa lạnh | Hóa đơn điện tháng này tăng? | #tietkiem | |
| 2026-12-29 | chong-dau-ban | Chống dầu bắn khi chiên | Cảnh dầu bắn tung tóe | #meobepnuc | |
| 2026-12-30 | khu-mui-tu-lanh | Khử mùi tủ lạnh bằng bã cà phê | Mở tủ lạnh ra là có mùi? Thử cái này | #donnhadontet | |
| 2026-12-31 | ra-dong-thit | Rã đông thịt nhanh, an toàn | Quên rã đông thịt? Cứu ngay | #meobepnuc | |
| 2027-01-01 | go-roi-day | Gỡ rối dây sạc gọn trong 1 phút | Năm mới gọn gàng: cảnh mớ dây rối | #meovatcuocsong | |
| 2027-01-02 | lau-kinh | Lau kính không vệt bằng giấy báo | Cảnh trước/sau cửa kính | #donnhadontet | |
| 2027-01-03 | sac-pin | Sạc điện thoại đúng cách, bền pin | Bạn đang sạc sai cách | #meovatcuocsong | |

## Mỗi lần chạy (giữ gọn để tiết kiệm lượt dùng)
1. Chọn ngày sớm nhất chưa có trạng thái "ĐÃ HẸN" và cách hôm nay tối đa 3 ngày. Không có thì bỏ qua bước 2–5.
2. Làm video bằng skill animation-studio: `cp -r studio/tay-can-am studio/<slug>`, viết lại `score.js` + `film.js` (giữ cấu trúc: hook 0–4s, BƯỚC 1/2/3 mỗi bước 1 câu chữ to, cảnh trước/sau, CTA "Comment 1 hoặc 2"), 9:16, 20–30 giây, chữ Inter 800 tiếng Việt, chỉ đưa mẹo an toàn, đúng sự thật. Render `node song.js && node engine/render.js video && node engine/render.js mux && node engine/render.js verify`. Xem `render.js sheet` 1 lần để kiểm tra chữ không bị che.
3. Copy MP4 vào `videos/<ngày>-<slug>.mp4`, chú thích vào `videos/<ngày>-caption.txt` (dòng 1: từ khóa + lợi ích; dòng 2–4: 3 bước; câu hỏi mời bình luận; hashtag `#meovat #meovatcuocsong #meohay` + hashtag chủ đề). Không commit thư mục `out/`.
4. Commit + push lên `main`, kiểm tra link raw trả 200.
5. Metricool `createScheduledPost` blogId 9026399, 20:00 Asia/Bangkok, providers facebook (REEL), tiktok, youtube (short, madeForKids false, category HOWTO_STYLE, tiêu đề có #shorts). Ghi id vào cột Trạng thái, commit.
6. Báo cáo: Metricool `getScheduledPosts` (trạng thái bài hôm qua) + số liệu Reels/Page hôm qua (Windsor `facebook_organic` hoặc Metricool analytics: lượt xem, tiếp cận, tương tác, người theo dõi mới). Viết 4–6 dòng tiếng Việt.
