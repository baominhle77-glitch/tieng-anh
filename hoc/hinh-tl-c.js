/* Hình SVG cho bài tl3, tl8 (ca mạng xã hội) — người viết c. Chạy được trên Safari iOS 16: chỉ dùng rect, line, polygon, text, tspan. */
(function(){
var VIEN='#33475b',XANH='#e3effa',VANG='#fff4d6',DO='#fde3e1',LUC='#e4f4e4',TIM='#efe4f7',XAM='#f2f2f2',DOD='#b3261e',XD='#2f6fb0',LD='#2e7d32';
function svg(id,h,tieude,n){return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 '+h+'" width="100%" font-family="sans-serif" style="max-width:640px;display:block;margin:8px auto;background:#fff;border:1px solid #ddd;border-radius:10px"><title>'+tieude+'</title><defs><marker id="'+id+'" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><polygon points="0,0 10,5 0,10" fill="'+VIEN+'"/></marker><marker id="'+id+'d" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><polygon points="0,0 10,5 0,10" fill="'+DOD+'"/></marker></defs>'+n+'</svg>'}
/* chữ nhiều dòng: dòng cách bằng |, dòng bắt đầu bằng ! tô đỏ đậm */
function ch(x,y,t,o){o=o||{};var s=o.s||11,lh=o.lh||Math.round(s*1.3),p=t.split('|'),r='<text x="'+x+'" y="'+y+'" font-size="'+s+'" fill="'+(o.c||'#222')+'"'+(o.a?' text-anchor="'+o.a+'"':'')+(o.b?' font-weight="bold"':'')+(o.i?' font-style="italic"':'')+'>';
for(var i=0;i<p.length;i++){var d=p[i],dd='';if(d.charAt(0)==='!'){d=d.slice(1);dd=' fill="'+DOD+'" font-weight="bold"'}r+='<tspan x="'+x+'" dy="'+(i?lh:0)+'"'+dd+'>'+d+'</tspan>'}return r+'</text>'}
function hop(x,y,w,h,f,t,o){o=o||{};var r='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="6" fill="'+f+'" stroke="'+(o.v||VIEN)+'" stroke-width="1.2"'+(o.dash?' stroke-dasharray="4 3"':'')+'/>';
var n=t.split('|').length,s=o.s||11,lh=Math.round(s*1.3),ty=y+h/2-(n-1)*lh/2+s*0.36;return r+ch(o.a==='start'?x+8:x+w/2,ty,t,{s:s,a:o.a||'middle',b:o.b,c:o.c})}
function mt(x1,y1,x2,y2,id,o){o=o||{};return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+(o.do?DOD:VIEN)+'" stroke-width="1.4"'+(o.dash?' stroke-dasharray="5 4"':'')+' marker-end="url(#'+id+(o.do?'d':'')+')"/>'}
function ln(x1,y1,x2,y2,c,w,o){o=o||{};return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+c+'" stroke-width="'+w+'"'+(o.dash?' stroke-dasharray="4 3"':'')+'/>'}
function so(x,y,k,c){return '<rect x="'+(x-8)+'" y="'+(y-8)+'" width="16" height="16" rx="8" fill="'+(c||DOD)+'"/>'+ch(x,y+4,String(k),{s:10,a:'middle',b:1,c:'#fff'})}
function chuthich(y,t){return ch(220,y,t,{s:10,a:'middle',c:'#555',i:1})}
/* bảng: cột = mảng độ rộng, tiêu đề = mảng chữ (có |), hàng = mảng mảng chữ */
function bang(x,y,cot,tieude,hang,o){o=o||{};var r='',hh=o.hh||36,rh=o.rh||30,xx,i,j,W=0;for(i=0;i<cot.length;i++)W+=cot[i];
xx=x;for(i=0;i<cot.length;i++){r+=hop(xx,y,cot[i],hh,XANH,tieude[i],{s:9.5,b:1});xx+=cot[i]}
for(j=0;j<hang.length;j++){xx=x;var yy=y+hh+j*rh;for(i=0;i<cot.length;i++){r+='<rect x="'+xx+'" y="'+yy+'" width="'+cot[i]+'" height="'+rh+'" fill="'+(hang[j].mh?VANG:'#fff')+'" stroke="'+VIEN+'" stroke-width="0.8"/>';var t=hang[j][i]||'',n=t.split('|').length;if(t)r+=ch(xx+cot[i]/2,yy+rh/2-(n-1)*6+3.5,t,{s:9,a:'middle',lh:12});xx+=cot[i]}}
return r}

/* ===== tl3 ===== */
/* 1. Năm mồi trên màn hình bán hàng */
function tl3moi(){var id='tl3a',n=ch(220,22,'Năm mồi “sợ bỏ lỡ” hay gặp trên màn hình bán hàng',{s:13,a:'middle',b:1});
n+='<rect x="20" y="38" width="170" height="300" rx="14" fill="#fafafa" stroke="'+VIEN+'" stroke-width="1.6"/>';
n+=hop(30,50,150,26,DO,'Trực tiếp · 500 người xem',{s:9.5,b:1,v:DOD,c:DOD});
n+=hop(30,84,150,84,XAM,'Ảnh sản phẩm',{s:11,c:'#777'});
n+=ch(38,190,'490.000đ',{s:11,c:'#888'})+ln(36,186,94,186,'#888',1.2)+ch(102,190,'199.000đ',{s:14,b:1,c:DOD});
n+=hop(30,202,150,30,VANG,'Kết thúc sau 00:09:58',{s:11,b:1});
n+=hop(30,240,150,26,'#fff','Chỉ còn 1 sản phẩm!',{s:11,b:1,c:DOD,v:DOD});
n+=hop(30,280,150,40,DOD,'Chốt đơn ngay|kẻo lỡ!',{s:11,b:1,c:'#fff',v:DOD});
n+=so(200,63,1)+so(200,186,2)+so(200,217,3)+so(200,253,4)+so(200,300,5);
var C=[[48,'Số người đang xem','FTC: lời báo “đang có người|xem” có thể là giả'],[106,'Giá gốc gạch ngang','Uỷ ban Cạnh tranh Quốc gia:|giá gốc bị nâng rồi “giảm”'],[164,'Đồng hồ đếm ngược','Mathur 2019: 157 trên 393 đồng|hồ là giả (đặt lại khi hết giờ)'],[222,'Báo sắp hết hàng','FTC và Uỷ ban Cạnh tranh:|“chỉ còn 1” có thể là giả'],[280,'Lời giục chốt đơn','Tuổi Trẻ 2025 ghi câu giục|“chốt đơn ngay kẻo lỡ”']];
var Y=[63,186,217,253,300];
for(var i=0;i<5;i++){var y=C[i][0];n+=ln(208,Y[i],218,y+25,DOD,1,{dash:1})+'<rect x="218" y="'+y+'" width="212" height="50" rx="6" fill="#fff" stroke="'+VIEN+'" stroke-width="1"/>'+so(232,y+14,i+1)+ch(246,y+18,C[i][1],{s:11,b:1})+ch(226,y+33,C[i][2],{s:10,lh:12,c:'#333'})}
n+=chuthich(356,'Sơ đồ do web vẽ, không phải ảnh chụp của một cửa hàng thật.');
n+=chuthich(370,'Năm mồi lấy từ FTC 2022, Mathur 2019, Uỷ ban Cạnh tranh Quốc gia, Tuổi Trẻ 2025.');
return svg(id,382,'Sơ đồ màn hình bán hàng giả định với năm mồi: số người xem, giá gốc gạch ngang, đồng hồ đếm ngược, báo sắp hết hàng, lời giục chốt đơn',n)}

/* 2. Kiểm tra đồng hồ đếm ngược */
function tl3dongho(){var id='tl3b',n=ch(220,22,'Bài kiểm tra: đồng hồ đếm ngược này có thật không?',{s:13,a:'middle',b:1});
n+=hop(70,38,300,34,XANH,'1. Chụp màn hình: ghi giá, tên ưu đãi|và giờ đồng hồ báo sẽ hết',{s:10.5});
n+=mt(220,72,220,86,id);
n+=hop(70,88,300,34,XANH,'2. Không mua. Chờ cho đến khi|qua giờ hết hạn mà đồng hồ báo',{s:10.5});
n+=mt(220,122,220,136,id);
n+=hop(70,138,300,34,XANH,'3. Mở lại trang (hoặc phiên bán)|sau giờ hết hạn đó',{s:10.5});
n+=mt(220,172,220,186,id);
n+=hop(50,188,340,44,VANG,'4. Ưu đãi y hệt vẫn còn, hoặc đồng hồ|đã chạy lại từ đầu?',{s:11,b:1});
n+=mt(150,232,110,256,id,{do:1})+ch(110,246,'Có',{s:11,b:1,c:DOD,a:'end'});
n+=mt(290,232,330,256,id)+ch(330,246,'Không',{s:11,b:1,c:LD});
n+=hop(14,258,200,70,DO,'Đây là đồng hồ đếm ngược|giả theo đúng định nghĩa|của Mathur và cộng sự 2019.|Lần sau bỏ qua nó.',{s:10.5,v:DOD});
n+=hop(226,258,200,70,LUC,'Chưa thấy dấu hiệu giả.|Hạn có thể là thật, nhưng|vẫn nên so giá ở nơi khác|trước khi quyết định.',{s:10.5,v:LD});
n+=hop(14,340,412,40,XAM,'Nghiên cứu của Mathur quét khoảng 11.000 trang mua sắm: 393 lần có đồng hồ|đếm ngược trên 361 trang, trong đó 157 lần trên 140 trang là giả.',{s:10});
n+=chuthich(398,'Sơ đồ do web vẽ. Tiêu chí “giả” ở bước 4 lấy từ Mathur 2019 và FTC 2022.');
return svg(id,410,'Sơ đồ bốn bước tự kiểm một đồng hồ đếm ngược có phải là giả hay không',n)}

/* 3. Quy tắc chờ trước khi mua */
function tl3cho(){var id='tl3c',n=ch(220,22,'Quy tắc chờ trước khi mua khi gặp mồi khan hiếm',{s:13,a:'middle',b:1});
n+=hop(110,36,220,28,DO,'Thấy mồi: đếm ngược, “chỉ còn 1”...',{s:10.5,v:DOD});
n+=mt(220,64,220,78,id);
n+=hop(30,80,380,82,VANG,'Tự hỏi ba câu, viết câu trả lời ra giấy hoặc ghi chú điện thoại:|1. Nếu không có đồng hồ và lời “còn ít”, mình có mua không?|2. Món này mình đã định mua từ trước, hay mới muốn hôm nay?|3. Giá này so với cửa hàng khác thế nào?',{s:10.5,a:'start'});
n+=mt(220,162,220,176,id);
n+=hop(30,178,380,40,XANH,'Chờ một khoảng thời gian bạn tự đặt từ trước.|Độ dài: nguồn không quy định.',{s:10.5});
n+=mt(220,218,220,232,id);
n+=hop(30,234,380,40,XANH,'Trong lúc chờ: dùng công cụ theo dõi giá, xem đánh giá,|so giá nhiều nơi (lời khuyên của Uỷ ban Cạnh tranh Quốc gia).',{s:10.5});
n+=mt(150,274,110,294,id)+mt(290,274,330,294,id);
n+=hop(14,296,200,64,LUC,'Vẫn cần, giá hợp lý:|mua, và lưu hoá đơn, ảnh|chụp giá, video mở hàng',{s:10.5,v:LD});
n+=hop(226,296,200,64,DO,'Hết muốn khi mồi biến mất:|nhiều khả năng đó là cảm|giác sợ bỏ lỡ, không phải|nhu cầu thật',{s:10.5,v:DOD});
n+=chuthich(378,'Sơ đồ do web vẽ. Ba câu hỏi và việc chờ là gợi ý của web (giả thuyết),');
n+=chuthich(392,'chưa được thử nghiệm. Ô so giá và ô lưu chứng từ theo Uỷ ban Cạnh tranh.');
return svg(id,404,'Sơ đồ quy tắc chờ trước khi mua: ba câu tự hỏi, chờ, so giá, rồi mới quyết định',n)}

/* 4. Phiếu ghi mua sắm */
function tl3phieu(){var id='tl3d',n=ch(220,22,'Phiếu ghi mua sắm trong hai tuần',{s:13,a:'middle',b:1});
var cot=[74,72,58,66,46,104],td=['Ngày và|món hàng','Mồi đã thấy|(ghi số 1–5)','Đã chờ|bao lâu','Giá ở|nơi khác','Có|mua?','Sau 7 ngày|còn thấy đáng?'];
var h=[['12/1 · tai nghe','3, 4','1 ngày','rẻ hơn|30.000đ','Không','Không tiếc'],['','','','','',''],['','','','','',''],['','','','','',''],['','','','','','']];h[0].mh=1;
n+=bang(10,36,cot,td,h,{rh:30});
n+=ch(14,248,'Mã mồi (theo hình phần 1): 1 = số người xem, 2 = giá gốc gạch ngang,',{s:10});
n+=ch(14,262,'3 = đếm ngược, 4 = “chỉ còn ít”, 5 = lời giục chốt đơn.',{s:10});
n+=hop(10,274,420,46,XAM,'Cuối hai tuần, đếm: bao nhiêu lần mồi xuất hiện, bao nhiêu lần bạn chờ,|bao nhiêu món mua xong thấy tiếc. Nếu món đáng tiếc thường đi cùng một|loại mồi, đó là loại mồi bạn dễ bị tác động nhất.',{s:10,a:'start'});
n+=chuthich(338,'Phiếu do web soạn (hàng vàng là ví dụ minh hoạ). Thời gian hai tuần và bảy ngày:');
n+=chuthich(352,'nguồn không quy định, web chọn để có đủ số lần ghi.');
return svg(id,364,'Phiếu ghi mua sắm: ngày, món, mồi đã thấy, thời gian chờ, giá nơi khác, có mua không, đánh giá sau bảy ngày',n)}

/* 5. Sợ lỡ khi đầu tư */
function tl3dautu(){var id='tl3e',n=ch(220,22,'Sợ bỏ lỡ và đầu tư: một khảo sát 933 sinh viên',{s:13,a:'middle',b:1});
n+=ch(20,46,'Mỗi khi mức sợ bỏ lỡ cao hơn một độ lệch chuẩn, khả năng đang sở hữu tài sản',{s:10.5});
n+=ch(20,60,'nhân lên (tỉ số odds, Gerrans và cộng sự 2023):',{s:10.5});
var X0=120,S=120;n+=ln(X0,72,X0,152,VIEN,1.2);
n+='<rect x="'+X0+'" y="82" width="'+Math.round(1.289*S)+'" height="24" fill="'+XD+'"/>'+ch(X0-8,98,'Cổ phiếu',{s:11,a:'end'})+ch(X0+Math.round(1.289*S)+6,98,'× 1,289',{s:11,b:1});
n+='<rect x="'+X0+'" y="118" width="'+Math.round(2.156*S)+'" height="24" fill="'+DOD+'"/>'+ch(X0-8,134,'Tiền mã hoá',{s:11,a:'end'})+ch(X0+Math.round(2.156*S)+6,134,'× 2,156',{s:11,b:1});
n+=ln(X0+S,74,X0+S,150,'#999',1,{dash:1})+ch(X0+S,166,'mốc × 1 (không khác biệt)',{s:9.5,a:'middle',c:'#555'});
n+=hop(14,180,412,46,VANG,'Cách đọc đúng: đây là số liệu cắt ngang (đo một lần). Nó cho thấy người sợ lỡ|nhiều hơn thì hay đang giữ tiền mã hoá hơn, nhưng chưa chứng minh nỗi sợ|là nguyên nhân khiến họ mua.',{s:10,a:'start'});
n+=hop(14,236,412,72,LUC,'Bài tập trước một lệnh mua (gợi ý của web):|• Viết lý do mua bằng một câu không có chữ “kẻo lỡ”, “ai cũng mua”.|• Viết mức lỗ bạn chịu được nếu giá giảm một nửa.|• Không viết được hai dòng trên thì chưa mua.',{s:10,a:'start'});
n+=chuthich(326,'Biểu đồ vẽ theo số trong bài của Gerrans và cộng sự 2023; ô xanh lá là gợi ý của web.');
return svg(id,338,'Biểu đồ tỉ số odds giữa mức sợ bỏ lỡ và việc sở hữu cổ phiếu, tiền mã hoá, kèm cách đọc và bài tập',n)}

/* ===== tl8 ===== */
/* 1. So sánh lên, so sánh xuống */
function tl8sosanh(){var id='tl8a',n=ch(220,22,'Khi lướt, bạn đang so sánh lên hay so sánh xuống?',{s:13,a:'middle',b:1});
n+='<rect x="14" y="38" width="120" height="250" rx="12" fill="#fafafa" stroke="'+VIEN+'" stroke-width="1.4"/>'+ch(74,56,'Bảng tin',{s:11,b:1,a:'middle'});
var P=['Ảnh du lịch|biển xanh','Khoe điểm|thi cao','Ảnh thân|hình đẹp','Bạn kể|chuyện xui'];
for(var i=0;i<4;i++)n+=hop(24,64+i*55,100,46,i<3?XANH:XAM,P[i],{s:10});
n+=hop(176,140,90,36,'#fff','Bạn',{s:13,b:1});
n+=hop(160,38,266,62,DO,'So sánh lên: so với người có vẻ hơn mình.|Gerber 2018: thường thấy tệ hơn.|Vogel 2014: tự trọng lúc đó thấp hơn.',{s:10,a:'start',v:DOD});
n+=mt(221,140,221,102,id,{do:1});
n+=hop(160,214,266,50,LUC,'So sánh xuống: so với người có vẻ kém mình.|Gerber 2018: thường thấy khá hơn.',{s:10,a:'start',v:LD});
n+=mt(221,176,221,212,id);
n+=ln(134,98,160,70,DOD,1,{dash:1})+ln(134,248,160,240,LD,1,{dash:1});
n+=hop(14,300,412,58,VANG,'Gerber và cộng sự 2018 (145 nghiên cứu) thấy: người ta thường chọn so sánh|lên nhiều hơn so sánh xuống, và khi bị đe doạ thì càng so sánh lên. Nghĩ về|những điểm giống nhau trước khi so sánh làm hiệu ứng yếu đi.',{s:10,a:'start'});
n+=chuthich(376,'Sơ đồ do web vẽ; bốn bài đăng là minh hoạ. Kết quả lấy từ Gerber 2018 và Vogel 2014.');
return svg(id,388,'Sơ đồ so sánh lên và so sánh xuống khi lướt bảng tin, kèm kết quả nghiên cứu',n)}

/* 2. Đánh giá lại theo bốn bước + hiệu quả các chiến lược */
function tl8danhgia(){var id='tl8b',n=ch(220,22,'Đánh giá lại khi một bài đăng làm bạn khó chịu',{s:13,a:'middle',b:1});
var S=[['1. Dừng lướt. Gọi tên cảm xúc|và chấm độ mạnh từ 0 đến 10',XANH],['2. Viết ra ý nghĩ vừa bật lên,|ví dụ “mình thua kém mọi người”',XANH],['3. Viết một cách hiểu khác, hoặc|nhìn như một người ngoài cuộc',VANG],['4. Chấm lại độ mạnh của cảm xúc|và ghi vào phiếu theo dõi',LUC]];
for(var i=0;i<4;i++){n+=hop(14,38+i*58,200,46,S[i][1],S[i][0],{s:10});if(i<3)n+=mt(114,84+i*58,114,94+i*58,id)}
n+=ch(326,48,'Hiệu quả trung bình trong thí nghiệm',{s:10.5,b:1,a:'middle'});
n+=ch(326,62,'(d+, Webb và cộng sự 2012, 306 so sánh)',{s:9.5,a:'middle',c:'#555'});
var D=[['Người ngoài cuộc',0.45,XD],['Đánh giá lại',0.36,XD],['Giấu nét mặt',0.32,'#8a8a8a'],['Đánh lạc hướng',0.27,'#8a8a8a'],['Đè nén cảm giác',-0.04,DOD]];
var X0=330,K=160;n+=ln(X0,72,X0,262,VIEN,1);
for(var j=0;j<D.length;j++){var y=80+j*36,w=Math.round(Math.abs(D[j][1])*K);n+=ch(X0-4-(D[j][1]<0?w+2:0),y+6,D[j][0],{s:9.5,a:'end'});
if(D[j][1]>=0){n+='<rect x="'+X0+'" y="'+(y-6)+'" width="'+w+'" height="16" fill="'+D[j][2]+'"/>'+ch(X0+w+4,y+6,String(D[j][1]).replace('.',','),{s:10,b:1})}
else{n+='<rect x="'+(X0-w)+'" y="'+(y-6)+'" width="'+w+'" height="16" fill="'+D[j][2]+'"/>'+ch(X0+6,y+6,'−0,04',{s:10,b:1,c:DOD})}}
n+=hop(14,274,412,46,XAM,'Đọc đúng: con số là hiệu quả trung bình trên các kết quả cảm xúc đo trong|thí nghiệm. Nhìn như người ngoài cuộc có hiệu quả lớn nhất; đè nén chính|cảm giác bên trong gần như không có tác dụng (−0,04).',{s:9.5,a:'start'});
n+=chuthich(338,'Sơ đồ do web vẽ. Bốn bước là cách web tóm tắt chiến lược đánh giá lại (Gross 1998),');
n+=chuthich(352,'không phải quy trình của một nghiên cứu. Số đo lấy từ Webb và cộng sự 2012.');
return svg(id,364,'Bốn bước đánh giá lại và biểu đồ hiệu quả trung bình của các chiến lược điều tiết cảm xúc',n)}

/* 3. Giảm thời gian theo thiết kế của Hunt 2018 */
function tl8hunt(){var id='tl8c',n=ch(220,22,'Thử giảm thời gian dùng theo thiết kế của Hunt 2018',{s:13,a:'middle',b:1});
n+=hop(14,38,118,92,XANH,'Tuần 0|Dùng như thường.|Ghi thời gian|thật và tâm trạng',{s:10});
n+=mt(132,84,148,84,id);
n+=hop(150,38,170,92,VANG,'Tuần 1 đến tuần 3|Facebook, Instagram,|Snapchat: mỗi nền tảng|10 phút mỗi ngày',{s:10});
n+=mt(320,84,336,84,id);
n+=hop(338,38,88,92,LUC,'Cuối tuần 3|So sánh với|tuần 0',{s:10});
n+=hop(14,140,412,36,'#fff','Mỗi tuần chụp màn hình thống kê thời gian dùng của điện thoại, giống|người tham gia nghiên cứu đã gửi ảnh màn hình pin iPhone hằng tuần.',{s:10,a:'start'});
n+=hop(14,186,412,48,LUC,'Hunt 2018 (143 sinh viên): nhóm giới hạn giảm cô đơn và trầm cảm so với|nhóm dùng như thường. Cả hai nhóm đều giảm lo âu và sợ bỏ lỡ.',{s:10,a:'start',v:LD});
n+=hop(14,244,412,60,DO,'Bradley và cộng sự 2026 làm lại với 644 người dưới 30 tuổi, giới hạn chủ yếu|30 phút mỗi ngày: chỉ 10% giữ được dưới 30 phút dù chỉ một tuần, và không|thấy cải thiện sức khoẻ tinh thần. Khó nhất là giữ được giới hạn.',{s:10,a:'start',v:DOD});
n+=hop(14,314,412,34,XAM,'Allcott và cộng sự 2020: người tắt Facebook bốn tuần báo cáo hạnh|phúc chủ quan tăng lên so với nhóm không tắt.',{s:10,a:'start'});
n+=chuthich(366,'Sơ đồ do web vẽ theo thiết kế của Hunt 2018; số liệu lấy từ nguồn ghi trong ô.');
return svg(id,378,'Dòng thời gian bốn tuần thử giảm dùng mạng xã hội theo Hunt 2018, kèm kết quả lặp lại của Bradley 2026 và Allcott 2020',n)}

/* 4. Phiếu theo dõi tâm trạng */
function tl8phieu(){var id='tl8d',n=ch(220,22,'Phiếu theo dõi tâm trạng khi dùng mạng xã hội',{s:13,a:'middle',b:1});
var cot=[42,66,66,66,90,90],td=['Ngày','Phút dùng|(theo máy)','Tâm trạng|trước (1–5)','Tâm trạng|sau (1–5)','So sánh lên hay|xuống? Với ai?','Đã làm gì|để điều tiết?'];
var h=[['T2','74','4','2','Lên: ảnh du|lịch của bạn','Bước 3: nhìn|như người ngoài'],['','','','','',''],['','','','','',''],['','','','','',''],['','','','','','']];h[0].mh=1;
n+=bang(10,36,cot,td,h,{rh:32});
n+=hop(10,238,420,62,XAM,'Thang tâm trạng: 1 = rất tệ, 3 = bình thường, 5 = rất tốt. Sau một tuần,|xem những ngày tâm trạng “sau” thấp hơn “trước” có trùng với ngày dùng lâu|hoặc ngày có so sánh lên không. Nếu trùng nhiều lần, đó là manh mối để|thử giảm thời gian hoặc bỏ theo dõi vài tài khoản.',{s:10,a:'start'});
n+=chuthich(318,'Phiếu do web soạn; hàng vàng là ví dụ minh hoạ. Thang 1–5 do web đặt');
n+=chuthich(332,'(nguồn không quy định), không phải thang đo chuẩn hoá của một nghiên cứu.');
return svg(id,344,'Phiếu theo dõi tâm trạng: ngày, số phút dùng, tâm trạng trước và sau, loại so sánh, cách điều tiết đã dùng',n)}

window.HINH_TL_C={tl3moi:tl3moi(),tl3dongho:tl3dongho(),tl3cho:tl3cho(),tl3phieu:tl3phieu(),tl3dautu:tl3dautu(),tl8sosanh:tl8sosanh(),tl8danhgia:tl8danhgia(),tl8hunt:tl8hunt(),tl8phieu:tl8phieu()};
})();
