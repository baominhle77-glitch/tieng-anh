/* Hình SVG cho bài hm10–hm11 (chuyên đề Hỗn mang và chaos magic) — người viết b, 22/12/2026. Chạy được trên Safari iOS 16: chỉ dùng rect, line, polygon, text, tspan; không light-dark, không foreignObject. Hàm vẽ chép từ hinh-hm-a.js. */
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
/* ===== hm10 ===== */
function hm10pho(){var id='hdx1',n=ch(220,22,'Bốn “thực thể do người tạo”: ai tạo, nguồn nào',{s:12,a:'middle',b:1});
n+=bang(5,34,[78,110,128,114],['Khái niệm','Ai tạo, quy mô','Nguồn đã đọc','Cách hiểu tâm lý'],[
['Sigil','Một người,|một ý muốn','Spare 1913 (bài hm4)','Ý định được|ghi thành hình'],
['Servitor','Một người,|một việc có hạn','Hine 1988 (bảy bước);|Carroll qua Otto','Một “phức cảm|ham muốn” được đặt tên'],
['Egregore','Một nhóm người|(nghĩa hiện nay)','Gốc chữ: sách Hênóc,|Lévi 1898; nghĩa nhóm:|Sánchez Pérez 2025','Niềm tin và chú ý|chung của cả nhóm'],
['Godform','Truyền thống có sẵn|(thần Ai Cập…)','Golden Dawn và|Crowley, Equinox 1909','Tập hình dung|và nhập vai'],
],{rh:44});
n+=hop(5,246,430,46,XAM,'Không nguồn nào trong bảng đo được thực thể “tồn tại” bên ngoài tâm trí. Crowley 1909 tự viết:|không có phép thử đơn giản, chắc chắn nào cho việc tập godform thành công.',{s:8.8,a:'start'});
n+=chuthich(310,'Bảng do web soạn từ các nguồn ghi trong bài hm10.');
return svg(id,322,'Bảng bốn khái niệm sigil servitor egregore godform, ai tạo, nguồn đã đọc và cách hiểu tâm lý',n)}

function hm10bay(){var id='hdx2',n=ch(220,22,'Bảy đề mục thiết kế servitor của Hine (1988), ví dụ đã điền',{s:11.5,a:'middle',b:1});
var r=[['1','Ý định chung','Sức khoẻ hằng ngày.'],['2','Ý định cụ thể','Nhắc tôi uống một cốc nước mỗi khi|ngồi vào bàn làm việc.'],['3','Biểu tượng','Một giọt nước màu xanh.'],['4','Thời hạn','14 ngày, rồi kết thúc.'],['5','Tên','“Giọt” (lấy từ việc nó làm).'],['6','Vật làm điểm tựa','Một tấm thẻ dán cạnh màn hình.'],['7','Hình dạng','Quả cầu nhỏ, không mặt người.']];
for(var i=0;i<r.length;i++){var y=34+i*36;n+=so(22,y+16,r[i][0],XD);n+=hop(38,y,110,32,XANH,r[i][1],{s:9,b:1});n+=hop(152,y,283,32,'#fff',r[i][2],{s:8.8,a:'start'})}
n+=hop(5,292,212,44,LUC,'“Cho ăn”: mỗi lần dùng là một lần|nhắc lại (Hine). Ở đây: mỗi lần uống|thì đánh một dấu vào nhật ký.',{s:8.4,a:'start'});
n+=hop(223,292,212,44,DO,'Kết thúc: Hine dặn người tạo phải|“tháo rời” servitor khi xong việc.|Ở đây: ngày 14 gỡ thẻ, ghi tổng kết.',{s:8.4,a:'start'});
n+=chuthich(354,'Đề mục và câu “cho ăn”, “tháo rời” theo Hine 1988;|nội dung từng ô là ví dụ do web soạn.');
return svg(id,378,'Bảy bước thiết kế servitor theo Hine 1988 với ví dụ nhắc uống nước, cách cho ăn và kết thúc',n)}

function hm10god(){var id='hdx3',n=ch(220,22,'Tập godform theo Liber O (1909), bản an toàn để tập hình dung',{s:11.5,a:'middle',b:1});
var r=[['Học hình thần','Xem tượng, tranh thần trong bảo tàng|hoặc sách (Liber O, tr. 17).',XANH],['Tự vẽ lại','Vẽ theo mẫu, rồi vẽ theo trí nhớ|(Liber O, tr. 17).',XANH],['Ngồi theo tư thế','Ngồi thẳng, tư thế của thần (hoặc ghế|thường), thở bình thường.',VANG],['Hình dung trùng thân','Tưởng tượng hình thần trùng với thân|mình hoặc bao quanh mình (tr. 17).',VANG],['Thoát vai, ghi chép','Mở mắt, gọi tên mình, nhìn 5 vật quanh|phòng; ghi độ rõ của hình (1–5).',LUC]];
for(var i=0;i<r.length;i++){var y=34+i*46;n+=so(18,y+19,i+1,XD);n+=hop(34,y,118,38,r[i][2],r[i][0],{s:9,b:1});n+=hop(156,y,279,38,'#fff',r[i][1],{s:8.6,a:'start'});if(i<4)n+=mt(18,y+30,18,y+44,id)}
n+=hop(5,268,430,46,DO,'KHÔNG tập: “rung tên thần” đến mức kiệt sức, vã mồ hôi, khó đứng vững (Liber O, tr. 18 coi đó|là dấu hiệu đúng). Thở dồn mạnh có thể gây cơn co giật ở người có bệnh động kinh (bài hm3).',{s:8.4,a:'start',c:'#5a1410'});
n+=chuthich(330,'Bước 1, 2, 4 theo Liber O; bước 3 và 5 là phần an toàn do web thêm.|Crowley viết không có phép thử chắc chắn cho thành công, nên chỉ ghi|độ rõ của hình dung, không ghi “đã nhập thần”.');
return svg(id,368,'Năm bước tập godform an toàn theo Liber O 1909 và điều không nên tập',n)}

function hm10ranh(){var id='hdx4',n=ch(220,22,'Khi nào ngừng tập và đi khám',{s:12.5,a:'middle',b:1});
n+=hop(120,34,200,34,XANH,'Bạn nghe/thấy một “giọng”, một|“hình” mà không cố ý gọi ra?',{s:9,b:1});
n+=mt(220,68,220,84,id);
n+=hop(10,86,420,48,DO,'Giọng bảo hại mình hoặc người khác; ảo giác nặng lên nhanh; lú lẫn đột ngột;|nói không còn mạch lạc → gọi cấp cứu ngay (ở Việt Nam: 115), không tự lái xe.|(NHS liệt kê các dấu hiệu này cho cấp cứu.)',{s:8.6,a:'start',c:'#5a1410'});
n+=mt(220,134,220,150,id);
n+=hop(10,152,420,48,VANG,'Không tắt được khi muốn; gây sợ hãi, mất ngủ; ảnh hưởng học hành, công việc, quan hệ;|xuất hiện cả khi không tập → ngừng tập, đi khám bác sĩ. NHS: có ảo giác thì nên|đi khám; Mental Health Foundation: bác sĩ thường kiểm tra nguyên nhân thể chất trước.',{s:8.6,a:'start'});
n+=mt(220,200,220,216,id);
n+=hop(10,218,420,48,LUC,'Chỉ xuất hiện khi cố ý tưởng tượng, tắt được ngay, không khó chịu → vẫn ghi nhật ký,|đặt thời hạn và ngày kết thúc. Khoảng 1/10 người từng nghe giọng nói ở một lúc nào đó|và không phải ai cũng có bệnh (Mental Health Foundation).',{s:8.6,a:'start'});
n+=hop(10,276,420,36,XAM,'Không tự tập nếu đã có chẩn đoán loạn thần, rối loạn phân ly, động kinh, hoặc đang dùng|chất gây ảo giác; khi đó hỏi bác sĩ điều trị trước.',{s:8.6,a:'start'});
n+=chuthich(330,'Dấu hiệu theo NHS (2025) và Mental Health Foundation (2021);|115 là số cấp cứu ở Việt Nam.');
return svg(id,354,'Sơ đồ ba mức: khi nào gọi cấp cứu, khi nào đi khám, khi nào có thể tiếp tục ghi nhật ký',n)}

/* ===== hm11 ===== */
function hm11mmm(){var id='hdx5',n=ch(220,22,'Liber MMM: điều đọc được qua nguồn hợp pháp',{s:12.5,a:'middle',b:1});
n+=hop(120,34,200,40,XANH,'Liber MMM (trong Liber Null,|bản 1987, tr. 12–25)',{s:9.5,b:1});
var k=[['Điều khiển|tâm trí'],['Kỹ thuật|hình dung'],['Làm sigil|(tr. 20–22)'],['Điều khiển giấc|mơ, bói đoán']];
for(var i=0;i<4;i++){var x=8+i*108;n+=mt(220,74,x+50,98,id);n+=hop(x,100,100,40,LUC,k[i][0],{s:9,b:1})}
n+=hop(8,152,424,46,VANG,'Nhật ký: «A magical diary is the magician\'s most essential and powerful tool.» Ghi giờ,|thời lượng, mức thành công của mỗi bài tập, và yếu tố môi trường (Carroll 1987, tr. 13, qua|Otto tr. 768). Otto: lời dặn này lặp lại khoảng mười lần trong Liber Null.',{s:8.4,a:'start'});
n+=hop(8,206,208,58,XANH,'Book of the Novice (IOT, 2014):|11 kỹ thuật cơ bản, vũ khí phép,|nghi thức “trục xuất”, và lời|khuyên tìm người hướng dẫn.',{s:8.4,a:'start'});
n+=hop(224,206,208,58,XAM,'Chi tiết từng bài tập: chỉ có trong|sách còn bản quyền; bản lan trên|mạng không rõ được phép → không|đọc, bài này không viết lại.',{s:8.4,a:'start'});
n+=chuthich(282,'Theo Otto (2020) tr. 768, 777–778. Bốn nhóm là cách Otto tóm tắt,|không phải tên chương của Carroll.');
return svg(id,306,'Sơ đồ nội dung Liber MMM theo Otto: bốn nhóm kỹ thuật, nhật ký, Book of the Novice và phần không đọc',n)}

function hm11phieu(){var id='hdx6',n=ch(220,22,'Mẫu một trang nhật ký thực hành (đã điền)',{s:12.5,a:'middle',b:1});
var r=[['Ngày, giờ, thời lượng','Thứ Hai 6/1, 06:30, 10 phút','TRƯỚC'],['Bài tập','Đếm hơi thở 1→10, lạc thì đếm lại','TRƯỚC'],['Ý định','Giữ chú ý vào hơi thở','TRƯỚC'],['Dự đoán (con số)','Lạc khoảng 8 lần; buồn ngủ 2/5','TRƯỚC'],['Điều kiện','Ngủ 6 giờ; chưa uống cà phê','TRƯỚC'],['Kết quả','Lạc 11 lần; buồn ngủ 3/5','SAU'],['So với dự đoán','Kém hơn dự đoán 3 lần lạc','SAU'],['Ghi chú, ý mới','Thử tập sau khi rửa mặt','SAU']];
for(var i=0;i<r.length;i++){var y=34+i*30,c=r[i][2]=='TRƯỚC';n+=hop(8,y,120,26,c?XANH:VANG,r[i][0],{s:8.8,b:1});n+=hop(132,y,240,26,'#fff',r[i][1],{s:8.8,a:'start'});n+=hop(376,y,56,26,c?XANH:VANG,r[i][2],{s:8.4,b:1,c:c?XD:'#7a5a00'})}
n+=hop(8,280,424,46,LUC,'Quy tắc: điền 5 dòng TRƯỚC rồi mới tập; 3 dòng SAU điền ngay khi xong. Không sửa dòng|TRƯỚC sau khi biết kết quả: Fischhoff (1975) thấy biết kết quả làm người ta tưởng mình|đã đoán được, mà không tự nhận ra.',{s:8.4,a:'start'});
n+=chuthich(344,'Cột “giờ, thời lượng, mức thành công, môi trường” theo lời dặn của Carroll (qua Otto);|dòng dự đoán theo Fischhoff 1975 và Nosek 2018. Ví dụ do web soạn.');
return svg(id,366,'Mẫu trang nhật ký tám dòng, năm dòng điền trước khi tập và ba dòng điền sau',n)}

function hm11hau(){var id='hdx7',n=ch(220,22,'Vì sao phải ghi dự đoán TRƯỚC: thiên kiến hậu thị',{s:12.5,a:'middle',b:1});
n+=hop(8,36,200,66,XANH,'Nhóm “trước” (Fischhoff 1974):|đọc chuyện chiến tranh Anh–Gurkha|1814, không biết kết cục, ước|xác suất từng kết cục.',{s:8.6,a:'start'});
n+=hop(232,36,200,66,VANG,'Bốn nhóm “sau”: được báo một|trong bốn kết cục (ba kết cục|là giả), rồi ước như thể|chưa biết.',{s:8.6,a:'start'});
n+=hop(8,112,424,40,DO,'Kết quả: «knowing that something had happened roughly doubled the perceived odds that it|was going to occur.» Người đánh giá phần lớn không nhận ra mình bị ảnh hưởng.',{s:8.6,a:'start',c:'#5a1410'});
n+=ch(220,172,'Áp vào nhật ký',{s:11,a:'middle',b:1});
var t=[['Ghi dự đoán','con số, tiêu chí',XANH],['Khoá lại','không sửa',XAM],['Làm, chờ','',VANG],['Ghi kết quả','đếm thật',LUC],['So sánh','trúng hay trượt',LUC]];
for(var i=0;i<5;i++){var x=8+i*86;n+=hop(x,182,78,44,t[i][2],t[i][0]+(t[i][1]?'|'+t[i][1]:''),{s:8.6,b:0});if(i<4)n+=mt(x+78,204,x+86,204,id)}
n+=hop(8,236,424,40,XAM,'Đây cũng là ý của “đăng ký trước” trong khoa học: «In principle, preregistration can|establish a bright line between prediction and postdiction.» (Nosek và cộng sự 2018)',{s:8.6,a:'start'});
n+=chuthich(294,'Thiết kế theo báo cáo Fischhoff 1974 (DTIC) và bài 1975;|sơ đồ năm bước do web soạn.');
return svg(id,318,'Thí nghiệm thiên kiến hậu thị của Fischhoff và năm bước ghi dự đoán trước trong nhật ký',n)}

function hm11lich(){var id='hdx8',n=ch(220,22,'Chương trình 4 tuần tập chú ý an toàn (mỗi ngày một lần)',{s:11.5,a:'middle',b:1});
n+=bang(5,34,[54,70,180,126],['Tuần','Thời gian','Bài tập','Ghi nhật ký'],[
['1','5 phút','Đếm hơi thở 1→10, lạc thì|đếm lại từ 1; thở tự nhiên','Dự đoán số lần lạc;|đếm lần lạc thật'],
['2','8 phút','Như tuần 1, thêm: gọi tên|“nghĩ” mỗi lần lạc rồi quay về','Như tuần 1; thêm|buồn ngủ 1–5'],
['3','10 phút','Chú ý âm thanh xung quanh,|không đặt tên, không đánh giá','Dự đoán độ khó 1–5;|ghi độ khó thật'],
['4','13 phút','Xen kẽ: hơi thở và âm|thanh, mỗi phần nửa thời gian','Tổng kết 4 tuần:|đường xu hướng'],
],{rh:40});
n+=hop(5,232,430,46,LUC,'Cơ sở: Tang và cộng sự (2007) tập 20 phút × 5 ngày thấy chú ý điều hành tốt hơn nhóm thư giãn;|Basso và cộng sự (2018) tập 13 phút/ngày: ở tuần 4 chưa đo thấy thay đổi, tuần 8 mới thấy.',{s:8.4,a:'start'});
n+=hop(5,286,430,46,DO,'Ngừng và hỏi bác sĩ nếu: lo âu, hoảng sợ, mất ngủ kéo dài, cảm giác “không thật” về mình hay|thế giới. Không thở dồn, không nhịn ăn, không thức trắng, không dùng chất kích thích.',{s:8.4,a:'start',c:'#5a1410'});
n+=chuthich(350,'Phút mỗi tuần và bài tập do web soạn trong khoảng thời lượng các nghiên cứu đã dùng;|4 tuần là một vòng thử, không bảo đảm có kết quả đo được.');
return svg(id,372,'Bảng chương trình bốn tuần tập chú ý, cơ sở nghiên cứu và dấu hiệu cần ngừng',n)}
window.HINH_HM_D={hm10pho:hm10pho(),hm10bay:hm10bay(),hm10god:hm10god(),hm10ranh:hm10ranh(),hm11mmm:hm11mmm(),hm11phieu:hm11phieu(),hm11hau:hm11hau(),hm11lich:hm11lich()};
})();
