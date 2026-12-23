# Khuôn bài học mục Tâm linh (thread đăng web ghi, 23/12)
Giữ nguyên khuôn bài cũ ở hoc/huong-dan-viet.md, thêm các trường mới dưới đây. Mọi chữ là chữ thường (web tự mã hoá, đừng viết thẻ HTML), trừ `svg`.

## Tệp: mỗi môn hoặc nhánh lớn một bộ, `<k>` là tên ngắn không dấu (vd tuvi, battu)
nguon-<k>.js, hinh-<k>.js (tuỳ), bai-<k>.js. Web tự nạp theo thứ tự nguon → hinh → bai, CHỈ khi người đọc mở môn đó.
```js
// nguon-tuvi.js : mã nguồn phải bắt đầu bằng <k>_ để không trùng
Object.assign(window.NGUON,{ tuvi_ho2003:{t:"Tác giả (năm). Tên. Nơi in. Phần đã đọc.",d:"10.xxxx/yyy"}, tuvi_b2:{t:"…",u:"https://…"} });
// hinh-tuvi.js
window.HINH_TUVI={cung:"<svg viewBox='0 0 340 240' …>…</svg>"};
// bai-tuvi.js
(function(){var H=window.HINH_TUVI;
window.BAI=(window.BAI||[]).concat([{
id:"tla1", m:"tamlinh", mon:"01", nhom:"Tử vi",           // mon = mã môn NN trên web; nhom = tiêu đề gom bài trong môn
t:"Tên ngắn: phần giải thích", hoi:"Câu hỏi bài trả lời", noi:"Nối từ bài trước", sau:"Dẫn sang bài sau", tom:"Tóm tắt 1–2 câu",
chang:[["Từ đâu ra",0],["Vận hành thế nào",3]],              // số = vị trí trong giai, đếm từ 0
giai:[
 ["BC","Tiêu đề ngắn. Nội dung một ý.",["tuvi_ho2003"]],
 ["BC","Mười hai cung. …",["tuvi_ho2003"],{svg:H.cung, bang:{t:"Tên bảng",dau:["Cung","Ý nghĩa"],hang:[["Mệnh","…"]]}, anh:{…}}]   // phần tử thứ 4 tuỳ chọn: svg, bang, anh (hoặc mảng của từng loại)
],
thuchanh:[{                                                   // mỗi phần tử là một trang; bước tự đánh số
 t:"An cung Mệnh", can:"Cần giấy, ngày giờ sinh âm lịch", antoan:"(tuỳ) rủi ro cần tránh",
 buoc:[{t:"Việc phải làm ở bước này.",svg:H.b1,n:["tuvi_ho2003"]},{t:"…",bang:{…}}],
 mau:{t:"Ví dụ làm trọn: sinh ngày …",buoc:[{t:"…"}],ket:"Kết quả cuối cùng",n:["tuvi_ho2003"]}
}],
baitap:[{q:"Đề bài tự làm",da:"Đáp án và cách ra đáp án"}],
logic:{                                                       // BẮT BUỘC. Mỗi khoá là mảng [nhãn, chữ, nguồn]
 tiende:[["BC","Hệ này giả định rằng…",["…"]]],               // tiền đề
 chuoi:[["GT","Từ … suy ra …; chỗ đứt là …",[]]],             // từ tiền đề tới kết luận có chặt không
 loi:[["BC","Hiệu ứng Barnum: …",["…"]]],                     // lỗi lập luận hay gặp
 kiem:[["BC","Câu … kiểm được bằng cách …",[]]],              // điều gì kiểm được, kiểm thế nào
 ketqua:[["BC","Đã có … kiểm, n=…, kết quả …",["…"]]],        // ai đã kiểm, kết quả; không có thì nói đã tìm ở đâu
 khac:[["GT","Cách giải thích khác: …",[]]],
 ket:[["BC","Kết luận dứt khoát.",["…"]]]
},
anh:[{u:"https://upload.wikimedia.org/…jpg", trang:"https://commons.wikimedia.org/wiki/File:…", t:"Ảnh cho thấy điều gì", tg:"Tác giả hoặc bảo tàng", gp:"CC BY-SA 4.0"}],   // ≥1 ảnh thật
y:[["BC","Ý chính",["…"]]], vd:[{t:"Ca có thật",n:["…"]},{t:"Ví dụ minh hoạ"}],
lt:[{q:"?",c:["a","b","c","d"],d:1,g:"Giải thích"}],          // đúng 4 câu, d đếm từ 0
vdg:[{q:"Câu vận dụng",g:"Gợi ý"}], lq:["tla2","hm15"]        // được trỏ tới bài cũ
}]);})();
```
- Hình `svg`: có viewBox, rộng khoảng 340, chữ ≥ 11, không đặt width/height cứng, không script. Muốn vẽ nền thì vẽ rect trong svg. `th` của khuôn cũ vẫn dùng được.
- `anh` dùng được cả trong giai (phần tử 4) và trong buoc. Ảnh thu nhỏ: dùng địa chỉ /thumb/… rộng 960px hoặc nhỏ hơn cho nhẹ.
- Nhắc bài khác trong chữ thì viết "bài tla2": web tự biến thành liên kết.

## Mã môn NN
01 Mệnh lý Á Đông, 02 Chiêm tinh, 03 Bói toán gieo quẻ, 04 Bài và biểu tượng, 05 Phong thủy, 06 Xem tướng, 07 Giải mộng, 08 Bùa chú ma thuật, 09 Đồng cốt shaman, 10 Giả kim và huyền bí phương Tây, 11 Thiền yoga khí công, 12 Chữa lành năng lượng, 13 Tôn giáo VN, 14 Tín ngưỡng 54 dân tộc, 15 Tôn giáo thế giới, 16 Tôn giáo bản địa cổ đại, 17 Tôn giáo mới, 18 Thần học, 19 Thần bí học, 20 Giả khoa học, 21 Môn học thuật, 22 Thần số học, 23 Cận tâm lý và hiện tượng lạ.

## Kiểm trước khi báo
`node /mnt/project-files/tam-linh-bai/kiem-bai.js <thư mục nhóm> <k>` phải in OK (kiểm cú pháp, nguồn, đủ phần, ảnh có giấy phép). Xong ghi vào hang-doi.md đúng một dòng, bằng lệnh `echo … >>`:
`SAN SANG | NN | <nhóm>/<k>` (vd `SAN SANG | 01 | a/tuvi`). Nhiều bộ trong một môn: mỗi bộ một dòng, bài hiện theo thứ tự lên web.

## BỔ SUNG 23:30: sơ đồ tư duy và phần dễ hiểu (BẮT BUỘC, kiem-bai.js kiểm)
```js
nhanh:["Câu 1 đời thường.","Câu 2.","Câu 3."],                 // "Hiểu nhanh trong 1 phút": 3–5 câu, không thuật ngữ
sd:{g:"Tên bài ngắn",n:[                                        // web tự vẽ; 5–8 nhánh, đúng thứ tự bài
 {t:"Là gì",m:"giai:0",c:["ý 2–7 chữ","ý khác"]},
 {t:"Vận hành",m:"giai:3",c:["12 cung",["14 chính tinh","giai:5"]]},   // ý con có thể tự trỏ: ["chữ","mã phần"]
 {t:"Cách làm",m:"thuchanh:0",c:["…"]},
 {t:"Bằng chứng",m:"anh",c:["…"]},{t:"Logic",m:"logic",c:["…"]},{t:"Ứng dụng, giới hạn",m:"y",c:["…"]}]},
chang:[["Từ đâu ra",0,"Câu NHỚ MỘT ĐIỀU của chặng này"],["Vận hành",3,"…"]],   // phần tử thứ 3 hiện ở cuối chặng
thuchanh:[{…, nho:"Nhớ một điều"}],   logic:{…, nho:"Nhớ một điều"},
tukho:[["Can chi","Cách đếm năm ghép 10 can với 12 chi","Giống lịch có hai bánh răng quay cùng lúc; khác ở chỗ …"]]   // từ, giải thích thường, ví dụ đời thường (giống gì, tới đâu)
```
- Mã phần `m`: `giai:0` (đếm từ 0), `thuchanh:0`, `baitap`, `logic`, `anh`, `tukho`, `y`, `vd`, `lt`, `vdg`.
- Sơ đồ cả mục và từng môn web tự dựng từ danh mục và danh sách bài, không phải khai.

## Sau khi báo SAN SANG
Lỗi máy khi đăng ghi ở loi-dang.md: sửa rồi ghi lại dòng SAN SANG. Sửa bài đã DA LEN: ghi thêm dòng SAN SANG mới. Id được dùng tới 4 chữ số (tlc0101).
**Báo theo TỪNG BÀI:** thêm cột id: `SAN SANG | 04 | a/tarot | tla17` (nhiều bài: `tla17,tla18`). Bài khác trong cùng tệp chưa báo thì web không hiện. Bỏ cột id = cả bộ đã xong. Kiểm riêng một bài: `node kiem-bai.js a tarot tla17`.
