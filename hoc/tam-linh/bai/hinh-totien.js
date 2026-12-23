(function(){
var N="#2b2118",V="#fbf6ea";
function S(w,h,b){return "<svg viewBox='0 0 "+w+" "+h+"' xmlns='http://www.w3.org/2000/svg' role='img' font-family='system-ui,sans-serif'><rect width='"+w+"' height='"+h+"' rx='10' fill='"+V+"'/>"+b+"</svg>"}
function T(x,y,s,o){o=o||{};var a=[].concat(s),z=o.s||12;return a.map(function(t,i){return "<text x='"+x+"' y='"+(y+i*(z+3))+"' font-size='"+z+"' text-anchor='"+(o.a||"middle")+"' fill='"+(o.c||N)+"'"+(o.b?" font-weight='700'":"")+">"+t+"</text>"}).join("")}
function R(x,y,w,h,f,k){return "<rect x='"+x+"' y='"+y+"' width='"+w+"' height='"+h+"' rx='6' fill='"+(f||"#fff")+"' stroke='"+(k||"#a5784a")+"' stroke-width='1.3'/>"}
function L(x1,y1,x2,y2,c,d){return "<line x1='"+x1+"' y1='"+y1+"' x2='"+x2+"' y2='"+y2+"' stroke='"+(c||"#a5784a")+"' stroke-width='1.6'"+(d?" stroke-dasharray='4 3'":"")+"/>"}
function C(x,y,r,f,t){return "<circle cx='"+x+"' cy='"+y+"' r='"+r+"' fill='"+f+"' stroke='#7a4a1e'/>"+(t?T(x,y+4,t,{b:1,c:"#fff",s:12}):"")}
function A(x1,y1,x2,y2,c){c=c||"#7a4a1e";var g=Math.atan2(y2-y1,x2-x1),p=function(d){return (x2-8*Math.cos(g+d)).toFixed(1)+","+(y2-8*Math.sin(g+d)).toFixed(1)};return L(x1,y1,x2,y2,c)+"<polygon points='"+x2+","+y2+" "+p(.45)+" "+p(-.45)+"' fill='"+c+"'/>"}
function truc(tt,a){var h=44+a.length*40;return S(340,h,T(170,22,tt,{b:1,s:13})+L(92,38,92,h-14)+a.map(function(e,i){var y=50+i*40;return C(92,y,6,e[2]||"#b5542c")+T(80,y+4,e[0],{a:"end",b:1,s:11.5})+T(106,y-2,e[1],{a:"start",s:11.5})}).join(""))}
var H=window.HINH_TOTIEN={};
H.moc=truc("Thờ tổ tiên: các mốc có tài liệu",[
["~1200 TCN",["Nhà Thương (Trung Hoa) khắc","xương bói, hỏi ý tổ tiên và thần"]],
["1460–1497",["Vua Lê Thánh Tông đưa lễ Nho giáo","vào luật và nếp nhà"]],
["1462, 1517",["Luật định phần đất hương hoả:","một phần hai mươi"]],
["1707–1812",["Sách gia lễ in và in lại,","Thọ Mai gia lễ phổ biến"]],
["1965, 1974",["Giám mục Việt Nam cho giáo dân","lập bàn thờ gia tiên"]],
["2012",["UNESCO ghi danh tín ngưỡng","thờ Hùng Vương"]],
["2016",["Luật nêu thờ cúng tổ tiên","là hoạt động tín ngưỡng"]],
["2023",["Khảo sát: 96% người lớn Việt Nam","đã thắp hương trong 12 tháng"]]]);
H.bonvong=S(340,250,T(170,22,"Bốn vòng thờ, từ nhỏ tới lớn",{b:1,s:13})+
[["#f3d9b8",20,38,300,200,"NƯỚC: Giỗ Tổ Hùng Vương, mồng 10 tháng 3 âm"],["#f7e4cc",38,72,264,158,"LÀNG: người khai khẩn (Tiền hiền, Hậu hiền)"],["#fbefdd",56,106,228,116,"HỌ: thuỷ tổ, từ đời thứ 5 trở lên"],["#ffffff",74,140,192,74,"NHÀ: 4 đời gần nhất"]].map(function(q){return R(q[1],q[2],q[3],q[4],q[0])+T(170,q[2]+20,q[5],{b:1,s:11.2})}).join("")+T(170,182,["cha mẹ, ông bà, cụ, kỵ","giỗ riêng từng người"],{s:11.5}));
function cot(tt,a,n){return S(340,60+a.length*34,T(170,22,tt,{b:1,s:13})+a.map(function(e,i){var y=38+i*34;return T(12,y+15,e[0],{a:"start",s:11.5})+R(150,y,170,20,"#f1e6d3","#e0cba8")+"<rect x='150' y='"+y+"' width='"+(170*e[1]/100)+"' height='20' rx='6' fill='#b5542c'/>"+(e[1]<20?T(156+170*e[1]/100,y+15,e[1]+"%",{a:"start",b:1,s:12}):T(158,y+15,e[1]+"%",{a:"start",b:1,c:"#fff",s:12}))}).join("")+T(170,52+a.length*34,n,{s:11}))}
H.pew=cot("Người lớn Việt Nam, khảo sát 2023",[["Đã thắp hương",96],["Dâng hoa, thắp nến",90],["Có mộ gia đình",84],["Đốt vàng mã, đồ lễ",73],["Kể chuyện với tổ tiên",45]],"Nguồn: Pew Research Center, 2024");
// ban tho
function mon(k,x,y,t){return C(x,y,10,"#8a3b12",String(k))}
H.banthoB=S(340,300,T(170,20,"Bàn thờ gia tiên nhìn từ phía người khấn",{b:1,s:12.5})+
R(30,226,280,16,"#8a5a2b")+R(46,242,14,46,"#8a5a2b")+R(280,242,14,46,"#8a5a2b")+
R(95,34,150,24,"#c89b3c")+T(170,50,"hoành phi",{s:12})+R(34,40,20,130,"#c89b3c")+R(286,40,20,130,"#c89b3c")+T(44,104,"câu",{s:11})+T(44,118,"đối",{s:11})+T(296,104,"câu",{s:11})+T(296,118,"đối",{s:11})+
R(142,72,56,72,"#fff")+T(170,104,["bài vị","hoặc ảnh"],{s:11.5})+
R(140,176,60,50,"#e8d3a8")+L(160,152,163,176,"#b5542c")+L(170,148,170,176,"#b5542c")+L(180,152,177,176,"#b5542c")+T(170,205,["bát","hương"],{s:11.5})+
R(76,150,12,76,"#d9a441")+R(252,150,12,76,"#d9a441")+"<ellipse cx='82' cy='140' rx='5' ry='9' fill='#e2572b'/><ellipse cx='258' cy='140' rx='5' ry='9' fill='#e2572b'/>"+
R(96,196,36,30,"#dcefe0")+T(114,215,"nước",{s:11.5})+R(208,196,36,30,"#dcefe0")+T(226,215,"rượu",{s:11.5})+
mon(1,214,186)+mon(2,212,84)+mon(3,82,120)+mon(3,258,120)+mon(4,114,182)+mon(5,258,46)+
T(170,262,["1 bát hương · 2 bài vị, ảnh · 3 đèn, nến"],{s:11.5})+T(170,280,["4 nước, rượu · 5 hoành phi, câu đối"],{s:11.5}));
H.namBo=S(340,190,T(170,20,"Đông bình, tây quả (cách bày ở miền Nam)",{b:1,s:12.5})+R(26,40,288,84,"#ead7b4")+
R(40,58,58,48,"#f8dcc8")+R(141,58,58,48,"#fff")+T(170,80,["lư","hương"],{s:12})+R(242,58,58,48,"#dcefe0")+T(69,80,["đĩa","quả"],{s:12})+T(271,80,["bình","hoa"],{s:12})+
C(120,82,8,"#e2572b")+C(220,82,8,"#e2572b")+T(120,114,"đèn",{s:11})+T(220,114,"đèn",{s:11})+
T(69,142,"TÂY",{b:1})+T(271,142,"ĐÔNG",{b:1})+T(170,142,"bàn thờ quay về Nam",{s:11.5})+A(170,150,170,166)+T(170,182,"Lưng dựa bàn thờ nhìn ra: hoa ở bên trái",{s:11.5}));
H.antoan=S(340,226,T(170,20,"Bốn khoảng cách phải kiểm",{b:1,s:13})+
[["1. Trên đầu nén hương","không rèm, không trần gỗ thấp, không giấy treo"],["2. Hai bên bát hương","không vàng mã, không hoa khô, không khăn thừa"],["3. Sau bàn thờ","dây điện gọn, có công tắc ngắt đèn thờ"],["4. Trong nhà","có người thức tới khi hương, nến tắt hẳn"]].map(function(e,i){var y=34+i*46;return R(14,y,312,38,"#fff")+T(26,y+16,e[0],{a:"start",b:1,s:12})+T(26,y+31,e[1],{a:"start",s:11.5})}).join(""));
H.bathuong=cot("Bát hương Bà Tổ Cô đặt ở đâu?",[["Bát riêng, bàn gia tiên",54],["Chung bát gia tiên",32],["Miếu ngoài sân",8],["Bàn thờ riêng",6]],"Nguồn: Nguyen và cộng sự, 2022, 5 tỉnh miền Bắc").replace("Bát riêng, bàn gia tiên","Bát riêng trên bàn thờ");
// gio
H.vonggio=truc("Từ ngày mất tới giỗ thường",[["Ngày mất","ghi ngay ngày âm và ngày dương"],["49 ngày","lễ 49 ngày"],["100 ngày","lễ 100 ngày"],["Tròn 1 năm",["Giỗ đầu, chữ cũ gọi tiểu tường","(tường nhỏ)"]],["Tròn 2 năm",["Giỗ hết, chữ cũ gọi đại tường","(tường lớn)"]],["27 tháng",["Hết hạn tang theo lệ cũ","(2 năm 3 tháng)"]],["Từ năm thứ 3",["Giỗ thường, mỗi năm một lần"]]]);
H.tinhngay=S(340,214,T(170,20,"Tìm ngày giỗ dương lịch: ba bước",{b:1,s:13})+
R(14,34,312,46,"#fff")+T(170,53,["Bước 1. Ngày mất dương 12/8/2024","đổi ra âm: mồng 9 tháng 7 năm Giáp Thìn"],{s:12})+A(170,82,170,96)+
R(14,98,312,34,"#fff")+T(170,119,"Bước 2. Giữ số 9/7, bỏ năm: ngày giỗ là 9/7 âm",{s:12})+A(170,134,170,148)+
R(14,150,312,52,"#fbe3d2")+T(170,170,["Bước 3. Tra 9/7 âm của từng năm","2025: 31/8 · 2026: 21/8 · 2027: 10/8"],{s:12}));
H.bocuc=S(340,322,T(170,20,"Bảy phần của một bài khấn giỗ",{b:1,s:13})+["1. Chào: kính lạy ai","2. Thời điểm: ngày, tháng, năm âm","3. Nơi chốn: nhà ở đâu","4. Người khấn: tên, vai trong nhà","5. Lý do: giỗ của ai","6. Mời: thần trong nhà, người mất, họ hàng","7. Kết: xin chứng giám, cẩn cáo"].map(function(e,i){var y=34+i*40;return R(24,y,292,30,i==4?"#fbe3d2":"#fff")+T(38,y+20,e,{a:"start",s:12.5})+(i<6?A(170,y+30,170,y+39):"")}).join(""));
H.dongchay=S(340,196,T(170,20,"Hai ngày của một đám giỗ",{b:1,s:13})+R(12,34,152,150,"#fff")+R(176,34,152,150,"#fbe3d2")+T(88,54,"HÔM TRƯỚC",{b:1})+T(88,72,["tiên thường","","viếng, sửa mộ","lau bàn thờ","lễ báo giỗ","mời về dự"],{s:12})+T(252,54,"ĐÚNG NGÀY",{b:1})+T(252,72,["chính kỵ","","bày mâm","thắp hương, khấn","chờ tàn hương","hạ lễ, cả nhà ăn"],{s:12}));
// logic
H.baloai=S(340,232,T(170,20,"Tách ba loại câu trước khi tranh luận",{b:1,s:13})+
[["CÂU LỊCH SỬ","“Luật Lê định hương hoả 1/20”","Mở tài liệu ra kiểm","#dcefe0"],["CÂU ĐO ĐƯỢC","“Bỏ giỗ thì làm ăn thua lỗ”","Đếm và so sánh hai nhóm","#fff0c9"],["CÂU SIÊU HÌNH","“Ông bà đang về ngồi đây”","Không có phép đo, không kiểm được","#f3dce6"]].map(function(e,i){var y=34+i*64;return R(14,y,312,54,e[3])+T(26,y+17,e[0],{a:"start",b:1,s:12})+T(26,y+32,e[1],{a:"start",s:12})+T(26,y+47,"→ "+e[2],{a:"start",s:11.5,c:"#7a2f0c"})}).join(""));
H.nghile=truc("Gần 300 năm tranh luận nghi lễ",[["1645",["Toà Thánh cấm lễ kính tổ tiên","ở Trung Hoa"]],["1656",["Cho phép: coi là việc dân sự"]],["1704, 1715",["Cấm trở lại, bắt thề tuân theo"]],["1742",["Cấm cả bàn luận thêm"]],["1939",["Cho phép: lễ này chỉ có","ý nghĩa dân sự, xã hội"]],["1964",["Chấp thuận cho áp dụng ở Việt Nam"]],["1965",["Thông cáo của giám mục Việt Nam"]],["1974",["Sáu điểm: bàn thờ, hương, vái lạy,","cúng giỗ, bỏ vàng mã"]]]);
H.nguyennhan=S(340,250,T(170,20,"Bốn lực giữ cho tục này sống lâu",{b:1,s:13})+R(118,106,104,48,"#fbe3d2")+T(170,127,["THỜ","TỔ TIÊN"],{b:1,s:12.5})+
[[12,38,"Dòng họ, đất đai","họ theo một bên thì hay có"],[180,38,"Nỗi nhớ người mất","nghi lễ cho nỗi nhớ một chỗ"],[12,186,"Luật và sách lễ","hương hoả, gia lễ"],[180,186,"Dạy con về ơn nghĩa","làm mẫu mỗi năm"]].map(function(e){return R(e[0],e[1],148,46,"#fff")+T(e[0]+74,e[1]+19,e[2],{b:1,s:11.5})+T(e[0]+74,e[1]+35,e[3],{s:11})}).join("")+A(90,86,132,105)+A(250,86,208,105)+A(90,184,132,155)+A(250,184,208,155));
H.bang22=S(340,210,T(170,20,"Bảng bốn ô: thiếu một ô là kết luận sai",{b:1,s:13})+T(180,46,"Có chuyện xui",{b:1,s:12})+T(278,46,"Không xui",{b:1,s:12})+T(66,84,["Bỏ","giỗ"],{b:1})+T(66,146,["Cúng","đủ"],{b:1})+R(134,58,92,54,"#f8c9b0")+T(180,82,["ô 1","hay được kể"],{s:12})+R(232,58,92,54,"#fff")+T(278,82,["ô 2","ít ai kể"],{s:12})+R(134,120,92,54,"#fff")+T(180,144,["ô 3","ít ai kể"],{s:12})+R(232,120,92,54,"#fff")+T(278,144,["ô 4","ít ai kể"],{s:12})+T(170,196,"Phải có đủ bốn con số mới so được hai tỷ lệ",{s:12}));
})();
