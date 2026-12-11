# Learning English by Noc

Trang web học tiếng Anh song ngữ Anh – Việt, gồm:

- **7.027 từ vựng A1–C2 chia theo 100 chủ đề nhỏ** (fruits, family, pets, airport, hotel, office…) trong 13 nhóm, có ô tìm chủ đề. Mỗi từ có phiên âm IPA, cách đọc gần đúng kiểu Việt, nghĩa, cách dùng, ví dụ và giọng đọc. Trong đó có 1.819 từ mới thêm ở bản này.
- **466 truyện từ vựng theo chủ đề và trình độ** (mọi chủ đề × trình độ đều có truyện, có giọng đọc); 46 truyện và 45 hội thoại theo tình huống.
- **Ngữ pháp**: 163 bài, xếp theo mục lục của English Grammar in Use (145 unit), Destination B1, B2, C1 & C2; mỗi bài có giải thích song ngữ, ví dụ có âm thanh, lỗi hay gặp và **Practice zone** tự chấm 20–21 câu (tổng 3.267 câu: điền từ, chọn đáp án, sửa lỗi, viết lại câu, Key word transformation); unit Destination chia theo đề mục của sách; có Practice zone theo unit, theo cấp độ và theo chủ điểm.
- **Từ vựng Destination**: 38 unit từ vựng (B1, B2, C1&C2) với 1.406 mục (topic vocabulary, phrasal verbs, collocations, idioms, word patterns) và 228 câu Word formation, mỗi unit có Practice zone 30 câu. Nội dung giải thích và bài tập tự biên soạn, không sao chép sách.
- Hỏi – đáp, cách đặt câu hỏi, mẫu câu, tư duy tiếng Anh, thẻ ghi nhớ, kiểm tra.
- **Luyện nghe** chia 2 cách:
  - *Theo chủ đề*: 44 bài theo nhóm chủ đề, có nghe & trả lời, chép chính tả, lời thoại song ngữ và phần **Ngữ pháp & thì** tô màu từng câu.
  - *Theo đề thi IELTS*: 3 đề đầy đủ (4 phần, 40 câu mỗi đề). Chế độ **luyện tập** cho nghe lại, xem đáp án kèm câu chứa đáp án và giải thích ngữ pháp; chế độ **thi thử** phát mỗi phần một lần, có 30 giây đọc câu hỏi, bấm giờ và quy ra band. Thêm 8 bài luyện từng Section.
  - *Bài phát biểu nổi tiếng*: 20 bài (bối cảnh, từ vựng, câu hỏi định hướng, các bước shadowing, đề nói; mở video gốc trên YouTube).
- **Luyện nói IELTS** chia 2 cách:
  - *Theo chủ đề*: 50 chủ đề Part 1 (200 câu hỏi) và 10 thẻ đề Part 2 kèm 30 câu Part 3, có câu trả lời mẫu, từ vựng, ghi âm, chuyển giọng nói thành chữ và kiểm tra ngữ pháp.
  - *Theo tài liệu*: chủ đề Natural English for IELTS Speaking, 10 bộ từ vựng Speaking band 7.5+ (100 cụm từ có ví dụ, âm thanh, bài luyện).
  - *Theo đề thi*: 10 đề thi thử, giám khảo đọc câu hỏi, bấm giờ từng phần, ghi âm từng câu trả lời để nghe lại.
- **Luyện viết**: dịch câu, viết đoạn, IELTS Task 1 (Academic/General) và Task 2, **Collocation IELTS Writing** (10 chủ đề, 120 collocation có bài luyện), có nhận xét tự động, **kiểm tra lỗi ngữ pháp và thì phổ biến** và phân tích ngữ pháp bài mẫu.
- Âm thanh đọc sẵn (giọng Anh-Anh tạo bằng máy).

## Đưa lên GitHub Pages

Tất cả tệp nằm **ngay ngoài cùng**, không có thư mục con, nên chỉ cần chọn hết rồi kéo thả.

1. Mở repo trên GitHub → **Add file → Upload files**.
2. Giải nén zip, chọn **tất cả tệp** (Ctrl + A) rồi kéo vào trang upload. Tệp trùng tên sẽ được thay bằng bản mới.
3. Đợi tất cả tệp tải xong, rồi bấm **Commit changes**.
4. **Settings → Pages**: Deploy from a branch → **main** → **/ (root)** → Save.

GitHub chỉ nhận tối đa 100 tệp mỗi lần upload qua web và 25 MB mỗi tệp (tệp lớn nhất ở đây khoảng 13 MB). Nếu tải một lần bị chậm hoặc lỗi, hãy upload làm 2 đợt: đợt 1 các tệp không phải mp3, đợt 2 các tệp mp3.

**Kiểm tra:** trong repo phải có `grammar.json`, `audio-tsn1.mp3`, `audio-tsn2.mp3`, `audio-sp3.mp3`, `audio-vb.mp3` (mới), và `index.html`, `sw.js`, `audio.json`, `speaking.json`, `writing.json`, `listening.json`, `tstories.json`, `topics.json` đã được thay bằng bản mới.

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


## Đăng nhập Google để lưu tiến độ trên mọi thiết bị (tùy chọn)

Trang dùng Firebase (gói miễn phí Spark) để đăng nhập Google và lưu tiến độ (từ đã học, lịch ôn, điểm Practice zone, cài đặt). Khi `firebase-config.js` để `null`, nút đăng nhập không hiện và trang chạy như cũ.

1. Vào https://console.firebase.google.com → **Add project** (Create a project) → đặt tên → có thể tắt Google Analytics → Create.
2. **Build → Authentication → Get started → Sign-in method → Google → Enable**, chọn email hỗ trợ → Save.
3. **Authentication → Settings → Authorized domains → Add domain**: thêm `lamngoc226.github.io`.
4. **Build → Firestore Database → Create database** → chọn vị trí (ví dụ `asia-southeast1`) → **Start in production mode** → Create.
5. **Firestore Database → Rules**, thay toàn bộ bằng đoạn sau rồi bấm **Publish** (mỗi người chỉ đọc/ghi được dữ liệu của chính mình):

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid}/{document=**} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
  }
}
```

6. **Project settings** (bánh răng) → **Your apps** → bấm biểu tượng Web `</>` → đặt tên → **Register app** → sao chép đối tượng `firebaseConfig`.
7. Trên GitHub, mở tệp `firebase-config.js` → **Edit** → thay `null` bằng đối tượng vừa sao chép → **Commit changes**.

Sau vài phút, trang sẽ có nút **☁️ Đăng nhập Google** trên thanh đầu trang. Đăng nhập cùng một tài khoản Google trên các thiết bị để dùng chung tiến độ. Lần đầu đăng nhập, tiến độ trên máy đó được gộp với tiến độ đã lưu (điểm lấy cao nhất, từ đã học được cộng dồn).

Ghi chú: cấu hình web của Firebase không phải mật khẩu — bảo mật nằm ở Rules ở bước 5 và ở danh sách tên miền ở bước 3. Đăng nhập chỉ hoạt động trên trang GitHub Pages (tên miền đã thêm), không hoạt động trong bản xem trên claude.ai.
