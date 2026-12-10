# Learning English by Noc

Trang web học tiếng Anh song ngữ Anh – Việt, gồm:

- 5.208 từ vựng A1–C2, phân theo chủ đề và trình độ. Mỗi từ có phiên âm IPA, cách đọc gần đúng kiểu Việt, nghĩa, cách dùng và ví dụ.
- 238 truyện từ vựng: mỗi chủ đề có một truyện cho từng trình độ A1–C2, nối các từ của trình độ đó lại để dễ nhớ.
- 46 truyện và 45 hội thoại theo tình huống: đi làm, giao tiếp công việc, xử lý tình huống, hỏi thăm, đi ăn, tám chuyện, du lịch, mua sắm, sức khỏe, gia đình & bạn bè.
- Hỏi – đáp: 20 nhóm câu hỏi kèm câu trả lời mẫu; cách đặt câu hỏi với 88 ví dụ hỏi – đáp.
- Luyện viết: dịch câu Việt → Anh (29 bài), viết đoạn văn (10 đề), IELTS Writing Task 1 Academic (4), Task 1 General (4), Task 2 (6), có từ vựng gợi ý, dàn ý, nhận xét tự động và bài mẫu.
- Luyện nghe, mẫu câu, tư duy tiếng Anh, thẻ ghi nhớ, kiểm tra.
- Âm thanh đọc sẵn (giọng Anh-Anh tạo bằng máy) cho từ vựng, truyện, hội thoại, hỏi – đáp và bài mẫu.

## Đưa lên GitHub Pages

Tất cả tệp nằm **ngay ngoài cùng**, không có thư mục con, nên chỉ cần chọn hết rồi kéo thả.

1. Mở repo trên GitHub → **Add file → Upload files**.
2. Giải nén zip, mở thư mục vừa giải nén, chọn **tất cả tệp** (Ctrl + A) rồi kéo vào trang upload.
3. Đợi tất cả tệp tải xong, rồi bấm **Commit changes**.
4. **Settings → Pages**: Deploy from a branch → **main** → **/ (root)** → Save.

**Kiểm tra:** trong repo phải thấy đủ 36 tệp (tệp ẩn `.nojekyll` có thể không hiện), trong đó có `words-a1.json` đến `words-c2.json`, `tstories.json`, `audio.json` và 14 tệp `audio-….mp3`. Tệp `index.html` nặng khoảng 137 KB.

Các tệp mp3 tổng khoảng 77 MB (tệp lớn nhất ~10,2 MB, dưới giới hạn 25 MB/tệp của GitHub). GitHub chỉ nhận tối đa 100 tệp mỗi lần upload qua web; nếu tải một lần bị chậm hoặc lỗi, hãy upload làm 2 đợt: đợt 1 các tệp không phải mp3, đợt 2 các tệp mp3.

Nếu repo cũ còn thư mục `data` hoặc `icons`, có thể để nguyên, trang mới không dùng đến.

## Dùng trên iPhone

Mở link bằng Safari → **Chia sẻ** → **Thêm vào MH chính**. Sau lần mở đầu có mạng, trang dùng được cả khi offline.

## Các tệp

| Tệp | Nội dung |
|---|---|
| `index.html` | Giao diện và chức năng |
| `words-a1.json` … `words-c2.json` | Từ vựng theo trình độ |
| `topics.json` | 53 chủ đề |
| `writing.json` | Bài luyện viết và danh sách từ đồng nghĩa |
| `listening.json` | Bài luyện nghe và kênh YouTube |
| `stories.json`, `talk.json`, `guide.json`, `think.json` | Truyện, hội thoại, mẫu câu, câu hỏi, bài tư duy |
| `tstories.json` | 238 truyện từ vựng theo chủ đề và trình độ |
| `audio.json`, `audio-*.mp3` | Âm thanh đọc sẵn: từ vựng (a1–c2), câu (s1, s2), truyện từ vựng (ts1–ts3), truyện & hội thoại tình huống (talk2), hỏi – đáp (qa), bài mẫu luyện viết (wr) |
| `sw.js`, `manifest.webmanifest`, `icon-*.png` | Cài lên màn hình, dùng offline |

## Lưu ý

- Sau mỗi lần cập nhật tệp, mở `sw.js` và tăng số phiên bản (`english-by-noc-v5` → `v6`) để máy đã cài tải bản mới.
- Tiến độ học lưu trong trình duyệt của từng người.
- Âm thanh là giọng Anh-Anh tạo bằng máy (Kokoro TTS), không phải người thật thu âm. Câu nào chưa có file âm thanh (ví dụ của từ, bài tư duy…) sẽ dùng giọng đọc có sẵn trên thiết bị.
- File mp3 không lưu offline; khi mất mạng trang dùng giọng đọc của thiết bị.
- Chủ đề của từ được phân loại tự động theo nghĩa tiếng Việt, nên có thể có vài chỗ chưa chuẩn.
- Phần "đọc gần đúng" kiểu Việt chỉ để tham khảo; phiên âm IPA mới là chuẩn.
