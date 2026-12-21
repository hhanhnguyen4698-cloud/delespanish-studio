# DELE Studio
Web app luyện thi DELE A1–B2 (HTML/JS thuần, không cần build).
Mở `index.html` hoặc deploy thư mục này lên Vercel/GitHub Pages.

## Cập nhật v2
- Ngân hàng đề mở rộng: gen.js (bộ sinh đề) + more_a1/a2/b1/b2.js.
- Tab mới: **Khám phá** (culture.js, 34 bài đọc văn hóa) và **Âm nhạc** (music.js, 13 nghệ sĩ, không chứa lời bài hát).
- "Tạo 1 đề ngẫu nhiên" và Thi thử dùng số câu/bài đúng cỡ đề thật.
- Khi cập nhật GitHub: thêm các file mới (gen.js, more_*.js, culture.js, music.js) và thay index.html, app.js, README.md. Thứ tự script trong index.html quan trọng.

## Cập nhật v3 (theo giáo trình ELE A2/B1, C de C1, 501 Spanish Verbs)
- **verbs.js** + tab "Chia động từ": ~75 động từ chia bằng thuật toán + bảng ngoại lệ, có chế độ luyện gõ. Đã đối chiếu ~4.000 dạng chia với bảng chia chuẩn.
- **syllabus.js** + tab "Giáo trình": bản đồ chủ đề – chức năng – ngữ pháp theo từng level, có nút nhảy tới phần luyện.
- **more_gram.js**: +20 chủ đề ngữ pháp mới (A2, B1, B2).
- **more_b1b.js**: thêm bài Đọc/Nghe B1–B2.
- Nội dung đều tự soạn, không sao chép sách có bản quyền.
- Cách cập nhật: giải nén, upload TẤT CẢ file lên GitHub (ghi đè), Vercel tự build.

## Cập nhật v3.1: thêm level C1
- **more_c1.js**: level C1 (spec theo Guía DELE C1 của Instituto Cervantes; 8 bài đọc/35 câu, 4 bài nghe/26 câu, 6 bài viết, 5 bài nói, 84 từ vựng, 8 chủ đề ngữ pháp). Chủ đề theo mục lục sách "C de C1".
- Tab "Chia động từ" và "Giáo trình" cũng có C1. Nội dung tự soạn.
