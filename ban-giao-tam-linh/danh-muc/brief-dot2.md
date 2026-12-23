# Đợt 2: bù mục còn thiếu
Đọc brief-chung.md trước (khuôn tệp, luật bằng chứng), rồi theo các điểm khác sau:
- Danh mục đợt 1 đã có ở a-…f-*.txt. Trước khi thêm, dùng grep -i theo tên gốc/tên Việt trên các tệp đó; đã có thì bỏ qua. Chỉ ghi MỤC MỚI hoặc mục cũ mỏng cần chi tiết con.
- BaoMinh muốn "từ nhỏ nhất đến lớn nhất": xuống tới đơn vị nhỏ có tên (từng quẻ, từng sao, từng lá, từng dòng, từng lễ, từng thần).
- Lời giải thích: chỉ viết điều nguồn có nói; không chắc thì để trống cột 3. Không tự thêm năm, nước, con số từ trí nhớ.
- Trần cứng: 18 lần mở trang + 6 lần tìm, và kết thúc trước khi ngữ cảnh quá ~120k token. Không in dữ liệu ra màn hình. Vi.wikipedia và britannica.com không mở được, đừng thử.
- Ghi tệp xong tự kiểm bằng awk: dòng "-", "--", "##", "###" đủ 4 cột (" | "), mã nguồn đã khai.
- Trả lời cuối tối đa 5 dòng: số mục, chỗ còn thiếu, trang lỗi.
