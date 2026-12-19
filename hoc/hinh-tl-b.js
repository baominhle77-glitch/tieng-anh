/* Hình cho bài tl19 và tl20 (người viết b). Sơ đồ do web vẽ, không phải hình của nguồn. */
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

/* ===== tl20 ===== */
/* 1. Vòng tín hiệu – hành vi – phần thưởng */
function vong(){var id='tlbm1',n=ch(220,22,'Vòng tín hiệu – hành vi – phần thưởng trên mạng xã hội',{s:12,a:'middle',b:1});
n+=hop(130,38,180,54,XANH,'1. TÍN HIỆU|âm báo, chấm đỏ, rung máy,|hoặc cảm giác chán, rảnh tay',{s:10.5});
n+=hop(270,140,160,54,VANG,'2. HÀNH VI|mở ứng dụng, kéo để làm|mới, lướt thêm một video',{s:10.5});
n+=hop(10,140,160,54,LUC,'3. PHẦN THƯỞNG|lượt thích, bình luận,|video hay, tin mới',{s:10.5});
n+=mt(300,92,340,138,id)+mt(268,167,174,167,id)+mt(100,138,140,94,id);
n+=hop(140,214,160,46,DO,'Lúc có, lúc không:|không đoán được lần nào|sẽ có thưởng',{s:10});
n+=ln(220,214,220,169,DOD,1.2);
n+=ch(308,226,'Điều kiện hoá thao tác:|hành vi có thưởng được|lặp lại nhiều hơn',{s:10,c:XD});
n+=ch(12,226,'Điều kiện hoá cổ điển:|tín hiệu báo trước|phần thưởng tự gây|thôi thúc',{s:10,c:LD});
n+=hop(10,276,420,52,XAM,'Phần đã có bằng chứng: lịch thưởng biến thiên tạo hành vi bền (sách giáo khoa);|lượt thích kích hoạt vùng thưởng của não (Sherman và cộng sự, 2016);|nhịp đăng bài đi theo nhịp phần thưởng (Lindström và cộng sự, 2021).',{s:9.5});
n+=chuthich(346,'Sơ đồ do web vẽ để tóm tắt bài, không phải hình của nguồn.|Việc ghép ba ô thành một vòng khép kín là giả thuyết.');
return svg(id,372,'Sơ đồ vòng tín hiệu, hành vi và phần thưởng khi dùng mạng xã hội',n)}

/* 2. Phiếu ghi số lần mở máy */
function phieu20(){var id='tlbm2',n=ch(220,22,'Phiếu tự theo dõi: tuần đo nền, chưa thay đổi gì',{s:13,a:'middle',b:1});
var b=bang(34,[['Ngày',62],['Số lần|mở khoá',66],['Lần mở|không định',70],['Tín hiệu ngay|trước đó',104],['Phần thưởng|nhận được',118]],[
['Ví dụ','(57)','(31)','(chấm đỏ, chán)','(1 tin nhắn)'],['Thứ 2','','','',''],['Thứ 3','','','',''],['Thứ 4','','','',''],['Thứ 5','','','',''],['Thứ 6','','','',''],['Thứ 7','','','',''],['Chủ nhật','','','','']]);
n+=b.n;var y=b.y+16;
n+=ch(14,y,'Cách ghi:',{s:10.5,b:1});
n+=ch(14,y+16,'• Số lần mở khoá: đọc trong phần thống kê thời gian dùng máy (nếu máy có).|• Lần mở không định: mỗi khi chợt thấy mình đang cầm máy mà không nhớ vì sao.|• Tín hiệu: ghi điều xảy ra ngay trước đó (âm báo, chán, chờ đợi, căng thẳng).|• Phần thưởng: ghi điều bạn nhận được; ghi “không có gì” nếu chẳng có gì.',{s:10,lh:15});
n+=ch(14,y+84,'!Số trong ngoặc ở dòng ví dụ là số tự đặt để minh hoạ, không phải dữ liệu.',{s:10});
n+=chuthich(y+104,'Khung một tuần đo nền mượn từ thiết kế thử nghiệm|của Fitz và cộng sự (2019). Bảng do web vẽ.');
return svg(id,y+130,'Phiếu ghi số lần mở máy, tín hiệu và phần thưởng trong bảy ngày',n)}

/* 3. Gom thông báo */
function gom(){var id='tlbm3',n=ch(220,22,'Thử nghiệm gom thông báo (Fitz và cộng sự, 2019)',{s:13,a:'middle',b:1});
n+=ch(220,40,'237 người ở Ấn Độ, 1 tuần đo nền rồi 2 tuần chia ngẫu nhiên vào 4 nhóm',{s:10,a:'middle',c:'#555'});
var x0=110,x1=420,y=58;function tx(h){return x0+(h-6)*(x1-x0)/18}
n+=ln(x0,y+124,x1,y+124,'#999',1);[6,9,12,15,18,21,24].forEach(function(h){n+=ch(tx(h),y+138,h+'h',{s:9.5,a:'middle',c:'#555'})});
var nh=[['Như bình thường',[6.5,7.2,8,8.4,9.6,10.3,11,12.2,13,13.5,14.6,16,16.8,17.5,19,20.2,21.5,22.6,23.3],VANG],['Gom mỗi giờ',[7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23],XANH],['Gom 3 lần/ngày',[9,15,21],LUC],['Tắt hết',[],DO]];
for(var i=0;i<4;i++){var yy=y+i*30;n+=hop(10,yy,94,24,nh[i][2],nh[i][0],{s:10});n+=ln(x0,yy+12,x1,yy+12,'#ddd',1);
nh[i][1].forEach(function(h){var big=nh[i][1].length===3;n+='<rect x="'+(tx(h)-(big?5:2))+'" y="'+(yy+(big?3:6))+'" width="'+(big?10:4)+'" height="'+(big?18:12)+'" fill="'+(big?LD:'#7a8ca0')+'"/>'})}
n+=ch(tx(15),y+3*30+16,'không có thông báo nào hiện ra',{s:10,a:'middle',c:DOD});
y=y+150;n+=ch(14,y,'Kết quả so với nhóm bình thường:',{s:11,b:1});
n+=hop(10,y+8,205,92,LUC,'GOM 3 LẦN/NGÀY|bớt mất tập trung (d = −0,65)|thấy làm việc hiệu quả hơn|thấy làm chủ điện thoại hơn|mở khoá 37,2 so với 57,3 lần',{s:10});
n+=hop(225,y+8,205,92,DO,'TẮT HẾT THÔNG BÁO|không bớt mất tập trung|lo âu tăng (d = 0,56)|sợ bỏ lỡ tăng (d = 0,60)',{s:10});
n+=ch(14,y+116,'Gom mỗi giờ: gần như không khác nhóm bình thường, chỉ thấy ít bị ngắt quãng hơn.',{s:10});
n+=chuthich(y+136,'Sơ đồ do web vẽ từ mô tả của bài báo;|vạch thông báo của nhóm bình thường là minh hoạ, không phải dữ liệu.');
return svg(id,y+162,'Thử nghiệm gom thông báo ba lần mỗi ngày so với bình thường, mỗi giờ và tắt hết',n)}

/* 4. Đổi môi trường */
function moitruong(){var id='tlbm4',n=ch(220,22,'Đổi môi trường thay vì chỉ cố gắng bằng ý chí',{s:13,a:'middle',b:1});
n+=hop(10,38,135,70,XANH,'BỮA ĂN, GẶP MẶT|không mang thiết bị|(Tổng Y sĩ Hoa Kỳ,|2023)',{s:10});
n+=hop(152,38,136,70,TIM,'TRƯỚC KHI NGỦ|ít nhất 1 giờ không|thiết bị, cả đêm|(Tổng Y sĩ, 2023)',{s:10});
n+=hop(295,38,135,70,VANG,'KẾ HOẠCH|DÙNG MẠNG CẢ NHÀ|thoả thuận giờ dùng,|nội dung, quyền riêng tư',{s:10});
n+=mt(220,112,220,132,id);
n+=hop(10,134,420,56,LUC,'Vì sao có tác dụng theo lý thuyết điều kiện hoá: bỏ tín hiệu khỏi tầm nhìn|thì vòng tín hiệu – hành vi – phần thưởng khó khởi động;|thói quen gắn với bối cảnh nên đổi bối cảnh làm hành vi bớt tự động.',{s:10});
n+=hop(10,200,205,64,XAM,'Bằng chứng can thiệp:|tắt Facebook 4 tuần → hạnh phúc|chủ quan tăng, sau đó dùng ít hơn|(Allcott và cộng sự, 2020)',{s:10});
n+=hop(225,200,205,64,DO,'Web chưa đọc được thử nghiệm|riêng cho “vùng không thiết bị”|và “1 giờ trước khi ngủ”: đây là|khuyến nghị, chưa phải kết quả đo',{s:10});
n+=chuthich(282,'Sơ đồ do web vẽ để tóm tắt bài, không phải hình của nguồn.');
return svg(id,294,'Đổi môi trường: vùng không thiết bị, giờ trước khi ngủ và kế hoạch dùng mạng của gia đình',n)}

/* ===== tl19 ===== */
/* 5. Khối thời gian tập trung */
function khoi(){var id='tlbm5',n=ch(220,22,'Một khối thời gian tập trung, từng bước',{s:13,a:'middle',b:1});
var B=[['1. Chọn MỘT việc,|ghi việc đó|ra giấy',XANH],['2. Cất điện thoại|ra khỏi|tầm nhìn',VANG],['3. Chỉ làm việc|đã chọn cho|đến hết khối',LUC],['4. Nghỉ, xem|tin nhắn|một lượt',TIM]];
for(var i=0;i<4;i++){var x=10+i*107;n+=hop(x,40,100,50,B[i][1],B[i][0],{s:10});if(i<3)n+=mt(x+100,65,x+107,65,id)}
n+=hop(10,104,420,44,DO,'Bao nhiêu phút một khối: nguồn không quy định. Hãy tự chọn độ dài|và ghi lại; đừng tin một con số “chuẩn” nếu không có nghiên cứu kèm theo.',{s:10});
n+=ch(14,168,'Ý tưởng chuyển việc qua lại trong một khối:',{s:11,b:1});
var y=180,c=['việc A','tin nhắn','việc A','video','việc A'],w=[86,64,70,60,86],x=10;
for(i=0;i<5;i++){n+=hop(x,y,w[i]-4,26,i%2?DO:LUC,c[i],{s:10});x+=w[i]+6}
n+=ch(14,y+44,'Mỗi lần quay lại việc A, trí nhớ làm việc phải nạp lại mục tiêu và các bước đang dở.',{s:10});
n+=ch(14,y+58,'Nghiên cứu về người đa nhiệm nặng có kết quả lẫn lộn (xem phần diễn giải).',{s:10,c:'#555'});
n+=chuthich(y+80,'Sơ đồ do web vẽ để tóm tắt bài, không phải hình của nguồn.');
return svg(id,y+92,'Bốn bước một khối thời gian tập trung và minh hoạ việc chuyển qua lại',n)}

/* 6. Vị trí điện thoại và mức bằng chứng */
function vitri(){var id='tlbm6',n=ch(220,22,'Điện thoại để ở đâu? Bằng chứng mạnh đến đâu?',{s:13,a:'middle',b:1});
n+=hop(10,38,135,44,DO,'Trên bàn, trong tầm mắt',{s:10.5});n+=hop(152,38,136,44,VANG,'Trong túi hoặc cặp',{s:10.5});n+=hop(295,38,135,44,LUC,'Ở phòng khác',{s:10.5});
n+=ch(220,100,'Ba vị trí này là ba điều kiện trong thí nghiệm “brain drain” (Ward và cộng sự, 2017)',{s:10,a:'middle',c:'#555'});
var R=[['Ward và cộng sự (2017)','Cho rằng chỉ cần điện thoại có mặt|là giảm dung lượng trí nhớ làm việc.',VANG],
['Lặp lại có đăng ký trước|(Acta Psychologica, 2022)','Không lặp lại được: ba vị trí không|khác nhau ở cả hai bài kiểm tra.',DO],
['Phân tích tổng hợp|(Böttger và cộng sự, 2023)','22 nghiên cứu: ảnh hưởng nhỏ (g = −0,14);|trí nhớ g = −0,23; chú ý: không rõ.',XANH]];
var y=112;for(var i=0;i<3;i++){n+='<rect x="10" y="'+y+'" width="420" height="42" fill="'+R[i][2]+'" stroke="'+VIEN+'"/>'+ln(174,y,174,y+42,VIEN,1)+ch(16,y+17,R[i][0],{s:10,b:1,lh:13})+ch(180,y+17,R[i][1],{s:10,lh:13});y+=42}
n+=hop(10,y+12,420,44,LUC,'Kết luận thực hành: cất điện thoại sang phòng khác tốn rất ít công, có thể giúp|một chút cho trí nhớ, nhưng đừng kỳ vọng một thay đổi lớn.',{s:10});
n+=chuthich(y+74,'Bảng do web tổng hợp từ ba nguồn trong bài.');
return svg(id,y+86,'Ba vị trí đặt điện thoại và mức bằng chứng của hiệu ứng brain drain',n)}

/* 7. Phiếu thời gian màn hình */
function phieu19(){var id='tlbm7',n=ch(220,22,'Phiếu tự đo thời gian màn hình và mức tập trung',{s:13,a:'middle',b:1});
var b=bang(34,[['Ngày',62],['Tổng thời|gian màn hình',80],['Phút xem|video ngắn',66],['Phút đọc|tin xấu',66],['Số khối|tập trung',66],['Tự chấm|tập trung 1–5',80]],[
['Ví dụ','(4 giờ 10)','(95)','(40)','(1)','(2)'],['Thứ 2','','','','',''],['Thứ 3','','','','',''],['Thứ 4','','','','',''],['Thứ 5','','','','',''],['Thứ 6','','','','',''],['Thứ 7','','','','',''],['Chủ nhật','','','','','']]);
n+=b.n;var y=b.y+16;
n+=ch(14,y,'Cách đọc phiếu sau một tuần:',{s:10.5,b:1});
n+=ch(14,y+16,'• So những ngày nhiều video ngắn với điểm tự chấm tập trung của chính ngày đó.|• Nhớ rằng đây là tương quan: ngày mệt có thể vừa xem nhiều vừa kém tập trung.|• Muốn biết nguyên nhân, hãy thay đổi MỘT thứ trong tuần sau rồi so lại.',{s:10,lh:15});
n+=ch(14,y+68,'!Số trong ngoặc ở dòng ví dụ là số tự đặt để minh hoạ, không phải dữ liệu.',{s:10});
n+=chuthich(y+88,'Bảng do web vẽ. Số ngày theo dõi: nguồn không quy định;|web chọn bảy ngày cho tròn một tuần.');
return svg(id,y+114,'Phiếu bảy ngày ghi thời gian màn hình, video ngắn, tin xấu và mức tập trung',n)}

/* 8. Nhận diện doomscrolling */
function luot(){var id='tlbm8',n=ch(220,22,'Tự hỏi khi đang lướt: mình đang làm gì?',{s:13,a:'middle',b:1});
n+=hop(105,36,230,32,XANH,'Đang lướt bảng tin hoặc video ngắn');
n+=mt(130,68,130,86,id);
n+=hop(10,88,240,40,VANG,'Câu 1: Mình mở máy để làm việc gì?|Việc đó xong chưa?',{s:10});
n+=mt(250,108,298,108,id)+ch(258,101,'Chưa',{s:10});
n+=hop(300,88,130,40,LUC,'Làm nốt việc đó|rồi đóng ứng dụng',{s:10});
n+=mt(130,128,130,148,id)+ch(136,142,'Xong rồi',{s:10});
n+=hop(10,150,240,40,VANG,'Câu 2: Mình đang đọc liên tục|tin xấu, tin đáng sợ?',{s:10});
n+=mt(80,190,80,212,id)+ch(86,206,'Có',{s:10});
n+=mt(250,170,320,212,id)+ch(292,184,'Không',{s:10});
n+=hop(10,214,205,66,DO,'Dấu hiệu “doomscrolling”:|lướt liên tục tìm tin tiêu cực|(theo nhóm Đại học Florida).|Dừng lại, ghi vào phiếu.',{s:10});
n+=hop(225,214,205,66,XAM,'Không phải tin xấu, nhưng|đã quá giờ mình định trước:|ghi vào phiếu rồi dừng.',{s:10});
n+=hop(10,294,420,40,XANH,'Chưa rõ doomscrolling gây lo âu hay lo âu khiến người ta lướt nhiều hơn;|các nhà nghiên cứu nói cần thêm nghiên cứu.',{s:10});
n+=chuthich(352,'Sơ đồ do web vẽ để tự kiểm, không phải hình của nguồn.');
return svg(id,364,'Sơ đồ tự hỏi khi đang lướt để nhận diện lướt vô định và doomscrolling',n)}

window.HINH_TL_B={vong:vong(),phieu20:phieu20(),gom:gom(),moitruong:moitruong(),khoi:khoi(),vitri:vitri(),phieu19:phieu19(),luot:luot()};
})();
