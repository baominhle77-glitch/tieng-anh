/* Hình SVG cho bài hm5, hm6, hm7 (chuyên đề Hỗn mang & chaos magic) — người viết b. Chỉ dùng rect, line, polygon, text, tspan để chạy trên Safari iOS 16. Phải nạp trước bai-hm-b.js. */
(function(){
var VIEN='#33475b',XANH='#e3effa',VANG='#fff4d6',DO='#fde3e1',LUC='#e4f4e4',XAM='#eeeeee',DOD='#b3261e',XD='#2f6fb0',LD='#2e7d32',CAM='#fbe3c8',TRANG='#ffffff';
function svg(id,h,tieude,n){return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 '+h+'" width="100%" font-family="sans-serif" style="max-width:640px;display:block;margin:8px auto;background:#fff;border:1px solid #ddd;border-radius:10px"><title>'+tieude+'</title><defs><marker id="'+id+'" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><polygon points="0,0 10,5 0,10" fill="'+VIEN+'"/></marker><marker id="'+id+'d" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><polygon points="0,0 10,5 0,10" fill="'+DOD+'"/></marker></defs>'+n+'</svg>'}
function ch(x,y,t,o){o=o||{};var s=o.s||11,lh=o.lh||Math.round(s*1.3),p=t.split('|'),r='<text x="'+x+'" y="'+y+'" font-size="'+s+'" fill="'+(o.c||'#222')+'"'+(o.a?' text-anchor="'+o.a+'"':'')+(o.b?' font-weight="bold"':'')+(o.i?' font-style="italic"':'')+'>';
for(var i=0;i<p.length;i++){var d=p[i],dd='';if(d.charAt(0)==='!'){d=d.slice(1);dd=' fill="'+DOD+'" font-weight="bold"'}else if(d.charAt(0)==='*'){d=d.slice(1);dd=' font-weight="bold"'}r+='<tspan x="'+x+'" dy="'+(i?lh:0)+'"'+dd+'>'+d+'</tspan>'}return r+'</text>'}
function hop(x,y,w,h,f,t,o){o=o||{};var r='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="6" fill="'+f+'" stroke="'+(o.v||VIEN)+'" stroke-width="1.2"'+(o.dash?' stroke-dasharray="4 3"':'')+'/>';
var n=t.split('|').length,s=o.s||11,lh=Math.round(s*1.3),ty=y+h/2-(n-1)*lh/2+s*0.36;return r+ch(o.a==='start'?x+8:x+w/2,ty,t,{s:s,a:o.a||'middle',b:o.b,c:o.c})}
function mt(x1,y1,x2,y2,id,o){o=o||{};return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+(o.do?DOD:VIEN)+'" stroke-width="1.4"'+(o.dash?' stroke-dasharray="5 4"':'')+' marker-end="url(#'+id+(o.do?'d':'')+')"/>'}
function so(x,y,k,c){return '<rect x="'+(x-9)+'" y="'+(y-9)+'" width="18" height="18" rx="9" fill="'+(c||XD)+'"/>'+ch(x,y+4,String(k),{s:10,a:'middle',b:1,c:'#fff'})}
function chuthich(y,t){return ch(220,y,t,{s:9,a:'middle',c:'#555',i:1})}
function bang(x,y,cot,dau,hang,o){o=o||{};var rh=o.rh||30,hh=o.hh||34,r='',cx,i,j;
cx=x;for(j=0;j<cot.length;j++){r+=hop(cx,y,cot[j],hh,XANH,dau[j],{s:9.5,b:1});cx+=cot[j]}
for(i=0;i<hang.length;i++){cx=x;var yy=y+hh+i*rh;for(j=0;j<cot.length;j++){r+=hop(cx,yy,cot[j],rh,hang[i].mh?VANG:TRANG,hang[i][j]||'',{s:9});cx+=cot[j]}}return r}
function mh(a){a.mh=1;return a}

/* hm5 — Phần 1: đối chiếu tâm trí + nếu–thì */
function hm5neuthi(){var id='hmb5a',n=ch(220,22,'Biến “ý định” thành kế hoạch nếu–thì',{s:13,a:'middle',b:1});
var R=[[XANH,'*Điều mong muốn: cụ thể, khó vừa sức, nằm trong tay mình|Ví dụ: “4 tuần tới, tối thứ 2, 4, 6 học 20 từ tiếng Anh.”'],
[LUC,'*Kết quả tốt nhất: hình dung khoảng 1 phút điều hay nhất|Ví dụ: “Đọc được truyện tranh tiếng Anh cùng con.”'],
[VANG,'*Trở ngại bên trong mình, ở hiện tại (không đổ cho “vũ trụ”)|Ví dụ: “Ăn tối xong thấy mệt, cầm điện thoại lướt mạng.”'],
[CAM,'*Kế hoạch: NẾU [trở ngại] THÌ tôi sẽ [một việc cụ thể]|Ví dụ: “Nếu ăn xong muốn cầm điện thoại, thì tôi mở|sổ từ vựng đặt sẵn trên bàn và học 10 phút đầu.”']];
for(var i=0;i<4;i++){var y=38+i*72,h=(i==3?60:50);n+=so(24,y+h/2,i+1);n+=hop(40,y,390,h,R[i][0],R[i][1],{s:10,a:'start'});if(i<3)n+=mt(235,y+h,235,y+70,id)}
n+=hop(10,316,420,44,TRANG,'Bước 1: mục tiêu cụ thể, khó (Locke và Latham 2002). Bước 2–3: đối chiếu|tâm trí (Oettingen 2012). Bước 4: dạng nếu–thì (Gollwitzer 1999).',{s:9.5,a:'start'});
n+=chuthich(378,'Ghép bốn bước thành một phiếu và các ví dụ là do web soạn để minh hoạ.');
return svg(id,390,'Bốn bước biến ý định thành kế hoạch nếu thì',n)}

/* hm5 — Phần 2: nghi thức ngắn trước việc khó */
function hm5nghile(){var id='hmb5b',n=ch(220,22,'Nghi thức 2 phút trước một việc làm mình lo',{s:13,a:'middle',b:1});
var R=['*Gọi tên nó là nghi thức|“Đây là nghi thức trước khi thuyết trình của tôi.”',
'*Một chuỗi động tác cố định, đúng thứ tự, lần nào cũng như nhau|Ví dụ: xếp bút thẳng hàng → chạm mép bàn 3 lần → gấp đôi tờ giấy',
'*Một câu chốt nói thầm, giống nhau mỗi lần|Ví dụ: “Mình đã chuẩn bị. Bắt đầu.”',
'*Bắt đầu làm việc ngay sau câu chốt|Nghi thức không thay cho việc luyện tập và chuẩn bị.'];
for(var i=0;i<4;i++){var y=38+i*64;n+=so(24,y+24,i+1,LD);n+=hop(40,y,390,48,i==3?LUC:XANH,R[i],{s:10,a:'start'});if(i<3)n+=mt(235,y+48,235,y+62,id)}
n+=hop(10,300,205,86,DO,'*Bằng chứng yếu|Bài chính (Brooks 2016) đã bị|rút năm 2024. Còn lại: một bài|chưa kiểm chứng độc lập và một|bài nhỏ đo tín hiệu não (48 người).',{s:9.5,a:'start'});
n+=hop(225,300,205,86,VANG,'*Do web soạn|Chuỗi động tác và câu chốt ở|trên là ví dụ, chưa được|nghiên cứu nào thử riêng.|Tự chọn động tác của mình.',{s:9.5,a:'start'});
n+=chuthich(402,'Làm như một thí nghiệm cá nhân: chấm mức lo 0–10 trước và sau,');n+=chuthich(415,'so với những lần không làm (sổ ở phần 3).');
return svg(id,426,'Bốn bước một nghi thức ngắn trước việc khó',n)}

/* hm5 — Phần 3: sổ kiểm chứng */
function hm5so(){var id='hmb5c',n=ch(220,22,'Sổ kiểm chứng: ghi dự đoán TRƯỚC, đối chiếu SAU',{s:13,a:'middle',b:1});
n+=bang(12,36,[46,138,52,112,68],['Ngày','Dự đoán (ghi trước,|không sửa)','Tin|mấy %','Kết quả|(ghi sau)','Trúng?'],[
mh(['5/1','Thư xin việc gửi hôm nay|có hồi âm trong 7 ngày','70%','12/1: chưa|có hồi âm','Không']),
mh(['6/1','Làm sigil “bán được 3|đơn” → tuần này 3 đơn','60%','13/1: bán|được 1 đơn','Không']),['','','','',''],['','','','','']],{rh:38});
n+=hop(12,230,416,70,LUC,'*Sau 20 dự đoán: đếm số lần trúng.|Ví dụ: các dự đoán ghi “70%” mà chỉ trúng 3 trên 10 lần → mình đang|tin nhiều hơn mức thực tế (giống “ảo giác kiểm soát”, Langer 1975).',{s:9.5,a:'start'});
n+=hop(12,308,416,44,VANG,'*Luật của sổ: không xoá dòng trượt, không sửa dự đoán sau khi biết kết quả,|ghi cả ngày có làm phép và ngày không làm để so sánh.',{s:9.5,a:'start'});
n+=chuthich(370,'Hàng tô vàng là ví dụ tự soạn. Mẫu sổ do web soạn dựa trên cách tránh thiên kiến xác nhận.');
return svg(id,382,'Bảng sổ kiểm chứng ghi dự đoán trước và kết quả sau',n)}

/* hm6 — Phần 1: kiểm một video manifest/sigil */
function hm6kiem(){var id='hmb6a',n=ch(220,22,'Năm câu hỏi trước khi tin một video “manifest” hay sigil',{s:12.5,a:'middle',b:1});
var Q=['Ai nói? Người đó có bán khoá học,|bùa, dịch vụ đi kèm không?','Lời hứa có đo được không, có hạn|ngày không, ai đo?','Có dẫn nghiên cứu, số liệu, nguồn|mà mình tự mở ra kiểm được không?','Chỉ kể người “thành công”? Có nói|bao nhiêu người làm mà không được?','Có khuyên bỏ thuốc, bỏ khám, vay|tiền, đầu tư lớn, cắt đứt người thân?'];
var A=['Có bán → lời nói|có lợi ích riêng','Không đo được →|không kiểm được','Không có nguồn →|chỉ là lời kể','Chỉ ca trúng →|thiên kiến chọn lọc','!Có → DỪNG,|!không làm theo'];
for(var i=0;i<5;i++){var y=38+i*64;n+=so(22,y+24,i+1);n+=hop(36,y,250,48,XANH,Q[i],{s:10,a:'start'});n+=mt(286,y+24,304,y+24,id,{do:i==4});n+=hop(306,y,124,48,i==4?DO:VANG,A[i],{s:9.5})}
n+=hop(10,362,420,44,LUC,'Câu 5 có → không làm theo. Câu 1–4 có dấu hiệu → xem như giải trí|hoặc lời kể cá nhân, chưa phải bằng chứng.',{s:10,a:'start'});
n+=chuthich(422,'Bộ câu hỏi do web soạn từ các nguồn của bài (Dixon 2023, Walsh 2023, Langer 1975).');
return svg(id,434,'Năm câu hỏi kiểm một video manifest hay sigil',n)}

/* hm6 — Phần 2: dấu hiệu quảng cáo lừa */
function hm6lua(){var id='hmb6b',n=ch(220,22,'Sáu dấu hiệu của quảng cáo “bùa, khoá học manifest”',{s:12.5,a:'middle',b:1});
var T=['*1. “Bảo đảm 100%”|“chắc chắn giàu, chắc chắn|người yêu quay lại”','*2. Thúc ép thời gian|“chỉ còn 3 suất”, “hết giờ|là mất cơ hội”','*3. Không thành là lỗi bạn|“bạn chưa tin đủ, chưa|rung động đúng tần số”','*4. Phí tăng dần|“gói cơ bản chưa đủ, cần|gói nâng cao để mở khoá”','*5. Lời chứng không kiểm được|ảnh chụp chuyển khoản, “học|viên” không rõ tên thật','*6. Bảo giữ bí mật|“đừng kể cho người thân,|họ sẽ làm mất năng lượng”'];
for(var i=0;i<6;i++){var c=i%2,r=Math.floor(i/2);n+=hop(10+c*215,36+r*78,205,68,DO,T[i],{s:9.5,a:'start',v:DOD})}
n+=hop(10,276,420,46,LUC,'Gặp từ 1 dấu hiệu: không chuyển tiền. Hỏi người thân hoặc tra tên người bán|trên mạng kèm từ “lừa đảo” trước khi quyết định.',{s:10,a:'start'});
n+=chuthich(340,'Sáu dấu hiệu do web tổng hợp làm ví dụ (giả thuyết);');n+=chuthich(353,'câu trong ngoặc là câu tự soạn, không trích lời người thật.');
return svg(id,366,'Sáu dấu hiệu của quảng cáo bùa và khoá học manifest',n)}

/* hm6 — Phần 3: tự kiểm thiên kiến */
function hm6thienkien(){var id='hmb6c',n=ch(220,22,'Bảng bốn ô: “manifest” có làm điều mình muốn xảy ra nhiều hơn?',{s:11.5,a:'middle',b:1});
n+=hop(130,36,150,36,XANH,'Điều mong muốn|XẢY RA',{s:10,b:1});n+=hop(280,36,150,36,XANH,'Điều mong muốn|KHÔNG xảy ra',{s:10,b:1});
n+=hop(10,72,120,56,XANH,'Có làm|manifest / sigil',{s:10,b:1});n+=hop(10,128,120,56,XANH,'Không làm gì|đặc biệt',{s:10,b:1});
n+=hop(130,72,150,56,LUC,'Ô A|(hay được kể lại)',{s:10});n+=hop(280,72,150,56,VANG,'Ô B|(hay bị quên)',{s:10});
n+=hop(130,128,150,56,VANG,'Ô C|(ít ai để ý)',{s:10});n+=hop(280,128,150,56,TRANG,'Ô D',{s:10});
n+=hop(10,198,420,40,XANH,'So hai tỉ lệ: A chia (A + B) với C chia (C + D). Gần bằng nhau →|chưa thấy manifest làm điều đó xảy ra nhiều hơn.',{s:10,a:'start'});
n+=ch(12,258,'*Ba câu tự hỏi mỗi tuần:|1. Mình có đang chỉ nhớ ô A không?|2. Lần “trúng” có phải do mình đã hành động (gửi thư, gọi điện)|    chứ không phải do phép?|3. Nếu người khác kể y hệt chuyện này, mình có tin không?',{s:10,lh:16});
n+=chuthich(352,'Bảng bốn ô là cách thống kê thông thường; câu hỏi do web soạn.');
return svg(id,364,'Bảng bốn ô tự kiểm thiên kiến khi manifest',n)}

/* hm7 — Phần 1: thang mức bằng chứng */
function hm7thang(){var id='hmb7a',n=ch(220,22,'Thang mức bằng chứng của chuyên đề Hỗn mang',{s:13,a:'middle',b:1});
var B=[[LUC,'Nhiều nghiên cứu,|có tổng hợp','Kế hoạch nếu–thì (tổng hợp 94 nghiên cứu, d = 0,65)|WOOP/MCII (21 nghiên cứu, g ≈ 0,24–0,34)|Mục tiêu cụ thể, khó (Locke và Latham 2002)|Mơ tưởng tích cực làm giảm nỗ lực (Oettingen)'],
[VANG,'Có dữ liệu,|còn ít hoặc nhỏ','Giả dược mở cho hội chứng ruột kích thích (80 người)|Tin manifest đi kèm rủi ro tài chính (tương quan)|Nghi thức làm dịu tín hiệu não (Hobson 2017, 48 người)'],
[DO,'Chưa ai đo, hoặc|bằng chứng hỏng','Nghi thức giảm lo âu: bài chính đã bị rút (2024)|Gnosis là “trạng thái để phép thuật có hiệu lực”|Đổi hệ niềm tin theo ý muốn đem lại kết quả|Sigil “luôn thành” (chỉ là lời Spare 1913)'],
[XAM,'Không có|bằng chứng','Phép thuật tác động thẳng lên vật chất, tiền, người khác|(các nguồn đã đọc: không có; Dixon 2023: ít bằng|chứng về thành công khách quan ở người tin manifest)']];
for(var i=0;i<4;i++){var y=36+i*76;n+=hop(10,y,118,66,B[i][0],B[i][1],{s:9.5,b:1});n+=hop(132,y,298,66,TRANG,B[i][2],{s:9.5,a:'start'})}
n+=chuthich(358,'Xếp loại do web đặt theo các nguồn đã đọc của chuyên đề (bảng 1 ở đầu bài).');
return svg(id,370,'Thang mức bằng chứng các khái niệm chaos magic',n)}

/* hm7 — Phần 2: sơ đồ quyết định */
function hm7quyetdinh(){var id='hmb7b',n=ch(220,22,'Có nên thử một thực hành chaos magic không?',{s:13,a:'middle',b:1});
n+=hop(20,36,260,40,XANH,'Muốn thử sigil, nghi lễ, “gnosis”|để đạt một điều mình mong',{s:10});
n+=mt(150,76,150,92,id);
n+=hop(20,94,250,48,VANG,'Nó thay cho điều trị y tế, tâm lý,|hay thay cho việc thật cần làm?',{s:10});
n+=mt(270,118,298,118,id,{do:1});n+=ch(284,112,'Có',{s:9,a:'middle',c:DOD,b:1});
n+=hop(300,94,130,48,DO,'!Dừng. Gặp nhân viên|y tế; làm việc thật.',{s:9.5});
n+=mt(150,142,150,158,id);n+=ch(160,154,'Không',{s:9,c:LD,b:1});
n+=hop(20,160,250,60,VANG,'Tốn tiền cho lời hứa bảo đảm kết quả,|hoặc gây hại (nhịn ăn, chất kích thích,|thở dồn đến choáng)?',{s:10});
n+=mt(270,190,298,190,id,{do:1});n+=ch(284,184,'Có',{s:9,a:'middle',c:DOD,b:1});
n+=hop(300,166,130,48,DO,'!Không làm.',{s:10});
n+=mt(150,220,150,236,id);n+=ch(160,232,'Không',{s:9,c:LD,b:1});
n+=hop(20,238,250,48,VANG,'Đã gắn với kế hoạch nếu–thì|và sổ kiểm chứng chưa?',{s:10});
n+=mt(270,262,298,262,id);n+=ch(284,256,'Chưa',{s:9,a:'middle',c:'#8a5a00',b:1});
n+=hop(300,238,130,48,VANG,'Thêm hai thứ này|trước (bài hm5).',{s:9.5});
n+=mt(150,286,150,302,id);n+=ch(160,298,'Rồi',{s:9,c:LD,b:1});
n+=hop(20,304,410,52,LUC,'Có thể dùng như một nghi thức cá nhân. Sau 4–8 tuần, xem sổ: điều gì|thật sự thay đổi, nhờ hành động nào. Không gán kết quả cho “phép”.',{s:10});
n+=chuthich(374,'Sơ đồ do web soạn theo kết luận của chuyên đề; mốc 4–8 tuần là gợi ý, nguồn không quy định.');
return svg(id,386,'Sơ đồ quyết định có nên thử một thực hành chaos magic',n)}

/* hm5 — Phần 4: kiểm một nghiên cứu trước khi tin (bài học từ Brooks 2016) */
function hm5kiemnc(){var id='hmb5d',n=ch(220,22,'Năm bước kiểm một nghiên cứu trước khi tin',{s:13,a:'middle',b:1});
var Q=['*Tra DOI trên Crossref|Có mục “updated-by” (rút bài,|đính chính) không?','*Tìm trong Retraction Watch|Database (tên bài hoặc DOI)','*Ai thu dữ liệu? Dữ liệu|có công khai để người khác|tính lại không?','*Có nhóm độc lập nào làm|lại và ra kết quả giống không?','*Xếp mức tin|theo bốn câu trên'];
var A=['Brooks 2016: CÓ,|trỏ tới thông báo|rút bài năm 2024','Bản ghi 58007:|“dữ liệu không|đáng tin”','Norton và Gino 2014:|Gino thu cả 4|nghiên cứu; không|dữ liệu công khai','Nghi thức: mới thấy|một bài nhỏ đo não|(Hobson 2017)','Rút → bỏ hẳn.|Chưa lặp lại →|“chưa kiểm chứng”'];
var F=[DO,DO,VANG,VANG,LUC];
for(var i=0;i<5;i++){var y=38+i*70;n+=so(22,y+27,i+1);n+=hop(36,y,240,56,XANH,Q[i],{s:10,a:'start'});n+=mt(276,y+28,294,y+28,id,{do:i<2});n+=hop(296,y,134,56,F[i],A[i],{s:9.5})}
n+=hop(10,394,420,44,TRANG,'Cột phải là kết quả web đã tra cho các bài về nghi thức (Crossref,|Retraction Watch bản 18/12/2026, Many Co-Authors, PeerJ).',{s:9.5,a:'start'});
n+=chuthich(456,'Năm bước do web soạn từ chính các bước đã làm khi kiểm các nguồn của chuyên đề.');
return svg(id,468,'Năm bước kiểm một nghiên cứu trước khi tin',n)}

/* hm7 — Phần 3: truy nguồn câu “nothing is true” */
function hm7truynguon(){var id='hmb7c',n=ch(220,22,'Truy nguồn câu “Nothing is true, everything is permitted”',{s:12,a:'middle',b:1});
var R=[[XAM,'*Thời Hasan-i Sabbah: tự truyện của ông không còn;|không văn bản Nizari nào đã đọc có câu này',1],
[VANG,'*1818 Hammer (tiếng Đức): “Nichts wahr und Alles erlaubt”|Bản sớm nhất đọc được; KHÔNG dẫn nguồn sơ cấp',0],
[XANH,'*1835 bản dịch Anh, tr. 55:|“Nothing is true and all is allowed”',0],
[XANH,'*1887 Nietzsche (bản Anh 1899): “Nought is true,|all is permitted”, gán cho dòng Assassins',0],
[XANH,'*1938 Bartol, tiểu thuyết Alamut (chỉ biết thư mục)|1959/1960 Burroughs (hai nguồn ghi năm khác nhau)',0],
[LUC,'*Từ 1978: chaos magic dùng làm khẩu hiệu|(Otto 2019, tr. 770, chú 30: lấy qua Burroughs)',0]];
for(var i=0;i<6;i++){var y=36+i*58;n+=hop(10,y,300,46,R[i][0],R[i][1],{s:9.5,a:'start',dash:R[i][2]});if(i<5)n+=mt(160,y+46,160,y+56,id)}
n+=hop(318,36,112,104,DO,'*Daftary 1994:|truyền thuyết|Assassin do|người châu Âu|dựng nên',{s:9.5});
n+=hop(318,150,112,150,TRANG,'*Kết luận (GT|mạnh): không có|bằng chứng|Hasan-i Sabbah|nói câu này.|Chuỗi văn bản|bắt đầu ở châu|Âu năm 1818.',{s:9.5});
n+=chuthich(390,'Mốc và câu trích theo các bản đã đọc: Hammer 1818, 1835;');n+=chuthich(403,'Nietzsche 1899; Otto 2019; Daftary 1994.');
return svg(id,414,'Dòng thời gian truy nguồn câu nothing is true',n)}

window.HINH_HM_B={hm5neuthi:hm5neuthi(),hm5nghile:hm5nghile(),hm5so:hm5so(),hm6kiem:hm6kiem(),hm6lua:hm6lua(),hm6thienkien:hm6thienkien(),hm7thang:hm7thang(),hm7quyetdinh:hm7quyetdinh(),hm5kiemnc:hm5kiemnc(),hm7truynguon:hm7truynguon()};
})();
