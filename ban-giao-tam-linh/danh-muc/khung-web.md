# Mục Tâm linh: khuôn dữ liệu và cách thêm mục

- Web: `#tamlinh` (danh sách môn), `#tamlinh/05` (mở thẳng môn 05), `#tamlinh/tim/tử vi` (mở thẳng kết quả tìm).
- Mỗi môn một tệp chữ `hoc/tam-linh/NN.txt`, NN = 01…21 theo `danh-sach.js`. Chưa có tệp thì web ghi "đang bổ sung". Tệp chỉ được tải khi người đọc mở môn đó hoặc tìm kiếm.

## Khuôn `NN.txt` (trùng khuôn của danh-muc/brief-chung.md, chép thẳng được)
```
@ A1 | Tên nguồn | https://… | loại nguồn
# Tên mảng (web bỏ qua dòng này)
## Môn | tên gốc | giải thích ngắn | A1
### Nhánh | tên gốc | giải thích | A1,A2
- Mục | tên gốc | giải thích | A1
-- Mục con | tên gốc | giải thích | A1
```
- Luôn đủ 4 cột; cột 2, 3 được trống. Cột 4 bắt buộc, mã phải được khai bằng dòng `@` trong cùng tệp.
- Cấp cha là dòng cấp trên gần nhất phía trên. Mục đặt thẳng dưới `##` cũng được.
- Gộp nhiều tệp vào một môn: nối các tệp lại, mã nguồn không được trùng.
- Dòng `? …` và `! …` (ghi chú nội bộ) web không hiện, nhưng ai mở tệp vẫn thấy: nên bỏ trước khi đẩy.

## Đưa lên web
1. Chép dữ liệu vào `hoc/tam-linh/NN.txt`.
2. Chạy `node hoc/tam-linh/kiem.js`: phải in `OK`. Lệnh này tự điền số mục, phiên bản tệp và đổi `?v=` ở `hoc/index.html`, không sửa tay.
3. Đẩy các tệp `NN.txt`, `danh-sach.js`, `index.html`. Không cần sửa `app.js` hay `tam-linh.js`.
- Thêm môn thứ 22: thêm một dòng vào cuối `danh-sach.js` rồi chạy lại bước 2.

## Trạng thái
- 23/12: khung đã gộp vào main qua PR #57, 21 môn đều chưa có dữ liệu. Tải main mới về trước khi thêm tệp.

- Đợt 2 (PR #59): 8.478 mục trên web, 23 môn (thêm 22 Thần số học, 23 Cận tâm lý và hiện tượng lạ). Chia tệp gom vào môn bằng `node hoc/tam-linh/chia.js /mnt/project-files/danh-muc` (bảng ANH trong tệp đó), rồi kiem.js. Mục giữ lại: loai.txt, lý do: loi.md.
