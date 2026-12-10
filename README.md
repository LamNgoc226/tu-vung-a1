# Learning English by Noc

Trang web học tiếng Anh song ngữ Anh – Việt, gồm:

- 5.208 từ vựng A1–C2, phân theo chủ đề và trình độ. Mỗi từ có phiên âm IPA, cách đọc gần đúng kiểu Việt, nghĩa, cách dùng và ví dụ.
- Luyện viết: dịch Việt → Anh, máy tự chấm và chấp nhận từ đồng nghĩa.
- Luyện nghe: nghe và trả lời câu hỏi, chép chính tả, kèm danh sách kênh YouTube.
- Truyện, hội thoại, mẫu câu, cách đặt câu hỏi, thẻ ghi nhớ, kiểm tra.

## Đưa lên GitHub Pages

Tất cả tệp nằm **ngay ngoài cùng**, không có thư mục con, nên chỉ cần chọn hết rồi kéo thả.

1. Mở repo trên GitHub → **Add file → Upload files**.
2. Giải nén zip, mở thư mục vừa giải nén, chọn **tất cả tệp** (Ctrl + A) rồi kéo vào trang upload.
3. Đợi tất cả tệp tải xong, rồi bấm **Commit changes**.
4. **Settings → Pages**: Deploy from a branch → **main** → **/ (root)** → Save.

**Kiểm tra:** trong repo phải thấy đủ 20 tệp (tệp ẩn `.nojekyll` có thể không hiện), trong đó có `words-a1.json` đến `words-c2.json`. Tệp `index.html` nặng khoảng 115 KB.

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
| `sw.js`, `manifest.webmanifest`, `icon-*.png` | Cài lên màn hình, dùng offline |

## Lưu ý

- Sau mỗi lần cập nhật tệp, mở `sw.js` và tăng số phiên bản (`english-by-noc-v3` → `v4`) để máy đã cài tải bản mới.
- Tiến độ học lưu trong trình duyệt của từng người.
- Phát âm dùng giọng đọc có sẵn trên thiết bị.
- Chủ đề của từ được phân loại tự động theo nghĩa tiếng Việt, nên có thể có vài chỗ chưa chuẩn.
- Phần "đọc gần đúng" kiểu Việt chỉ để tham khảo; phiên âm IPA mới là chuẩn.
