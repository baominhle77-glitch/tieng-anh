/* Hình SVG cho bài tl25 (đọc nghiên cứu) — người viết m. Chỉ dùng rect, line, polygon, text, tspan để chạy trên Safari iOS 16. */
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


/* ===== tl25 ===== */
function tl25phieu(){var id='m25a',n=ch(220,22,'Phiếu 8 câu hỏi khi đọc một nghiên cứu',{s:13,a:'middle',b:1});
n+=hop(34,32,200,22,XANH,'Câu tự hỏi',{s:10,b:1})+hop(240,32,188,22,DO,'Vì sao phải hỏi (số liệu thật)',{s:10,b:1});
var r=[['Bao nhiêu người, là ai?|Người, chuột hay tế bào?','Tư thế quyền lực: bài gốc 42|người; bản làm lại 200 người.'],
['Quan sát tương quan, hay thí|nghiệm chia nhóm ngẫu nhiên?','355.358 thanh thiếu niên vẫn|chỉ là tương quan (Orben 2019).'],
['Có nhóm đối chứng khác nhóm|thử đúng một điểm không?','Loftus 1974: cùng đoạn phim,|chỉ khác một động từ khi hỏi.'],
['Người đo có biết giả thuyết?|Nhóm thử có làm đúng không?','Carney 2016: người làm thí|nghiệm biết giả thuyết.'],
['Đo bằng công cụ gì, đã được|đối chiếu với chuyên gia chưa?','PHQ-9 đối chiếu 580 người;|test 10 câu trên mạng: không rõ.'],
['Hiệu ứng lớn cỡ nào, không|chỉ “có ý nghĩa thống kê”?','Công nghệ số và hạnh phúc:|giải thích tối đa 0,4%.'],
['Kế hoạch đăng ký trước chưa?|Đã có ai làm lại chưa?','Làm lại 100 nghiên cứu: 36%|đạt kết quả, bản gốc 97%.'],
['Tin có nói quá bài gốc không?|Ai tài trợ, ai được lợi?','Thông cáo phóng đại nhân quả|33%; khi đó báo theo 81%.']];
for(var i=0;i<8;i++){var y=60+i*36;n+=so(20,y+15,i+1,XD)+hop(34,y,200,30,'#fff',r[i][0],{s:9.5,a:'start'})+hop(240,y,188,30,VANG,r[i][1],{s:9,a:'start'})}
n+=chuthich(356,'Sơ đồ do web vẽ. Số liệu: Carney 2016, Ranehill 2015, Orben 2019, Loftus 1974,')+chuthich(369,'Kroenke 2001, Open Science Collaboration 2015, Sumner 2014.');
return svg(id,378,'Phiếu tám câu hỏi khi đọc một nghiên cứu tâm lý, mỗi câu kèm một số liệu thật',n)}
function tl25sodo(){var id='m25b',n=ch(220,20,'Tương quan hay nhân quả? Sơ đồ ba bước',{s:13,a:'middle',b:1});
n+=hop(110,30,220,26,XAM,'Tin nói: “A liên quan đến B”',{s:11,b:1})+mt(220,56,220,72,id);
n+=hop(80,74,280,40,XANH,'Nhà nghiên cứu có chia người vào|các nhóm một cách ngẫu nhiên không?',{s:10.5,b:1});
n+=mt(170,114,110,148,id)+ch(118,134,'Có',{s:11,b:1,c:LD,a:'end'})+mt(270,114,330,148,id,{do:1})+ch(322,134,'Không',{s:11,b:1,c:DOD});
n+=hop(14,150,196,62,LUC,'THÍ NGHIỆM: có thể nghĩ tới|nhân quả nếu mẫu đủ lớn, có|nhóm đối chứng, đã làm lại',{s:10});
n+=hop(230,150,196,40,DO,'QUAN SÁT: chỉ là tương quan.|Còn ít nhất 4 cách giải thích:',{s:10});
var c=['1. A gây ra B','2. B gây ra A (chiều ngược)','3. Yếu tố thứ ba C gây ra cả hai','4. May rủi (nhất là mẫu nhỏ)'];
for(var i=0;i<4;i++)n+=hop(230,196+i*26,196,22,'#fff',c[i],{s:9.5,a:'start'});
n+=hop(14,222,196,74,VANG,'Ví dụ: Hunt 2018 chia ngẫu|nhiên 143 sinh viên, thấy giảm|trầm cảm; Bradley 2026 làm lại|với 644 người: không cải thiện',{s:9.5});
n+=hop(14,308,412,62,TIM,'Phép thử phương pháp (Cohen-Cole và Fletcher 2008): dùng cách|phân tích mạng bạn bè phổ biến, cả chiều cao cũng “lây” qua bạn bè.|Khi tính môi trường chung, mọi “hiệu ứng” nhỏ đi và hết ý nghĩa.',{s:9.5});
n+=chuthich(388,'Sơ đồ do web vẽ để tóm tắt nội dung bài, không phải hình của nguồn.');
return svg(id,398,'Sơ đồ phân biệt tương quan và nhân quả: có chia ngẫu nhiên hay không, bốn cách giải thích một tương quan',n)}
function tl25baitap(){var id='m25c',n=ch(220,20,'Bài tập: đọc tin “giảm mạng xã hội thì bớt trầm cảm”',{s:12.5,a:'middle',b:1});
var h=[['Orben và|Przybylski 2019','Quan sát|(tương quan)','355.358','Liên hệ âm, nhỏ: giải|thích tối đa 0,4%'],
['Hunt và cộng|sự 2018','Thí nghiệm chia|ngẫu nhiên, 3 tuần','143 sinh viên','Giảm cô đơn và trầm|cảm so với nhóm chứng'],
['Allcott và cộng|sự 2020','Thí nghiệm: tắt|Facebook 4 tuần','Web chưa ghi','Hạnh phúc tự báo cáo|tăng, hiểu tin giảm'],
['Bradley và cộng|sự 2026 (làm lại)','Làm lại cách của|Hunt, 3 tuần','644 + 229','Không cải thiện; chỉ|10% giữ dưới 30 phút']];
n+=bang(14,32,[88,108,80,136],['Nghiên cứu','Thiết kế','Số người','Kết quả'],h,{hh:24,rh:40});
var s=['Gạch chân động từ: “giảm”, “gây ra” là lời nói về nhân quả.','Tìm bài gốc; ghi thiết kế và số người vào bảng như trên.','Tìm bản làm lại hoặc nghiên cứu lớn hơn về cùng câu hỏi.','Viết một câu kết luận không nói quá dữ liệu (ô dưới).'];
for(var i=0;i<4;i++){var y=230+i*28;n+=so(24,y+11,i+1,XD)+hop(38,y,390,22,'#fff',s[i],{s:9.5,a:'start'})}
n+=hop(14,346,412,40,LUC,'Câu kết luận vừa dữ liệu: bằng chứng còn lẫn lộn; thí nghiệm nhỏ|thấy giảm, bản làm lại lớn hơn chưa thấy, vì ít người giảm được.',{s:9.5});
n+=chuthich(402,'Bảng do web vẽ; số liệu: Orben 2019, Hunt 2018, Allcott 2020, Bradley 2026.');
return svg(id,412,'Bảng bài tập đọc một tin thật về giảm dùng mạng xã hội và trầm cảm, kèm bốn bước',n)}
window.HINH_TL_M={tl25phieu:tl25phieu(),tl25sodo:tl25sodo(),tl25baitap:tl25baitap()};
})();
