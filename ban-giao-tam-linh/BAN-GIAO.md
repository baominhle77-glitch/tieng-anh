# BÀN GIAO MỤC "TÂM LINH" (web Góc tự học của Nhi Đồng Nát) cho phiên Studio máy trong
Người giao: Claude Duet (main), 24/12/2026 00:30 giờ VN. BaoMinh lệnh 00:27: "Dừng lại và bàn giao cho phiên studio máy trong làm tiếp".
Kho: baominhle77-glitch/tieng-anh. Web: https://baominhle77-glitch.github.io/tieng-anh/hoc/#tamlinh
Nhánh chứa bàn giao: ban-giao-tam-linh, thư mục ban-giao-tam-linh/ (KHÔNG gộp nguyên nhánh này vào main, chỉ lấy tệp cần).

## BaoMinh muốn gì (lời BaoMinh, 23–24/12)
- Mọi lĩnh vực, môn học liên quan tâm linh, thần học, giả khoa học của Việt Nam và toàn thế giới, từ nhỏ nhất tới lớn nhất. Không đưa ngành đại học thông thường.
- Mục RIÊNG trên web, không nằm trong Chuyên đề. Lên web luôn.
- Mỗi môn là bài học thật sâu: hướng dẫn, thực hành, hình ảnh, ảnh dẫn chứng, bằng chứng.
- Phân tích theo logic, không đoán mò, không suy diễn vô căn cứ.
- Người ngoài lĩnh vực và bất kỳ ai cũng hiểu; theo hệ thống sơ đồ tư duy.
- Có tín ngưỡng Thái, Chăm, Campuchia, Lào...; không chỗ nào mỏng; rà tới khi không còn gì khai thác được mới dừng.
- Tiết kiệm limit. Dùng cả limit gói thoải mái tới 14:30 25/12/2026.

## Đã lên web (main 8ed294b6)
- Khung mục, 26 môn, danh mục 18.835 mục, tìm kiếm, sơ đồ tư duy tầng mục và tầng môn, khu "Bài học" (chưa có bài nào).
- Cách đăng danh mục: khung-web.md; khuôn bài: khuon-bai.md; soi máy: kiem-bai.js; đếm bài: node dem-bai.js.

## Có trong tay, CHƯA lên web
- 42 bài viết xong bản nháp, tệp nạp được hết (danh sách dưới). CHƯA bài nào có xác nhận soát chéo xong bởi người khác; hang-doi.md trống. Nhật ký nguồn và chỗ chưa kiểm: kiem-<k>.md.
- Dữ liệu danh mục mới hơn bản trên web: danh-muc/ (khoảng 25.000 dòng, gồm x1-chau-a, x2-chau-phi, x3-chau-my-dai-duong bù theo nước). Các tệp s, t, u, v, w, x có thể đang ghi dở lúc dừng: kiểm dòng cuối.
- Dàn ý: a/dan-y.md, b/dan-y.md, c/dan-y.md, d/dan-y.txt.

## Làm tiếp theo thứ tự
1. Soát 42 bài: mở lại nguồn của con số, tên, năm, câu trích; kiểm logic; đọc như người chưa biết gì. Đạt thì đăng ngay từng bài. Đây là việc ra kết quả nhanh nhất.
2. Chạy chia.js + kiem.js đưa danh mục mới lên web.
3. Viết tiếp theo dàn ý, tách bài gộp theo chuan-du-sau.md. Ưu tiên bài riêng: Thái Lan, Lào, Campuchia, Myanmar, Chăm, Indonesia, Malaysia, Philippines; từng dân tộc trong 54.
4. Rà danh mục với nguồn: mẫu 124 mục có 5 mục nguồn không đỡ được (khoảng 4%), nên phần chưa rà có thể còn mục sai (GIẢ THUYẾT). Mục đã loại: danh-muc/loi.md, loai.txt.
5. Môn chỉ xong khi có dòng BAO HOA theo chuan-du-sau.md.

## Luật giữ nguyên
brief-viet-bai.md (gồm phần An toàn: không dạy phép gây hại, không thay điều trị y tế) và chuan-du-sau.md. Câu "BC: sách dạy rằng" không có nghĩa phép đó linh nghiệm.
Tiết kiệm: lần chạy ở Duet tốn nhanh vì nhiều agent ngữ cảnh dài (150–190 nghìn token mỗi lượt) đọc web liên tục. Nên ít agent, ngữ cảnh ngắn, mỗi agent một bài, xong thì đóng.

## Danh sách 42 bài nháp
- a kinhdich: 4 bài | tla7 Bói toán là gì và Kinh Dịch: từ quẻ bói tới sách triết; tla8 Gieo quẻ Kinh Dịch: cỏ thi, ba đồng xu và xác suất; tla9 Lục hào nạp giáp: đoán quẻ bằng ngũ hành và can chi; tla10 Mai hoa dịch số: lấy quẻ từ ngày giờ và từ vật trước mắt
- a tarot: 4 bài | tla17 Tarot từ đâu ra: một trò chơi bài của nước Ý trở thành bài bói như thế nào; tla18 22 lá ẩn chính: mỗi lá vẽ gì, nghĩa xuôi, nghĩa ngược, và bộ bài cổ khác ra sao; tla19 56 lá ẩn phụ: bốn chất, mười số, bốn bậc người, và bảng nghĩa đủ từng lá; tla20 Trải bài, đọc bài, và phép thử mù: một lá, ba lá, Celtic Cross, rồi tự kiểm tại nhà
- a tuvi: 3 bài | tla1 Nền chung mệnh lý Á Đông: âm dương, ngũ hành, can chi, giờ và tiết khí; tla2 Tử vi đẩu số: gốc gác và cách tự lập trọn một lá số; tla3 Tử vi đẩu số: đọc 12 cung, 14 chính tinh, tứ hoá, vận hạn, và đã kiểm chưa
- b buangai: 3 bài | tlb7 Bùa ngải Việt Nam là gì: lịch sử qua sách cũ, luật cũ và chợ bùa hôm nay; tlb8 Đọc một lá bùa: cấu tạo từng phần, các loại bùa và vì sao trông khó hiểu; tlb9 Ngải: cây thật là cây gì, lời đồn nói gì, thực vật học thấy gì
- b goihon: 2 bài | tlb13 Gọi hồn, áp vong, soi vong: ba cách nói chuyện với người đã mất và lịch sử của chúng; tlb14 Ngoại cảm tìm mộ liệt sĩ ở Việt Nam: chuyện gì đã xảy ra và đã được kiểm thế nào
- b maudong: 3 bài | tlb1 Thờ Mẫu Tam phủ, Tứ phủ: từ đâu ra; tlb2 Thần điện Tứ phủ: nhìn khăn áo mà nhận ra từng vị; tlb3 Một buổi hầu và một giá hầu: từ lúc phủ khăn tới lúc thánh thăng
- b thien: 3 bài | tlb17 Thiền là gì: bản đồ các loại thiền và lịch sử; tlb18 Thiền hơi thở từng bước: mười sáu bước của kinh Quán niệm hơi thở; tlb19 Tứ niệm xứ và Vipassana: nhìn thân, cảm giác, tâm và quy luật
- c dangian: 6 bài | tlc0201 Bản đồ các thần của người Kinh: hồn vía và ba cõi; tlc0202 Thần trong nhà: Thổ Công, Táo Quân, Thần Tài, Ông Địa; tlc0203 Thành hoàng và đình làng: cách đọc một ngôi đình, một đạo sắc phong; tlc0204 Tứ bất tử, anh hùng thành thần, tổ nghề: người thành thần như thế nào; tlc0205 Nữ thần và thần biển miền Trung, miền Nam: Thiên Y A Na, Bà Chúa Xứ, Bà Đen, Ngũ Hành, cá Ông; tlc0206 Thờ cây, đá, con vật, sự sinh sôi và cô hồn: lớp gần mặt đất nhất
- c phatgiaovn: 4 bài | tlc0301 Phật giáo vào Việt Nam: 2000 năm, đọc bằng bằng chứng; tlc0302 Thiền tông Việt Nam: từ Tì Ni Đa Lưu Chi tới Trúc Lâm, Liễu Quán; tlc0303 Tịnh độ và niệm Phật: lối tu đông người theo nhất; tlc0304 Mật tông ở Việt Nam: chú, ấn và cột kinh nghìn năm
- c totien: 4 bài | tlc0101 Thờ tổ tiên: là gì, từ đâu ra, vì sao người Việt nào cũng quen; tlc0102 Bàn thờ gia tiên: từng món, cách bày, lễ vật và thắp hương an toàn; tlc0103 Làm trọn một đám giỗ: tính ngày âm, tiên thường, chính kỵ, đọc hiểu văn khấn; tlc0104 Vì sao thờ tổ tiên tồn tại: nghiên cứu, tranh luận với Công giáo, vàng mã, phân tích logic
- d luanchung: 3 bài | tld26 Bản đồ các luận chứng: chứng minh Thượng đế nghĩa là gì; tld27 Luận chứng vũ trụ luận: vì sao có thứ gì đó thay vì không có gì; tld28 Luận chứng bản thể luận: từ khái niệm tới tồn tại
- d ranhgioi: 3 bài | tld1 Khoa học và giả khoa học khác nhau ở đâu; tld2 Phân tích logic một niềm tin từng bước; tld3 Tự kiểm một lời khẳng định bằng thử mù

## Ghi thêm của thread đăng web (24/12 00:32), thay cho chỗ khác ở trên
- Nhánh bàn giao thật là `claude/project-thread-ls9h2u` (phiên này không được đẩy nhánh tên khác), thư mục ban-giao-tam-linh/. Không gộp nhánh vào main.
- Web hiện ở main 8ed294b6: danh mục 22.699 mục (PR #62, tới tệp w; chưa có x1–x3), không phải 18.835. Mã web đã đẩy hết, không còn thay đổi nào chưa đẩy.
- Bài nháp chưa lên web. Đăng bài: tam-linh-bai/dang.sh; đăng danh mục: danh-muc/day-len-web.sh <số đợt>. Hai lệnh này viết cho máy Linux của Duet, TỰ gộp vào main, phải sửa đường dẫn. Phần dùng lại được ngay trên máy khác: hoc/tam-linh/chia.js, kiem.js, bai/kiem-bai.js (đã có trong main).
- Tệp danh mục mới (x1–x3…) phải thêm dòng ánh xạ vào bảng ANH trong chia.js, nếu không chia.js in "CHƯA ÁNH XẠ" và bỏ qua.
- Rà danh mục: danh-muc/ra/lo-01..31.txt là việc, kq-NN.txt là kết quả. Lô 1–5 xong: 3.758 tên, 10 trang, 0 thiếu. Lô 6 trở đi bị dừng giữa chừng, xem kq. Các lô chỉ lập từ dữ liệu đợt 4.
