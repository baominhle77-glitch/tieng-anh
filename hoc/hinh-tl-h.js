/* Hình SVG cho bài tl12, tl14 (ca mạng xã hội) — người viết h. Chạy được trên Safari iOS 16: chỉ dùng rect, line, polygon, text, tspan. */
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


/* ===== tl12 ===== */
function tl12hoi(){var id='h12a',n=ch(220,22,'Năm câu hỏi khi đọc tin “nghiên cứu cho thấy…”',{s:13,a:'middle',b:1});
n+=hop(30,32,190,22,XANH,'Câu tự hỏi',{s:10,b:1})+hop(228,32,200,22,DO,'Vì sao phải hỏi (số liệu)',{s:10,b:1});
var r=[['Nghiên cứu làm trên người,|hay trên chuột, trên tế bào?','Sumner 2014: 36% thông cáo|báo chí suy từ động vật sang|người, vượt quá bài gốc.'],
['Nghiên cứu chỉ đo tương quan|mà tin lại nói “gây ra”?','33% thông cáo nói quan hệ|nhân quả từ nghiên cứu chỉ|đo tương quan.'],
['Lời khuyên trong tin có nằm|trong bài gốc không?','40% thông cáo thêm lời|khuyên vượt quá điều bài|gốc kết luận.'],
['Cỡ mẫu bao nhiêu? Kế hoạch|phân tích có đăng ký trước?','Bài tư thế quyền lực gốc|chỉ có 42 người; tác giả sau|này nhận đã chọn cách tính.'],
['Đã có nhóm độc lập nào|làm lại chưa?','OSC 2015: 97% bài gốc có ý|nghĩa thống kê, bản làm lại|chỉ còn 36%.']];
for(var i=0;i<5;i++){var y=62+i*58;n+=so(16,y+25,i+1)+hop(30,y,190,50,XANH,r[i][0],{s:10})+mt(220,y+25,227,y+25,id)+hop(228,y,200,50,DO,r[i][1],{s:10})}
n+=hop(12,358,416,36,LUC,'Khi thông cáo của trường đã phóng đại, 58–86% bài báo phóng đại theo;|khi thông cáo không phóng đại, chỉ 10–18% (Sumner và cộng sự 2014).',{s:10,a:'start',v:LD});
n+=chuthich(410,'Sơ đồ do web vẽ để tóm tắt năm câu hỏi; số liệu lấy từ nguồn ghi trong ô.');
return svg(id,420,'Năm câu hỏi khi đọc một tin nói nghiên cứu cho thấy, mỗi câu kèm lý do và số liệu nghiên cứu',n)}

function tl12tra(){var id='h12b',n=ch(220,22,'Bốn bước tra xem một kết quả đã được làm lại chưa',{s:13,a:'middle',b:1});
n+=hop(30,32,200,22,XANH,'Việc cần làm',{s:10,b:1})+hop(244,32,184,22,VANG,'Ví dụ: “ký tên ở đầu trang”',{s:10,b:1});
var r=[['Tìm bài gốc: tác giả, năm,|tạp chí, mã DOI.','Shu và cộng sự, PNAS 2012:|ký cam kết ở đầu mẫu khai|làm người ta khai trung thực.'],
['Tìm bản làm lại: tên hiệu|ứng kèm chữ “replication”.','Kristal 2020: 5 lần làm lại|(4.559 người) và 1 lần đăng|ký trước (1.235 người).'],
['Tìm phân tích tổng hợp hoặc|làm lại ở nhiều phòng thí|nghiệm cùng lúc.','Kết quả: không thấy hiệu|ứng. (So sánh: Hagger 2016,|23 phòng, d = 0,04.)'],
['Mở trang DOI của bài gốc,|xem có thông báo rút bài|hay đính chính không.','PNAS 13/9/2021: có thông|báo rút bài Shu 2012 (lý do|bài này chưa xác minh).']];
for(var i=0;i<4;i++){var y=62+i*66;n+=so(16,y+28,i+1)+hop(30,y,200,56,XANH,r[i][0],{s:10})+mt(230,y+28,243,y+28,id)+hop(244,y,184,56,VANG,r[i][1],{s:10});if(i<3)n+=mt(130,y+56,130,y+65,id)}
n+=hop(12,330,416,36,LUC,'Mức tin tăng dần: một nghiên cứu → đã làm lại độc lập → tổng hợp|nhiều nghiên cứu. Bài bị rút thì không dùng làm bằng chứng nữa.',{s:10,a:'start',v:LD});
n+=chuthich(384,'Sơ đồ do web vẽ từ các nguồn; nguồn không quy định công cụ tra.');
return svg(id,394,'Bốn bước tra xem một kết quả nghiên cứu đã được làm lại chưa, minh hoạ bằng ca ký tên ở đầu trang',n)}

function tl12moc(){var id='h12c',n=ch(220,22,'Tư thế quyền lực: điều gì còn đứng, điều gì đổ',{s:13,a:'middle',b:1});
var m=[['2010','Bài gốc, 42 người: báo cáo tăng testosterone, giảm|cortisol, tăng chấp nhận rủi ro và cảm giác quyền lực.',XANH],
['6/2012','Bài nói TEDGlobal lan truyền; năm 2021 vẫn là|bài TED được xem nhiều thứ hai (theo Loncar 2021).',VANG],
['3/2015','Ranehill, 200 người: không đổi hormone, không đổi|mức chấp nhận rủi ro; chỉ tự thấy mạnh mẽ hơn.',DO],
['9/2016','Carney, tác giả đứng đầu bài gốc: “Tôi không|tin hiệu ứng tư thế quyền lực là có thật.”',DO],
['2017','Phân tích tổng hợp 1.071 người (theo Loncar): có|hiệu ứng lên cảm giác; hormone, hành vi gần bằng 0.',LUC]];
n+=ln(58,40,58,300,VIEN,2);
for(var i=0;i<5;i++){var y=40+i*54;n+='<rect x="52" y="'+(y+19)+'" width="12" height="12" rx="6" fill="'+VIEN+'"/>'+ch(46,y+29,m[i][0],{s:10,a:'end',b:1})+hop(72,y+4,356,44,m[i][2],m[i][1],{s:10,a:'start'})}
n+=hop(12,316,204,40,LUC,'Còn đứng: cảm giác tự thấy|mạnh mẽ hơn (tự báo cáo).',{s:10,v:LD})+hop(224,316,204,40,DO,'Không lặp lại: testosterone,|cortisol, chấp nhận rủi ro.',{s:10,v:DOD});
n+=chuthich(374,'Dòng thời gian do web vẽ từ Carney 2010, Ranehill 2015, Carney 2016, Loncar 2021.');
return svg(id,384,'Dòng thời gian nghiên cứu tư thế quyền lực từ bài gốc năm 2010 đến phân tích tổng hợp năm 2017',n)}

function tl12phieu(){var id='h12d',n=ch(220,22,'Phiếu theo dõi tin “nghiên cứu cho thấy” trên bảng tin',{s:13,a:'middle',b:1});
var cot=[58,94,104,84,76],td=['Ngày, nơi|thấy tin','Câu khẳng định|trong tin','Bài gốc: người|hay chuột?|Cỡ mẫu','Đã có ai|làm lại?','Kết luận|của tôi'];
var h=[['Ví dụ: video|ngắn','Tư thế quyền lực|làm tăng|testosterone','Carney 2010:|làm trên người,|42 người','Ranehill 2015:|200 người, không|lặp lại','Chỉ cảm giác|đứng vững'],['','','','',''],['','','','',''],['','','','','']];h[0].mh=1;
n+=bang(12,34,cot,td,h,{rh:44,hh:44});
n+=hop(12,262,416,48,XAM,'Ghi đều mỗi khi gặp một tin “nghiên cứu cho thấy”. Cuối tuần đếm: bao nhiêu tin|có tên bài gốc, bao nhiêu tin đã có bản làm lại, bao nhiêu tin bạn suýt chia sẻ.|Số tin và chu kỳ một tuần do web gợi ý, nguồn không quy định.',{s:9.5,a:'start'});
n+=chuthich(328,'Phiếu do web soạn; hàng vàng là ví dụ điền theo các nguồn của bài.');
return svg(id,338,'Phiếu năm cột để theo dõi các tin nghiên cứu cho thấy gặp trên mạng xã hội',n)}

/* ===== tl14 ===== */
function tl14tamgiac(){var id='h14a',n=ch(220,22,'Mô hình nhận thức – hành vi và khi nào cần đi khám',{s:13,a:'middle',b:1});
n+=hop(150,36,140,40,XANH,'Suy nghĩ|(cách diễn giải)',{s:11,b:1})+hop(20,146,140,40,DO,'Cảm xúc',{s:11,b:1})+hop(280,146,140,40,LUC,'Hành vi|(ví dụ né tránh)',{s:11,b:1});
n+=mt(170,76,110,144,id)+mt(120,144,180,78,id)+mt(270,76,330,144,id)+mt(320,144,260,78,id)+mt(162,160,278,160,id)+mt(278,172,162,172,id);
n+=ch(220,124,'Ba phần tác động qua lại:|đổi một phần có thể kéo|hai phần kia đổi theo.',{s:10,a:'middle',c:'#555'});
n+=hop(12,200,416,22,XAM,'Tự tập hay đi khám? (dấu hiệu bác sĩ nêu trên VnExpress 2026 và WHO)',{s:10,b:1});
n+=hop(12,228,134,92,LUC,'Có thể tự tập bằng|phiếu ghi: căng|thẳng thường ngày,|ngắn, vẫn làm việc,|ngủ, ăn được.',{s:10,v:LD})+hop(153,228,134,92,VANG,'Nên đi khám: nhiều|triệu chứng, kéo dài|(trầm cảm từ 2 tuần),|ảnh hưởng sinh hoạt|(bác sĩ, VnExpress).',{s:10})+hop(294,228,134,92,DO,'Có ý nghĩ tự tử, tự|hại: nói ngay với|người tin cậy, nhân|viên y tế hoặc gọi|cấp cứu (WHO).',{s:10,v:DOD});
n+=chuthich(338,'Sơ đồ do web vẽ. Ba mức là cách web sắp xếp, không phải công cụ chẩn đoán;');
n+=chuthich(352,'ứng dụng hay chatbot không thay chuyên gia (APA 2025).');
return svg(id,362,'Tam giác suy nghĩ, cảm xúc, hành vi và ba mức tự tập, hỏi chuyên gia, đi khám ngay',n)}

function tl14phieu(){var id='h14b',n=ch(220,22,'Phiếu ghi suy nghĩ 7 bước (theo NHS Every Mind Matters)',{s:13,a:'middle',b:1});
var r=[['Tình huống: chuyện gì|đã xảy ra?','Quên làm một việc vặt đã hứa (ví dụ của NHS).',0],
['Cảm xúc lúc đầu','Ghi tên cảm xúc; chấm 0–100 là gợi ý|của web, nguồn không quy định.',1],
['Suy nghĩ không có ích','“Mình chẳng bao giờ làm đúng việc gì.” (NHS)',0],
['Bằng chứng ủng hộ','Chỉ ghi sự việc có thật, người khác|cũng kiểm lại được.',1],
['Bằng chứng chống lại','Những lần mình đã làm đúng, đã giữ lời.',1],
['Suy nghĩ thay thế,|thực tế hoặc trung tính','“Phần lớn thời gian mình là người đáng|tin, đáng dựa vào.” (NHS)',0],
['Cảm xúc bây giờ','“Bình tĩnh hơn, tự tin hơn vào bản thân.” (NHS)',0]];
for(var i=0;i<7;i++){var y=34+i*44;n+=so(16,y+19,i+1,XD)+hop(30,y,140,38,XANH,r[i][0],{s:10,b:1})+hop(176,y,252,38,r[i][2]?VANG:'#fff',r[i][1],{s:10,a:'start'})}
n+=chuthich(354,'Bảy bước theo trang NHS; ô trắng là ví dụ của NHS, ô vàng là gợi ý của web.');
n+=chuthich(368,'NHS khuyên viết ra để xem lại; NHS không quy định thời lượng hay số lần.');
return svg(id,378,'Phiếu ghi suy nghĩ bảy bước theo NHS kèm ví dụ quên làm một việc vặt',n)}

function tl14loinghi(){var id='h14c',n=ch(220,22,'Tám lối nghĩ không có ích và câu tự hỏi',{s:13,a:'middle',b:1});
var r=[['Đọc ý nghĩ','Mình có bằng chứng gì|về điều họ nghĩ?'],['Thảm hoạ hoá','Khả năng nào thực tế|nhất, tốt nhất?'],
['“Phải”, “nhất định phải”','Đổi thành “có thể”,|“mình muốn” thì sao?'],['Dán nhãn','Một việc nhỏ có nói hết|về con người không?'],
['Tất cả hoặc không có gì','Có mức ở giữa không?|Làm một ít vẫn hơn không.'],['Lập luận bằng cảm xúc','Cảm xúc không phải|là sự thật.'],
['Bộ lọc tinh thần','Chi tiết tích cực, trung|tính nào bị bỏ qua?'],['Cá nhân hoá, tự trách','Còn yếu tố nào khác?|Bạn mình có nghĩ vậy?']];
for(var i=0;i<8;i++){var c=i%2,rr=Math.floor(i/2),x=12+c*212,y=36+rr*72;n+=hop(x,y,204,22,TIM,r[i][0],{s:10.5,b:1})+hop(x,y+24,204,40,'#fff',r[i][1],{s:10})}
n+=chuthich(338,'Tám lối nghĩ và câu tự hỏi tóm tắt theo tài liệu của Khoa Tâm lý sức khoẻ lâm sàng,');
n+=chuthich(352,'Bệnh viện RNOH thuộc NHS; cách trình bày do web vẽ.');
return svg(id,362,'Tám lối nghĩ không có ích, mỗi lối kèm một câu tự hỏi',n)}

function tl14app(){var id='h14d',n=ch(220,22,'Trước khi dùng ứng dụng hay chatbot “trị liệu”',{s:13,a:'middle',b:1});
n+=hop(12,34,204,22,LUC,'Bằng chứng đã có',{s:10.5,b:1,v:LD})+hop(224,34,204,22,DO,'Cảnh báo của APA (11/2025)',{s:10.5,b:1,v:DOD});
n+=hop(12,60,204,150,'#fff','Ứng dụng điện thoại (66 thử|nghiệm): giảm trầm cảm g = 0,28,|lo âu lan toả g = 0,30.|Ứng dụng dựa trên CBT, có người|hướng dẫn, có nhắc nhở: tốt hơn.||Chatbot AI (15 thử nghiệm): trầm|cảm g = 0,64 nhưng khoảng tin|cậy rộng 0,17 đến 1,12.',{s:9.5,a:'start',v:LD});
n+=hop(224,60,204,150,'#fff','Thiếu bằng chứng và quy định đủ|để bảo vệ người dùng.||Khả năng dẫn dắt an toàn người|đang khủng hoảng “hạn chế và|khó lường”.||Không dùng thay chuyên gia;|tránh phụ thuộc; bảo vệ trẻ em.',{s:9.5,a:'start',v:DOD});
n+=hop(12,220,416,22,XANH,'Bốn câu tự kiểm trước khi cài (do web soạn từ các nguồn trên)',{s:10,b:1});
var q=['Ứng dụng nói rõ dựa trên CBT và có nêu thử nghiệm ngẫu nhiên có đối chứng?','Có chỉ đường tới người thật, số khẩn cấp khi bạn gặp khủng hoảng?','Nó có tự xưng là “nhà trị liệu”, “bác sĩ” dù là máy không?','Bạn có đang dùng nó thay cho việc đi khám khi đã có dấu hiệu nặng?'];
for(var i=0;i<4;i++){var y=248+i*26;n+=so(24,y+11,i+1,XD)+hop(38,y,390,22,'#fff',q[i],{s:9.5,a:'start'})}
n+=chuthich(368,'Số liệu: Linardon 2019, Li 2023; cảnh báo: APA 13/11/2025. Sơ đồ do web vẽ.');
return svg(id,378,'So sánh bằng chứng về ứng dụng và chatbot tâm lý với cảnh báo của APA, kèm bốn câu tự kiểm',n)}

window.HINH_TL_H={tl12hoi:tl12hoi(),tl12tra:tl12tra(),tl12moc:tl12moc(),tl12phieu:tl12phieu(),tl14tamgiac:tl14tamgiac(),tl14phieu:tl14phieu(),tl14loinghi:tl14loinghi(),tl14app:tl14app()};
})();
