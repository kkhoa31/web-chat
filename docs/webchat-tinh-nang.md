# Thiết kế tính năng Webchat (theo trải nghiệm Zalo/Telegram/Discord/Teams)

> **Phạm vi**: Bỏ qua đăng nhập/đăng ký. Tập trung vào hành vi, quy tắc, ràng buộc tính năng. Ưu tiên cảm giác sử dụng kiểu Zalo.

## 1) Nhắn tin 1–1 & nhóm (core)
- **Tin nhắn văn bản**
  - Soạn thảo giàu định dạng (bold/italic/`code`, danh sách).
  - **Quote/Reply** dạng bong bóng kèm trích đoạn; **Forward** có nhãn nguồn.
  - **Chỉnh sửa** trong X phút; hiển thị “Đã chỉnh sửa”.
  - **Thu hồi (Recall)** trong khung thời gian cấu hình (ví dụ 24h, hiển thị stub “Tin nhắn đã bị thu hồi”).
  - **Ghim (Pin)** ở mức hội thoại; cho phép nhiều pin và bảng Pin.
  - **Đánh dấu quan trọng** (star/save) + thư mục “Đã lưu”.
- **Trạng thái gửi/nhận**
  - Client tạo `client_msg_id` để chống gửi trùng (idempotency).
  - Trạng thái: queued → sent → delivered → read; hiển thị tick (✓, ✓✓, ✓✓ xanh).
  - **Typing…**, **Recording…** realtime theo hội thoại.
- **Reactions & Emoji**
  - Bộ emoji/sticker lớn, reaction đa dạng; đếm + danh sách người đã reaction.
- **Tin nhắn media**
  - Ảnh/Album, video, voice message (OGG/MP3), file đính kèm.
  - **Nén/preview** client-side; **thumbnail**; **progress bar** upload.
  - **Xem lại** trong lightbox; xoay/phóng to; tải xuống; phát inline.
- **Tin nhắn đặc biệt**
  - **Sticker/GIF** (kho sticker kiểu Zalo).
  - **Vị trí** (tĩnh + chia sẻ thời gian thực có timeout).
  - **Danh thiếp (contact card)**, **Lịch hẹn/nhắc việc** (tạo nhanh từ chat).
  - **Khảo sát (Poll)**: single/multi choice, ẩn/hiện danh tính.
  - **Tin nhắn hẹn giờ** (schedule send), **tin nhắn im lặng** (silent).
  - **Tin nhắn tự hủy** (disappearing) với bộ đếm ngược.

## 2) Nhóm, kênh, cộng đồng
- **Nhóm chat (Zalo-like)**
  - Tạo nhóm nhanh; **mời bằng link/QR**; tùy chọn **duyệt thành viên** trước khi vào.
  - **Vai trò & quyền**: Owner, Admin, Member; quyền chi tiết: pin, mời, đổi tên, xóa/duyệt bài, bật slow-mode, gửi media, gửi link.
  - **Cấu hình nhóm**: ảnh bìa, mô tả, **thông báo chào mừng**, **quy tắc nhóm**.
  - **Album chung**, **File chung** tab riêng; **tìm kiếm trong nhóm** theo người gửi, loại file, ngày.
  - **@mention** cá nhân/@all; **Slow mode** (giới hạn tần suất gửi).
- **Kênh/Server kiểu Discord/Telegram**
  - **Server/Cộng đồng** chứa **Channel** theo **Category** (text/voice/stage).
  - **Ma trận quyền**: kế thừa từ server → category → channel; override theo vai trò/người dùng.
  - **Thread** trong channel (nhánh thảo luận), tự đóng sau N ngày.

## 3) Danh bạ & khám phá (ưu tiên kiểu Zalo)
- **Danh bạ**: sổ địa chỉ riêng, tag/nhóm liên hệ, đặt biệt danh.
- **Gợi ý kết bạn** qua số điện thoại/QR/link mời (nếu có backend phù hợp).
- **Chặn/Ẩn**: chặn tin nhắn/cuộc gọi, ẩn hội thoại, chặn lời mời nhóm.
- **Official Account (OA)/Channel phát**: theo dõi OA, phân loại (CSKH, thông báo), **menu nhanh**, **trả lời mẫu**.

## 4) Cuộc gọi & phòng họp
- **Voice/Video 1–1 & nhóm**, **screen share**, **noise suppression**, **push-to-talk**.
- **Phòng thoại/Stage**: người nói, khán giả giơ tay, mời lên sân khấu.
- **Ghi âm/Ghi hình** (nếu được phép), lưu vào Files chung.

## 5) Tìm kiếm & điều hướng
- **Tìm kiếm toàn cục**: người, nhóm, tin nhắn, file, link, media.
- **Bộ lọc**: theo người gửi, loại nội dung, khoảng thời gian, có/không có đính kèm.
- **Deep link** tới tin nhắn/kênh; **nhảy tới ngày**.

## 6) Thông báo & chế độ yên lặng
- Mute theo hội thoại/kênh (1h, 8h, 7 ngày, vĩnh viễn).
- **Keyword alerts** (báo khi có từ khóa), **mention-only**.
- **Do Not Disturb** toàn hệ thống theo lịch.
- **Notification grouping** thông minh (gộp theo hội thoại).

## 7) Bảo mật, an toàn, quyền riêng tư
- **Mã hóa vận chuyển** (TLS) + **E2EE tuỳ chọn** cho “Secret Chat”.
- **Kiểm soát riêng tư**: Hiển thị “Online/Last seen”, “Đã đọc/Không gửi đã đọc”, ẩn avatar/số.
- **Báo cáo/Report**: spam, lạm dụng; **mute/kick/ban** trong nhóm/kênh.
- **Chống spam**: rate-limit, captcha nhẹ khi nghi ngờ, **approval queue** cho link đầu tiên.
- **Ẩn nội dung nhạy cảm** (blur preview) cho ảnh/file nhất định.
- **Chính sách lưu trữ**: tự xóa sau N ngày (org policy), **legal hold** (khối xóa vì tuân thủ).

## 12) Tùy biến & trợ năng
- **Chủ đề (Theme)**: sáng/tối; **hình nền hội thoại**.
- **Kích cỡ font**, **phóng to media**, **phím tắt** toàn app (⌘/Ctrl+K mở command palette).
- **i18n** đầy đủ (Việt/Anh/Trung); LTR/RTL; **ARIA** cho screen reader.

## 13) Hiệu năng & UX “mượt”
- **Virtualized list** cho lịch sử dài; **prefetch** media gần khung nhìn.
- **Chunked upload**, resume khi rớt mạng; **retry backoff**.
- **Diff sync** (delta) để giảm băng thông; **cache** IndexedDB.
- **Chất lượng thích ứng** cho video/voice; đo latency/Jitter; fallback voice-only.
