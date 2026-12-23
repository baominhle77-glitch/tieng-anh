(function(){
var F="font-family='sans-serif'";
function T(x,y,s,c,a,z,b){return "<text x='"+x+"' y='"+y+"' font-size='"+(z||12)+"' fill='"+(c||"#222")+"' text-anchor='"+(a||"start")+"' "+F+(b?" font-weight='bold'":"")+">"+s+"</text>"}
function R(x,y,w,h,f,s){return "<rect x='"+x+"' y='"+y+"' width='"+w+"' height='"+h+"' rx='7' fill='"+f+"' stroke='"+(s||"#8a6d3b")+"'/>"}
function L(x1,y1,x2,y2,c){return "<line x1='"+x1+"' y1='"+y1+"' x2='"+x2+"' y2='"+y2+"' stroke='"+(c||"#8a6d3b")+"' stroke-width='2'/>"}
function S(h,b){return "<svg viewBox='0 0 340 "+h+"' role='img'><rect x='0' y='0' width='340' height='"+h+"' fill='#fffdf6'/>"+b+"</svg>"}
// dòng thời gian dọc: hàng [mốc, dòng 1, dòng 2, màu]
function TG(tt,a){var H=50+a.length*48,b=T(170,22,tt,"#7a3b00","middle",13,1)+L(92,38,92,H-14);
 a.forEach(function(r,i){var y=54+i*48;b+="<circle cx='92' cy='"+y+"' r='6' fill='"+(r[3]||"#b5651d")+"'/>"+T(82,y+4,r[0],"#7a3b00","end",12,1)+T(106,y,r[1],"#222","start",12,1)+T(106,y+16,r[2],"#444","start",11)});return S(H,b)}
// chuỗi hộp dọc có mũi tên
function CH(tt,a){var H=36+a.length*60,b=T(170,22,tt,"#7a3b00","middle",13,1);
 a.forEach(function(r,i){var y=34+i*60;b+=R(20,y,300,42,r[2]||"#fdf0d5")+T(170,y+18,r[0],"#222","middle",12,1)+T(170,y+34,r[1],"#444","middle",11);
 if(i<a.length-1)b+=L(170,y+42,170,y+54)+"<path d='M164 "+(y+52)+" L176 "+(y+52)+" L170 "+(y+60)+" Z' fill='#8a6d3b'/>"});return S(H,b)}
var Z={};
Z.moc=TG("Phật giáo Việt Nam: mốc nào có bằng chứng gì",[
["195-198","Mâu Tử viết Lý hoặc luận","sách nhắc tăng sĩ Giao Châu","#b5651d"],
["247","Khương Tăng Hội lên Kiến Nghiệp","sinh và xuất gia ở Giao Châu","#b5651d"],
["601","Bia Xá lợi tháp minh","đá thật, 133 chữ, đào ở Thuận Thành","#2e7d32"],
["973-979","Cột kinh của Đinh Liễn","đá thật, Hoa Lư","#2e7d32"],
["1057","Tượng chùa Phật Tích","đá thật, thời Lý","#2e7d32"],
["1299","Trần Nhân Tông vào Yên Tử","mở dòng Trúc Lâm","#b5651d"],
["1697","Chùa Chúc Thánh, Hội An","các dòng thiền Đàng Trong","#b5651d"],
["2019","4,6 triệu người khai theo đạo Phật","Tổng điều tra dân số","#2e7d32"]]);
Z.duong=S(212,T(170,22,"Hai đường vào Giao Châu theo giới nghiên cứu","#7a3b00","middle",13,1)+
R(10,60,90,48,"#dcedc8")+T(55,80,"Ấn Độ","#222","middle",12,1)+T(55,97,"nhà buôn, sư","#444","middle",11)+
R(125,120,92,52,"#fdf0d5")+T(171,142,"Giao Châu","#222","middle",12,1)+T(171,159,"Luy Lâu","#444","middle",11)+
R(240,60,90,48,"#e1e8f5")+T(285,80,"Trung Hoa","#222","middle",12,1)+T(285,97,"chữ Hán, Thiền","#444","middle",11)+
"<path d='M60 110 Q75 150 118 148' stroke='#1565c0' stroke-width='3' fill='none'/><path d='M116 142 L126 148 L116 154 Z' fill='#1565c0'/>"+T(12,158,"đường biển","#1565c0","start",12,1)+
"<path d='M280 110 Q265 150 224 148' stroke='#c62828' stroke-width='3' fill='none'/><path d='M226 142 L216 148 L226 154 Z' fill='#c62828'/>"+T(256,158,"đường bộ","#c62828","start",12,1)+
T(170,196,"Lớp biển tới trước, lớp bộ tới sau và phủ lên","#444","middle",11));
Z.tuphap=S(236,T(170,22,"Tứ Pháp: Phật và mưa ruộng gộp làm một","#7a3b00","middle",13,1)+
R(110,34,120,34,"#ffe0b2")+T(170,56,"Chùa Tổ: Man Nương","#222","middle",11,1)+
[["Pháp Vân","mây","tượng"],["Pháp Vũ","mưa","tượng"],["Pháp Lôi","sấm","tượng"],["Pháp Điện","chớp","tượng"]].map(function(r,i){var x=8+i*83;return L(170,68,x+37,96)+R(x,96,75,72,"#e3f2fd")+T(x+37,116,r[0],"#222","middle",12,1)+T(x+37,136,r[1],"#1565c0","middle",13,1)}).join("")+
T(170,196,"8 tháng Tư âm: rước về hội đủ ở chùa Dâu","#444","middle",12)+T(170,216,"vừa mừng Phật đản, vừa cầu mưa thuận","#444","middle",12));
Z.bacthang=CH("Bốn bậc của một bằng chứng lịch sử",[["Bậc 4: hiện vật có ghi năm","bia, cột kinh, tượng có minh văn","#c8e6c9"],["Bậc 3: sách viết cùng thời","người viết sống lúc việc xảy ra","#dcedc8"],["Bậc 2: sách viết sau vài trăm năm","chép lại, có thể thêm bớt","#fff3cd"],["Bậc 1: truyền thuyết","quý cho văn hoá, yếu cho niên đại","#ffe0b2"]]);
Z.dongthien=TG("Các dòng thiền ở Việt Nam theo thời gian",[
["khoảng 580","Tì Ni Đa Lưu Chi","chùa Pháp Vân (chùa Dâu)"],
["820","Vô Ngôn Thông","đến từ Trung Hoa, mất năm 826"],
["thời Lý","Thảo Đường","gắn với vua Lý Thánh Tông"],
["1299","Trúc Lâm Yên Tử","vua Trần Nhân Tông","#2e7d32"],
["1667","Tào Động ở Đàng Ngoài","thiền sư Thuỷ Nguyệt"],
["1677","Lâm Tế ở Đàng Trong","thiền sư Nguyên Thiều"],
["1697","Lâm Tế Chúc Thánh","thiền sư Minh Hải, Hội An"],
["1712","Lâm Tế Liễu Quán","năm tổ Liễu Quán được ấn chứng","#2e7d32"],
["1993","Thiền viện Trúc Lâm Đà Lạt","hoà thượng Thanh Từ dựng lại","#2e7d32"]].map(function(r){return r}));
Z.ngoi=S(250,T(170,22,"Tư thế ngồi: nhìn nghiêng","#7a3b00","middle",13,1)+
"<circle cx='120' cy='66' r='17' fill='#f3d9b1' stroke='#8a6d3b'/>"+L(120,83,120,168,"#8a6d3b")+
"<path d='M120 98 Q150 128 146 156' stroke='#8a6d3b' stroke-width='6' fill='none'/><path d='M104 170 Q150 150 190 176 Q150 190 104 184 Z' fill='#e8c48e' stroke='#8a6d3b'/><rect x='92' y='184' width='56' height='16' rx='7' fill='#b5651d'/>"+
L(40,200,300,200,"#aaa")+"<line x1='136' y1='68' x2='212' y2='198' stroke='#1565c0' stroke-dasharray='4 4'/>"+
T(200,60,"mắt mở hé, nhìn","#1565c0","start",11)+T(200,75,"xuống sàn","#1565c0","start",11)+T(14,120,"lưng thẳng","#222","start",12,1)+T(14,136,"cằm hơi thu","#222","start",11)+T(218,150,"hai tay đặt","#222","start",11)+T(218,165,"trong lòng","#222","start",11)+T(120,220,"đệm kê mông","#7a3b00","middle",11)+T(170,241,"Đau gối: ngồi ghế, hai bàn chân phẳng trên sàn","#444","middle",11));
Z.demtho=S(230,T(170,22,"Vòng đếm hơi thở","#7a3b00","middle",13,1)+
[1,2,3,4,5,6,7,8,9,10].map(function(n,i){var a=(i*36-90)*Math.PI/180,x=112+74*Math.cos(a),y=124+74*Math.sin(a);return "<circle cx='"+x.toFixed(0)+"' cy='"+y.toFixed(0)+"' r='15' fill='"+(n==10?"#c8e6c9":"#fdf0d5")+"' stroke='#8a6d3b'/>"+T(x.toFixed(0),(y+4).toFixed(0),n,"#222","middle",12,1)}).join("")+
T(112,120,"thở ra","#444","middle",12)+T(112,136,"đếm một số","#444","middle",12)+
R(208,52,124,56,"#e1f5fe")+T(270,74,"Tới 10","#222","middle",12,1)+T(270,93,"quay lại số 1","#444","middle",11)+
R(208,128,124,72,"#ffebee")+T(270,149,"Quên số","#222","middle",12,1)+T(270,167,"không tự trách,","#444","middle",11)+T(270,184,"quay lại số 1","#444","middle",11));
Z.ke=S(266,T(170,22,"48 chữ kệ Liễu Quán: số là thứ tự chữ đầu","#7a3b00","middle",13,1)+
["Thật Tế Đại Đạo","Tánh Hải Thanh Trừng","Tâm Nguyên Quảng Nhuận","Đức Bổn Từ Phong","Giới Định Phước Huệ","Thể Dụng Viên Thông","Vĩnh Siêu Trí Quả","Mật Khế Thành Công","Truyền Trì Diệu Lý","Diễn Xướng Chánh Tông","Hạnh Giải Tương Ưng","Đạt Ngộ Chân Không"].map(function(r,i){var c=i%2,y=34+Math.floor(i/2)*36,h=i==1;return R(8+c*165,y,159,30,h?"#c8e6c9":"#fdf0d5")+T(13+c*165,y+20,(i*4+1)+". "+r,"#222","start",11,h)}).join("")+T(170,258,"Trừng là chữ thứ 8: đời 8 Liễu Quán, đời 42 Lâm Tế","#2e7d32","middle",12,1));
Z.taluc=S(232,T(170,22,"Tự lực và tha lực: hai cách sang sông","#7a3b00","middle",13,1)+
R(10,36,154,130,"#fdf0d5")+T(87,58,"Tự lực","#222","middle",13,1)+T(87,82,"tự bơi","#7a3b00","middle",13)+T(87,106,"thiền, giới, học kinh","#444","middle",11)+T(87,124,"kết quả do công phu","#444","middle",11)+T(87,142,"của chính mình","#444","middle",11)+
R(176,36,154,130,"#e3f2fd")+T(253,58,"Tha lực","#222","middle",13,1)+T(253,82,"lên thuyền","#1565c0","middle",13)+T(253,106,"tin, nguyện, niệm","#444","middle",11)+T(253,124,"nương lời nguyện của","#444","middle",11)+T(253,142,"Phật A Di Đà","#444","middle",11)+
T(170,190,"Ví dụ chỉ đúng ở chỗ dựa sức ai.","#444","middle",12)+T(170,210,"Người niệm Phật vẫn phải tự niệm, tự giữ giới.","#444","middle",12));
Z.tin=CH("Ba việc của người tu Tịnh độ",[["Tín: tin","có cõi Cực Lạc và lời nguyện độ sinh","#fdf0d5"],["Nguyện: muốn","mong sinh về cõi đó để học đạo tiếp","#e3f2fd"],["Hạnh: làm","niệm danh hiệu, làm lành, hồi hướng","#c8e6c9"]]);
Z.thapniem=S(214,T(170,22,"Thập niệm: đếm hơi, không đếm câu","#7a3b00","middle",13,1)+
[0,1,2,3,4,5,6,7,8,9].map(function(i){var x=12+i*32,h=[62,48,70,56,64,52,66,58,60,50][i];return "<rect x='"+(x+3)+"' y='"+(132-h)+"' width='22' height='"+h+"' fill='#ffcc80' stroke='#8a6d3b'/>"+T(x+14,150,i+1,"#222","middle",12,1)}).join("")+
T(170,172,"cột cao: hơi dài, nhiều câu; cột thấp: hơi ngắn","#444","middle",11)+T(170,192,"mỗi cột vẫn tính là một niệm","#444","middle",12)+T(170,208,"mười cột là xong một thời","#2e7d32","middle",12,1));
Z.cocung=S(236,T(170,22,"Co cứng sau khi chết: thân mềm lại là bình thường","#7a3b00","middle",12,1)+
L(36,186,326,186,"#555")+L(36,186,36,52,"#555")+"<path d='M36 184 L50 180 L150 66 L170 62 Q230 82 270 150 L326 184' stroke='#c62828' stroke-width='3' fill='none'/>"+
T(12,48,"độ cứng","#c62828","start",11)+T(46,203,"1-2 giờ","#222","middle",11)+T(152,203,"khoảng 12 giờ","#222","middle",11)+T(276,203,"thêm 24-48 giờ","#222","middle",11)+
T(44,100,"cứng dần","#444","start",11)+T(250,100,"mềm lại dần","#444","start",11)+T(170,226,"Hình vẽ phác, không theo tỉ lệ","#777","middle",11));
Z.bamat=S(238,T(170,22,"Ba nghiệp gặp ba mật","#7a3b00","middle",13,1)+
[["Thân","tay kết ấn","như chữ ký","bằng tay"],["Miệng","đọc chân ngôn","như mật khẩu","bằng tiếng"],["Ý","quán tưởng","như vẽ hình","trong đầu"]].map(function(r,i){var x=8+i*110;return R(x,38,104,112,["#ffe0b2","#e3f2fd","#e8f5e9"][i])+T(x+52,62,r[0],"#222","middle",14,1)+T(x+52,86,r[1],"#7a3b00","middle",12,1)+T(x+52,112,r[2],"#444","middle",11)+T(x+52,130,r[3],"#444","middle",11)+L(x+52,150,170,180)}).join("")+
R(60,180,220,42,"#fff3cd")+T(170,198,"Mục đích theo đạo: hợp với Phật","#222","middle",12,1)+T(170,214,"không phải để sai khiến người khác","#444","middle",11));
Z.cot=S(286,T(170,22,"Cột kinh thời Đinh: đọc từ dưới lên","#7a3b00","middle",13,1)+
"<path d='M96 246 L144 246 L150 262 L90 262 Z' fill='#9fb8a8' stroke='#4f6b5a'/><rect x='88' y='226' width='64' height='20' fill='#b7ccbf' stroke='#4f6b5a'/><path d='M100 116 L140 116 L144 226 L96 226 Z' fill='#cfdfd5' stroke='#4f6b5a'/>"+L(110,116,108,226,"#4f6b5a")+L(130,116,132,226,"#4f6b5a")+"<path d='M88 98 L152 98 L142 116 L98 116 Z' fill='#9fb8a8' stroke='#4f6b5a'/><path d='M108 98 Q120 48 132 98 Z' fill='#b7ccbf' stroke='#4f6b5a'/>"+
T(170,84,"chóp","#222","start",12,1)+T(170,112,"mái che","#222","start",12,1)+T(170,158,"thân tám mặt,","#222","start",12,1)+T(170,175,"cao 50-69 cm,","#444","start",11)+T(170,191,"khắc chú và lời nguyện","#444","start",11)+T(170,242,"đế và bệ","#222","start",12,1)+T(170,280,"Cả cột khoảng 1,4 m, gần 120 kg. Hình vẽ phác.","#777","middle",11));
Z.an=S(222,T(170,22,"Năm ấn hay gặp nhất trên tượng Phật","#7a3b00","middle",13,1)+
[["Vô uý","tay giơ, lòng hướng ra","đừng sợ"],["Chuyển pháp luân","hai tay trước ngực","giảng pháp"],["Xúc địa","tay phải chạm đất","giác ngộ"],["Dữ nguyện","tay xuôi, lòng hướng ra","ban cho"],["Thiền định","hai tay trong lòng","lắng tâm"]].map(function(r,i){var y=34+i*36;return R(8,y,324,31,i%2?"#fdf0d5":"#e3f2fd")+T(16,y+20,r[0],"#222","start",12,1)+T(128,y+20,r[1],"#444","start",11)+T(326,y+20,r[2],"#7a3b00","end",12,1)}).join(""));
Z.damdao=CH("Bốn cửa hỏi trước khi theo một thầy Mật tông",[["1. Thầy là ai?","thuộc chùa nào, giáo hội nào, hỏi lại được","#e3f2fd"],["2. Thầy hứa gì?","hứa khỏi bệnh, đổi vận là dấu hiệu dừng","#fff3cd"],["3. Tiền thế nào?","ép mức cúng, không cho hỏi là dừng","#fff3cd"],["4. Có rời được không?","doạ đoạ địa ngục khi bỏ là dừng","#ffebee"]]);
window.HINH_PHATGIAOVN=Z;})();
