(function(){
var VIEN='#33475b',XANH='#e3effa',VANG='#fff4d6',DO='#fde3e1',LUC='#e4f4e4',TIM='#efe4f7',XAM='#f2f2f2',DOD='#b3261e';
function svg(id,h,tieude,n){return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 '+h+'" width="100%" font-family="sans-serif" style="max-width:640px;display:block;margin:8px auto;background:#fff;border:1px solid #ddd;border-radius:10px"><title>'+tieude+'</title><defs><marker id="'+id+'" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="'+VIEN+'"/></marker><marker id="'+id+'d" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="'+DOD+'"/></marker></defs>'+n+'</svg>'}
/* chữ nhiều dòng: dòng cách bằng |, dòng bắt đầu bằng ! tô đỏ đậm */
function ch(x,y,t,o){o=o||{};var s=o.s||11,lh=o.lh||Math.round(s*1.3),p=t.split('|'),r='<text x="'+x+'" y="'+y+'" font-size="'+s+'" fill="'+(o.c||'#222')+'"'+(o.a?' text-anchor="'+o.a+'"':'')+(o.b?' font-weight="bold"':'')+(o.i?' font-style="italic"':'')+'>';
for(var i=0;i<p.length;i++){var d=p[i],dd='';if(d.charAt(0)==='!'){d=d.slice(1);dd=' fill="'+DOD+'" font-weight="bold"'}r+='<tspan x="'+x+'" dy="'+(i?lh:0)+'"'+dd+'>'+d+'</tspan>'}return r+'</text>'}
function hop(x,y,w,h,f,t,o){o=o||{};var r='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="6" fill="'+f+'" stroke="'+(o.v||VIEN)+'" stroke-width="1.2"'+(o.dash?' stroke-dasharray="4 3"':'')+'/>';
var n=t.split('|').length,s=o.s||11,lh=Math.round(s*1.3),ty=y+h/2-(n-1)*lh/2+s*0.36;return r+ch(o.a==='start'?x+8:x+w/2,ty,t,{s:s,a:o.a||'middle',b:o.b,c:o.c})}
function mt(x1,y1,x2,y2,id,o){o=o||{};return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+(o.do?DOD:VIEN)+'" stroke-width="1.4"'+(o.dash?' stroke-dasharray="5 4"':'')+' marker-end="url(#'+id+(o.do?'d':'')+')"/>'}
function ln(x1,y1,x2,y2,c,w,o){o=o||{};return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round"'+(o.dash?' stroke-dasharray="4 3"':'')+'/>'}
function chuthich(y,t){return ch(220,y,t,{s:10,a:'middle',c:'#555',i:1})}
/* bảng: cột w[], hàng đầu là tiêu đề (nền xanh), các hàng sau; ô dùng | để xuống dòng; trả về {n,y} */
function bang(y0,w,rows,o){o=o||{};var n='',y=y0,x0=10,s=o.s||10;
for(var r=0;r<rows.length;r++){var k=1;for(var c=0;c<w.length;c++)k=Math.max(k,(rows[r][c]||'').split('|').length);var h=k*13+10,x=x0;
for(c=0;c<w.length;c++){n+='<rect x="'+x+'" y="'+y+'" width="'+w[c]+'" height="'+h+'" fill="'+(r===0?XANH:(o.mau&&o.mau[r]?o.mau[r]:'#fff'))+'" stroke="#999"/>';n+=ch(x+5,y+15,rows[r][c]||'',{s:s,b:r===0,lh:13,c:(r>0&&o.xam&&o.xam[r])?'#777':'#222'});x+=w[c]}y+=h}
return {n:n,y:y}}

/* tl9 – 1. Đăng bài vì điều gì */
function dongLuc(){var id='tlf1',n=ch(220,22,'Tôi đăng bài này vì điều gì?',{s:13,a:'middle',b:1});
n+=ch(220,40,'Tự phân loại lý do trước khi bấm đăng',{s:10.5,a:'middle',c:'#555'});
n+=hop(10,52,205,78,LUC,'Vì bản thân việc đó|(động lực tự thân)|Việc viết, vẽ, quay, chụp|thú vị hoặc có ý nghĩa với tôi',{s:10.5});
n+=hop(225,52,205,78,VANG,'Vì kết quả bên ngoài|(động lực bên ngoài)|Lượt thích, lượt xem, tiền,|sợ bị thuật toán bỏ quên',{s:10.5});
n+=ch(220,148,'Hai loại có thể cùng có mặt trong một bài đăng: không phải chọn một.',{s:10,a:'middle',i:1,c:'#444'});
n+=hop(10,160,420,48,XANH,'Câu hỏi thử: “Nếu không ai nhìn thấy số lượt thích của bài này,|tôi có còn muốn làm nó không?”',{s:11,b:1});
n+=ch(10,232,'Ước lượng: bao nhiêu phần lý do là từ bên ngoài?',{s:10.5,b:1});
for(var i=0;i<=10;i++){var x=20+i*40;n+='<rect x="'+(x-15)+'" y="242" width="30" height="24" rx="4" fill="'+(i<4?LUC:(i<7?XAM:VANG))+'" stroke="#999"/>'+ch(x,258,String(i),{s:11,a:'middle'})}
n+=ch(20,282,'0 = hoàn toàn vì thích',{s:9.5,c:'#555'})+ch(420,282,'10 = hoàn toàn vì like, view',{s:9.5,a:'end',c:'#555'});
n+=hop(10,294,420,46,DO,'!Lỗi hay gặp|Tự cho rằng mình “chỉ đăng cho vui” mà không ghi lại thật; hoặc tự trách mình|vì có động lực bên ngoài, trong khi động lực bên ngoài không có gì xấu.',{s:9.5,a:'start'});
n+=chuthich(358,'Sơ đồ do web vẽ dựa trên định nghĩa của Ryan và Deci (2000),')+chuthich(372,'không phải hình của nguồn. Thang 0–10 là công cụ tự ước lượng')+chuthich(386,'do web đề nghị, chưa được kiểm định.');
return svg(id,396,'Sơ đồ tự phân loại lý do đăng bài: vì bản thân việc đó hay vì kết quả bên ngoài, kèm thang tự ước lượng 0 đến 10',n)}

/* tl9 – 2. Đặt mục tiêu theo ba nhu cầu */
function baNhuCau(){var id='tlf2',n=ch(220,22,'Viết lại mục tiêu theo ba nhu cầu cơ bản',{s:13,a:'middle',b:1});
n+=ch(220,40,'Theo thuyết tự quyết của Ryan và Deci (2000)',{s:10.5,a:'middle',c:'#555'});
var C=[['Tự chủ','Tôi là người chọn|việc mình làm','Hỏi: phần nào|của mục tiêu do|chính tôi chọn?',XANH],['Năng lực','Tôi làm được|và đang tiến bộ','Hỏi: tôi đo sự|tiến bộ của mình|bằng gì?',LUC],['Gắn kết','Tôi được kết nối|với người khác','Hỏi: việc này|nối tôi với|những ai?',TIM]];
for(var i=0;i<3;i++){var x=10+i*143;n+=hop(x,52,134,36,C[i][3],C[i][0],{s:12,b:1});n+=hop(x,92,134,40,'#fff',C[i][1],{s:10,v:'#bbb'});n+=hop(x,136,134,54,C[i][3],C[i][2],{s:10})}
n+=hop(10,204,420,40,DO,'Mục tiêu cũ (ví dụ): “Mỗi video phải đạt 10.000 lượt xem”|Thước đo nằm hoàn toàn ngoài tay mình, do thuật toán và người xem quyết định',{s:10});
n+=mt(220,244,220,258,id);
n+=hop(10,260,420,82,LUC,'Mục tiêu viết lại (ví dụ):|• Tự chọn một chủ đề mình muốn làm mỗi tuần (tự chủ)|• Học một kỹ năng cụ thể và so video mới với video cũ của chính mình (năng lực)|• Trả lời bình luận của những người xem quen (gắn kết)',{s:10,a:'start'});
n+=ch(220,360,'Lượt xem vẫn có thể theo dõi, nhưng là thông tin để học,',{s:10,c:'#333',a:'middle'})+ch(220,374,'không phải thước đo duy nhất.',{s:10,c:'#333',a:'middle'});
n+=chuthich(394,'Sơ đồ do web vẽ; định nghĩa ba nhu cầu lấy từ Ryan và Deci (2000).');
n+=chuthich(408,'Hai mục tiêu là ví dụ do web soạn; cách viết lại là đề nghị')+chuthich(422,'của web, chưa được thử nghiệm riêng.');
return svg(id,432,'Ba nhu cầu tự chủ, năng lực, gắn kết và ví dụ viết lại mục tiêu “10.000 lượt xem” thành mục tiêu đáp ứng ba nhu cầu',n)}

/* tl9 – 3. Phiếu ghi lượt thích và cảm xúc */
function phieu9(){var id='tlf3',n=ch(220,22,'Phiếu ghi: lượt thích, cảm xúc và lý do đăng',{s:13,a:'middle',b:1});
var t=bang(34,[50,76,82,72,68,72],[['Ngày','Tôi đăng gì','Lý do chính|(trong hay|ngoài, 0–10)','Số lần mở|xem lượt|thích','Tâm trạng|sau 1 giờ|(0–10)','Không ai|thấy like,|còn làm?'],['Ngày 1','Tranh vẽ|màu nước','3: chủ yếu|vì thích','2 lần','7','Có'],['Ngày 2','Video ngắn|theo trào lưu','8: vì muốn|nhiều view','15 lần','4','Chắc không'],['Ngày 3','','','','',''],['…','','','','',''],['Ngày 14','','','','','']],{xam:{1:1,2:1}});
n+=t.n;var y=t.y+10;
n+=hop(10,y,420,58,XANH,'Cuối kỳ, so sánh: những ngày lý do chủ yếu từ bên ngoài và mở xem like nhiều lần|có đi kèm tâm trạng thấp hơn không? Việc nào bạn vẫn muốn làm dù không ai thấy?|Đó là dấu hiệu của động lực tự thân nên được giữ.',{s:9.5,a:'start'});
y+=66;n+=hop(10,y,420,44,DO,'!Lỗi hay gặp|Chỉ ghi những ngày vui; ghi tâm trạng ngay lúc vừa thấy like thay vì sau một giờ.',{s:9.5,a:'start'});
n+=chuthich(y+62,'Phiếu do web thiết kế; hai dòng xám là ví dụ giả định. Ghi 14 ngày và mốc “sau 1 giờ”')+chuthich(y+76,'là đề nghị của web: nguồn không quy định thời gian.');
return svg(id,y+86,'Phiếu ghi 14 ngày: đăng gì, lý do trong hay ngoài, số lần mở xem lượt thích, tâm trạng sau một giờ, có còn làm nếu không ai thấy',n)}

/* tl9 – 4. Chuỗi ngày đứt: hai cách phản ứng */
function chuoi(){var id='tlf4',n=ch(220,22,'Khi chuỗi ngày học bị đứt: hai cách phản ứng',{s:13,a:'middle',b:1});
for(var i=0;i<10;i++){var x=20+i*41,f=i<6?LUC:(i===6?DO:XAM);n+='<rect x="'+x+'" y="38" width="34" height="34" rx="5" fill="'+f+'" stroke="#999"/>'+ch(x+17,53,'Ngày',{s:8.5,a:'middle',c:'#444'})+ch(x+17,66,String(i+1),{s:10,a:'middle',b:1,c:i===6?DOD:'#222'})}
n+=ch(163,90,'Ngày 7: quên học, chuỗi bị đứt',{s:10,c:DOD,b:1});
n+=mt(150,96,90,118,id,{do:1})+mt(290,96,350,118,id);
n+=hop(10,120,205,84,DO,'Tự trách: “Mình hỏng rồi”|Nghiên cứu: chuỗi đứt làm giảm|tham gia mạnh hơn khi người ta|tự trách vì đứt chuỗi',{s:10});
n+=hop(225,120,205,84,LUC,'Coi là gián đoạn sửa được|Nghiên cứu: tác dụng giảm yếu|hơn khi có thể sửa chuỗi|(ví dụ: học bù, nối lại)',{s:10});
n+=hop(10,218,420,62,VANG,'Chú ý: giữ chuỗi có thể tự trở thành mục tiêu. Hãy ghi mục tiêu thật|bên cạnh chuỗi, ví dụ: “hiểu được một đoạn hội thoại ngắn”, và mỗi tuần|tự hỏi mình đang học để hiểu hay chỉ để giữ con số.',{s:10,a:'start'});
n+=hop(10,292,420,46,XAM,'Trò chơi hoá có tác dụng nhỏ: phân tích tổng hợp thấy động lực tăng g = 0,36|nhưng kém ổn định giữa các nghiên cứu (Sailer và Homner, 2020).',{s:9.5,a:'start'});
n+=chuthich(356,'Sơ đồ do web vẽ tóm tắt kết quả của Silverman và Barasch (2023),')+chuthich(370,'không phải hình của nguồn. Tóm tắt nghiên cứu không nêu Duolingo;')+chuthich(384,'áp dụng cho ứng dụng học là suy luận của web.');
return svg(id,394,'Chuỗi ngày học bị đứt ở ngày 7 và hai cách phản ứng: tự trách thì dễ bỏ, coi là gián đoạn sửa được thì ít ảnh hưởng',n)}

/* tl6 – 1. Tự kiểm một ký ức hay hình ảnh lan truyền */
function kiemKyUc(){var id='tlf5',n=ch(220,22,'Năm bước tự kiểm một ký ức hay hình ảnh lan truyền',{s:13,a:'middle',b:1});
var B=[['Bước 1. Ghi lại điều mình nhớ, càng cụ thể|càng tốt, trước khi tra cứu bất cứ gì',XANH,'Bartlett 1932:|nhớ là dựng lại'],
['Bước 2. Lần đầu mình gặp nó ở đâu: tận mắt,|trên mạng, hay nghe người khác kể?',XANH,'Johnson 1993:|nguồn của ký ức|dễ bị nhầm'],
['Bước 3. Mình đã tưởng tượng, kể lại nó bao|nhiêu lần? Nó có quá hợp ý mình không?',VANG,'Scoboria 2017:|tưởng tượng;|Murphy 2019'],
['Bước 4. Tìm bản ghi gốc: báo chính thống,|cơ quan chức năng, ảnh hay video có ngày giờ',XANH,'Cách tìm là|đề nghị của web'],
['Bước 5. Bản ghi gốc khớp, khác hay không có?|Ghi kết quả, kể cả khi mình đã nhớ sai',XANH,'Loftus 2005: ký|ức giả vẫn kể|rất tự tin']];
var y=36;for(var i=0;i<B.length;i++){n+=hop(10,y,300,42,B[i][1],B[i][0],{s:10.5});n+=hop(318,y,112,42,'#fff',B[i][2],{s:9.5,v:'#bbb'});if(i<B.length-1)n+=mt(160,y+42,160,y+54,id);y+=56}
n+=mt(100,y-14,100,y+2,id)+mt(290,y-14,290,y+2,id,{do:1});
n+=hop(10,y+4,190,46,LUC,'Khớp bản ghi gốc: ký ức|đáng tin hơn ở ý chính',{s:10.5});
n+=hop(210,y+4,220,46,DO,'Khác hoặc không có: coi là chưa|xác nhận, không kể như sự thật',{s:10.5,b:1});
n+=chuthich(y+68,'Sơ đồ do web vẽ để tóm tắt các bước trong bài, không phải hình của nguồn.');
n+=chuthich(y+82,'Ô nhỏ bên phải ghi căn cứ của từng bước. Làm trong bao lâu: nguồn không quy định.');
return svg(id,y+92,'Sơ đồ năm bước tự kiểm một ký ức hay hình ảnh lan truyền: ghi lại, xét nguồn, xét tưởng tượng và độ hợp ý, tìm bản ghi gốc, so sánh',n)}

/* tl6 – 2. Phiếu ghi ngay sự việc */
function nhatKy(){var id='tlf6',n=ch(220,22,'Phiếu ghi ngay một sự việc quan trọng',{s:13,a:'middle',b:1});
n+=hop(10,34,205,30,'#fff','Ghi lúc: ngày … giờ …',{s:10.5,a:'start',v:'#bbb'})+hop(225,34,205,30,'#fff','Sự việc xảy ra lúc: …',{s:10.5,a:'start',v:'#bbb'});
var R=[['1. Điều tôi tận mắt thấy, tận tai nghe','Chỉ ghi điều giác quan của mình nhận được',LUC],['2. Điều người khác kể lại (ghi rõ ai kể)','Để riêng, không trộn vào mục 1',VANG],['3. Điều tôi suy đoán hoặc tự giải thích','Ghi rõ đây là suy đoán',TIM],['4. Tôi chắc chắn đến đâu (0–10), vì sao?','Mức chắc chắn không bảo đảm là đúng',XAM]];
var y=74;for(var i=0;i<4;i++){n+='<rect x="10" y="'+y+'" width="420" height="52" rx="6" fill="'+R[i][2]+'" stroke="'+VIEN+'" stroke-width="1.2"/>'+ch(18,y+17,R[i][0],{s:11,b:1})+ch(18,y+33,R[i][1],{s:9.5,c:'#555',i:1})+ln(18,y+44,420,y+44,'#aaa',1,{dash:1});y+=58}
n+=hop(10,y+2,205,62,'#fff','Vì sao tách mục 1 và 2:|ký ức có thể “lây” từ lời|người cùng chứng kiến|(Roediger và cộng sự, 2001)',{s:9.5,v:'#bbb'});
n+=hop(225,y+2,205,62,'#fff','Vì sao ghi sớm: thông tin|nhận sau sự việc có thể|chen vào ký ức (Loftus và|Palmer, 1974; Loftus, 2005)',{s:9.5,v:'#bbb'});
n+=chuthich(y+84,'Phiếu do web thiết kế dựa trên các nghiên cứu trên; chưa được thử nghiệm riêng.');
n+=chuthich(y+98,'Ghi sau bao lâu là đủ sớm: nguồn không quy định.');
return svg(id,y+108,'Phiếu ghi ngay một sự việc: thời điểm, điều tận mắt thấy, điều người khác kể, điều suy đoán, mức chắc chắn',n)}

/* tl6 – 3. Bảy dấu hiệu cuộc gọi deepfake */
function deepfake(){var id='tlf7',n=ch(220,22,'Bảy dấu hiệu cuộc gọi video có thể là deepfake',{s:13,a:'middle',b:1});
n+=ch(220,40,'Theo Cục An toàn thông tin, Bộ Thông tin và Truyền thông (5/2023)',{s:10,a:'middle',c:'#555'});
var D=['Cuộc gọi rất ngắn,|chỉ vài giây','Khuôn mặt thiếu cảm xúc,|đơ, cứng','Tư thế lủng củng; đầu và|thân không khớp nhau','Màu da, ánh sáng lạ;|bóng đổ sai chỗ','Tiếng không khớp hình,|có tạp âm hoặc không tiếng','Ngắt giữa chừng, viện|cớ mất sóng, sóng yếu'];
for(var i=0;i<6;i++){var x=10+(i%2)*215,y=52+Math.floor(i/2)*50;n+=hop(x,y,205,42,i%2?XANH:'#eef5fc',(i+1)+'. '+D[i],{s:10})}
n+=hop(10,204,420,40,DO,'7. Đề nghị chuyển tiền vào tài khoản không đứng tên người gọi',{s:10.5,b:1});
n+=hop(10,256,420,40,LUC,'Khuyến cáo chính thức trong nguồn: luôn cảnh giác và giữ bình tĩnh.|Thấy dấu hiệu số 7 thì không chuyển tiền.',{s:10});
n+=hop(10,308,420,46,XAM,'Nguồn chính thức đã đọc chỉ nói về cuộc gọi video. Với ảnh tĩnh lan truyền,|nguồn chính thức đã đọc không đưa dấu hiệu riêng, nên web không tự đặt ra.',{s:9.5,a:'start'});
n+=chuthich(372,'Bảy dấu hiệu lấy từ thông báo của Cục An toàn thông tin do báo VOV đăng;')+chuthich(386,'bố cục do web vẽ.');
return svg(id,396,'Bảy dấu hiệu nhận diện cuộc gọi video deepfake theo Cục An toàn thông tin, Bộ Thông tin và Truyền thông',n)}

/* tl6 – 4. Hỏi mà không cấy ký ức */
function hoiMo(){var id='tlf8',n=ch(220,22,'Hỏi lại một sự việc mà không cấy thêm ký ức',{s:13,a:'middle',b:1});
n+=hop(10,36,205,30,DO,'Câu hỏi gợi ý (nên tránh)',{s:11,b:1})+hop(225,36,205,30,LUC,'Câu hỏi mở (nên dùng trước)',{s:11,b:1});
n+=hop(10,72,205,62,'#fff','“Lúc hai xe đâm sầm vào nhau,|xe chạy nhanh cỡ nào?”|Từ “đâm sầm” đã gợi sẵn|một vụ va mạnh',{s:10,v:'#bbb'});
n+=hop(225,72,205,62,'#fff','“Bạn kể lại xem bạn đã thấy|gì lúc hai xe chạm nhau.”|Người kể tự chọn chi tiết',{s:10,v:'#bbb'});
n+=hop(10,140,205,50,'#fff','“Có phải bạn A đã đẩy con|trước không?”',{s:10,v:'#bbb'});
n+=hop(225,140,205,50,'#fff','“Con kể lại chuyện gì|đã xảy ra đi.”',{s:10,v:'#bbb'});
n+=hop(10,204,420,40,XANH,'Bằng chứng: chỉ đổi một động từ trong câu hỏi, một tuần sau 16/50 người “nhớ”|ra kính vỡ so với 7/50 người; phim không hề có kính vỡ (Loftus và Palmer, 1974).',{s:9.5,a:'start'});
var S=['1. Hỏi mở, để người kể|nói hết','2. Mới hỏi chi tiết, không|đưa sẵn chi tiết','3. Ghi lại lời kể|gần nguyên văn'];
for(var i=0;i<3;i++){var x=10+i*143;n+=hop(x,258,134,42,VANG,S[i],{s:10});if(i<2)n+=mt(x+134,279,x+143,279,id)}
n+=chuthich(320,'Thứ tự ba bước là đề nghị của web dựa trên nghiên cứu về câu hỏi gợi ý;');
n+=chuthich(334,'câu “đâm sầm” theo thí nghiệm gốc, các câu khác do web soạn.');
return svg(id,344,'So sánh câu hỏi gợi ý và câu hỏi mở, kèm ba bước hỏi lại một sự việc mà không cấy thêm ký ức',n)}

window.HINH_TL_F={dongLuc:dongLuc(),baNhuCau:baNhuCau(),phieu9:phieu9(),chuoi:chuoi(),kiemKyUc:kiemKyUc(),nhatKy:nhatKy(),deepfake:deepfake(),hoiMo:hoiMo()};
})();
