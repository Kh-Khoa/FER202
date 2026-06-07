# FER202 – Lab 3: React Quiz App

Ứng dụng Quiz tương tác xây dựng bằng **React 19** (Class Components), chạy trực tiếp qua **Node.js** mà không cần bất kỳ bundler nào (Vite, Webpack, ...).

---

## 📋 Mô tả

Dự án là bài thực hành Lab 3 của môn **FER202 – Front-End Web Development with React**.

Người dùng có thể:
- **Thêm câu hỏi** trắc nghiệm mới (4 lựa chọn, đánh dấu đáp án đúng)
- **Trả lời** từng câu hỏi theo thứ tự
- **Xem điểm số** và kết quả sau khi hoàn thành quiz
- **Chơi lại** (Replay) từ đầu

---

## 🗂️ Cấu trúc thư mục

```
lab3/
├── index.html              # Entry point HTML (importmap React CDN)
├── server.js               # Node.js HTTP server + Babel JSX compiler
├── package.json
├── src/
│   ├── main.js             # Điểm khởi chạy React
│   ├── App.js              # Component gốc
│   ├── index.css           # CSS toàn cục
│   └── Lab3/
│       ├── QuizApp.js      # Component chính quản lý state quiz
│       ├── QuizCreator.js  # Form thêm câu hỏi mới
│       ├── Question.js     # Hiển thị câu hỏi + lựa chọn
│       └── Score.js        # Màn hình kết quả & điểm số
└── public/
    └── favicon.svg
```

---

## ⚙️ Công nghệ sử dụng

| Công nghệ | Mô tả |
|---|---|
| **React 19** | UI Library (Class Components) – tải từ CDN (`esm.sh`) |
| **Node.js** | HTTP Server phục vụ file tĩnh |
| **Babel** (`@babel/core`, `@babel/preset-react`) | Biên dịch JSX → JS phía server |
| **ES Modules** | Chuẩn module JavaScript hiện đại |
| **Vanilla CSS** | Styling không dùng framework |

> **Không dùng Vite, Webpack hay bất kỳ bundler nào.**  
> Server Node.js tự biên dịch JSX bằng Babel mỗi khi trình duyệt yêu cầu file.

---

## 🚀 Hướng dẫn cài đặt & chạy

### Yêu cầu
- [Node.js](https://nodejs.org/) >= 18

### Các bước

```bash
# 1. Clone repository
git clone https://github.com/Kh-Khoa/FER202.git
cd FER202

# 2. Cài đặt dependencies
npm install

# 3. Khởi chạy server
npm start
```

Sau đó mở trình duyệt và truy cập:

```
http://localhost:3000
```

---

## 🧩 Mô tả các Component

### `QuizApp.js`
Component chính (Class Component). Quản lý toàn bộ state của ứng dụng:
- Danh sách câu hỏi (`questions`)
- Câu hỏi hiện tại (`currentQuestion`)
- Điểm số (`score`)
- Trạng thái kết thúc quiz (`quizEnd`)

### `QuizCreator.js`
Form nhập liệu cho phép người dùng tạo câu hỏi mới với 4 lựa chọn, chọn đáp án đúng và gửi lên `QuizApp`.

### `Question.js`
Hiển thị câu hỏi hiện tại cùng các lựa chọn dưới dạng radio button. Người dùng chọn đáp án rồi ấn **Submit Answer** để chuyển câu tiếp theo.

### `Score.js`
Màn hình kết thúc hiển thị điểm số, nút **Replay** để chơi lại và nút **Share Result** để chia sẻ kết quả.

---

## 📖 Cách hoạt động của Server

```
Trình duyệt yêu cầu /src/QuizApp.js
        │
        ▼
server.js nhận request
        │
        ├── Đọc file từ ổ đĩa
        ├── Babel biên dịch JSX → JS (automatic runtime)
        └── Trả về application/javascript cho trình duyệt
```

- File **`.js`/`.jsx`** → Babel biên dịch JSX, trả về JS thuần
- File **`.css`** (import từ JS) → Chuyển thành script tự động tạo thẻ `<style>`
- File **`.html`**, ảnh, SVG → Trả về nguyên bản

---

## 👨‍💻 Tác giả

**Kh-Khoa** – Sinh viên FER202  
GitHub: [https://github.com/Kh-Khoa/FER202](https://github.com/Kh-Khoa/FER202)
