/* Hình SVG cho bài jg7, jg8 (chuyên đề Jung) — người viết c. Chỉ dùng rect, line, polygon, text, tspan để chạy trên Safari iOS 16. */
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

/* ===== jg7 ===== */
/* 1. Nhật ký giấc mơ có phương pháp: 5 bước */
function jg7nhatky(){var id='c7a',n=ch(220,22,'Nhật ký giấc mơ có phương pháp: 5 bước',{s:13,a:'middle',b:1});
var b=[['Đặt sổ hoặc điện thoại cạnh|giường từ tối.','Nguồn không quy định|dụng cụ.'],
['Sáng thức dậy: ghi lại giấc mơ|nhớ được, kể cả mảnh vụn,|và cảm xúc trong mơ.','Malinowski và Horton (2014)|cho người tham gia ghi|nhật ký giấc mơ.'],
['Tối: ghi nhật ký ban ngày: việc|đã làm, điều lo nghĩ, cảm xúc|nổi bật trong ngày.','Cùng nghiên cứu: song|song có nhật ký ban ngày.'],
['Đọc lại giấc mơ, đánh dấu|từng chi tiết có thể nối với|đời sống ban ngày.','Người tham gia tự báo cáo|các mối nối thức và mơ.'],
['Sau 2 tuần: đếm số giấc mơ có|mối nối; xem mối nối là cả sự|kiện hay chỉ mảnh rời.','2 tuần theo nghiên cứu. Kết|quả: hơn 80% giấc mơ có mảnh|ký ức tự truyện; chỉ 0,5% có|một sự kiện trọn vẹn.']];
var y=36;for(var i=0;i<5;i++){var h=i==0?36:(i==4?62:50);n+=so(24,y+h/2,i+1,XD)+hop(38,y,206,h,i%2?LUC:XANH,b[i][0],{s:9.5,a:'start'})+hop(250,y,180,h,XAM,b[i][1],{s:9,a:'start'});if(i<4)n+=mt(141,y+h,141,y+h+8,id);y+=h+8}
n+=hop(38,y+2,392,40,DO,'!Không tự ép nhớ bằng cách thức dậy giữa đêm nhiều lần: nghiên cứu|!không yêu cầu điều đó, và giấc ngủ quan trọng hơn cuốn nhật ký.',{s:9.5,a:'start',v:DOD});
n+=chuthich(y+58,'Sơ đồ do web vẽ để tóm tắt các bước, không phải hình của nguồn.');
n+=chuthich(y+71,'Cột xám ghi bước nào có trong nghiên cứu, bước nào nguồn không quy định.');
return svg(id,y+82,'Năm bước ghi nhật ký giấc mơ và nhật ký ban ngày song song trong hai tuần',n)}

/* 2. Ba cách đọc cùng một giấc mơ (cột phải theo nguyên văn Jung 1917) */
function jg7sosanh(){var id='c7b',n=ch(220,22,'Ba cách đọc cùng một giấc mơ',{s:13,a:'middle',b:1});
n+=hop(12,32,416,34,VANG,'Giấc mơ minh hoạ (tự soạn): “Tôi đi thi nhưng quên mang bút,|cả phòng nhìn tôi, tôi bị rụng một chiếc răng.”',{s:10,a:'start'});
var cot=[62,118,118,118],td=['Câu hỏi','Tra “từ điển|biểu tượng”','Nối với đời|sống ban ngày','Câu hỏi bù trừ|(Jung, 1917)'];
var h=[['Hỏi gì?','Răng rụng|nghĩa là gì?','Tuần này mình lo|chuyện gì giống|“đi thi”?','Lúc thức mình lệch|về phía nào? Giấc|mơ bù phía nào?'],
['Dựa vào|gì?','Bảng nghĩa cố định,|như nhau cho|mọi người','Nhật ký ban ngày|và cảm xúc của|chính người mơ','Liên tưởng, kỷ niệm|của người mơ với|từng chi tiết'],
['Kết quả|ví dụ','“Sắp có chuyện|xấu với|người thân”','“Mai thuyết trình,|mình sợ bị|đánh giá”','“Mình luôn tỏ ra|tự tin; giấc mơ|đưa ra phía lo sợ”'],
['Kiểm lại|được?','Không: không có|cách đối chiếu|với thực tế','Một phần: so với|sự kiện đã ghi|trong ngày','Khó: “bù trừ hoặc|bổ sung” khớp với|mọi nội dung'],
['Cơ sở','Jung 1917: «no fixed|meaning of symbols»;|Domhoff, Wamsley','Hơn 80% giấc mơ|có mảnh ký ức tự|truyện (2014)','Văn bản Jung 1917|(chương XII, XV);|chưa kiểm chứng']];
h[2].mh=1;n+=bang(12,74,cot,td,h,{rh:46,hh:36});
n+=hop(12,350,416,48,XAM,'Cột giữa có dữ liệu ủng hộ nhất. Cột phải đúng với văn bản của Jung nhưng|chưa kiểm chứng được. Cột trái trái với cả văn bản Jung lẫn dữ liệu. Nghiên|cứu ChatGPT giải mơ (2026) cũng đưa vào máy đời sống và liên tưởng người mơ.',{s:9.5,a:'start'});
n+=chuthich(414,'Bảng do web soạn; hàng vàng là kết quả minh hoạ tự soạn. Ý kiến Domhoff, Wamsley');
n+=chuthich(427,'theo báo The Guardian (2021); câu Jung theo Collected Papers (1917), chương XII.');
return svg(id,438,'So sánh ba cách đọc giấc mơ: tra nghĩa biểu tượng cố định, nối với sự kiện ban ngày, và câu hỏi bù trừ theo nguyên văn Jung 1917',n)}

/* 3. Phiếu ghi giấc mơ */
function jg7phieu(){var id='c7c',n=ch(220,22,'Phiếu ghi giấc mơ (mỗi sáng một dòng)',{s:13,a:'middle',b:1});
var cot=[34,94,58,104,64,62],td=['Ngày','Tóm tắt|giấc mơ','Cảm xúc|trong mơ','Chuyện ban ngày|1–3 hôm trước','Nối được?','Ác|mộng?'];
var h=[['1','Đi thi quên|bút, rụng răng','Lo, xấu hổ','Sắp thuyết trình|trước phòng','Rõ: nỗi|sợ bị chấm','Không'],['2','','','','',''],['3','','','','',''],['…','','','','',''],['14','','','','','']];h[0].mh=1;
n+=bang(12,34,cot,td,h,{rh:32,hh:40});
n+=hop(12,244,416,50,XAM,'Cuối tuần: đếm số dòng “Rõ”, “Mơ hồ”, “Không”. Đọc lại cột “Chuyện ban ngày”:|mối lo nào lặp lại? Đó là thông tin về đời sống thức của bạn, không phải lời|tiên tri. Cột “Nối được?” chỉ là tự đánh giá, dễ bị thiên lệch xác nhận.',{s:9.5,a:'start'});
n+=hop(12,302,416,62,DO,'!Cần gặp bác sĩ khi ác mộng: xảy ra thường xuyên và lặp lại; làm bạn sợ đi ngủ;|!gây khó khăn ban ngày (buồn ngủ, khó tập trung, lo âu, trầm cảm). Có ý nghĩ|!tự làm hại thì tìm giúp ngay, không chờ hết phiếu.|(Theo trang Nightmare disorder của Mayo Clinic, cập nhật 25/8/2026.)',{s:9.5,a:'start',v:DOD});
n+=chuthich(382,'Phiếu do web soạn; các cột do web chọn (nguồn không quy định);');
n+=chuthich(395,'hàng vàng là ví dụ minh hoạ.');
return svg(id,404,'Phiếu ghi giấc mơ 14 ngày với cột cảm xúc, sự kiện ban ngày, mức nối được và dấu hiệu ác mộng cần đi khám',n)}

/* ===== jg8 ===== */
/* 4. Thang bằng chứng */
function jg8thang(){var id='c8a',n=ch(220,22,'Liệu pháp Jung đứng ở đâu trên thang bằng chứng?',{s:13,a:'middle',b:1});
var m=[['Mức I: thử nghiệm ngẫu nhiên có|nhóm chứng (RCT)','Chưa có nghiên cứu nào|(Roesler 2013)',DO,'CBT: 269 phân tích tổng hợp|(Hofmann 2012)'],
['Mức II: nghiên cứu tiến cứu, theo|dõi từ đầu trị liệu','PAL Zürich: 37 ca, 90 buổi;|San Francisco: 39 người',VANG,''],
['Mức III: hồi cứu có kiểm soát|tốt (hỏi lại sau trị liệu)','Berlin: 111 người, 162 buổi;|Konstanz: 979 phiếu phát ra',VANG,''],
['Mức IV: nghiên cứu ca, mẫu nhỏ,|nghiên cứu định tính','Liệu pháp khay cát, phân tích|tranh vẽ, biểu tượng bóng tối',XAM,'']];
n+=hop(12,32,180,22,XANH,'Mức bằng chứng',{s:10,b:1})+hop(198,32,230,22,XANH,'Liệu pháp Jung có gì ở mức này',{s:10,b:1});
var y=60;for(var i=0;i<4;i++){n+=hop(12,y,180,44,XANH,m[i][0],{s:9.5,a:'start'})+hop(198,y,230,44,m[i][2],m[i][1],{s:9.5,a:'start'});y+=50}
n+=hop(12,y+4,416,50,LUC,'Đối chiếu: CBT có bằng chứng ở mức I cho nhiều vấn đề; theo Hofmann và cộng sự|(2012), mạnh nhất cho rối loạn lo âu, rối loạn dạng cơ thể, chứng cuồng ăn,|kiểm soát cơn giận và căng thẳng nói chung.',{s:9.5,a:'start',v:LD});
n+=hop(12,y+62,416,46,DO,'!Kết luận của Roesler (2013): hiệu quả trong thực hành thường ngày có bằng chứng,|!nhưng hiệu lực (efficacy) chưa được chứng minh bằng thử nghiệm ngẫu nhiên.|Trong mọi nghiên cứu, 10–20% người bệnh không được lợi.',{s:9.5,a:'start',v:DOD});
n+=chuthich(y+126,'Sơ đồ do web vẽ; cách chia bốn mức và số liệu lấy từ tổng quan của Roesler (2013).');
return svg(id,y+136,'Bốn mức bằng chứng và các nghiên cứu về liệu pháp Jung ở mỗi mức, so với CBT',n)}

/* 5. Sơ đồ kiểm tra một nhà trị liệu hoặc khoá học */
function jg8chon(){var id='c8b',n=ch(220,22,'Kiểm một nhà trị liệu hay khoá “chữa lành theo Jung”',{s:13,a:'middle',b:1});
var q=[['Người này có giấy phép hành nghề|khám chữa bệnh, chức danh tâm lý|lâm sàng (hoặc bác sĩ) không?','Luật Khám bệnh, chữa|bệnh số 15/2023/QH15,|Điều 26 khoản 1 điểm h'],
['Được đào tạo ở đâu, bao nhiêu|năm? Có tên trong danh bạ chuyên|viên phân tích của IAAP không?','Trang IAAP có mục tra|cứu thành viên|(IAAP Analysts)'],
['Phương pháp có được chứng minh|hiệu quả cho đúng vấn đề của tôi|không? Bằng chứng ở mức nào?','Câu hỏi APA khuyên|hỏi; Roesler 2013:|chưa có RCT'],
['Có hứa chữa khỏi nhanh, học online|không giới hạn người, bán kèm vật|phẩm “chữa lành” không?','Dấu hiệu báo Nhân|Dân (12/1/2024)|phản ánh']];
var y=34;for(var i=0;i<4;i++){n+=so(22,y+24,i+1,i==3?DOD:XD)+hop(36,y,250,48,i==3?DO:XANH,q[i][0],{s:9.5,a:'start'})+hop(292,y,136,48,XAM,q[i][1],{s:9,a:'start'});if(i<3)n+=mt(160,y+48,160,y+56,id);y+=56}
n+=hop(36,y+2,190,58,LUC,'Câu 1–3 trả lời rõ, có giấy tờ|kiểm được; câu 4 là “không”:|có thể cân nhắc tiếp.',{s:9.5,a:'start',v:LD});
n+=hop(236,y+2,192,58,DO,'!Câu 1 “không” hoặc né tránh,|!câu 4 “có”: không nên dùng|!dịch vụ đó để chữa bệnh.',{s:9.5,a:'start',v:DOD});
n+=hop(36,y+68,392,34,XAM,'Đang có rối loạn tâm thần đã chẩn đoán: hỏi bác sĩ điều trị trước khi thêm|bất kỳ liệu pháp nào, nhất là các kỹ thuật tưởng tượng sâu.',{s:9.5,a:'start'});
n+=chuthich(y+118,'Sơ đồ do web vẽ để tóm tắt; cách chia kết luận xanh và đỏ');
n+=chuthich(y+131,'do web đặt, nguồn không quy định.');
return svg(id,y+140,'Bốn câu hỏi kiểm giấy phép, đào tạo, bằng chứng và dấu hiệu đáng ngờ trước khi chọn nhà trị liệu',n)}

/* 6. Phiếu đánh giá */
function jg8phieu(){var id='c8c',n=ch(220,22,'Phiếu ghi khi tìm hiểu một nhà trị liệu hay khoá học',{s:13,a:'middle',b:1});
var cot=[130,102,106,78],td=['Điều cần hỏi','Câu trả lời|nhận được','Giấy tờ hoặc|bằng chứng kèm','Tự đánh giá|(rõ / mơ hồ)'];
var h=[['Giấy phép hành nghề,|số giấy phép','Có, tâm lý|lâm sàng','Ảnh giấy phép,|nơi cấp','Rõ'],
['Nơi đào tạo, số năm,|tư cách thành viên','','',''],
['Phương pháp, bằng chứng|cho vấn đề của tôi','','',''],
['Số buổi dự kiến, cách|đo tiến bộ','','',''],
['Chi phí, cam kết,|chính sách dừng','','',''],
['Lời hứa “khỏi hẳn”,|vật phẩm bán kèm?','','','']];h[0].mh=1;
n+=bang(12,34,cot,td,h,{rh:32,hh:36});
n+=hop(12,268,416,48,XAM,'Sau ba đến sáu buổi (nguồn không quy định số buổi), so với mục tiêu đã ghi:|triệu chứng có giảm không, sinh hoạt có dễ hơn không? Nếu không, hãy nói thẳng|với người trị liệu hoặc tìm ý kiến thứ hai.',{s:9.5,a:'start'});
n+=chuthich(334,'Phiếu do web soạn dựa trên các câu hỏi APA khuyên hỏi (2019)');
n+=chuthich(347,'và Điều 26 Luật 15/2023; hàng vàng là ví dụ minh hoạ.');
return svg(id,358,'Phiếu ghi sáu điều cần hỏi, câu trả lời, giấy tờ kèm theo và tự đánh giá khi chọn nhà trị liệu',n)}

window.HINH_JG_C={jg7nhatky:jg7nhatky(),jg7sosanh:jg7sosanh(),jg7phieu:jg7phieu(),jg8thang:jg8thang(),jg8chon:jg8chon(),jg8phieu:jg8phieu()};
})();
