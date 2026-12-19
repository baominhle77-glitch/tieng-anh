/* Hình SVG cho bài tl15, tl11 (ca mạng xã hội) — người viết j. Chạy được trên Safari iOS 16: chỉ dùng rect, line, polygon, text, tspan. */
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



/* ===== tl15 ===== */
function tl15nhan(){var id='j15a',n=ch(220,22,'Bảy cơ chế phòng vệ: câu hay gặp và mức bằng chứng',{s:13,a:'middle',b:1});
n+=bang(12,34,[92,176,148],['Cơ chế','Câu hay gặp trên mạng|(web soạn minh hoạ)','Bằng chứng|(nguồn trong bài)'],[
['Chối bỏ','“Không thể nào, người đó|thật lòng với mình mà.”','Baumeister 1998: bằng|chứng tốt, có tác dụng|phòng vệ.'],
['Hình thành|phản ứng ngược','Rất ghét một nhóm nhưng|khen họ quá mức, gượng gạo.','Baumeister 1998: bằng|chứng tốt.'],
['Cô lập','Kể chuyện mình bị lừa bằng|giọng như chuyện người khác.','Baumeister 1998: bằng|chứng tốt (tách cảm xúc|khỏi ý nghĩ).'],
['Phóng chiếu','“Bọn bình luận kia mới là|kẻ cay cú, không phải tôi.”','Có xuất hiện, nhưng có|thể chỉ là sản phẩm phụ.'],
['Dời chuyển','Bực sếp, về nhà lên mạng|chửi một người lạ.','Ủng hộ kém theo nghĩa|của Freud.'],
['Thăng hoa','Biến xung năng thành việc|được xã hội khen ngợi.','Không tìm thấy bằng|chứng.'],
['Hợp lý hoá','“Công ty đó cũng chẳng ra|gì” (ngay sau khi trượt).','Không có trong bài 1998;|gần với thiên lệch tự|phục vụ (Mezulis 2004).']],{rh:42});
n+=hop(12,372,416,36,LUC,'Chỉ dùng bảng để soi phản ứng của chính mình. Gán nhãn “bạn đang|phóng chiếu” cho người khác trong tranh cãi là một đòn công kích.',{s:10,a:'start',v:LD});
n+=chuthich(426,'Sơ đồ do web vẽ; câu ở cột giữa do web soạn, không phải câu của người thật.');
return svg(id,436,'Bảng bảy cơ chế phòng vệ, mỗi cơ chế kèm một câu minh hoạ trên mạng và mức bằng chứng theo nghiên cứu',n)}

function tl15phieu(){var id='j15b',n=ch(220,22,'Phiếu ghi sau một lần bị “chạm tự ái” trên mạng',{s:13,a:'middle',b:1});
n+=hop(30,32,190,22,XANH,'Cột cần ghi',{s:10,b:1})+hop(228,32,200,22,VANG,'Ví dụ đã điền (web soạn)',{s:10,b:1});
var r=[['Tình huống: chuyện gì,|ở đâu, lúc nào?','Bài mình đăng bị một người|lạ chê là sai số liệu.'],
['Điều gì đe doạ hình ảnh|bản thân mình?','Sợ bị coi là kém hiểu biết|trước bạn bè.'],
['Phản ứng đầu tiên: mình|nghĩ, nói, làm gì?','Muốn trả lời: “Anh mới là|người không hiểu gì.”'],
['Cơ chế nào có thể đang|chạy? (bảng Phần 1)','Có thể là phóng chiếu|hoặc chối bỏ. Chưa chắc.'],
['Bằng chứng thật nói gì?|Viết thật trung thực.','Mở lại nguồn: mình chép|nhầm một con số.'],
['Phản hồi chọn lại','“Cảm ơn, mình sửa số|liệu ở dòng thứ ba.”']];
for(var i=0;i<6;i++){var y=62+i*50;n+=so(16,y+22,i+1)+hop(30,y,190,44,XANH,r[i][0],{s:10})+mt(220,y+22,227,y+22,id)+hop(228,y,200,44,VANG,r[i][1],{s:10})}
n+=hop(12,364,416,36,LUC,'NHS: viết ra, nêu bằng chứng ủng hộ và chống lại, cố “trung thực nhất|có thể”. Làm bao lâu, bao nhiêu lần: nguồn không quy định.',{s:10,a:'start',v:LD});
n+=chuthich(418,'Sơ đồ do web vẽ dựa trên phiếu ghi suy nghĩ của NHS; dòng 2 thêm theo Cohen 2014.');
return svg(id,428,'Phiếu sáu cột ghi lại một lần bị chạm tự ái trên mạng, kèm ví dụ đã điền',n)}

function tl15lua(){var id='j15c',n=ch(220,22,'Khi có người cảnh báo bạn đang bị lừa: bốn bước',{s:13,a:'middle',b:1});
n+=hop(30,32,200,22,XANH,'Việc cần làm',{s:10,b:1})+hop(244,32,184,22,VANG,'Căn cứ (nguồn trong bài)',{s:10,b:1});
var r=[['DỪNG: chưa chuyển tiền,|chưa ký lệnh, dù đang|rất tin.','Tuyên Quang 1/2026: dừng|trước khi ký lệnh nên giữ|được 112 triệu đồng.'],
['NGHE HẾT lời giải thích|của ngân hàng, công an,|người thân.','Bà cần hơn 40 phút nghe|giải thích mới nhận ra|mình bị lừa.'],
['ĐỐI CHIẾU dấu hiệu: “quân|nhân ở nước ngoài nhờ|giữ tiền, vàng”.','FTC 2023: tự xưng ở căn|cứ quân sự xa là cái cớ|phổ biến nhất.'],
['XÁC MINH qua kênh chính|thức rồi mới quyết định.','Công an: không chuyển|tiền khi chưa xác minh rõ|người nhận.']];
for(var i=0;i<4;i++){var y=62+i*70;n+=so(16,y+30,i+1)+hop(30,y,200,60,XANH,r[i][0],{s:10})+mt(230,y+30,243,y+30,id)+hop(244,y,184,60,VANG,r[i][1],{s:10});if(i<3)n+=mt(130,y+60,130,y+69,id)}
n+=hop(12,344,416,50,DO,'Dấu hiệu mình đang chối bỏ (web gợi ý): bực với người cảnh|báo, tìm lý do bác bỏ trước khi nghe hết, muốn giấu người thân.|FTC khuyên: kể với người thân và để ý nếu họ lo lắng.',{s:10,a:'start',v:DOD});
n+=chuthich(412,'Sơ đồ do web vẽ; không phải quy trình chính thức của cơ quan nào.');
return svg(id,422,'Bốn bước dừng, nghe hết, đối chiếu, xác minh khi được cảnh báo lừa đảo, kèm căn cứ',n)}

/* ===== tl11 ===== */
function tl11vong(){var id='j11a',n=ch(220,22,'Tách phần mình kiểm soát được khi lướt tin xấu',{s:13,a:'middle',b:1});
n+='<rect x="12" y="34" width="416" height="250" rx="8" fill="'+XAM+'" stroke="'+VIEN+'" stroke-width="1.2"/>';
n+=ch(22,52,'KHÔNG kiểm soát được: thiên tai, chiến sự, quyết định|của người khác, thuật toán sẽ đưa tin gì tiếp theo.',{s:10.5,b:0,lh:14});
n+='<rect x="40" y="84" width="360" height="190" rx="8" fill="'+VANG+'" stroke="'+VIEN+'" stroke-width="1.2"/>';
n+=ch(50,102,'ẢNH HƯỞNG MỘT PHẦN: góp ý, ủng hộ, bình|luận tử tế, báo cáo tin sai cho nền tảng.',{s:10.5,lh:14});
n+='<rect x="70" y="134" width="300" height="130" rx="8" fill="'+LUC+'" stroke="'+LD+'" stroke-width="1.4"/>';
n+=ch(82,154,'KIỂM SOÁT ĐƯỢC:|• lướt bao lâu, lúc nào|• theo dõi nguồn nào, tắt thông báo|• một việc nhỏ làm ngay sau khi đọc|• ngủ, ăn, gặp người thân',{s:10.5,lh:20,c:'#1b4d1e'});
n+=hop(12,294,416,40,DO,'Holman 2014: người xem từ 6 giờ tin về vụ đánh bom Boston mỗi|ngày có căng thẳng cấp tính cao hơn cả người có mặt tại chỗ.',{s:10,a:'start',v:DOD});
n+=hop(12,342,416,40,XANH,'Maier và Seligman 2016: bị động là phản ứng mặc định; nhận ra mình|kiểm soát được mới là điều được học và giúp thoát bị động.',{s:10,a:'start',v:XD});
n+=chuthich(402,'Sơ đồ do web vẽ để áp ý tưởng của nguồn vào việc đọc tin.');
return svg(id,412,'Ba vùng lồng nhau: không kiểm soát được, ảnh hưởng một phần, kiểm soát được, khi đọc tin xấu',n)}

function tl11thang(){var id='j11b',n=ch(220,22,'Bậc thang việc nhỏ: lấy lại trải nghiệm kiểm soát',{s:13,a:'middle',b:1});
n+=ch(220,40,'Ví dụ do web soạn cho người đang thấy “làm gì cũng vô ích”',{s:10,a:'middle',c:'#555',i:1});
var t=['Tắt thông báo|tin một ngày','Đi bộ quanh|nhà một vòng','Dọn xong|một ngăn bàn','Gửi một|email việc dở','Xong một việc|lớn đã hoãn'],f=[XANH,XANH,LUC,LUC,VANG];
for(var i=0;i<5;i++){var x=20+i*80,top=320-(i+1)*44;n+='<rect x="'+x+'" y="'+top+'" width="80" height="'+((i+1)*44)+'" fill="'+f[i]+'" stroke="'+VIEN+'" stroke-width="1.2"/>';
n+=ch(x+40,top+16,t[i],{s:10,a:'middle',lh:13});n+=ch(x+40,top-5,'Bậc '+(i+1),{s:10,a:'middle',b:1,c:XD})}
n+=hop(12,330,416,40,LUC,'Quy tắc chọn bậc: chắc chắn làm được, thấy kết quả ngay, ghi lại.|Xong bậc này mới lên bậc sau; trượt thì hạ xuống bậc nhỏ hơn.',{s:10,a:'start',v:LD});
n+=hop(12,378,416,40,XANH,'Ekers 2014: 26 thử nghiệm, 1.524 người trầm cảm: kích hoạt hành vi|tốt hơn nhóm chứng (SMD −0,74); chất lượng phần lớn nghiên cứu thấp.',{s:10,a:'start',v:XD});
n+=chuthich(436,'Sơ đồ do web vẽ; nguồn không quy định số bậc hay thời gian mỗi bậc.');
return svg(id,446,'Bậc thang năm việc nhỏ từ dễ đến khó, kèm quy tắc chọn bậc và bằng chứng về kích hoạt hành vi',n)}

function tl11phieu(){var id='j11c',n=ch(220,22,'Phiếu ghi thành công nhỏ và vạch đỏ cần gặp chuyên gia',{s:13,a:'middle',b:1});
var h=[['Thứ Hai','Tắt thông báo tin|cả buổi tối','Ngủ sớm hơn|mọi hôm','Mình tự chọn tắt,|không ai nhắc'],['Thứ Ba','Gửi email việc dở','Có người trả lời','Mình viết và gửi'],['Thứ Tư','','',''],['…','','','']];h[0].mh=1;h[1].mh=1;
n+=bang(12,34,[62,118,108,128],['Ngày','Việc nhỏ đã làm','Kết quả thấy được','Phần do chính mình'],h,{rh:32});
n+=hop(12,206,416,40,XANH,'Vì sao có cột cuối: Mezulis 2004 (266 nghiên cứu): mẫu trầm cảm|ít ghi công cho mình nhất (d = 0,21; mẫu khoẻ mạnh d = 1,28).',{s:10,a:'start',v:XD});
n+='<rect x="12" y="256" width="416" height="118" rx="6" fill="'+DO+'" stroke="'+DOD+'" stroke-width="1.4"/>';
n+=ch(22,274,'VẠCH ĐỎ: dừng tự tập, đi gặp chuyên gia',{s:11,b:1,c:DOD});
n+=ch(22,294,'• Buồn, trống rỗng hoặc mất hứng thú gần như cả ngày, gần|  như mỗi ngày, từ hai tuần trở lên (WHO).|• Bảng hỏi PHQ-9 từ 10 điểm: cần bác sĩ đánh giá (Kroenke 2001).|• Có ý nghĩ chết, tự hại: nói ngay với người tin cậy, nhân viên y tế;|  nguy hiểm tức thời thì gọi cấp cứu (WHO). Xem thêm bài tl22.',{s:10,lh:15});
n+=chuthich(394,'Sơ đồ do web vẽ; hai dòng tô vàng là ví dụ do web soạn.');
return svg(id,404,'Phiếu ghi việc nhỏ đã làm, kết quả, phần do mình, và các vạch đỏ cần gặp chuyên gia',n)}

window.HINH_TL_J={tl15nhan:tl15nhan(),tl15phieu:tl15phieu(),tl15lua:tl15lua(),tl11vong:tl11vong(),tl11thang:tl11thang(),tl11phieu:tl11phieu()};
})();
