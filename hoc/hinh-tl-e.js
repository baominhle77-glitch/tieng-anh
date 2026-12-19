/* Hình SVG cho bài tl16, tl22 (ca mạng xã hội) — người viết e. Chạy được trên Safari iOS 16: chỉ dùng rect, line, polygon, text, tspan. */
(function(){
var VIEN='#33475b',XANH='#e3effa',VANG='#fff4d6',DO='#fde3e1',LUC='#e4f4e4',TIM='#efe4f7',XAM='#f2f2f2',DOD='#b3261e',XD='#2f6fb0',LD='#2e7d32',CAM='#fbe3c8';
function svg(id,h,tieude,n){return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 '+h+'" width="100%" font-family="sans-serif" style="max-width:640px;display:block;margin:8px auto;background:#fff;border:1px solid #ddd;border-radius:10px"><title>'+tieude+'</title><defs><marker id="'+id+'" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><polygon points="0,0 10,5 0,10" fill="'+VIEN+'"/></marker><marker id="'+id+'d" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><polygon points="0,0 10,5 0,10" fill="'+DOD+'"/></marker></defs>'+n+'</svg>'}
function ch(x,y,t,o){o=o||{};var s=o.s||11,lh=o.lh||Math.round(s*1.3),p=t.split('|'),r='<text x="'+x+'" y="'+y+'" font-size="'+s+'" fill="'+(o.c||'#222')+'"'+(o.a?' text-anchor="'+o.a+'"':'')+(o.b?' font-weight="bold"':'')+(o.i?' font-style="italic"':'')+'>';
for(var i=0;i<p.length;i++){var d=p[i],dd='';if(d.charAt(0)==='!'){d=d.slice(1);dd=' fill="'+DOD+'" font-weight="bold"'}r+='<tspan x="'+x+'" dy="'+(i?lh:0)+'"'+dd+'>'+d+'</tspan>'}return r+'</text>'}
function hop(x,y,w,h,f,t,o){o=o||{};var r='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="6" fill="'+f+'" stroke="'+(o.v||VIEN)+'" stroke-width="1.2"'+(o.dash?' stroke-dasharray="4 3"':'')+'/>';
var n=t.split('|').length,s=o.s||11,lh=Math.round(s*1.3),ty=y+h/2-(n-1)*lh/2+s*0.36;return r+ch(o.a==='start'?x+8:x+w/2,ty,t,{s:s,a:o.a||'middle',b:o.b,c:o.c})}
function mt(x1,y1,x2,y2,id,o){o=o||{};return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+(o.do?DOD:VIEN)+'" stroke-width="1.4"'+(o.dash?' stroke-dasharray="5 4"':'')+' marker-end="url(#'+id+(o.do?'d':'')+')"/>'}
function ln(x1,y1,x2,y2,c,w,o){o=o||{};return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+c+'" stroke-width="'+w+'"'+(o.dash?' stroke-dasharray="4 3"':'')+'/>'}
function so(x,y,k,c){return '<rect x="'+(x-9)+'" y="'+(y-9)+'" width="18" height="18" rx="9" fill="'+(c||DOD)+'"/>'+ch(x,y+4,String(k),{s:10,a:'middle',b:1,c:'#fff'})}
function chuthich(y,t){return ch(220,y,t,{s:10,a:'middle',c:'#555',i:1})}
function bang(x,y,cot,tieude,hang,o){o=o||{};var r='',hh=o.hh||36,rh=o.rh||30,xx,i,j;
xx=x;for(i=0;i<cot.length;i++){r+=hop(xx,y,cot[i],hh,XANH,tieude[i],{s:9.5,b:1});xx+=cot[i]}
for(j=0;j<hang.length;j++){xx=x;var yy=y+hh+j*rh;for(i=0;i<cot.length;i++){r+='<rect x="'+xx+'" y="'+yy+'" width="'+cot[i]+'" height="'+rh+'" fill="'+(hang[j].mh?VANG:'#fff')+'" stroke="'+VIEN+'" stroke-width="0.8"/>';var t=hang[j][i]||'',n=t.split('|').length;if(t)r+=ch(xx+cot[i]/2,yy+rh/2-(n-1)*6+3.5,t,{s:9,a:'middle',lh:12});xx+=cot[i]}}
return r}

/* ===== tl16 ===== */
/* 1. Năm bước kiểm một video tâm lý */
function tl16buoc(){var id='e16a',n=ch(220,22,'Năm bước kiểm một video tâm lý trước khi tin',{s:13,a:'middle',b:1});
n+=hop(30,32,190,22,XANH,'Câu tự hỏi',{s:10,b:1})+hop(228,32,200,22,DO,'Dấu hiệu đáng ngờ',{s:10,b:1});
var r=[['Ai đang nói? Người đó có|chuyên môn được cấp phép,|ghi rõ nơi làm việc không?','Yeung 2022: 89% video #adhd|do người ngoài ngành y tế đăng;|49 trong 52 video sai là của họ.'],
['Video có lấy một triệu chứng|chung (khó tập trung, mệt)|để gán cho một bệnh không?','71% video ADHD sai lệch đã gán|triệu chứng gặp ở nhiều bệnh|cho riêng ADHD.'],
['Video có nêu tên nghiên cứu,|năm, tạp chí để kiểm lại|được không?','Chỉ nói “khoa học chứng minh”,|“nghiên cứu cho thấy” mà không|có tên bài nào.'],
['Đó là một nghiên cứu hay|nhiều nghiên cứu? Đã có ai|làm lại chưa?','OSC 2015: 97% nghiên cứu gốc|có ý nghĩa thống kê, bản làm|lại chỉ còn 36%.'],
['Video có bán thứ gì hoặc|giục bạn tự chẩn đoán|không?','Khoá học, vật phẩm, bài trắc|nghiệm “bạn có bị…”, lời hứa|chữa khỏi chắc chắn.']];
for(var i=0;i<5;i++){var y=62+i*58;n+=so(16,y+25,i+1)+hop(30,y,190,50,XANH,r[i][0],{s:10})+mt(220,y+25,227,y+25,id)+hop(228,y,200,50,DO,r[i][1],{s:10})}
n+=hop(12,358,416,36,LUC,'Dễ hiểu không có nghĩa là đúng: các video #adhd dễ hiểu trung bình|94,3%, nhưng 52 trên 100 video vẫn gây hiểu sai (Yeung 2022).',{s:10,a:'start',v:LD});
n+=chuthich(410,'Sơ đồ do web vẽ để tóm tắt năm bước; số liệu lấy từ nguồn ghi trong ô.');
return svg(id,420,'Năm câu tự hỏi khi xem một video tâm lý, mỗi câu kèm một dấu hiệu đáng ngờ và số liệu nghiên cứu',n)}

/* 2. Bảng tự chấm nguồn */
function tl16cham(){var id='e16b',n=ch(220,22,'Bảng tự chấm một nguồn tâm lý trên mạng (0–10 điểm)',{s:13,a:'middle',b:1});
var cot=[150,88,88,88],td=['Tiêu chí','0 điểm','1 điểm','2 điểm'];
var h=[['Người nói có chuyên môn|và ghi rõ nơi làm việc','Không rõ là ai','Có nghề liên quan|nhưng không rõ','Bác sĩ, nhà tâm lý|có nơi làm việc rõ'],
['Có dẫn nguồn|cụ thể','Không dẫn gì','Nói chung chung|“nghiên cứu nói”','Tên bài, năm,|tạp chí hoặc WHO'],
['Loại bằng chứng','Chuyện cá nhân','Một nghiên cứu|riêng lẻ','Tổng hợp nhiều|nghiên cứu'],
['Nói rõ giới hạn,|không hứa chắc chắn','Hứa khỏi chắc|chắn, “ai cũng”','Có nhắc|“tuỳ người”','Nêu rõ điều|chưa biết'],
['Không bán hàng, không|giục tự chẩn đoán','Bán khoá học|hoặc vật phẩm','Có quảng cáo|kèm theo','Không bán gì,|khuyên đi khám']];
n+=bang(12,34,cot,td,h,{rh:36,hh:26});
n+=hop(12,250,136,40,DO,'0 đến 4 điểm:|chưa nên tin',{s:10,b:1,v:DOD})+hop(152,250,136,40,VANG,'5 đến 7 điểm:|kiểm thêm',{s:10,b:1})+hop(292,250,136,40,LUC,'8 đến 10 điểm:|đáng tham khảo',{s:10,b:1,v:LD});
n+=hop(12,298,416,48,XAM,'Ví dụ minh hoạ: một video “5 dấu hiệu bạn bị ADHD” của người không|rõ nghề (0), không dẫn nguồn (0), kể chuyện bản thân (0), nói “ai có|dấu hiệu này đều bị” (0), kèm link khoá học (0): tổng 0 điểm.',{s:10,a:'start'});
n+=chuthich(362,'Bảng do web soạn từ các điểm yếu mà Yeung 2022 tìm thấy; thang điểm và ba mức');
n+=chuthich(376,'là do web đặt (nguồn không quy định), không phải công cụ chuẩn hoá của nghiên cứu.');
return svg(id,388,'Bảng tự chấm năm tiêu chí, mỗi tiêu chí 0 đến 2 điểm, và ba mức đánh giá',n)}

/* 3. Ba lời đồn và thiết kế bắt chéo */
function tl16loidon(){var id='e16c',n=ch(220,22,'Muốn chứng minh “dạy theo phong cách học” cần thấy gì?',{s:13,a:'middle',b:1});
function doThi(x0,tieude,cheo,mau){var r=hop(x0,34,200,150,'#fff',' ',{v:mau});r+=ch(x0+100,52,tieude,{s:10.5,a:'middle',b:1,c:mau});
r+=ln(x0+30,160,x0+185,160,VIEN,1.2)+ln(x0+30,160,x0+30,64,VIEN,1.2)+ch(x0+14,100,'Điểm',{s:8.5,a:'middle'});
r+=ch(x0+65,175,'Dạy bằng hình',{s:9,a:'middle'})+ch(x0+152,175,'Dạy bằng lời',{s:9,a:'middle'});
if(cheo){r+=ln(x0+65,80,x0+152,140,XD,2.5)+ln(x0+65,140,x0+152,80,'#c77700',2.5)}else{r+=ln(x0+65,82,x0+152,112,XD,2.5)+ln(x0+65,104,x0+152,134,'#c77700',2.5)}
return r}
n+=doThi(12,'Điều phải thấy (bắt chéo)',1,LD)+doThi(228,'Điều chưa đủ (song song)',0,DOD);
n+=ln(40,198,60,198,XD,3)+ch(64,202,'Nhóm tự nhận “học bằng mắt”',{s:9.5})+ln(240,198,260,198,'#c77700',3)+ch(264,202,'Nhóm tự nhận “học bằng tai”',{s:9.5});
n+=hop(12,212,416,60,XAM,'Hình trái: mỗi nhóm học tốt hơn bằng cách “của mình”, hai đường cắt nhau.|Hình phải: cả hai nhóm cùng học tốt hơn bằng hình; đó là cách dạy tốt|cho mọi người, không chứng minh phong cách học. Pashler 2008 không|tìm thấy đủ bằng chứng có dạng bắt chéo như hình trái.',{s:9.5,a:'start'});
var r=[['“Mỗi người có phong cách|học riêng: nhìn, nghe,|vận động”','Pashler 2008: chưa đủ bằng chứng.|Dekker 2012: 93% giáo viên Anh,|96% giáo viên Hà Lan vẫn tin.'],
['“Người này não trái,|người kia não phải”','Nielsen 2013: chụp não 1.011 người|7–29 tuổi; không ủng hộ ý một người|“thiên” về cả một bán cầu.'],
['“Trắc nghiệm MBTI xếp bạn|vào 1 trong 16 kiểu”','McCrae và Costa 1989: MBTI đo bốn|chiều tương đối độc lập, không có|bằng chứng cho các kiểu tách biệt.']];
for(var i=0;i<3;i++){var y=282+i*54;n+=hop(12,y,170,48,DO,r[i][0],{s:10})+mt(182,y+24,195,y+24,id)+hop(196,y,232,48,LUC,r[i][1],{s:10,v:LD})}
n+=chuthich(460,'Hai đồ thị là minh hoạ do web vẽ theo thiết kế Pashler 2008 mô tả,');
n+=chuthich(474,'không phải số liệu thật. Ba hàng dưới tóm tắt nguồn ghi trong ô.');
return svg(id,484,'Đồ thị bắt chéo cần có để chứng minh phong cách học, và bảng ba lời đồn kèm bằng chứng',n)}

/* 4. Phản xạ trước khi chia sẻ */
function tl16phanxa(){var id='e16d',n=ch(220,22,'Ba phản xạ trước khi bấm chia sẻ một video tâm lý',{s:13,a:'middle',b:1});
n+=hop(12,36,130,96,XANH,'1. Dừng và tự hỏi|“Điều này có|chính xác không?”',{s:10.5,b:1});
n+=mt(142,84,154,84,id)+hop(155,36,130,96,VANG,'2. Gọi tên kỹ thuật|thao túng trong|video',{s:10.5,b:1});
n+=mt(285,84,297,84,id)+hop(298,36,130,96,LUC,'3. Chấm điểm|nguồn rồi mới|quyết định',{s:10.5,b:1,v:LD});
n+=hop(12,142,416,50,XANH,'Pennycook 2021: gửi tin nhắn nhờ 5.379 người dùng Twitter chấm độ chính|xác của một tiêu đề; trong 24 giờ sau, chất lượng tin họ chia sẻ tăng|4,8% (trung bình). Chỉ cần nhắc người ta nghĩ về độ chính xác.',{s:10,a:'start'});
n+=hop(12,200,416,104,VANG,'Roozenbeek 2022: video khoảng 1,5 phút dạy nhận diện 5 kỹ thuật thao túng:|• ngôn ngữ khơi cảm xúc mạnh   • lập luận thiếu mạch lạc|• chỉ đưa hai lựa chọn giả   • đổ lỗi cho một “vật tế thần”|• công kích con người thay vì lý lẽ|Nhận diện tăng ở 6.464 người (thí nghiệm). Trên YouTube chỉ tăng khoảng 5%.',{s:10,a:'start'});
n+=hop(12,312,416,50,LUC,'Dùng bảng tự chấm ở phần trước. Dưới 5 điểm thì không chia sẻ; nếu muốn|chia sẻ để cảnh báo, ghi rõ vì sao video đáng ngờ.',{s:10,a:'start',v:LD});
n+=hop(12,370,416,36,DO,'Lỗi hay gặp: chia sẻ vì “thấy giống mình”, chưa xem hết, hoặc vì người|đăng nổi tiếng. Cảm giác “giống mình” không phải bằng chứng.',{s:10,a:'start',v:DOD});
n+=chuthich(422,'Sơ đồ do web vẽ; ba phản xạ là cách web ghép hai nghiên cứu can thiệp ghi trong ô.');
return svg(id,432,'Ba phản xạ trước khi chia sẻ: hỏi độ chính xác, gọi tên kỹ thuật thao túng, chấm điểm nguồn',n)}

/* ===== tl22 ===== */
/* 1. Ranh giới buồn bình thường và dấu hiệu cần đi khám */
function tl22ranhgioi(){var id='e22a',n=ch(220,22,'Buồn, lo bình thường hay dấu hiệu cần gặp chuyên gia?',{s:13,a:'middle',b:1});
n+=hop(12,32,96,30,XAM,'Đặc điểm',{s:10,b:1})+hop(112,32,154,30,LUC,'Buồn, lo thông thường',{s:10,b:1,v:LD})+hop(270,32,158,30,CAM,'Cần chuyên gia đánh giá',{s:10,b:1});
var r=[['Thời gian','Vài ngày, giảm dần|khi chuyện qua đi','Trầm cảm: ít nhất|2 tuần. Lo âu: thường|kéo dài nhiều tháng'],
['Tần suất','Có lúc buồn, có lúc|vẫn vui được','Gần như cả ngày,|gần như mỗi ngày'],
['Triệu chứng','Một vài, nhẹ, gắn|với một chuyện cụ thể','Nhiều triệu chứng cùng|lúc: mất hứng thú, ngủ,|ăn, mệt, thấy vô dụng'],
['Ảnh hưởng','Vẫn làm việc, học,|chăm sóc gia đình','Cản trở công việc,|học tập, gia đình,|các mối quan hệ']];
for(var i=0;i<4;i++){var y=68+i*56;n+=hop(12,y,96,50,XAM,r[i][0],{s:10,b:1})+hop(112,y,154,50,'#fff',r[i][1],{s:10,v:LD})+hop(270,y,158,50,'#fff',r[i][2],{s:10})}
n+=hop(12,296,416,52,DO,'!Có ý nghĩ về cái chết hoặc muốn tự làm hại mình: không chờ đủ hai tuần.|Hãy tìm giúp đỡ ngay: nói với người mình tin, gặp nhân viên y tế; nếu|đang nguy hiểm, gọi cấp cứu. Xem phần “Khi nào cần giúp ngay”.',{s:10,a:'start',v:DOD});
n+=chuthich(364,'Sơ đồ do web vẽ theo mô tả của WHO về trầm cảm và rối loạn lo âu. Bảng giúp');
n+=chuthich(378,'quyết định có nên đi khám, không dùng để tự chẩn đoán.');
return svg(id,390,'Bảng so sánh buồn lo thông thường và các dấu hiệu cần chuyên gia đánh giá theo WHO',n)}

/* 2. Thang PHQ-9 và GAD-7 */
function tl22thang(){var id='e22b',n=ch(220,22,'Đọc điểm hai công cụ sàng lọc PHQ-9 và GAD-7',{s:13,a:'middle',b:1});
function thanh(y,tieude,max,moc,nhan,mau){var x0=20,W=400,r=ch(20,y-8,tieude,{s:10.5,b:1});var ds=[0].concat(moc).concat([max+1]);
for(var i=0;i<ds.length-1;i++){var a=x0+W*ds[i]/(max+1),b=x0+W*ds[i+1]/(max+1);r+='<rect x="'+a+'" y="'+y+'" width="'+(b-a)+'" height="24" fill="'+mau[i]+'" stroke="'+VIEN+'" stroke-width="0.8"/>';r+=ch((a+b)/2,y+38,nhan[i],{s:9,a:'middle',lh:11})}
for(var j=0;j<ds.length-1;j++){var xx=x0+W*ds[j]/(max+1);r+=ch(xx+3,y+16,String(ds[j]),{s:9.5,b:1})}r+=ch(x0+W-3,y+16,String(max),{s:9.5,b:1,a:'end'});return r}
var m5=['#f2f2f2','#fff4d6','#fde6c4','#fbc9a8','#f4a6a0'];
n+=thanh(52,'PHQ-9 (trầm cảm): 9 câu, mỗi câu 0–3 điểm, tổng 0–27',27,[5,10,15,20],['dưới|mốc','nhẹ','vừa','khá|nặng','nặng'],m5);
n+=thanh(150,'GAD-7 (lo âu): 7 câu, mỗi câu 0–3 điểm, tổng 0–21',21,[5,10,15],['dưới mốc','nhẹ','vừa','nặng'],['#f2f2f2','#fff4d6','#fde6c4','#f4a6a0']);
n+=hop(12,220,416,66,XANH,'Mốc 10 điểm: PHQ-9 nhận ra 88% người có trầm cảm chủ yếu (độ nhạy)|và loại đúng 88% người không có (độ đặc hiệu). GAD-7 với lo âu lan toả:|89% và 82%. Nghĩa là cứ 100 người không bệnh làm GAD-7 thì|khoảng 18 người vẫn bị báo vượt mốc.',{s:10,a:'start'});
n+=hop(12,292,416,48,DO,'!Câu 9 của PHQ-9 hỏi về ý nghĩ chết hoặc tự làm hại. Chỉ cần có, dù bao lâu,|là phải được chú ý. Gặp ý nghĩ này: tìm giúp đỡ ngay, không chờ cộng điểm.',{s:10,a:'start',v:DOD});
n+=hop(12,348,416,36,VANG,'Điểm cao chỉ là “có khả năng”, phải được bác sĩ xác nhận bằng thăm khám.|Điểm thấp mà vẫn khổ sở kéo dài thì vẫn nên đi khám.',{s:10,a:'start'});
n+=chuthich(400,'Sơ đồ do web vẽ; mốc điểm và độ chính xác lấy từ Kroenke 2001 và Spitzer 2006.');
n+=chuthich(414,'Màu sắc do web chọn. Đây là công cụ sàng lọc, không phải chẩn đoán.');
return svg(id,424,'Hai thanh điểm PHQ-9 từ 0 đến 27 và GAD-7 từ 0 đến 21 với các mốc mức độ, kèm độ nhạy và độ đặc hiệu',n)}

/* 3. Khi nào cần giúp ngay */
function tl22khancap(){var id='e22c',n=ch(220,22,'Khi nào cần giúp ngay',{s:13,a:'middle',b:1});
n+='<polygon points="220,36 380,74 220,112 60,74" fill="'+DO+'" stroke="'+DOD+'" stroke-width="1.4"/>'+ch(220,70,'Có ý nghĩ về cái chết,|muốn tự làm hại mình?',{s:10.5,a:'middle',b:1});
n+=mt(220,112,220,130,id,{do:1})+ch(228,126,'Có',{s:10,b:1,c:DOD});
n+=hop(30,132,380,40,DO,'!Đang gặp nguy hiểm ngay lúc này:|!gọi cấp cứu hoặc đường dây khủng hoảng.',{s:10,v:DOD});
n+=mt(220,172,220,182,id,{do:1});
n+=hop(30,184,380,76,'#fff','• Nhớ rằng mình không đơn độc; nhiều người đã được giúp.|• Nói chuyện với một người mình tin cậy.|• Nói với nhân viên y tế: bác sĩ hoặc người tư vấn.|• Tham gia một nhóm hỗ trợ.',{s:10,a:'start',v:DOD});
n+=mt(60,74,24,74,id)+ln(24,74,24,290,VIEN,1.4)+mt(24,290,32,290,id)+ch(30,90,'Không',{s:10,b:1});
n+=hop(34,272,394,54,LUC,'Buồn, lo kéo dài trên 2 tuần, nhiều triệu chứng, ảnh hưởng sinh hoạt:|đặt lịch khám với bác sĩ hoặc chuyên gia tâm lý trong thời gian sớm.|Mang theo phiếu theo dõi tâm trạng ở phần sau.',{s:10,a:'start',v:LD});
n+=hop(34,334,394,36,XAM,'Đi kèm: duy trì việc từng thích, giữ liên lạc với người thân, vận động,|ăn ngủ đều, bớt rượu bia (các việc tự chăm sóc WHO nêu).',{s:10,a:'start'});
n+=chuthich(388,'Sơ đồ do web vẽ; nội dung các ô lấy từ trang thông tin về trầm cảm của WHO (2026).');
return svg(id,398,'Sơ đồ quyết định: có ý nghĩ tự làm hại thì tìm giúp ngay, nếu không thì đặt lịch khám khi dấu hiệu kéo dài',n)}

/* 4. Phiếu theo dõi tâm trạng 14 ngày */
function tl22phieu(){var id='e22d',n=ch(220,22,'Phiếu theo dõi tâm trạng 14 ngày',{s:13,a:'middle',b:1});
var cot=[34,66,62,66,54,60,74],td=['Ngày','Buồn,|trống rỗng|cả ngày?','Mất|hứng thú?','Ngủ mấy|giờ, thức|giữa đêm?','Ăn uống|đổi?','Làm việc|được|không?','Chuyện|trong|ngày'];
var h=[['1','Có','Không','5 giờ,|thức 2 lần','Ăn ít','Được,|chậm','Bị sếp|nhắc việc'],['2','','','','','',''],['3','','','','','',''],['…','','','','','',''],['14','','','','','','']];h[0].mh=1;
n+=bang(12,34,cot,td,h,{rh:30,hh:44});
n+=hop(12,236,416,62,XAM,'Cuối mỗi tuần, đếm số ngày cột 2 hoặc cột 3 ghi “Có”. Nếu gần như ngày nào|cũng “Có” trong 2 tuần, kèm thay đổi ngủ, ăn và việc làm, hãy mang phiếu|này đi khám. Phiếu giúp bác sĩ thấy diễn biến, không thay cho thăm khám.',{s:10,a:'start'});
n+=hop(12,306,416,36,DO,'!Ngày nào có ý nghĩ về cái chết: không ghi rồi chờ. Tìm giúp đỡ ngay hôm đó.',{s:10,v:DOD});
n+=chuthich(358,'Phiếu do web soạn theo mốc “gần như cả ngày, gần như mỗi ngày, ít nhất 2 tuần”');
n+=chuthich(372,'của WHO; các cột do web chọn (nguồn không quy định); hàng vàng là ví dụ minh hoạ.');
return svg(id,384,'Phiếu theo dõi 14 ngày: tâm trạng, hứng thú, giấc ngủ, ăn uống, khả năng làm việc và sự kiện trong ngày',n)}

window.HINH_TL_E={tl16buoc:tl16buoc(),tl16cham:tl16cham(),tl16loidon:tl16loidon(),tl16phanxa:tl16phanxa(),tl22ranhgioi:tl22ranhgioi(),tl22thang:tl22thang(),tl22khancap:tl22khancap(),tl22phieu:tl22phieu()};
})();
