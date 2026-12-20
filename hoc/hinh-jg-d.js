/* Hình SVG cho bài jg9 (tổng kết chuyên đề Jung) — người viết d. Chỉ dùng rect, line, polygon, text, tspan để chạy trên Safari iOS 16. */
(function(){
var VIEN='#33475b',XANH='#e3effa',VANG='#fff4d6',DO='#fde3e1',LUC='#e4f4e4',TIM='#efe4f7',XAM='#f2f2f2',DOD='#b3261e',CAM='#fbe3c8';
function svg(id,h,tieude,n){return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 '+h+'" width="100%" font-family="sans-serif" style="max-width:640px;display:block;margin:8px auto;background:#fff;border:1px solid #ddd;border-radius:10px"><title>'+tieude+'</title><defs><marker id="'+id+'" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><polygon points="0,0 10,5 0,10" fill="'+VIEN+'"/></marker></defs>'+n+'</svg>'}
function ch(x,y,t,o){o=o||{};var s=o.s||11,lh=o.lh||Math.round(s*1.3),p=t.split('|'),r='<text x="'+x+'" y="'+y+'" font-size="'+s+'" fill="'+(o.c||'#222')+'"'+(o.a?' text-anchor="'+o.a+'"':'')+(o.b?' font-weight="bold"':'')+(o.i?' font-style="italic"':'')+'>';
for(var i=0;i<p.length;i++){r+='<tspan x="'+x+'" dy="'+(i?lh:0)+'">'+p[i]+'</tspan>'}return r+'</text>'}
function hop(x,y,w,h,f,t,o){o=o||{};var r='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="6" fill="'+f+'" stroke="'+(o.v||VIEN)+'" stroke-width="1.2"/>';
var n=t.split('|').length,s=o.s||11,lh=Math.round(s*1.3),ty=y+h/2-(n-1)*lh/2+s*0.36;return r+ch(o.a==='start'?x+8:x+w/2,ty,t,{s:s,a:o.a||'middle',b:o.b,c:o.c})}
function mt(x1,y1,x2,y2,id){return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+VIEN+'" stroke-width="1.4" marker-end="url(#'+id+')"/>'}
function nhan(x,y,t,a){return ch(x,y,t,{s:9,a:a||'middle',c:'#555',b:1})}

/* 1. Sơ đồ quyết định: gặp một câu “theo Jung” trên mạng thì kiểm thế nào */
function jg9kiem(){var id='d9a',n=ch(220,22,'Gặp câu “theo Jung” trên mạng: kiểm thế nào?',{s:13,a:'middle',b:1});
n+=hop(80,34,280,28,XAM,'Câu trên mạng: “Theo Jung, …”');
n+=mt(139,62,139,78,id);
/* bước 1 */
n+=hop(14,80,250,44,VANG,'1. Nếu là lời trích nguyên văn: có|ghi tác phẩm, tập, đoạn không?');
n+=mt(264,102,298,102,id)+nhan(281,97,'Không');
n+=hop(300,80,128,44,DO,'Lời trích chưa xác|minh: không gán|cho Jung',{s:10});
n+=mt(139,124,139,140,id)+nhan(145,136,'Có, hoặc chỉ là diễn ý','start');
/* bước 2 */
n+=hop(14,142,250,44,VANG,'2. Câu chỉ kể Jung viết gì, hay|khẳng định về con người, đời sống?');
n+=mt(264,164,298,164,id)+nhan(281,159,'Chỉ kể');
n+=hop(300,142,128,44,LUC,'Lớp 1: kiểm bằng|tác phẩm gốc, nói|“Jung cho rằng…”',{s:10});
n+=mt(139,186,139,202,id)+nhan(145,198,'Khẳng định','start');
/* bước 3 */
n+=hop(14,204,250,44,VANG,'3. Thuộc khái niệm nào? Tra màu|của khái niệm đó ở bảng đầu bài');
n+=mt(264,232,288,232,id);
n+=hop(290,190,140,19,LUC,'Xanh: đã đo, lặp lại',{s:9});
n+=hop(290,212,140,19,VANG,'Vàng: có dữ liệu, còn yếu',{s:9});
n+=hop(290,234,140,19,DO,'Đỏ: chưa hoặc khó kiểm',{s:9});
n+=hop(290,256,140,19,TIM,'Tím: dữ liệu không ủng hộ',{s:9});
n+=mt(139,248,139,288,id)+nhan(145,272,'Rồi hỏi tiếp','start');
/* bước 4 */
n+=hop(14,290,250,56,VANG,'4. Câu có nói nhân quả, chẩn đoán|hoặc hứa “chữa khỏi” không?');
n+=mt(264,318,298,318,id)+nhan(281,313,'Có');
n+=hop(300,290,128,56,DO,'Cần nhóm so sánh và|công cụ chuẩn hoá;|thiếu thì là chưa|kiểm chứng',{s:10});
n+=mt(139,346,139,358,id)+nhan(145,355,'Không','start');
/* bước 5 */
n+=hop(14,360,250,44,VANG,'5. Có dính tới sức khoẻ, tiền,|tuyển người hay chọn bạn đời?');
n+=mt(264,382,298,382,id)+nhan(281,377,'Có');
n+=hop(300,360,128,44,CAM,'Hỏi giấy phép, hỏi|bác sĩ; không quyết|chỉ theo câu này',{s:10});
n+=mt(139,404,139,420,id);
/* kết luận */
n+=hop(10,422,136,48,LUC,'Có nguồn gốc|và có bằng chứng',{s:10.5,b:1});
n+=hop(152,422,136,48,VANG,'Đúng là Jung viết,|nhưng chưa kiểm|chứng',{s:10.5,b:1});
n+=hop(294,422,136,48,DO,'Chưa xác minh:|không gán cho Jung',{s:10.5,b:1});
n+=ch(220,490,'Sơ đồ do web vẽ để tóm tắt các bước trong bài,|không phải hình của nguồn.',{s:10,a:'middle',c:'#555',i:1});
return svg(id,515,'Sơ đồ năm bước kiểm một câu “theo Jung” trên mạng và ba mức kết luận',n)}

/* 2. Bảng tự đánh giá: dùng Jung như công cụ suy ngẫm hay như khẳng định khoa học */
function jg9tudanhgia(){var n=ch(220,22,'Tự đánh giá: tôi đang dùng Jung thế nào?',{s:13,a:'middle',b:1});
n+=ch(220,40,'Đánh dấu vào ô vuông trước câu bạn từng nói hoặc từng tin.',{s:10,a:'middle',c:'#555'});
var cot=[64,146,146,74],x0=6,y0=50,hh=34,rh=56,xx,i,j;
var td=['Chủ đề','Công cụ suy ngẫm|(an toàn hơn)','Khẳng định khoa học|(cần bằng chứng)','Bằng chứng|hiện có'],mau=[XANH,LUC,DO,XANH];
xx=x0;for(i=0;i<4;i++){n+=hop(xx,y0,cot[i],hh,mau[i],td[i],{s:9.5,b:1});xx+=cot[i]}
var hang=[
['Bóng tối,|mặt nạ','Tôi tự hỏi vì sao người|này làm mình khó chịu|đến vậy.','Ai làm tôi khó chịu|chắc chắn là bóng tối|của chính tôi.','Phóng chiếu:|ủng hộ một|phần (jg4)'],
['MBTI,|kiểu','Tôi đọc mô tả kiểu của|mình để nghĩ về sở|thích làm việc.','Tôi chỉ hẹn hò hoặc|chỉ tuyển người có|chữ E.','Kiểu tách|biệt: không|được ủng hộ'],
['Giấc mơ','Tôi đặt giấc mơ cạnh|nhật ký ngày để tìm|mối lo có thật.','Mơ rụng răng là điềm|báo người thân gặp|chuyện.','Thông điệp|biểu tượng:|chưa kiểm'],
['Đồng|hiện','Trùng hợp này có ý|nghĩa riêng với tôi.','Thấy 11:11 là vũ trụ|bảo tôi nên quyết định.','Ý nghĩa:|ngoài khoa|học (jg6)'],
['Cổ mẫu','Tôi phân tích nhân vật|phim theo “người hùng”.','Ai sinh ra cũng mang|sẵn hình ảnh này; cổ|mẫu giúp bán chạy.','Bẩm sinh:|chưa có nền|vững (jg3)'],
['Chữa|lành,|trị liệu','Tôi viết 15–20 phút về|cảm xúc, dừng khi quá|tải.','Khoá 6 buổi theo Jung|sẽ chữa khỏi trầm cảm|của tôi.','Chưa có thử|nghiệm ngẫu|nhiên (jg8)']];
var nen=['#f7fbff','#f6fbf6','#fff6f5','#f7fbff'];
for(j=0;j<hang.length;j++){xx=x0;var yy=y0+hh+j*rh;
for(i=0;i<4;i++){var t=hang[j][i],k=t.split('|').length;
n+='<rect x="'+xx+'" y="'+yy+'" width="'+cot[i]+'" height="'+rh+'" fill="'+nen[i]+'" stroke="'+VIEN+'" stroke-width="0.8"/>';
if(i===1||i===2){n+='<rect x="'+(xx+5)+'" y="'+(yy+8)+'" width="10" height="10" rx="2" fill="#fff" stroke="'+VIEN+'" stroke-width="1"/>';
n+=ch(xx+20,yy+rh/2-(k-1)*5.75+3.2,t,{s:9,lh:11.5})}
else n+=ch(xx+cot[i]/2,yy+rh/2-(k-1)*5.75+3.2,t,{s:9,lh:11.5,a:'middle',b:(i===0)})
xx+=cot[i]}}
var yb=y0+hh+hang.length*rh;
n+=ch(220,yb+18,'Mỗi dấu ở cột đỏ là một câu cần đổi thành “Jung cho rằng…”|hoặc cần tìm bằng chứng trước khi tin và hành động.',{s:10,a:'middle',c:DOD,b:1});
n+=ch(220,yb+52,'Bảng do web soạn từ các bài jg2–jg8; cách chấm này|không có trong nguồn nào.',{s:10,a:'middle',c:'#555',i:1});
return svg('d9b',yb+78,'Bảng tự đánh giá sáu cặp câu: dùng Jung như công cụ suy ngẫm hay như khẳng định khoa học',n)}

window.HINH_JG_D={kiem:jg9kiem(),tudanhgia:jg9tudanhgia()};
})();
