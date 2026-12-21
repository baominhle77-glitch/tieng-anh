/* Hình SVG cho bài hm8–hm9 (chuyên đề Hỗn mang và chaos magic) — người viết a, 22/12/2026. Chạy được trên Safari iOS 16: chỉ dùng rect, line, polygon, polyline, text, tspan. */
(function(){
var VIEN='#33475b',XANH='#e3effa',VANG='#fff4d6',DO='#fde3e1',LUC='#e4f4e4',TIM='#efe4f7',XAM='#f2f2f2',DOD='#b3261e',XD='#2f6fb0',LD='#2e7d32';
function svg(id,h,tieude,n){return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 '+h+'" width="100%" font-family="sans-serif" style="max-width:640px;display:block;margin:8px auto;background:#fff;border:1px solid #ddd;border-radius:10px"><title>'+tieude+'</title><defs><marker id="'+id+'" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><polygon points="0,0 10,5 0,10" fill="'+VIEN+'"/></marker><marker id="'+id+'d" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><polygon points="0,0 10,5 0,10" fill="'+DOD+'"/></marker></defs>'+n+'</svg>'}
function ch(x,y,t,o){o=o||{};var s=o.s||11,lh=o.lh||Math.round(s*1.3),p=t.split('|'),r='<text x="'+x+'" y="'+y+'" font-size="'+s+'" fill="'+(o.c||'#222')+'"'+(o.a?' text-anchor="'+o.a+'"':'')+(o.b?' font-weight="bold"':'')+(o.i?' font-style="italic"':'')+'>';
for(var i=0;i<p.length;i++){var d=p[i],dd='';if(d.charAt(0)==='!'){d=d.slice(1);dd=' fill="'+DOD+'" font-weight="bold"'}r+='<tspan x="'+x+'" dy="'+(i?lh:0)+'"'+dd+'>'+d+'</tspan>'}return r+'</text>'}
function hop(x,y,w,h,f,t,o){o=o||{};var r='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="6" fill="'+f+'" stroke="'+(o.v||VIEN)+'" stroke-width="1.2"'+(o.dash?' stroke-dasharray="4 3"':'')+'/>';
var n=t.split('|').length,s=o.s||11,lh=Math.round(s*1.3),ty=y+h/2-(n-1)*lh/2+s*0.36;return r+ch(o.a==='start'?x+8:x+w/2,ty,t,{s:s,a:o.a||'middle',b:o.b,c:o.c})}
function mt(x1,y1,x2,y2,id,o){o=o||{};return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+(o.do?DOD:VIEN)+'" stroke-width="1.4"'+(o.dash?' stroke-dasharray="5 4"':'')+' marker-end="url(#'+id+(o.do?'d':'')+')"/>'}
function so(x,y,k,c){return '<rect x="'+(x-9)+'" y="'+(y-9)+'" width="18" height="18" rx="9" fill="'+(c||DOD)+'"/>'+ch(x,y+4,String(k),{s:10,a:'middle',b:1,c:'#fff'})}
function chuthich(y,t){return ch(220,y,t,{s:9,a:'middle',c:'#555',i:1})}
function bang(x,y,cot,tieude,hang,o){o=o||{};var r='',hh=o.hh||32,rh=o.rh||34,xx,i,j;
xx=x;for(i=0;i<cot.length;i++){r+=hop(xx,y,cot[i],hh,XANH,tieude[i],{s:9.2,b:1});xx+=cot[i]}
for(j=0;j<hang.length;j++){xx=x;var yy=y+hh+j*rh;for(i=0;i<cot.length;i++){var f=(hang[j].mau&&hang[j].mau[i])||'#fff';r+='<rect x="'+xx+'" y="'+yy+'" width="'+cot[i]+'" height="'+rh+'" fill="'+f+'" stroke="'+VIEN+'" stroke-width="0.8"/>';var t=hang[j][i]||'',n=t.split('|').length;if(t)r+=ch(xx+cot[i]/2,yy+rh/2-(n-1)*6+3.5,t,{s:8.6,a:'middle',lh:12});xx+=cot[i]}}
return r}
/* nét chữ: mỗi chữ là danh sách đường gấp khúc trên lưới 100x100 */
function dot(x,y,c){return '<rect x="'+(x-3.5)+'" y="'+(y-3.5)+'" width="7" height="7" rx="3.5" fill="'+(c||VIEN)+'"/>'}
function vong(cx,cy,r,c){var p=[];for(var i=0;i<=36;i++){var a=i*Math.PI/18;p.push((cx+r*Math.cos(a)).toFixed(1)+','+(cy+r*Math.sin(a)).toFixed(1))}return '<polyline points="'+p.join(' ')+'" fill="none" stroke="'+(c||XD)+'" stroke-width="1"/>'}
function ln(x1,y1,x2,y2,c,w,da){return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+(c||VIEN)+'" stroke-width="'+(w||1)+'"'+(da?' stroke-dasharray="'+da+'"':'')+'/>'}

/* ===== hm8 ===== */
function hm8tin(){var id='hmc81',n=ch(220,22,'Thử “niềm tin ngẫu nhiên” chỉ trên giấy: 6 bước',{s:12.5,a:'middle',b:1});
n+=so(26,54,1);n+=hop(40,34,386,40,DO,'Luật trước khi bắt đầu: chỉ đổi góc nhìn khi viết nhật ký. KHÔNG|đổi quyết định về sức khoẻ, thuốc, tiền, học hành, quan hệ.',{s:9.2,c:DOD,b:1});
var mat=[['1','Đa thần'],['2','Độc thần'],['3','Vô thần'],['4','Hư vô'],['5','Hỗn mang|giáo'],['6','Mê tín']];
n+=ch(220,94,'Xúc xắc chọn “cặp kính” (sáu niềm tin trong Liber Null, theo Otto tr. 770)',{s:9.6,a:'middle',b:1});
for(var i=0;i<6;i++){var x=16+i*69;n+=hop(x,102,64,44,XANH,'Mặt '+mat[i][0]+'|'+mat[i][1],{s:i===4?8.6:9.2})}
var b=[['Ghi 1 sự việc nhỏ trong ngày bằng một câu trung tính',XAM],['Tung xúc xắc, viết 3 câu giải thích theo góc nhìn đó',XANH],['Chấm ích lợi 1–5: bình tĩnh hơn? thấy việc nên làm rõ hơn?',VANG],['Cuối tuần: đánh dấu chỗ chỉ nhớ chi tiết hợp “kính” (thiên lệch xác nhận)',LUC],['Tháo kính: viết “điều đổi là cách tôi kể, sự việc vẫn vậy”',LUC]];
for(var j=0;j<b.length;j++){var y=156+j*44;n+=so(28,y+18,j+2);n+=hop(44,y,382,36,b[j][1],b[j][0],{s:9.6,a:'start'});if(j<b.length-1)n+=mt(235,y+36,235,y+44,id)}
n+=chuthich(388,'Bước 1 là đặt luật an toàn. Bài tập do web chuyển thể;|Carroll 2020 cho phép chọn bằng xúc xắc.');
n+=chuthich(412,'Thấy bất an kéo dài thì dừng và nói chuyện với người tin cậy.');
return svg(id,424,'Sáu bước thử niềm tin ngẫu nhiên trên giấy với luật an toàn',n)}

function hm8luoi(){var id='hmc82',n=ch(220,22,'12 chấm, ba “lưới”, ba kiểu trật tự (Principia Discordia 1970)',{s:11.5,a:'middle',b:1});
var D=[[18,20],[40,12],[66,26],[90,14],[24,52],[52,46],[80,58],[100,40],[14,88],[46,80],[72,96],[96,84]];
var T=['Lưới ô vuông','Lưới vòng tròn','Lưới đường chéo'],C=[XD,LD,'#8a4fb3'];
for(var k=0;k<3;k++){var ox=14+k*142,oy=40;n+='<rect x="'+ox+'" y="'+oy+'" width="128" height="128" rx="4" fill="#fff" stroke="'+VIEN+'" stroke-width="1"/>';
if(k===0){for(var g=1;g<4;g++){n+=ln(ox+g*32,oy,ox+g*32,oy+128,C[0],0.9);n+=ln(ox,oy+g*32,ox+128,oy+g*32,C[0],0.9)}}
if(k===1){for(var r=1;r<=3;r++)n+=vong(ox+64,oy+64,r*20,C[1])}
if(k===2){for(var g2=-2;g2<=2;g2++){n+=ln(ox+Math.max(0,g2*40),oy+Math.max(0,-g2*40),ox+128-Math.max(0,-g2*40),oy+128-Math.max(0,g2*40),C[2],0.9)}}
for(var i=0;i<D.length;i++)n+=dot(ox+8+D[i][0],oy+8+D[i][1]);
n+=ch(ox+64,oy+146,T[k],{s:10,a:'middle',b:1,c:C[k]})}
n+=hop(14,200,412,44,XANH,'«We look at the world through windows on which have been drawn grids (concepts).»|«The ORDER is in the GRID.» — trật tự nằm ở cái lưới, không ở các chấm.',{s:9.4});
n+=hop(14,252,412,44,LUC,'«Some grids can be more useful than others, some more beautiful than others,»|«but none can be more True than any other.» → chọn lưới theo ích lợi.',{s:9.4});
n+=hop(14,304,412,40,DO,'Giới hạn: đổi lưới không làm chấm di chuyển. Kết quả xét nghiệm,|số dư tài khoản, điểm thi vẫn là chính nó dù nhìn qua lưới nào.',{s:9.4,c:DOD});
n+=chuthich(360,'Hình do web vẽ minh hoạ; câu trích từ bản quét ấn bản thứ 4 (1970), sách tự cho in lại tự do.');
return svg(id,372,'Mười hai chấm nhìn qua ba lưới khác nhau, minh hoạ ý trật tự nằm ở lưới',n)}

function hm8cat(){var id='hmc83',n=ch(220,22,'Cắt ghép chữ (cut-up): 4 bước và điều cần để ý',{s:12.5,a:'middle',b:1});
n+=hop(14,36,412,40,XAM,'Đoạn gốc (ví dụ do web soạn): “Thành phố mở thêm tuyến xe buýt mới |vào sáng thứ Hai. Người dân có thể mua vé tháng tại nhà ga.”',{s:9.4,a:'start'});
n+=mt(220,76,220,90,id);
var m=['Thành phố mở','thêm tuyến','xe buýt mới','vào sáng thứ Hai','Người dân','có thể mua','vé tháng','tại nhà ga'];
for(var i=0;i<8;i++){var x=14+(i%4)*104,y=92+Math.floor(i/4)*30;n+=hop(x,y,98,24,VANG,m[i],{s:9.4})}
n+=ch(220,166,'Bước 2: cắt mỗi dòng thành mẩu 2–4 chữ. Bước 3: bỏ hộp, lắc, rút lần lượt.',{s:9.4,a:'middle'});
n+=mt(220,172,220,186,id);
var g=['vé tháng','thêm tuyến','vào sáng thứ Hai','Người dân','tại nhà ga'];
var xx=14;for(var j=0;j<g.length;j++){var w=g[j].length*5.1+12;n+=hop(xx,188,w,24,LUC,g[j],{s:9.2});xx+=w+4}
n+=hop(14,222,412,40,XANH,'Bước 4: đọc câu mới, ghi câu nào “nghe có ý”. Não tự gán nghĩa cho chuỗi|ngẫu nhiên: đó là thấy mẫu hình ảo (van Prooijen và cộng sự 2018).',{s:9.4,a:'start'});
n+=hop(14,270,200,56,LUC,'Dùng được: ý tưởng viết,|câu hỏi để suy nghĩ,|phá lối nghĩ quen.',{s:9.4});
n+=hop(226,270,200,56,DO,'Đừng: coi câu ghép là|lời tiên tri hay lời nhắn|từ thế giới khác.',{s:9.4,c:DOD});
n+=chuthich(342,'Woodman 2003: cắt ghép là xếp lại ngôn ngữ tuỳ ý;|NPR 2020: P-Orridge dùng kỹ thuật cắt dán của Burroughs.');
return svg(id,366,'Bốn bước cắt ghép chữ từ một đoạn văn và cách dùng đúng',n)}

function hm8buom(){var id='hmc84',n=ch(220,22,'Tự tính độ nhạy: x mới = 4 × x × (1 − x), xuất phát 0,2 và 0,2001',{s:11.5,a:'middle',b:1});
var A=[0.2,0.64,0.9216,0.289,0.8219,0.5854,0.9708,0.1133,0.402,0.9616,0.1478,0.5039,0.9999,0.0002,0.001],B=[0.2001,0.6402,0.9213,0.2899,0.8235,0.5815,0.9734,0.1034,0.3708,0.9332,0.2492,0.7484,0.7533,0.7434,0.763];
var x0=48,y0=236,W=370,H=180;function px(i){return (x0+i*W/14).toFixed(1)}function py(v){return (y0-v*H).toFixed(1)}
n+=ln(x0,y0,x0+W,y0,VIEN,1.2)+ln(x0,y0,x0,y0-H,VIEN,1.2);
for(var t=0;t<=14;t+=2){n+=ln(px(t),y0,px(t),y0+4,VIEN,1);n+=ch(px(t),y0+16,String(t),{s:9,a:'middle'})}
var yl=[[0,'0'],[0.5,'0,5'],[1,'1']];for(var u=0;u<3;u++){n+=ln(x0-4,py(yl[u][0]),x0,py(yl[u][0]),VIEN,1);n+=ch(x0-7,Number(py(yl[u][0]))+3,yl[u][1],{s:9,a:'end'});if(u>0)n+=ln(x0,py(yl[u][0]),x0+W,py(yl[u][0]),'#ddd',0.8)}
n+=ch(x0+W/2,y0+30,'Lượt lặp',{s:9.6,a:'middle',b:1});
var pa=[],pb=[];for(var i=0;i<15;i++){pa.push(px(i)+','+py(A[i]));pb.push(px(i)+','+py(B[i]))}
n+='<polyline points="'+pa.join(' ')+'" fill="none" stroke="'+XD+'" stroke-width="2"/>';
n+='<polyline points="'+pb.join(' ')+'" fill="none" stroke="'+DOD+'" stroke-width="2" stroke-dasharray="5 3"/>';
n+=ln(60,44,80,44,XD,2)+ch(84,48,'A: bắt đầu 0,2',{s:9.4,c:XD,b:1});
n+=ln(186,44,206,44,DOD,2,'5 3')+ch(210,48,'B: bắt đầu 0,2001',{s:9.4,c:DOD,b:1});
n+=hop(14,282,136,52,XANH,'Lượt 0–6: hai đường|gần như trùng|(chênh dưới 0,004)',{s:9.2});
n+=hop(152,282,136,52,VANG,'Lượt 10: 0,1478|và 0,2492|(chênh khoảng 0,1)',{s:9.2});
n+=hop(290,282,136,52,DO,'Lượt 13: 0,0002|và 0,7434|(chênh khoảng 0,74)',{s:9.2,c:DOD});
n+=hop(14,342,412,40,LUC,'Kết luận: thay đổi nhỏ làm kết quả khác lớn, nhưng không biết trước khác|theo hướng nào → không thể dùng “hiệu ứng cánh bướm” để lái kết quả.',{s:9.4});
n+=chuthich(398,'Số do web tính, làm tròn 4 chữ số. Ví dụ toán học minh hoạ,|không phải mô hình thời tiết của Lorenz.');
return svg(id,420,'Biểu đồ hai chuỗi số xuất phát chênh 0,0001 tách xa nhau sau khoảng 10 lượt',n)}

/* ===== hm9 ===== */
function hm9ench(){var id='hmc91',n=ch(220,22,'Enchantment an toàn: hai đường song song, một sổ đối chiếu',{s:11.5,a:'middle',b:1});
n+=hop(14,32,412,32,XAM,'Bước 1: viết 3 mong muốn nhỏ, đo được, chỉ về bản thân|(không về người khác, không về bệnh tật)',{s:9.2});
n+=mt(110,64,110,78,id)+mt(330,64,330,78,id);
var L=[['Bước 2: vẽ mỗi mong|muốn thành sigil (bài hm4)',VANG],['Bước 4: nhìn sigil 1–2 phút,|thở bình thường, rồi cất',VANG],['Vai trò: nghi thức nhắc nhớ.|Tách riêng: không có bằng chứng',DO]];
var R=[['Bước 3: kế hoạch “nếu – thì”|“Nếu 21 giờ ăn xong, thì đọc 10 trang”',LUC],['Hằng ngày: đánh dấu|đã làm bước kế hoạch chưa',LUC],['Vai trò: phần có bằng chứng.|94 nghiên cứu, d = 0,65',LUC]];
for(var i=0;i<3;i++){var y=80+i*62;n+=hop(14,y,192,50,L[i][1],L[i][0],{s:9.4,c:i===2?DOD:'#222'});n+=hop(234,y,192,50,R[i][1],R[i][0],{s:9.4});if(i<2){n+=mt(110,y+50,110,y+62,id);n+=mt(330,y+50,330,y+62,id)}}
n+=mt(110,254,200,270,id)+mt(330,254,240,270,id);
n+=hop(60,272,320,52,XANH,'Bước 5–6: bản ghi kín (Carroll dặn) → mở sau 4 tuần.|Mục đạt thường là mục làm đủ kế hoạch: không thể|ghi công riêng cho sigil (ảo giác kiểm soát).',{s:9.4});
n+=hop(14,334,412,36,DO,'Không thở dồn, không nhịn ăn, không thức khuya “để tăng gnosis”;|không làm phép nhắm vào người khác.',{s:9,c:DOD});
n+=chuthich(386,'Sơ đồ do web vẽ: lời dặn Carroll 2020 + Gollwitzer 1999|+ Parks-Stamm và Gollwitzer 2009.');
return svg(id,408,'Hai đường sigil và kế hoạch nếu thì hội tụ vào sổ đối chiếu sau bốn tuần',n)}

function hm9boi(){var id='hmc92',n=ch(220,22,'Phép thử mù cho một lời bói: có hơn mức đoán không?',{s:12.5,a:'middle',b:1});
var P=['Người 1','Người 2','Người 3'];
for(var i=0;i<3;i++){var x=24+i*140;n+=hop(x,38,112,40,XANH,P[i]+'|hỏi 1 câu trong 7 ngày',{s:9.2})}
n+=mt(220,78,220,92,id);
n+=hop(80,94,280,40,VANG,'Người “đọc” rút bài cho từng câu, viết 3 lời đọc|lên 3 tờ giấy KHÔNG ghi tên, rồi xáo lẫn',{s:9.4});
n+=mt(220,134,220,148,id);
for(var j=0;j<3;j++){var x2=60+j*120;n+='<rect x="'+x2+'" y="150" width="80" height="50" rx="4" fill="#fff" stroke="'+VIEN+'" stroke-width="1"/>';n+=ch(x2+40,170,'Tờ '+'ABC'.charAt(j),{s:10,a:'middle',b:1});n+=ch(x2+40,186,'lời đọc ?',{s:9,a:'middle',c:'#555'})}
n+=mt(220,200,220,214,id);
n+=hop(14,216,200,58,LUC,'Mỗi người đọc cả 3 tờ và|chọn tờ nghĩ là của mình.|Lặp nhiều vòng, đếm số lần đúng.',{s:9.2});
n+=hop(226,216,200,58,VANG,'Đoán bừa: đúng khoảng 1/3.|Không hơn 1/3 → cảm giác “trúng”|là hiệu ứng Barnum.',{s:9.2});
n+=hop(14,284,412,40,XANH,'Thêm: đổi mỗi lời đọc thành câu có/không, ghi trước, đối chiếu sau 7 ngày,|so với dự báo thông thường (ví dụ dự báo thời tiết).',{s:9.4});
n+=hop(14,332,412,40,DO,'Không dùng bói cho sức khoẻ, tiền, pháp lý, quan hệ quan trọng; không trả tiền|cho ai “bảo đảm kết quả”. Hỏi bói cho mọi chuyện là dấu hiệu lệ thuộc.',{s:9.2,c:DOD});
n+=chuthich(388,'Sơ đồ do web vẽ theo cách kiểm so sánh mù ở bài at7|(Forer 1949; tổng quan chiêm tinh 2003).');
return svg(id,410,'Phép thử mù ba người ba tờ lời đọc để kiểm hiệu ứng Barnum',n)}

function hm9vai(){var id='hmc93',n=ch(220,22,'Nhập vai có khung: vào vai – làm việc – thoát vai',{s:12.5,a:'middle',b:1});
var b=[['1. Kiểm|điều kiện','Không tập nếu từng phân ly,|loạn thần, đang dùng chất',XAM],['2. Vào vai','Đội mũ hay khoác áo riêng,|hẹn giờ 15 phút',XANH],['3. Làm việc|trong vai','Một việc cụ thể; tự hỏi|“[Nhân vật] có đang cố không?”',VANG],['4. Thoát vai','Cởi đồ, nói to tên thật|và ngày, uống nước, ghi 3 dòng',LUC]];
for(var i=0;i<4;i++){var y=38+i*66;n+=hop(14,y,100,54,b[i][2],b[i][0],{s:9.6,b:1});n+=hop(122,y,170,54,b[i][2],b[i][1],{s:9.2});if(i<3)n+=mt(64,y+54,64,y+66,id)}
n+=hop(304,38,122,252,DO,'DỪNG NGAY nếu:|thế giới thấy|không thật;|thấy mình không|phải mình;|mất thời gian|không nhớ;|nghe “nhân vật”|nói khi không tập;|lo âu kéo dài.|→ nói với người|tin cậy, đi khám',{s:9,c:DOD});
n+=hop(14,302,412,40,XANH,'Carroll 2020: đổi nhiều kiểu vai trong tuần để giảm ám ảnh, và «Above all,|do not omit a proper banishing ritual afterwards.» (luôn có nghi thức thoát vai)',{s:9.2});
n+=hop(14,350,412,40,LUC,'Evocation dạng lời nhắc: vẽ một hình nhân vật nhỏ dán ở bàn học kèm một câu|(“cất điện thoại khi học”) — lời nhắc được nhân cách hoá; chi tiết ở bài hm10.',{s:9.2});
n+=chuthich(406,'Sơ đồ do web vẽ: Carroll 2020; hiệu ứng Batman (180 trẻ, BPS 2017);|dấu hiệu phân ly theo NHS 2023.');
return svg(id,430,'Bốn bước nhập vai có khung và các dấu hiệu phải dừng',n)}

function hm9sang(){var id='hmc94',n=ch(220,22,'Illumination: từ điều mơ hồ tới một cải thiện đo được',{s:12.5,a:'middle',b:1});
var b=[['Mơ hồ','“Tôi muốn khôn ngoan hơn”',DO],['Cụ thể','“Tôi muốn biết lập ngân sách gia đình”',VANG],['Khiêm tốn, cần thiết','“Lập bảng chi tiêu 4 tuần liền”',LUC],['Trở ngại (WOOP)','Trở ngại: lười ghi buổi tối →|nếu ăn tối xong thì ghi 5 phút',LUC],['Thẻ “đèn” (Lamp)','Một tấm thẻ ghi mục tiêu và con số,|đặt nơi nhìn thấy mỗi ngày',XANH],['Đo hằng tuần','Số ngày đã ghi: tuần 1: 4/7, tuần 2: 6/7…',XANH],['Sửa sau 6 tuần','Giữ, nâng hay đổi mục tiêu',XANH]];
for(var i=0;i<b.length;i++){var y=36+i*46,x=14+i*10;n+=hop(x,y,132,38,b[i][2],b[i][0],{s:9.4,b:1,c:i===0?DOD:'#222'});n+=hop(x+138,y,274-i*10,38,b[i][2],b[i][1],{s:9});if(i<b.length-1)n+=mt(x+40,y+38,x+50,y+46,id)}
n+=hop(14,362,412,40,VANG,'Carroll: «Seek modest and necessary improvements rather than grandiose ones.»|và «No \'true will\' survives contact with reality.» → mục tiêu là dụng cụ, sửa được.',{s:9.2});
n+=chuthich(418,'Sơ đồ do web vẽ: Carroll 2020, 2025; Locke và Latham 2002;|Oettingen 2002; Wang và cộng sự 2021.');
return svg(id,440,'Bảy bậc đổi một mong muốn mơ hồ thành cải thiện cụ thể có đo',n)}

window.HINH_HM_C={hm8tin:hm8tin(),hm8luoi:hm8luoi(),hm8cat:hm8cat(),hm8buom:hm8buom(),hm9ench:hm9ench(),hm9boi:hm9boi(),hm9vai:hm9vai(),hm9sang:hm9sang()};
})();
