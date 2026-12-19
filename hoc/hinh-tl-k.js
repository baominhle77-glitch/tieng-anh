/* Hình cho bài tl23 và tl10 (người viết k). Sơ đồ do web vẽ, không phải hình của nguồn. */
(function(){
var VIEN='#33475b',XANH='#e3effa',VANG='#fff4d6',DO='#fde3e1',LUC='#e4f4e4',TIM='#efe4f7',XAM='#f2f2f2',DOD='#b3261e',XD='#2e6da4',LD='#2e7d32';
function svg(id,h,tieude,n){return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 '+h+'" width="100%" font-family="sans-serif" style="max-width:640px;display:block;margin:8px auto;background:#fff;border:1px solid #ddd;border-radius:10px"><title>'+tieude+'</title><defs><marker id="'+id+'" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="'+VIEN+'"/></marker></defs>'+n+'</svg>'}
/* chữ nhiều dòng: dòng cách bằng |, dòng bắt đầu bằng ! tô đỏ đậm */
function ch(x,y,t,o){o=o||{};var s=o.s||11,lh=o.lh||Math.round(s*1.3),p=t.split('|'),r='<text x="'+x+'" y="'+y+'" font-size="'+s+'" fill="'+(o.c||'#222')+'"'+(o.a?' text-anchor="'+o.a+'"':'')+(o.b?' font-weight="bold"':'')+(o.i?' font-style="italic"':'')+'>';
for(var i=0;i<p.length;i++){var d=p[i],dd='';if(d.charAt(0)==='!'){d=d.slice(1);dd=' fill="'+DOD+'" font-weight="bold"'}r+='<tspan x="'+x+'" dy="'+(i?lh:0)+'"'+dd+'>'+d+'</tspan>'}return r+'</text>'}
function hop(x,y,w,h,f,t,o){o=o||{};var r='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="6" fill="'+f+'" stroke="'+(o.v||VIEN)+'" stroke-width="1.2"'+(o.dash?' stroke-dasharray="4 3"':'')+'/>';
var n=t.split('|').length,s=o.s||11,lh=Math.round(s*1.3),ty=y+h/2-(n-1)*lh/2+s*0.36;return r+ch(o.a==='start'?x+8:x+w/2,ty,t,{s:s,a:o.a||'middle',b:o.b,c:o.c})}
function mt(x1,y1,x2,y2,id,o){o=o||{};return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+VIEN+'" stroke-width="1.4"'+(o.dash?' stroke-dasharray="5 4"':'')+' marker-end="url(#'+id+')"/>'}
function ln(x1,y1,x2,y2,c,w){return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+c+'" stroke-width="'+w+'"/>'}
function chuthich(y,t){return ch(220,y,t,{s:10,a:'middle',c:'#555',i:1})}
/* bảng: cột = [[tiêu đề, độ rộng]], số dòng trống */
function bang(y,cot,dong,o){o=o||{};var n='',x=10,hh=o.hh||36,rh=o.rh||22;n+='<rect x="10" y="'+y+'" width="420" height="'+hh+'" fill="'+XANH+'" stroke="'+VIEN+'"/>';
for(var i=0;i<cot.length;i++){n+=ch(x+cot[i][1]/2,y+15-(cot[i][0].split('|').length-1)*5,cot[i][0],{s:10,a:'middle',b:1,lh:12});if(i)n+=ln(x,y,x,y+hh+rh*dong.length,'#bbb',1);x+=cot[i][1]}
for(var j=0;j<dong.length;j++){var yy=y+hh+rh*j;n+='<rect x="10" y="'+yy+'" width="420" height="'+rh+'" fill="'+(j%2?'#fafafa':'#fff')+'" stroke="#bbb"/>';x=10;for(i=0;i<cot.length;i++){if(dong[j][i])n+=ch(x+cot[i][1]/2,yy+15,dong[j][i],{s:10,a:'middle',c:(dong[j][i].charAt(0)==='('?'#777':'#222'),i:dong[j][i].charAt(0)==='('});x+=cot[i][1]}}
return {n:n,y:y+hh+rh*dong.length}}


/* ===== tl23 ===== */
function tatmay(){var id='tlkm1',n=ch(220,22,'Đếm lùi từ giờ dậy để đặt “giờ tắt máy”',{s:13,a:'middle',b:1});
var bx=[['1. Chọn giờ dậy cố định, cả ngày nghỉ','(ví dụ trong hình: 6:30)',XANH],
['2. Lùi lại số giờ ngủ khuyến nghị (CDC):','18–60 tuổi: từ 7 giờ trở lên; 13–17 tuổi: 8–10 giờ',LUC],
['3. Lùi thêm ít nhất 30 phút không màn hình (CDC)','→ đó là giờ tắt máy; Tổng Y sĩ Hoa Kỳ khuyên gia đình 1 giờ',VANG],
['4. Đến giờ tắt máy: cắm sạc điện thoại ngoài phòng ngủ','(cách làm do web gợi ý, sửa tín hiệu bối cảnh)',TIM]];
for(var i=0;i<4;i++){var y=36+i*50;n+=hop(20,y,400,38,bx[i][2],bx[i][0]+'|'+bx[i][1],{s:10.5});if(i<3)n+=mt(220,y+38,220,y+49,id)}
var x0=30,x1=410,h0=22,pp=(x1-x0)/9;function tx(h){return x0+(h-h0)*pp}
var yb=286;n+=ch(220,yb-36,'Ví dụ trên trục giờ (ngủ 7 giờ, dậy 6:30)',{s:11,a:'middle',b:1});
n+='<rect x="'+tx(23)+'" y="'+yb+'" width="'+(tx(23.5)-tx(23))+'" height="18" fill="#f4c542" stroke="'+VIEN+'"/>';
n+='<rect x="'+tx(23.5)+'" y="'+yb+'" width="'+(tx(30.5)-tx(23.5))+'" height="18" fill="#9bd39b" stroke="'+VIEN+'"/>';
n+=ln(x0,yb+18,x1,yb+18,'#555',1.2);
[22,23,24,26,28,30].forEach(function(h){n+=ln(tx(h),yb+18,tx(h),yb+23,'#555',1);n+=ch(tx(h),yb+35,(h%24)+':00',{s:10,a:'middle',c:'#555'})});
n+=ch(tx(27),yb+13,'ngủ từ 7 giờ trở lên',{s:10.5,a:'middle',b:1});
n+=ch(tx(23),yb-18,'!23:00 tắt máy',{s:10});
n+=ch(tx(23.5)+3,yb-4,'23:30 lên giường',{s:10,c:LD,b:1});
n+=ch(tx(30.5),yb-4,'6:30 dậy',{s:10,a:'end',c:XD,b:1});
n+=chuthich(yb+58,'Số giờ lấy từ trang giấc ngủ của CDC (cập nhật 20/11/2023) và báo cáo|Tổng Y sĩ Hoa Kỳ (2023). Giờ 6:30 là ví dụ. Sơ đồ do web vẽ.');
return svg(id,yb+84,'Bốn bước đếm lùi từ giờ dậy để đặt giờ tắt máy, kèm trục giờ ví dụ',n)}

function nhatky(){var id='tlkm2',n=ch(220,22,'Nhật ký giấc ngủ 7 ngày',{s:13,a:'middle',b:1});
var b=bang(34,[['Ngày',36],['Giờ|tắt máy',62],['Giờ|lên giường',66],['Giờ|dậy',50],['Số giờ|ngủ',58],['Buồn ngủ|0–10',62],['Tắt máy|đúng giờ?',86]],[
['Ví dụ','(23:20)','(23:50)','(6:30)','(6 giờ 40)','(3)','(trễ 20 phút)'],['Thứ 2','','','','','',''],['Thứ 3','','','','','',''],['Thứ 4','','','','','',''],['Thứ 5','','','','','',''],['Thứ 6','','','','','',''],['Thứ 7','','','','','',''],['CN','','','','','','']]);
n+=b.n;var y=b.y+18;
n+=ch(14,y,'Cuối tuần:',{s:10.5,b:1});
n+=ch(14,y+16,'• Cộng số giờ ngủ 7 ngày rồi chia 7; so với mốc CDC cho tuổi của bạn.|• Đếm số tối tắt máy đúng giờ; tối nào trễ thì ghi lý do vào lề.|• So cột “Buồn ngủ” với cột “Số giờ ngủ”: ngủ ít mà vẫn chấm thấp|  là dấu hiệu cảm giác không theo kịp mức thiếu ngủ (Van Dongen 2003).',{s:10,lh:15});
n+=ch(14,y+90,'!Số trong ngoặc ở dòng ví dụ là số tự đặt để minh hoạ, không phải dữ liệu.',{s:10});
n+=chuthich(y+110,'Bảy ngày và thang 0–10 do web chọn, nguồn không quy định. Bảng do web vẽ.');
return svg(id,y+122,'Bảng nhật ký giấc ngủ bảy ngày với giờ tắt máy, giờ lên giường, giờ dậy, số giờ ngủ',n)}

function muathi(){var id='tlkm3',n=ch(220,22,'Mùa thi: thức trắng hay học rồi ngủ?',{s:13,a:'middle',b:1});
n+=hop(10,36,205,30,DO,'Bớt ngủ để học thêm',{s:11.5,b:1});n+=hop(225,36,205,30,LUC,'Học rồi ngủ đủ',{s:11.5,b:1});
var tr=[['Pilcher và Walters (1997):','44 sinh viên thức 24 giờ làm','bài kém hơn nhưng tự chấm','mình tập trung, cố gắng hơn'],
['Gillen-O’Neel và cs. (2013):','535 học sinh; hôm bớt ngủ để','học thêm thì hôm sau khó hiểu','bài và dễ vấp ở bài kiểm tra'],
['Tuổi Trẻ (4/11/2025):','sinh viên ngủ gật vài giây','khi đi xe sau những đêm','thức ôn thi, làm thêm']];
var ph=[['Gais và cs. (2006):','học từ vựng lúc 8 giờ tối rồi','ngủ thì quên ít hơn học lúc','8 giờ sáng rồi thức cả ngày'],
['Diekelmann và Born (2010):','trong giấc ngủ sâu, mẫu hoạt','động lúc học được phát lại,','giúp ký ức chuyển vào kho lâu dài'],
['Chuyên gia (Tuổi Trẻ):','ngủ 7–9 giờ mỗi ngày; nếu phải','học khuya thì một giấc ngắn','90 phút; tránh trà, cà phê tối']];
for(var i=0;i<3;i++){var y=76+i*74;n+='<rect x="10" y="'+y+'" width="205" height="66" rx="6" fill="#fff" stroke="'+DOD+'" stroke-width="1.2"/>'+ch(18,y+16,tr[i].join('|'),{s:10,lh:14});
n+='<rect x="225" y="'+y+'" width="205" height="66" rx="6" fill="#fff" stroke="'+LD+'" stroke-width="1.2"/>'+ch(233,y+16,ph[i].join('|'),{s:10,lh:14})}
n+=hop(10,306,420,40,VANG,'Kế hoạch gợi ý: học phần khó vào buổi tối → ngủ đủ theo giờ đã đặt|→ sáng hôm sau ôn lại; không đổi giấc ngủ lấy giờ học thêm.',{s:10.5});
n+=chuthich(364,'Kế hoạch ở khung vàng là web rút ra từ các nghiên cứu bên trên, chưa có|nghiên cứu thử đúng kế hoạch này. Sơ đồ do web vẽ.');
return svg(id,388,'So sánh bằng chứng về thức trắng ôn thi và học rồi ngủ',n)}

/* ===== tl10 ===== */
function chieu(){var id='tlkm4',n=ch(220,22,'Cắt đôi một chiều liên tục thì mất gì?',{s:13,a:'middle',b:1});
var x0=40,x1=400,y=92;n+=ch(220,44,'Chiều hướng ngoại (điểm 0 đến 100, minh hoạ)',{s:11,a:'middle',c:'#555'});
n+='<rect x="'+x0+'" y="'+(y-8)+'" width="'+(x1-x0)+'" height="16" rx="8" fill="#e8eef5" stroke="'+VIEN+'"/>';
n+='<line x1="220" y1="'+(y-22)+'" x2="220" y2="'+(y+22)+'" stroke="'+DOD+'" stroke-width="1.6" stroke-dasharray="4 3"/>';
n+=ch(220,y-26,'!mốc cắt đôi',{s:10,a:'middle'});
n+=ch(x0,y+24,'0',{s:10,a:'middle',c:'#555'})+ch(x1,y+24,'100',{s:10,a:'middle',c:'#555'});
function nguoi(sc,ten,cl){var x=x0+sc*(x1-x0)/100;return '<circle cx="'+x+'" cy="'+y+'" r="6" fill="'+cl+'" stroke="#222"/>'+ch(sc<50&&sc>30?x-3:(sc>50?x+3:x),y+40,ten,{s:10.5,a:(sc<50&&sc>30?'end':(sc>50?'start':'middle')),b:1,c:cl})}
n+=nguoi(10,'An: 10',XD)+nguoi(47,'Bình: 47',XD)+nguoi(53,'Chi: 53',LD);
n+=hop(20,150,190,62,XANH,'Kiểu MBTI báo một chữ:|An = I, Bình = I, Chi = E|→ Bình giống An hơn Chi?',{s:10.5});
n+=hop(230,150,190,62,LUC,'Năm nét lớn báo điểm:|An 10, Bình 47, Chi 53|→ Bình gần Chi hơn An nhiều',{s:10.5});
n+=hop(20,226,400,46,VANG,'McCrae và Costa (1989): MBTI thực chất đo bốn chiều tương đối độc lập,|không thấy bằng chứng cho những “kiểu” tách biệt hai cực.',{s:10.5});
n+=chuthich(292,'Ba người và các điểm số là ví dụ tự đặt, không phải dữ liệu. Sơ đồ do web vẽ.');
return svg(id,306,'Ba người trên một chiều điểm liên tục, bị gán chữ I hoặc E khi cắt đôi',n)}

function tieuchi(){var id='tlkm5',n=ch(220,22,'Sáu câu hỏi chấm một bài trắc nghiệm tính cách',{s:13,a:'middle',b:1});
var c=[['1. Có bài báo khoa học công bố cách kiểm chứng?','PHQ-9, GAD-7, BFI-2 đều có; bài 10 câu trên mạng thì không thấy'],
['2. Kết quả có được người quen xác nhận không?','McCrae và Costa (1987); Soto và John (2017) đối chiếu người quen'],
['3. Báo điểm theo chiều hay dán một nhãn kiểu?','McCrae và Costa (1989): chiều liên tục, không có kiểu tách biệt'],
['4. Lời mô tả có cụ thể, hay ai đọc cũng thấy đúng?','Hiệu ứng Barnum: lời chung chung, tích cực dễ được tin'],
['5. Có tính đến kiểu trả lời “đồng ý với mọi câu”?','BFI-2 kiểm soát xu hướng này (Soto và John 2017)'],
['6. Có nói rõ giới hạn: không dùng để chẩn đoán?','GAD-7 chỉ cho “có khả năng”, cần đánh giá thêm (Spitzer 2006)']];
for(var i=0;i<6;i++){var y=34+i*44;n+='<rect x="10" y="'+y+'" width="384" height="38" rx="6" fill="'+(i%2?'#fff':XAM)+'" stroke="'+VIEN+'" stroke-width="1"/>';
n+=ch(18,y+16,c[i][0],{s:10.5,b:1})+ch(18,y+31,c[i][1],{s:9.5,c:'#444'});
n+='<rect x="402" y="'+(y+9)+'" width="22" height="20" rx="3" fill="#fff" stroke="'+VIEN+'"/>'}
n+=ch(413,30,'Điểm',{s:9.5,a:'middle',c:'#555'});
var y2=34+6*44+6;n+=hop(10,y2,205,40,LUC,'Có = 1 điểm, không = 0|Tổng 5–6: đáng xem xét',{s:10.5});n+=hop(225,y2,205,40,DO,'Tổng 0–2: coi là bài giải trí,|không dùng để quyết định',{s:10.5});
n+=chuthich(y2+60,'Mốc điểm 5–6 và 0–2 do web đặt, nguồn không quy định. Sơ đồ do web vẽ.');
return svg(id,y2+72,'Bảng sáu câu hỏi chấm độ tin cậy của một bài trắc nghiệm tính cách',n)}

function phieu10(){var id='tlkm6',n=ch(220,22,'Phiếu thử Barnum với kết quả của chính bạn',{s:13,a:'middle',b:1});
var b=bang(34,[['Câu trong kết quả|(chép nguyên văn)',150],['Đúng với|mình?',70],['Đúng với đa số|người quen?',110],['Loại câu',90]],[
['(Bạn giàu tình cảm)','(có)','(có)','(Barnum)'],['Câu 1:','','',''],['Câu 2:','','',''],['Câu 3:','','',''],['Câu 4:','','',''],['Câu 5:','','',''],['Câu 6:','','','']],{hh:40});
n+=b.n;var y=b.y+18;
n+=ch(14,y,'Cách làm:',{s:10.5,b:1});
n+=ch(14,y+16,'• Chép 6 câu mô tả trong kết quả bài trắc nghiệm bạn vừa làm hoặc vừa chia sẻ.|• Với mỗi câu, hỏi: đọc cho năm người quen, bao nhiêu người thấy đúng?|• Câu đúng với hầu hết mọi người là câu kiểu Barnum: nó không phân biệt bạn|  với ai cả, nên cảm giác “đúng quá” không chứng minh bài trắc nghiệm đo chuẩn.',{s:10,lh:15});
n+=ch(14,y+90,'!Dòng ví dụ là câu tự soạn để minh hoạ, không trích từ bài trắc nghiệm nào.',{s:10});
n+=chuthich(y+110,'Số câu và số người quen do web chọn, nguồn không quy định. Bảng do web vẽ.');
return svg(id,y+122,'Phiếu chép năm câu kết quả trắc nghiệm và đánh dấu câu nào đúng với hầu hết mọi người',n)}

window.HINH_TL_K={tatmay:tatmay(),nhatky:nhatky(),muathi:muathi(),chieu:chieu(),tieuchi:tieuchi(),phieu10:phieu10()};
})();
