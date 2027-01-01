# Kỳ Chương — Website (Dịch vụ xuất bản và truyền thông)

Bộ mã nguồn tĩnh gồm HTML/CSS/JS thuần, tối ưu để host trên **GitHub Pages** (`lingzi2207.github.io/kychuong-books`) và nhúng toàn trang (**Full page embed**) vào Google Sites `https://sites.google.com/view/kychuongbooks`.

## Cấu trúc thư mục
- `index.html` — Toàn bộ cấu trúc trang (Hero trưng bày sách, Về Kỳ Chương, Ấn phẩm, Đọc thử song ngữ, giới thiệu Dịch vụ, Modal Chính sách & Tìm kiếm)
- `bao-gia.html` — Trang riêng cho bảng ước tính chi phí xuất bản
- `styles.css` — Hệ thống màu sắc & typography (`Newsreader` + `IBM Plex Sans`)
- `app.js` — Logic chuyển ngữ `VI / EN`, lọc sách, chuyển trang đọc thử, tính báo giá chính xác và modal chính sách
- `assets/` — Ảnh bìa sách gốc nền trong suốt (`tbon-hc.png`, `tbon-sc.png`, `tod.png`)
- `.nojekyll` — Giúp GitHub Pages phục vụ file tĩnh trực tiếp

## Triển khai theo Hướng A (1 trang Full page embed trên Google Sites)
1. Dùng repo **`lingzi2207/kychuong-books`** (chế độ **Public**).
2. Upload toàn bộ file & thư mục `assets/` lên nhánh `main`.
3. Vào **Settings → Pages → Build and deployment**:
   - Source: **Deploy from a branch**
   - Branch: **`main`** / **`/ (root)`** → **Save**.
4. Chờ 1–2 phút và kiểm tra link `https://lingzi2207.github.io/kychuong-books/`.
5. Mở trình chỉnh sửa Google Sites của **`kychuongbooks`**:
   - Vào tab **Pages (Trang)** → bấm **`+`** → chọn **Full page embed (Nhúng toàn trang)**.
   - Đặt tên trang (ví dụ `Trang chủ`), chọn **Add embed → By URL**, dán `https://lingzi2207.github.io/kychuong-books/` → **Insert**.
   - Bấm **`⋮`** cạnh trang mới → **Make homepage (Đặt làm trang chủ)**.
   - Với các trang cũ (`VỀ KỲ CHƯƠNG`, `DỊCH VỤ XUẤT BẢN`, `SÁCH MỚI`, `ĐỌC THỬ`): bấm **`⋮`** → **Hide from navigation (Ẩn khỏi thanh điều hướng)** *(không xóa để giữ hoạt động cho các link cũ và dễ hoàn tác)*.
   - Bấm **Settings (⚙️) → Navigation → Mode**: chọn **Side** hoặc để trống menu để chỉ còn thanh điều hướng của web mới (nếu muốn tối giản tối đa: xóa tiêu đề site trong phần header của Google Sites hoặc để màu nền thanh header đồng nhất `#F7F4EE`).
   - Bấm **Preview** kiểm tra desktop & mobile → bấm **Publish (Xuất bản)** để cập nhật trực tiếp lên `https://sites.google.com/view/kychuongbooks`.
