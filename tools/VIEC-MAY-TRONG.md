# Việc cho phiên "Set up Claude (máy trong)": tạo giọng HoaiMy cho tiếng Việt

Lý do: máy làm trang (đám mây) bị chặn máy chủ giọng Microsoft; máy trong có mạng thường.

1. Lấy repo: `git clone https://github.com/baominhle77-glitch/tieng-anh` (hoặc `git pull` nếu đã có), tạo nhánh `hoaimy`.
2. `pip install edge-tts`
2b. `node tools/them-cau.js` (thêm câu Khoa học mới nếu có năm mới; không có thì báo thêm 0).
3. Nghe thử nhanh: `edge-tts --voice vi-VN-HoaiMyNeural --text "Sau đó, bé mặc váy, đôi mắt đen láy, trông thật ngộ nghĩnh." --write-media thu.mp3` rồi mở nghe. Nếu đọc đúng thì làm tiếp.
4. Chạy `python tools/edge_gen.py` (mọi đoạn trong tools/vi_pieces.tsv, khoảng 14.100, ghi đè `au/vi/*.mp3`, ghi `au/vi_src.txt`; chạy lại được nếu đứt, nó bỏ qua đoạn đã xong). Dòng "LỖI" nào thì chạy lại lệnh.
5. `git add au/vi au/vi_src.txt && git commit -m "Giọng HoaiMy" && git push -u origin hoaimy`, mở pull request vào main, KHÔNG gộp.
6. Báo lại: số đoạn xong, số dòng LỖI, link pull request. Phiên Duet sẽ kiểm ngược bằng máy nhận dạng giọng rồi mới bật cho trang.

`tools/tu-de-sai.txt`: 300 âm tiết có vần dễ đọc nhầm (ay/ai, ây/âi, anh/inh, ach/ich…), dùng để nghe thử thêm nếu cần.
