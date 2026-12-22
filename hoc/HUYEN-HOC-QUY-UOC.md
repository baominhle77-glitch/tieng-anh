# Quy ước viết chuyên đề Huyền học (đọc hết trước khi viết)

## 1. Ai sửa tệp nào
| Nhóm | Phạm vi | Mã | Tệp được sửa |
|---|---|---|---|
| A | Trung Hoa | `th…` | `hh/nhom-th.js`, `hh/th-*.js` |
| B | Ấn Độ, Tây Tạng, Việt Nam, Đông Nam Á, Nhật, Triều Tiên | `ca…` | `hh/nhom-ca.js`, `hh/ca-*.js` |
| C | Phương Tây | `pt…` | `hh/nhom-pt.js`, `hh/pt-*.js` |
| D | Cổ đại, Hồi giáo, Phi, Mỹ, hiện đại | `cd…` | `hh/nhom-cd.js`, `hh/cd-*.js` |
| Danh mục | khung, danh mục, nhập môn | `nm…` | `hh/khung.js`, `hh/danh-muc.js`, `hh/nhom-nm.js`, `hh/nm-*.js`, tệp này |

Không sửa tệp của nhóm khác. Không sửa `app.js`, `index.html`. Mỗi môn một tệp riêng.
Tra mã môn trong `hh/danh-muc.js` và dùng đúng mã đó. Môn không có trong danh mục: tự đặt mã (chữ thường, không dấu, không gạch), khai thêm `t`, `l`, `mo` ngay trong tệp nhóm; phiên danh mục sẽ gom vào sau.

## 2. Đăng ký môn đã viết
Trong `hh/nhom-th.js`:
```js
HH.nhom([
{k:"thtuvi",tep:["th-tu-vi.js"]},
{k:"monmoi",t:"Tên môn",l:"gieo",mo:"Một câu mô tả",tep:["th-mon-moi.js"]}
]);
```
Chỉ đăng ký khi bài đã viết xong và đủ nguồn. Môn chưa đăng ký tự hiện là "chưa viết".

## 3. Tệp một môn: `hh/th-tu-vi.js`
Mã bài = mã môn + số thứ tự: `thtuvi1`, `thtuvi2`… Mã nguồn bắt đầu bằng mã môn + `_`, không được trùng.
```js
Object.assign(window.NGUON,{
thtuvi_ho2003:{t:"Tác giả (năm). Tên. Nhà xuất bản. Phần đã đọc.",u:"https://…"},   // hoặc d:"10.xxxx/yyyy" cho DOI
});
window.BAI=(window.BAI||[]).concat([
{id:"thtuvi1",m:"hh",t:"Tên ngắn: phần giải thích",
hoi:"Câu hỏi lớn, đời thường, mà bài trả lời.",
noi:"Nối từ bài trước, 1–2 câu (bài đầu thì nối từ môn gốc).",
sau:"Dẫn sang bài sau, 1–2 câu.",
tom:"Tóm tắt 1–2 câu.",
chang:[["Câu hỏi chặng 1",0],["Câu hỏi chặng 2",4]],            // số = vị trí trong giai, đếm từ 0
giai:[["TT","Tiêu đề ngắn. Một ý, khoảng 400–900 chữ cái.",["thtuvi_ho2003"]]],
y:[["LS","Ý chính, xếp theo chuỗi nhân quả: vì A nên B.",["thtuvi_ho2003"]]],
vd:[{t:"Ví dụ có thật",n:["thtuvi_ho2003"]},{t:"Ví dụ minh hoạ, không nguồn"}],
lt:[{q:"Câu hỏi?",c:["a","b","c","d"],d:1,g:"Giải thích"}],   // đúng 4 câu, d đếm từ 0, đáp án dài ngắn ngang nhau
vdg:[{q:"Câu hỏi vận dụng",g:"Gợi ý"}],
lq:["mã bài liên quan"]}
]);
```

## 4. Nhãn của từng ý
| Nhãn | Hiện trên trang | Dùng khi |
|---|---|---|
| `TT` | TRUYỀN THỐNG NÓI | văn bản hoặc người trong nghề nói vậy, không có nghĩa là đúng |
| `LS` | LỊCH SỬ | sử liệu, khảo cổ, nghiên cứu học thuật về nguồn gốc |
| `KN` | KIỂM NGHIỆM | đã có thí nghiệm hoặc thống kê, nói rõ cỡ mẫu và kết quả |
| `SL` | SUY LUẬN | lập luận của web, nêu rõ tiền đề; không cần nguồn |
| `GT`, `PD` | GIẢ THUYẾT, PHỎNG ĐOÁN | còn tranh luận, hoặc suy đoán |

## 5. Mạch của một môn
1. Câu hỏi đời thường → môn này sinh ra để giải quyết nỗi lo nào.
2. Lịch sử: ra đời ở đâu, lúc nào, bằng chứng nào cho biết.
3. Cách vận hành: đầu vào → quy tắc → đầu ra, làm trọn một ví dụ từng bước.
4. Vì sao người ta thấy đúng: cơ chế tâm lý, xã hội.
5. Đã kiểm nghiệm chưa: kết quả nói gì; không có nghiên cứu thì ghi "chưa tìm thấy nghiên cứu" và đã tìm ở đâu.
6. Chuỗi tóm tắt trong `y`, câu dẫn trong `sau`.

Từ khó giải thích ngay tại chỗ kèm ví dụ quen thuộc.

## 6. Luật về nguồn (không được hạ chuẩn để kịp giờ)
- Chỉ ghi nguồn đã thật sự mở và đọc phần liên quan. Chỉ đọc được bản tóm tắt thì ghi "đã đọc: tóm tắt".
- Không bịa tên sách, tác giả, số trang, DOI, link. Không nhớ chắc thì bỏ ý đó.
- Mỗi môn phải có đủ ba lớp TT, LS, KN; lớp nào không tìm được thì có một ý nói thẳng điều đó.
- Logic dùng để giải thích, không dùng để hợp thức hoá điều chưa chứng minh.
- Viết bằng lời của mình. Không chép dài từ nguồn còn bản quyền. Không đưa liều dùng, công thức chất độc, cách gây hại.

## 7. Kiểm và đẩy
```
node hoc/hh/kiem.js        # phải in OK
git pull --rebase && git push origin HEAD:main
```
Bị từ chối thì kéo lại rồi đẩy lại, không bao giờ ép đẩy (`--force`).
