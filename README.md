# Từ Vựng A1 – Học tiếng Anh song ngữ Anh – Việt

Trang web học tiếng Anh có:

- 1.448 từ vựng trong 52 chủ đề, có hình minh họa và phát âm
- 26 câu chuyện và 15 hội thoại nhập vai
- 104 mẫu câu thông dụng
- Hướng dẫn 11 dạng câu hỏi
- Thẻ ghi nhớ có lịch ôn ngắt quãng, bài kiểm tra và bài luyện tư duy tiếng Anh

Trang chỉ gồm các tệp tĩnh, không cần cài đặt hay chạy lệnh build.

## Đưa lên GitHub Pages (khoảng 5 phút, không cần dòng lệnh)

1. Đăng nhập [github.com](https://github.com). Bấm **+** → **New repository**.
   - Repository name: ví dụ `tu-vung-a1`
   - Chọn **Public**. GitHub Pages miễn phí chỉ hoạt động với repo công khai.
   - Bấm **Create repository**.
2. Trong repo mới, bấm **uploading an existing file** (hoặc **Add file → Upload files**).
3. Giải nén tệp zip, mở thư mục `tu-vung-a1` rồi **kéo toàn bộ nội dung bên trong** vào trang upload, gồm `index.html` và các thư mục `data`, `icons`.
   - Không kéo cả thư mục ngoài cùng, vì `index.html` phải nằm ngay gốc repo.
   - Tệp `.nojekyll` bị ẩn trên một số máy nên có thể không kéo lên được. Thiếu tệp này trang vẫn chạy.
4. Bấm **Commit changes**.
5. Vào **Settings → Pages**:
   - Source: **Deploy from a branch**
   - Branch: **main**, thư mục **/ (root)** → **Save**
6. Đợi 1–2 phút rồi tải lại trang Settings → Pages. Link sẽ có dạng:
   `https://<tên-tài-khoản>.github.io/tu-vung-a1/`

## Dùng trên iPhone như một ứng dụng

1. Mở link trên bằng **Safari**.
2. Bấm **Chia sẻ** → **Thêm vào MH chính**.
3. Sau lần mở đầu tiên có mạng, trang **dùng được cả khi offline**.

Trên Android, mở link bằng Chrome rồi chọn **⋮ → Cài đặt ứng dụng**.

## Cập nhật nội dung

- Muốn sửa nội dung, vào repo, mở tệp trong thư mục `data` rồi bấm biểu tượng bút chì để sửa. Bấm **Commit changes**, khoảng 1 phút sau trang tự cập nhật.
- Sau mỗi lần sửa, mở `sw.js` và tăng số phiên bản `tu-vung-a1-v1` → `v2`, để điện thoại đã cài trang tải bản mới.

## Cấu trúc thư mục

| Tệp | Nội dung |
|---|---|
| `index.html` | Giao diện và toàn bộ chức năng |
| `data/words.json` | 890 từ A1 gốc |
| `data/topics.json` | 52 chủ đề, 558 từ bổ sung, hình minh họa |
| `data/stories.json` | 26 câu chuyện |
| `data/talk.json` | 15 hội thoại, hỏi đáp & cách dùng |
| `data/think.json` | Bài tư duy tiếng Anh, mẹo ghi nhớ |
| `data/guide.json` | Mẫu câu thông dụng, 11 dạng câu hỏi |
| `sw.js`, `manifest.webmanifest`, `icons/` | Cho phép cài lên màn hình và dùng offline |

## Lưu ý

- **Tiến độ học** (từ đã thuộc, lịch ôn, nhật ký) lưu trong trình duyệt của từng người. Nó không đồng bộ giữa các máy.
- **Phát âm** dùng giọng đọc có sẵn trên thiết bị, nên giọng có thể khác nhau tùy máy.
