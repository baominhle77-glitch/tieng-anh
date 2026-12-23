(function(){
// ham ve ngan: n = nen, c = hop co chu tu xuong dong, g = goi svg
var MAU={v:"#fff3d6",x:"#dff0e3",l:"#dcebfa",d:"#fbe0dc",t:"#ece4f7",g:"#eeeae2"};
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;");}
function ngat(s,w,c){var o=[],d="";String(s).split("|").forEach(function(p){d="";p.split(" ").forEach(function(t){var m=d?d+" "+t:t;if(m.length*c*0.56>w&&d){o.push(d);d=t;}else d=m;});o.push(d);});return o;}
function chu(s,x,y,c,w,k){k=k||{};var L=ngat(s,w||320,c);return L.map(function(t,i){return "<text x='"+x+"' y='"+(y+i*(c+3))+"' font-size='"+c+"' text-anchor='"+(k.a||"middle")+"' fill='"+(k.f||"#2b2620")+"'"+(k.b?" font-weight='700'":"")+">"+esc(t)+"</text>";}).join("");}
function hop(x,y,w,h,s,m,c,b){c=c||12;var L=ngat(s,w-10,c),t=y+h/2-(L.length-1)*(c+3)/2+c*0.35;return "<rect x='"+x+"' y='"+y+"' width='"+w+"' height='"+h+"' rx='7' fill='"+(MAU[m]||m||MAU.g)+"' stroke='#8a7a5c'/>"+chu(s,x+w/2,t,c,w-10,{b:b});}
function ten(x1,y1,x2,y2){var a=Math.atan2(y2-y1,x2-x1),r=7,p=function(d){return (x2-r*Math.cos(a+d)).toFixed(1)+","+(y2-r*Math.sin(a+d)).toFixed(1);};return "<line x1='"+x1+"' y1='"+y1+"' x2='"+x2+"' y2='"+y2+"' stroke='#7a5b2e' stroke-width='1.6'/><polygon points='"+x2+","+y2+" "+p(0.45)+" "+p(-0.45)+"' fill='#7a5b2e'/>";}
function kh(h,td,s){return "<svg viewBox='0 0 340 "+h+"' role='img' aria-label='"+esc(td)+"' font-family='sans-serif' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' rx='10' fill='#fffdf8'/>"+chu(td,170,20,13,325,{b:1})+s+"</svg>";}
// day hop noi tiep nhau tu tren xuong
function day(td,A,h){h=h||46;var y=42,s="";A.forEach(function(a,i){s+=hop(20,y,300,h,a[0],a[1],12);if(i<A.length-1)s+=ten(170,y+h,170,y+h+15);y+=h+17;});return kh(y+2,td,s);}
// dong thoi gian: [nam, viec]
function moc(td,A,h){h=h||40;var y=44,s="<line x1='78' y1='44' x2='78' y2='"+(44+(A.length-1)*h+12)+"' stroke='#b99a5b' stroke-width='3'/>";A.forEach(function(a){s+="<circle cx='78' cy='"+(y+4)+"' r='5' fill='#a8442f'/>"+chu(a[0],68,y+8,12,62,{a:"end",b:1})+chu(a[1],90,y+(a[1].length*12*0.56>238?2:8),12,238,{a:"start"});y+=h;});return kh(y+4,td,s);}
var H=window.HINH_DANGIAN={};
H.bacoi=kh(300,"Ba cõi: ai ở đâu",
 hop(20,34,300,62,"CÕI TRỜI|Ngọc Hoàng, Nam Tào, Bắc Đẩu","l",12)+
 hop(20,112,300,72,"CÕI NGƯỜI|người sống; Thổ Công, Táo Quân, thành hoàng; thần núi, thần cây, thần đá","v",12)+
 hop(20,200,145,62,"CÕI NƯỚC|thuỷ thần, thần biển","x",12)+hop(175,200,145,62,"CÕI ÂM|người đã khuất, âm phủ","t",12)+
 ten(170,112,170,98)+ten(92,200,92,186)+ten(247,200,247,186)+chu("Từ điển 1651 kể ba thần: trời, đất, biển. Tên cõi thứ ba đổi theo sách.",170,279,11,320));
H.honvia=kh(290,"Hồn và vía theo lời kể dân gian",
 "<circle cx='170' cy='92' r='26' fill='#fff3d6' stroke='#8a7a5c'/><rect x='142' y='120' width='56' height='96' rx='20' fill='#fff3d6' stroke='#8a7a5c'/>"+chu("THÂN",170,172,12,60,{b:1})+
 hop(8,60,118,150,"3 HỒN|Tinh: sự tinh tường|Khí: sức chạy máy|Thần: phần sống","l",12)+hop(214,60,118,150,"VÍA (PHÁCH)|nam 7, nữ 9|gắn với các lỗ trên thân: tai, mắt, mũi, miệng","d",12)+
 hop(8,226,324,50,"Khi chết: có sách nói hồn còn, phách tan; có sách nói cả hai cùng rời thân","g",12));
H.bandothan=kh(342,"Bản đồ thần: đi từ trong nhà ra ngoài",
 "<circle cx='170' cy='178' r='140' fill='#dcebfa' stroke='#8a7a5c'/><circle cx='170' cy='190' r='100' fill='#dff0e3' stroke='#8a7a5c'/><circle cx='170' cy='202' r='58' fill='#fff3d6' stroke='#8a7a5c'/>"+
 chu("TRONG NHÀ|Thổ Công, Táo|Thần Tài, Ông Địa|tổ tiên",170,184,11,108)+chu("LÀNG: thành hoàng,|tổ nghề, Bà",170,112,11,170)+chu("NGOÀI LÀNG: trời, núi,|sông, biển, cây, đá, cô hồn",170,58,10.5,220)+chu("Càng ra ngoài, thần càng xa và càng khó đoán",170,334,11,320));
H.taoquan=kh(272,"Hai ông một bà: chuyện chia việc",
 hop(120,38,100,40,"NGƯỜI VỢ","d",12,1)+hop(14,38,92,40,"CHỒNG CŨ","l",12,1)+hop(234,38,92,40,"CHỒNG MỚI","l",12,1)+ten(106,58,119,58)+ten(234,58,221,58)+
 hop(40,96,260,42,"Ba người cùng chết vì tình nghĩa với nhau","g",12)+ten(170,78,170,95)+ten(170,138,170,154)+
 hop(40,155,260,42,"Trời thương, phong cả ba làm Vua Bếp","v",12)+ten(170,197,170,211)+
 "<ellipse cx='110' cy='232' rx='26' ry='17' fill='#c9b48c' stroke='#6d5733'/><ellipse cx='170' cy='232' rx='26' ry='17' fill='#c9b48c' stroke='#6d5733'/><ellipse cx='230' cy='232' rx='26' ry='17' fill='#c9b48c' stroke='#6d5733'/>"+chu("Ba ông đầu rau: ba hòn đất kê nồi",170,264,11,300));
H.banthotai=kh(276,"Bàn thờ Thần Tài, Ông Địa: ai ngồi đâu",
 "<path d='M60 70 L170 40 L280 70 Z' fill='#c96a4b' stroke='#6d3a26'/><rect x='66' y='70' width='208' height='130' fill='#fbe0dc' stroke='#6d3a26'/>"+
 hop(84,92,78,56,"THẦN TÀI|tay cầm vàng","v",11)+hop(178,92,78,56,"ÔNG ĐỊA|chủ khu đất","x",11)+hop(136,160,68,30,"bát hương","g",11)+
 "<rect x='46' y='200' width='248' height='16' fill='#c9b48c' stroke='#6d5733'/>"+chu("hoa, quả, nước, đèn",170,212,11,220)+chu("Hai thần chung một khám: vì “thổ sinh kim”, đất sinh ra của. Chỗ trái, phải mỗi nhà mỗi khác.",170,238,11,320));
H.lich23=day("Đổi ngày lễ ông Táo ra dương lịch",[["Tết Đinh Mùi (mùng 1 tháng Giêng) là 6/2/2027","l"],["Tháng Chạp năm Bính Ngọ bắt đầu ngày 8/1/2027","v"],["Ngày 23 tức là cộng thêm 22 ngày","v"],["8/1 cộng 22 ngày là 30/1/2027, thứ Bảy","x"]],40);
H.dinh=kh(386,"Mặt bằng một ngôi đình miền Bắc",
 hop(90,36,160,46,"HẬU CUNG (cung cấm)|ngai, tượng, bài vị thần","d",11)+hop(130,86,80,28,"nhà cầu","g",11)+hop(30,118,280,58,"ĐẠI ĐÌNH|chỗ làng họp, tế, ăn cỗ","v",12)+hop(70,186,200,40,"TIỀN TẾ|chỗ quỳ lạy, dâng lễ","v",12)+
 hop(8,190,52,84,"TẢ VU|nhà chờ","g",11)+hop(280,190,52,84,"HỮU VU|nhà chờ","g",11)+hop(70,240,200,34,"SÂN ĐÌNH","x",12)+hop(120,284,100,26,"CỔNG","g",11)+
 "<ellipse cx='170' cy='334' rx='110' ry='16' fill='#bcdcf0' stroke='#5b8aa8'/>"+chu("ao, hồ, sông trước mặt",170,338,11,200)+chu("Đi từ dưới lên: càng vào trong càng thiêng, càng ít người được vào",170,366,11,325));
H.sac=kh(300,"Cấu trúc một đạo sắc phong",
 "<rect x='12' y='34' width='316' height='160' fill='#f6d873' stroke='#9a7b1e' stroke-width='2'/><rect x='18' y='40' width='304' height='148' fill='none' stroke='#9a7b1e' stroke-dasharray='4 3'/>"+
 hop(270,48,46,132,"1|Sắc cho nơi nào","v",11)+hop(216,48,50,132,"2|Thờ thần nào, mỹ tự, hạng","v",11)+hop(162,48,50,132,"3|Vì sao ban lần này","v",11)+hop(108,48,50,132,"4|Cho thờ như cũ, câu Khâm tai","v",11)+hop(26,48,52,132,"5|Ngày tháng, dấu đỏ","d",11)+
 ten(312,212,30,212)+chu("chiều đọc",170,230,12,200)+chu("Muốn đọc nhanh: tìm cột có dấu đỏ để biết năm, rồi tìm ba chữ chỉ hạng thần (thượng, trung hay hạ đẳng thần).",170,252,12,320));
H.dongthanhhoang=moc("Từ thần thành luỹ tới thần làng",[["555","sách Trung Quốc chép việc thờ thành hoàng"],["823","thần Tô Lịch thành thần bảo hộ La Thành"],["1329","Việt điện u linh chép chuyện các thần"],["1464","nhà Lê chia thần làm ba hạng"],["1572","năm ghi trên đa số thần tích, nay bị nghi ngờ"],["1739","Bộ Lễ phải đối chiếu lại các bản thần tích"],["1805","Gia Long chia lại ba hạng thần"],["1850","Tự Đức định 18 cặp mỹ tự"],["1924","Khải Định năm thứ 9, đợt sắc muộn"]],36);
H.tubattu=kh(308,"Bốn vị, bốn ước mơ",
 hop(12,38,154,108,"TẢN VIÊN|(Sơn Tinh)|núi, chặn nước lũ|ước: thắng thiên tai","x",12)+hop(174,38,154,108,"THÁNH GIÓNG|(Phù Đổng)|ngựa sắt, đánh giặc|ước: giữ nước","d",12)+hop(12,156,154,108,"CHỬ ĐỒNG TỬ|bãi sông, gậy và nón|ước: yêu thương, no đủ","v",12)+hop(174,156,154,108,"LIỄU HẠNH|tiên nữ ba lần giáng trần|ước: quyền sống của phụ nữ","t",12)+chu("Phần “ước” là cách nhà nghiên cứu ngày nay giải nghĩa",170,284,11,320));
H.ngonhan=moc("Một lời trích sai lan đi thế nào",[["1847","Thanh Hoà Tử viết lời dẫn sách Hội chân biên, không có chữ “tứ bất tử”"],["1940","Nguyễn Tuân nhắc bốn vị Tứ Bất Tử trong truyện"],["1944","Nguyễn Văn Huyên giới thiệu sách bằng tiếng Pháp, dùng từ Immortel"],["1990","sách Tứ bất tử có đoạn trích khiến người sau hiểu nhầm nguồn"],["về sau","nhiều sách chép lại đoạn 1990, ít ai mở bản gốc"],["2014","Chu Xuân Giao mở bản gốc và chỉ ra chỗ nhầm"]],44);
H.nguoithanhthan=day("Từ một con người thành một vị thần",[["Có công, hoặc chết khác thường, dân nhớ","v"],["Dân lập miếu, kể chuyện, cúng ngày mất","x"],["Chuyện được viết ra thành thần tích","x"],["Triều đình xét, xếp hạng, cấp sắc phong","l"],["Đời sau kể thêm lớp nghĩa mới, như “anh hùng dân tộc”","t"]],42);
H.cacba=kh(430,"Các Bà và thần biển, đi từ Bắc vào Nam",
 "<path d='M120 40 C150 90 100 130 150 180 C200 230 215 270 190 330 C175 365 140 375 110 392' fill='none' stroke='#b99a5b' stroke-width='6'/>"+
 [["Độc Cước|Thanh Hoá",136,76],["Tứ vị Thánh Nương|đền Cờn, Nghệ An",122,122],["Thiên Y A Na|Hòn Chén, Huế",150,180],["Thiên Y A Na|Nha Trang",207,262],["Cá Ông|Bình Thuận",196,312],["Bà Đen|Tây Ninh",172,352],["Bà Chúa Xứ|núi Sam, An Giang",124,386]].map(function(a,i){var r=i%2===0,x=r?226:6;if(i===3)x=226,r=true;if(i===4)x=6,r=false;if(i===5)x=226,r=true;if(i===6)x=2,r=false;return "<circle cx='"+a[1]+"' cy='"+a[2]+"' r='5' fill='#a8442f'/><line x1='"+a[1]+"' y1='"+a[2]+"' x2='"+(r?x:x+110)+"' y2='"+a[2]+"' stroke='#a8442f'/>"+hop(x,a[2]-22,110,44,a[0],i%2?"x":"v",10.5);}).join("")+chu("Sơ đồ thứ tự, không đúng tỉ lệ bản đồ",170,422,11,320));
H.lopba=kh(256,"Miếu núi Sam: nhiều lớp chồng nhau",
 hop(60,38,220,40,"Lớp nay: di sản UNESCO, du lịch, vay vốn","t",12)+hop(48,82,244,40,"Lớp Việt: mặc áo mão, gọi là Bà, có lễ sắc","v",12)+hop(36,126,268,40,"Lớp vùng đất: người Khmer, Chăm, Hoa cùng lễ","x",12)+hop(24,170,292,40,"Lớp dưới: tượng đá cổ, Malleret đoán là thần Vishnu","l",12)+chu("Lớp dưới có trước, lớp trên chồng lên sau nhưng không xoá lớp dưới",170,232,11,320));
H.caong=day("Khi cá Ông dạt vào bờ: việc ngư dân làm",[["Người thấy đầu tiên làm “con trưởng”, để tang","d"],["Làng làm đám tang, chôn cá","g"],["Sau vài năm cải táng, rửa xương","v"],["Rước xương (ngọc cốt) vào lăng","v"],["Mỗi năm mở hội Nghinh Ông hoặc Cầu ngư","x"]],38);
H.vatlinh=kh(276,"Vì sao một cái cây thành “cây thiêng”",
 hop(12,40,100,60,"Cây to, già, hình lạ","x",12)+hop(120,40,100,60,"Có chuyện kể kèm theo","v",12)+hop(228,40,100,60,"Có người thắp hương trước","d",12)+ten(62,100,150,124)+ten(170,100,170,124)+ten(278,100,190,124)+
 hop(60,126,220,44,"Người đến sau thấy hương nên cũng thắp","l",12)+ten(170,170,170,186)+hop(60,188,220,44,"Không ai dám chặt, cây càng già, càng lạ","x",12)+
 "<path d='M280 210 C322 210 322 148 282 148' fill='none' stroke='#7a5b2e' stroke-width='1.6'/><polygon points='280,148 289,143 289,153' fill='#7a5b2e'/>"+chu("Vòng tự lớn: niềm tin giữ cây, cây giữ niềm tin",170,256,11,320));
H.nguho=kh(300,"Năm ông hổ, năm phương",
 hop(120,118,100,62,"HOÀNG HỔ|vàng, trung ương|vị trí chính","#f6d873",11)+hop(120,38,100,56,"HẮC HỔ|đen, phương Bắc","#cfcfcf",11)+hop(120,204,100,56,"XÍCH HỔ|đỏ, phương Nam","#f3a99b",11)+hop(8,120,100,56,"BẠCH HỔ|trắng, phương Tây","#ffffff",11)+hop(232,120,100,56,"THANH HỔ|xanh, phương Đông","#a9d8b8",11)+chu("Xếp theo ngũ hành: mỗi màu một phương",170,284,11,320));
H.mamcohon=kh(262,"Mâm cúng cô hồn gọn, đặt ngoài sân",
 "<ellipse cx='170' cy='132' rx='150' ry='88' fill='#e9d3a6' stroke='#7a5b2e' stroke-width='2'/>"+hop(120,54,100,32,"hương, đèn","d",12)+hop(36,98,84,36,"gạo, muối (bắt buộc)","#ffffff",11)+hop(128,98,84,36,"cháo trắng","#ffffff",12)+hop(220,98,84,36,"nước sạch","l",12)+hop(74,148,90,36,"bánh, quả","v",12)+hop(176,148,90,36,"khoai, bắp","v",12)+chu("Mâm ở sân hay hành lang, không đặt trong nhà; tuỳ gia cảnh, không có thực đơn cố định",170,238,11,320));
H.haicau=kh(240,"Bảng bốn ô: cách kiểm một lời đồn “linh”",
 hop(120,38,100,30,"Được việc","x",12)+hop(228,38,100,30,"Không được","d",12)+hop(12,74,100,56,"Có đi cầu","v",12)+hop(12,136,100,56,"Không đi cầu","g",12)+hop(120,74,100,56,"Ô 1: được kể nhiều","x",11)+hop(228,74,100,56,"Ô 2: ít ai kể","g",11)+hop(120,136,100,56,"Ô 3: không ai nhắc","g",11)+hop(228,136,100,56,"Ô 4: không ai nhắc","g",11)+chu("Chỉ nghe ô 1 thì chưa kết luận được gì. Phải đủ bốn ô.",170,214,11.5,320));
})();
