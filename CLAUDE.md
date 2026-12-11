# Camera Đóng Hàng – ghi chú cho người sửa code

App web (PWA) chạy trên GitHub Pages tại https://viderclick-star.github.io, được đóng gói thành APK Android (Trusted Web Activity, package `io.github.viderclick_star.twa`).

## Mỗi lần phát hành bản mới (bắt buộc)
1. Tăng số phiên bản ở **cả 3 chỗ**, cùng một giá trị:
   - `index.html`: `const APP_VERSION = 'x.y';`
   - `version.json`: `"version": "x.y"`, cập nhật `date` và `notes` (tiếng Việt, ngắn gọn, ≤160 ký tự – hiện trên thanh "Có phiên bản mới").
   - `sw.js`: `const CACHE = 'cdh-vx.y';`
2. Cập nhật `README.md` (hướng dẫn cho người dùng) nếu có tính năng mới.
3. Commit và push lên nhánh `main`. Người dùng bấm **Cập nhật** trong app; không cần build lại APK.

## Không được làm
- Không xoá hoặc sửa `.well-known/assetlinks.json` (mất thì APK hiện thanh địa chỉ).
- Không xoá `.nojekyll` (GitHub Pages sẽ bỏ qua thư mục `.well-known`).
- Không thêm chức năng chỉnh tay ngày giờ in trên video/ảnh: giờ phải lấy từ máy chủ (chế độ chứng cứ khiếu nại Shopee).
