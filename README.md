# Learning English by Noc

Trang web học tiếng Anh song ngữ Anh – Việt, gồm:

- **7.027 từ vựng A1–C2 chia theo 100 chủ đề nhỏ** (fruits, family, pets, airport, hotel, office…) trong 13 nhóm, có ô tìm chủ đề. Mỗi từ có phiên âm IPA, cách đọc gần đúng kiểu Việt, nghĩa, cách dùng, ví dụ và giọng đọc. Trong đó có 1.819 từ mới thêm ở bản này.
- 238 truyện từ vựng theo chủ đề và trình độ; 46 truyện và 45 hội thoại theo tình huống.
- Hỏi – đáp, cách đặt câu hỏi, mẫu câu, tư duy tiếng Anh, thẻ ghi nhớ, kiểm tra.
- **Luyện nghe** chia 2 cách:
  - *Theo chủ đề*: 44 bài theo nhóm chủ đề, có nghe & trả lời, chép chính tả, lời thoại song ngữ và phần **Ngữ pháp & thì** tô màu từng câu.
  - *Theo đề thi IELTS*: 3 đề đầy đủ (4 phần, 40 câu mỗi đề). Chế độ **luyện tập** cho nghe lại, xem đáp án kèm câu chứa đáp án và giải thích ngữ pháp; chế độ **thi thử** phát mỗi phần một lần, có 30 giây đọc câu hỏi, bấm giờ và quy ra band. Thêm 8 bài luyện từng Section.
- **Luyện nói IELTS** chia 2 cách:
  - *Theo chủ đề*: 20 chủ đề Part 1 (80 câu hỏi) và 10 thẻ đề Part 2 kèm 30 câu Part 3, có câu trả lời mẫu, từ vựng, ghi âm, chuyển giọng nói thành chữ và kiểm tra ngữ pháp.
  - *Theo đề thi*: 10 đề thi thử, giám khảo đọc câu hỏi, bấm giờ từng phần, ghi âm từng câu trả lời để nghe lại.
- **Luyện viết**: dịch câu, viết đoạn, IELTS Task 1 (Academic/General) và Task 2, có nhận xét tự động, **kiểm tra lỗi ngữ pháp và thì phổ biến** và phân tích ngữ pháp bài mẫu.
- Âm thanh đọc sẵn (giọng Anh-Anh tạo bằng máy).

## Đưa lên GitHub Pages

Tất cả tệp nằm **ngay ngoài cùng**, không có thư mục con, nên chỉ cần chọn hết rồi kéo thả.

1. Mở repo trên GitHub → **Add file → Upload files**.
2. Giải nén zip, chọn **tất cả tệp** (Ctrl + A) rồi kéo vào trang upload. Tệp trùng tên sẽ được thay bằng bản mới.
3. Đợi tất cả tệp tải xong, rồi bấm **Commit changes**.
4. **Settings → Pages**: Deploy from a branch → **main** → **/ (root)** → Save.

GitHub chỉ nhận tối đa 100 tệp mỗi lần upload qua web và 25 MB mỗi tệp (tệp lớn nhất ở đây dưới 11 MB). Nếu tải một lần bị chậm hoặc lỗi, hãy upload làm 2 đợt: đợt 1 các tệp không phải mp3, đợt 2 các tệp mp3.

**Kiểm tra:** trong repo phải có `grammar.js` (mới), `audio-n1.mp3`, `audio-n2.mp3`, `audio-it.mp3` (mới) và các tệp `audio-a1.mp3` … `audio-c2.mp3` đã được thay bằng bản mới.

## Dùng trên iPhone

Mở link bằng Safari → **Chia sẻ** → **Thêm vào MH chính**. Sau lần mở đầu có mạng, trang dùng được cả khi offline (trừ âm thanh mp3 và chuyển giọng nói thành chữ).

## Các tệp

| Tệp | Nội dung |
|---|---|
| `index.html` | Giao diện và chức năng |
| `grammar.js` | Bộ phân tích thì và kiểm tra lỗi ngữ pháp (chạy trong máy, không gửi đi đâu) |
| `words-a1.json` … `words-c2.json` | Từ vựng theo trình độ |
| `topics.json` | 100 chủ đề, 13 nhóm, mẹo học từng chủ đề |
| `listening.json` | Bài nghe theo chủ đề, 3 đề IELTS, kênh YouTube |
| `speaking.json` | Luyện nói Part 1, 2, 3 và 10 đề thi thử |
| `writing.json` | Bài luyện viết |
| `stories.json`, `tstories.json`, `talk.json`, `guide.json`, `think.json` | Truyện, hội thoại, mẫu câu, bài tư duy |
| `audio.json`, `audio-*.mp3` | Âm thanh: từ vựng (a1–c2, n1–n2), câu, truyện, hội thoại, bài mẫu, đề IELTS (it) |
| `sw.js`, `manifest.webmanifest`, `icon-*.png` | Cài lên màn hình, dùng offline |

## Lưu ý

- Đã tăng phiên bản trong `sw.js` lên `english-by-noc-v7` để máy đã cài tải bản mới.
- Âm thanh từ vựng đã được tạo lại để sửa lỗi mất âm cuối (ví dụ "help", "a"). Trình phát cũng dừng theo vị trí phát thực tế nên không cắt cụt âm cuối trên điện thoại.
- Bộ kiểm tra ngữ pháp làm theo quy tắc: bắt các lỗi phổ biến của người học (chia động từ, thì, mạo từ, danh từ không đếm được, giới từ, cấu trúc to V / V-ing…), không phát hiện được mọi lỗi.
- Chuyển giọng nói thành chữ dùng tính năng có sẵn của trình duyệt (Chrome, Safari mới) và cần mạng.
- Ghi âm cần quyền micro; bản ghi chỉ nằm trên máy bạn và mất khi tải lại trang.
- Tiến độ học lưu trong trình duyệt của từng người.
