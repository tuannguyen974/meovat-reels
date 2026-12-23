# Quy trình tự động Reels "Mẹo Vặt Mỗi Ngày" (T's Blog)

Kế hoạch gốc: https://claude.ai/artifact/7pjGTDZQpVcTvmGt74VFDf

## Tài khoản
- Metricool brand `blogId` 9026399 (Asia/Bangkok): Facebook T's Blog, TikTok @tuannguyen7794, YouTube.
- Windsor.ai `facebook_organic` account 916106075121434 (đọc số liệu Page).
- Video công khai: https://raw.githubusercontent.com/tuannguyen974/meovat-reels/main/videos/<file>.mp4


## Metricool hết lượt miễn phí (21/12/2026)
- Từ 21/12 Metricool báo "account limit": bài trên Metricool không lên nữa. Tuấn chọn đăng Facebook trực tiếp, không trả phí.
- Đã hẹn thẳng trên Facebook qua Windsor (facebook_organic_create_video_post / create_photo_post, scheduled_publish_time UTC) đủ lịch 21/12–03/01: 11:30 + 20:00 hoạt hình; 08:30 ảnh gợi mở + 18:30 video avatar 21–27/12 (luồng này lo, luồng avatar không đăng nữa).
- IG/TikTok/YouTube: chờ Tuấn nối vào Windsor (gói Windsor đang Trial). Threads không đăng video qua Windsor được.
- Các bài cũ trên Metricool để nguyên (sẽ báo lỗi), không xóa.

## Kênh đăng (cập nhật 20/12/2026)
- TikTok: kênh mới @mo.vt24 (KHÔNG dùng kênh chính @tuannguyen7794 nữa).
- Instagram @nstuan794 (Reels) + Threads @nstuan794: thêm vào bài Facebook (cùng caption câu hỏi A/B), providers facebook+instagram+threads, instagramData {type: REEL, showReelOnFeed: true}, threadsData {}.
- Bài thứ hai giữ TikTok + YouTube như cũ.
- Khung 08:30 và 18:30 (21–27/12 trở đi) thuộc luồng video avatar, xem /mnt/project-files/reels/avatar-tuan-1/LICH-DANG.md. Không xếp bài hoạt hình vào 2 khung này.

## TẠM DỪNG (18/12/2026, theo yêu cầu của Tuấn)
Tuấn muốn ưu tiên video avatar có hình và giọng. KHÔNG làm thêm video hoạt hình / danh sách / đúng-sai và KHÔNG hẹn giờ lô mới cho tới khi Tuấn nói tiếp. Các bài đã hẹn đến 03/01 giữ nguyên, không xóa.
Lô 04–10/01 (13 video, thiếu 2027-01-10-1130) ĐÃ HẸN DỒN vào 19–21/12 theo yêu cầu Tuấn (đăng hết trong 3 ngày), mỗi video 2 bài (FB / TT+YT), thêm khung 07:30, 17:00, 21:30:
- 19/12: 07:30 danh-bong-dong · 11:30 list 01-04 · 17:00 luoc-trung · 20:00 chon-ca-tuoi · 21:30 quiz 01-05
- 20/12: 07:30 khay-hop-giay · 11:30 list 01-06 · 17:00 say-giay · 20:00 chong-moc · 21:30 quiz 01-07
- 21/12: 07:30 list 01-08 · 11:30 khu-tanh-tay · 17:00 quiz 01-09 · (20:00 tay-can-am đã hẹn trước)
Video list 01-04..09 đã render lại bỏ nhãn "Mẹo Tết #". Các dòng Bảng A/B ngày 04–10/01 KHÔNG còn đăng ngày đó nữa (lịch 04/01 trở đi đang trống).
Bước tiếp theo theo Tuấn: video mô phỏng người + giọng (avatar), làm ở thread khác.

## Hai khung giờ mỗi ngày (giờ VN)
- **20:00 – video hoạt hình** (mẫu nhanh `studio/anim-template`: chỉ viết `content/<ngày>-2000-<slug>.js` với đạo cụ emoji + chuyển động chop/drop/cover/wipe/pour/spin, rồi `studio/anim-template/make.sh`). Mẫu vẽ tay `studio/tay-can-am` chỉ dùng cho video đặc biệt. Bảng A.
- **11:30 – video mẫu danh sách / đúng-sai** (mẫu `studio/list-template`, chỉ viết file nội dung `content/<ngày>-1130.js` rồi chạy `studio/list-template/make.sh content/<ngày>-1130.js videos/<ngày>-1130.mp4`). Bảng B.
- Sau 2 tuần (từ 04/01) gọi Metricool `getBestTimeToPostByNetwork` để chỉnh 2 khung giờ.

## Bảng A – 20:00 hoạt hình
| Ngày | Slug | Ý tưởng | Câu mở 3 giây | Hashtag chủ đề | Sản phẩm Shopee | Trạng thái |
|---|---|---|---|---|---|---|
| 2026-12-21 | tay-can-am | Tẩy cặn ấm bằng chanh/giấm | Ấm đun nước nhà bạn có lớp cặn trắng này không? | #donnhadontet | | ĐÃ HẸN (FB+TT+YT chung 1 bài: 474031138) |
| 2026-12-22 | rau-thom | Bảo quản rau thơm tươi 2 tuần | Rau mùi mua về hai hôm đã héo? | #meobepnuc | | ĐÃ HẸN (anim-template, FB + TT/YT riêng) |
| 2026-12-23 | goi-qua | Gói quà Giáng sinh/Tết bằng giấy báo | Món quà trước/sau khi gói | #tietkiem | | ĐÃ HẸN (anim-template, FB + TT/YT riêng) |
| 2026-12-24 | giu-am-phong | Giữ ấm phòng ngủ không cần máy sưởi | Phòng lạnh quá? Thử 3 cách này | #meovatcuocsong | | ĐÃ HẸN (anim-template, FB + TT/YT riêng) |
| 2026-12-25 | boc-toi | Bóc tỏi nhanh trong 10 giây | Đếm ngược 10 giây | #meobepnuc | | ĐÃ HẸN (anim-template, FB + TT/YT riêng) |
| 2026-12-26 | gap-quan-ao | Gấp quần áo gọn cho tủ nhỏ | Tủ bừa bộn → gọn gàng | #donnhadontet | | ĐÃ HẸN (anim-template, FB + TT/YT riêng) |
| 2026-12-27 | lam-sach-rem | Làm sạch rèm không cần tháo | Đừng tháo rèm ra giặt nữa! (kết: Tuần sau muốn xem mẹo gì?) | #donnhadontet | | ĐÃ HẸN (anim-template, FB + TT/YT riêng) |
| 2026-12-28 | tiet-kiem-dien | Tiết kiệm tiền điện mùa lạnh | Hóa đơn điện tháng này tăng? | #tietkiem | | ĐÃ HẸN (anim-template, FB + TT/YT riêng) |
| 2026-12-29 | chong-dau-ban | Chống dầu bắn khi chiên | Cảnh dầu bắn tung tóe | #meobepnuc | | ĐÃ HẸN (anim-template, FB + TT/YT riêng) |
| 2026-12-30 | khu-mui-tu-lanh | Khử mùi tủ lạnh bằng bã cà phê | Mở tủ lạnh ra là có mùi? Thử cái này | #donnhadontet | | ĐÃ HẸN (anim-template, FB + TT/YT riêng) |
| 2026-12-31 | ra-dong-thit | Rã đông thịt nhanh, an toàn | Quên rã đông thịt? Cứu ngay | #meobepnuc | | ĐÃ HẸN (anim-template, FB + TT/YT riêng) |
| 2027-01-01 | go-roi-day | Gỡ rối dây sạc gọn trong 1 phút | Năm mới gọn gàng: cảnh mớ dây rối | #meovatcuocsong | | ĐÃ HẸN (anim-template, FB + TT/YT riêng) |
| 2027-01-02 | lau-kinh | Lau kính không vệt bằng giấy báo | Cảnh trước/sau cửa kính | #donnhadontet | | ĐÃ HẸN (anim-template, FB + TT/YT riêng) |
| 2027-01-03 | sac-pin | Sạc điện thoại đúng cách, bền pin | Bạn đang sạc sai cách | #meovatcuocsong | | ĐÃ HẸN (anim-template, FB + TT/YT riêng) |

Từ 01/01/2027 trở đi, mỗi lần viết ý tưởng mới cho bảng A và B thì đặt tên chuỗi **"Mẹo Tết #N"** (đánh số liên tục (đã dùng #1–#6 đến 03/01, tiếp theo là #7) đến #30 vào 06/02/2027), ưu tiên dọn nhà, sắm Tết, bếp Tết, tiết kiệm. Mỗi Chủ nhật viết sẵn 14 ý tưởng cho tuần sau vào hai bảng.

## Bảng B – 11:30 danh sách / đúng-sai
| Ngày | File nội dung | Kiểu | Sản phẩm Shopee | Trạng thái |
|---|---|---|---|---|
| 2026-12-22 | content/2026-12-22-1130.js | 3 mẹo tiết kiệm gas | | ĐÃ HẸN (FB / TT+YT: 474051977 / 474052422) |
| 2026-12-23 | content/2026-12-23-1130.js | Đúng/sai chuối | | ĐÃ HẸN (FB / TT+YT: 474051995 / 474052430) |
| 2026-12-24 | content/2026-12-24-1130.js | 3 mẹo phơi đồ | | ĐÃ HẸN (FB / TT+YT: 474052443 / 474052454) |
| 2026-12-25 | content/2026-12-25-1130.js | Đúng/sai bếp | | ĐÃ HẸN (FB / TT+YT: 474052468 / 474052475) |
| 2026-12-26 | content/2026-12-26-1130.js | 3 mẹo khử mùi giày | | ĐÃ HẸN (FB / TT+YT: 474052833 / 474052841) |
| 2026-12-27 | content/2026-12-27-1130.js | Đúng/sai chất tẩy | | ĐÃ HẸN (FB / TT+YT: 474052849 / 474052858) |
| 2026-12-28 | content/2026-12-28-1130.js | 3 mẹo tiết kiệm nước | | ĐÃ HẸN (FB / TT+YT: 474052871 / 474052889) |
| 2026-12-29 | content/2026-12-29-1130.js | Đúng/sai dọn nhà | | ĐÃ HẸN |
| 2026-12-30 | content/2026-12-30-1130.js | 3 mẹo xếp tủ lạnh | | ĐÃ HẸN |
| 2026-12-31 | content/2026-12-31-1130.js | Đúng/sai tiệc tất niên | | ĐÃ HẸN |
| 2027-01-01 | content/2027-01-01-1130.js | Mẹo Tết #1 dọn nhà | | ĐÃ HẸN |
| 2027-01-02 | content/2027-01-02-1130.js | Mẹo Tết #3 sắm Tết | | ĐÃ HẸN |
| 2027-01-03 | content/2027-01-03-1130.js | Mẹo Tết #5 hoa Tết | | ĐÃ HẸN |

## Quy tắc nội dung
- Reels 15–25 giây; khung đầu tiên đã là kết quả hoặc câu hỏi đau, chữ to giữa màn hình, không logo, không giới thiệu.
- Chỉ mẹo an toàn, đúng sự thật; không mẹo điện, gas, trộn hóa chất nguy hiểm (trừ khi là cảnh báo).
- Cột Sản phẩm Shopee: ghi 1 món thật sự dùng trong mẹo. Khi Tuấn đã có link Shopee Affiliate (ghi ở mục Link bên dưới), đưa link vào `firstCommentText` của bài Facebook kèm chữ "link tiếp thị liên kết". Chưa có link thì để trống.

## Chú thích theo nền tảng (từ 23/12/2026)
Theo `SEO.md` trong skill `san-xuat-video-avatar` (repo meovat; bản sao `/mnt/project-files/seo/SEO.md`). Tóm tắt:
- Dòng 1 là cụm từ người ta thật sự tìm + lợi ích; các bước đánh số; câu hỏi thật, không viết "Comment 1 hoặc 2".
- Facebook, Instagram: 3–4 hashtag, thẻ đúng chủ đề trước, `#meovat` sau cùng. Threads: `threads_caption` 1 hashtag, dưới 495 ký tự (emoji tính theo byte).
- YouTube Shorts: tiêu đề dưới 60 ký tự, có từ khóa + #shorts, madeForKids false, category HOWTO_STYLE.

## Link Shopee Affiliate (anh Tuan chốt 23/12/2026: link chỉ để nơi bấm được)
- Facebook: link món chủ lực ở cuối mô tả, ngay sau dòng "(Video có AI hỗ trợ và gắn link tiếp thị liên kết)", để hiện thẻ sản phẩm. Món phụ: mỗi món một bình luận, không bình luận lại món chủ lực, không ghim. Giữ câu "Đồ dùng trong video mình để ở phần bình luận".
- Threads (`threads_replies`): mỗi món một trả lời, món chủ lực để cuối; không viết "Các món còn lại ở bình luận bên dưới". Caption giữ câu "Đồ dùng… phần bình luận".
- Instagram (`caption` trong meta-schedule.json): không link, không bình luận link, bỏ câu "Đồ dùng… phần bình luận"; thay bằng câu "Link đồ dùng có trên fanpage, bấm link ở trang cá nhân nha 👆" (đặt trước hashtag; trang cá nhân IG đã gắn link fanpage từ 23/12). Vẫn giữ dòng AI + tiếp thị liên kết cuối caption.
- TikTok, YouTube: không gắn link; bật nhãn nội dung thương hiệu / quảng cáo trả phí.
- Danh sách link từng video: /mnt/project-files/ban-hang/lo-ban-hang/binh-luan-ghim/Vn.md.

## Mỗi lần chạy hằng ngày (9:36) – giữ gọn
1. `git pull`. Đếm số ngày phía trước đã hẹn cho từng bảng.
2. **Làm theo lô:** nếu bảng A còn dưới 2 ngày đã hẹn, làm 3 video hoạt hình cho 3 ngày tiếp theo. Nếu bảng B còn dưới 2 ngày, viết 7 file nội dung cho 7 ngày tiếp và render cả lô bằng make.sh. Không đủ điều kiện thì bỏ qua bước này (chỉ báo cáo).
3. Mỗi video: render, `verify` phải ✓, xem `render.js sheet` 1 lần cho video hoạt hình. Copy vào `videos/`, copy thêm vào `/mnt/project-files/reels/`. Commit + push, kiểm tra link raw trả 200.
4. Hẹn giờ Metricool (blogId 9026399, Asia/Bangkok) theo mục Chú thích theo nền tảng, ghi id vào cột Trạng thái, commit.
5. **Báo cáo ngày** (4–6 dòng tiếng Việt): bài hôm qua đã đăng chưa (getScheduledPosts), lượt xem, tiếp cận, tương tác, follower mới trên FB/TikTok/YouTube (Metricool analytics; Windsor facebook_organic nếu thiếu).
6. **Chủ nhật thêm:**
   - Báo cáo tuần: xếp hạng video theo lượt xem, chia sẻ+lưu, follower mới trên cả 3 nền tảng; so với mốc tuần trong [Lộ trình 30 ngày](https://claude.ai/artifact/7FHxMkVSN4RJ26WL3q99X8). Kiểu nào thắng thì tuần sau 70% theo kiểu đó.
   - Video YouTube dài: ghép các video trong tuần thành 1 video 16:9 (`ffmpeg` concat, nền mờ 1920x1080), tiêu đề "N mẹo vặt hay nhất tuần …", hẹn đăng YouTube (type video) 19:00 Chủ nhật.
   - Viết 14 ý tưởng tuần sau vào bảng A và B.
7. Hết hạn mức giữa tuần: giữ video, bỏ báo cáo ngày trước.
