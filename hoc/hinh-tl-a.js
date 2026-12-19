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

/* tl4 – 1. Năm bước kiểm tin trước khi chia sẻ */
function kiemTin(){var id='tla1',n=ch(220,22,'Năm bước kiểm một tin trước khi chia sẻ',{s:13,a:'middle',b:1});
var B=[['Bước 1. Dừng lại, chưa bấm chia sẻ|và chưa chuyển tiếp vào nhóm',XANH,'!Dừng bao lâu:|!nguồn không|!quy định'],
['Bước 2. Tự hỏi: “Tin này có chính xác không?”|Thử chấm độ chính xác trong đầu',XANH,'Pennycook 2021:|nhắc chú ý độ|chính xác'],
['Bước 3. Tin làm mình sợ, giận, bất ngờ,|hay rất hợp ý mình? Càng phải kiểm kỹ',VANG,'Vosoughi 2018:|tin giả mới lạ,|gây sợ, ngạc nhiên'],
['Bước 4. Ai đưa tin đầu tiên? Cơ quan chức|năng, báo chính thống xác nhận hay bác bỏ?',XANH,'Công an khuyến|cáo kiểm chứng|trước khi chia sẻ'],
['Bước 5. Bằng chứng là gì: tài liệu, người|thật, hay chỉ là lời kể và cảm giác?',XANH,'Lord 1979: dùng|một tiêu chuẩn|cho cả hai phía']];
var y=36;for(var i=0;i<B.length;i++){n+=hop(10,y,300,42,B[i][1],B[i][0],{s:10.5});n+=hop(318,y,112,42,'#fff',B[i][2],{s:9.5,v:'#bbb'});if(i<B.length-1)n+=mt(160,y+42,160,y+54,id);y+=56}
n+=mt(100,y-14,100,y+2,id)+mt(290,y-14,290,y+2,id,{do:1});
n+=hop(10,y+4,190,46,LUC,'Kiểm được và đúng: có thể|chia sẻ, ghi kèm nguồn gốc',{s:10.5});
n+=hop(210,y+4,220,46,DO,'Sai hoặc không kiểm được:|không chia sẻ, không bình luận',{s:10.5,b:1});
n+=chuthich(y+68,'Sơ đồ do web vẽ để tóm tắt các bước trong bài, không phải hình của nguồn.');
n+=chuthich(y+82,'Ô nhỏ bên phải ghi nguồn của từng bước;')+chuthich(y+96,'bước không có nghiên cứu riêng là đề nghị của web.');
return svg(id,y+106,'Sơ đồ năm bước kiểm một tin trước khi chia sẻ: dừng lại, hỏi độ chính xác, để ý cảm xúc, tìm nguồn gốc, xét bằng chứng',n)}

/* tl4 – 2. Năm kỹ thuật thao túng trong các video tiêm chủng */
function kyThuat(){var id='tla2',n=ch(220,22,'Năm kỹ thuật thao túng cần nhận ra',{s:13,a:'middle',b:1});
n+=ch(220,40,'Roozenbeek và cộng sự (2022); d là độ lớn tác dụng nhận diện trong phòng thí nghiệm',{s:10,a:'middle',c:'#444'});
var K=[['Ngôn ngữ thao túng|cảm xúc · d = 0,49','“Kinh hoàng! Cha mẹ nào cũng phải xem ngay!”|Dồn cảm xúc mạnh, không đưa bằng chứng.'],
['Thiếu mạch lạc|d = 0,62','Cùng một bài vừa nói “thuốc vô hại” vừa nói|“thuốc rất độc”: lý lẽ tự mâu thuẫn.'],
['Lưỡng phân giả|d = 0,68','“Hoặc bạn tin tôi, hoặc bạn đang hại con.”|Giả vờ như chỉ có hai lựa chọn.'],
['Đổ lỗi cho vật tế|thần · d = 0,28','“Mọi chuyện xấu đều do nhóm người X gây ra.”|Đổ hết lỗi cho một nhóm người.'],
['Công kích cá nhân|d = 0,45','“Người đó học dở thì nói gì cũng sai.”|Chê con người thay vì xét lý lẽ.']];
var y=52;for(var i=0;i<K.length;i++){n+=hop(10,y,140,44,TIM,K[i][0],{s:10.5,b:1});n+=mt(150,y+22,160,y+22,id);n+=hop(162,y,268,44,'#fff',K[i][1],{s:10,a:'start'});y+=52}
n+=chuthich(y+10,'Tên kỹ thuật và chỉ số d lấy từ nguồn; câu ví dụ do web soạn để minh hoạ.');
n+=chuthich(y+24,'Ngoài thực địa trên YouTube, mức tăng nhận diện chỉ khoảng 5%.');
return svg(id,y+34,'Bảng năm kỹ thuật thao túng: ngôn ngữ cảm xúc, thiếu mạch lạc, lưỡng phân giả, đổ lỗi vật tế thần, công kích cá nhân, kèm ví dụ minh hoạ',n)}

/* tl4 – 3. Tự kiểm bảng tin */
function bangTin(){var id='tla3',n=ch(220,22,'Tự kiểm 20 bài đầu tiên trên bảng tin của bạn',{s:13,a:'middle',b:1});
var t=bang(34,[34,146,60,60,60,60],[['Bài','Ai đăng, nguồn nào','Cùng ý|tôi','Ngược ý|tôi','Trung|lập','Không rõ|nguồn'],['1','Trang tin A','✓','','',''],['2','Nhóm hội cha mẹ B','','','','✓'],['3','Báo chính thống C','','','✓',''],['…','…','','','',''],['20','Người quen D','✓','','',''],['Tổng','(đếm từng cột)','…/20','…/20','…/20','…/20']],{xam:{1:1,2:1,3:1,5:1}});
n+=t.n;var y=t.y+10;
n+=hop(10,y,420,44,VANG,'Nyhan 2023: trên Facebook, nội dung từ nguồn cùng phe chiếm|phần lớn những gì người dùng trưởng thành ở Mỹ nhìn thấy.',{s:10.5,a:'start'});
n+=hop(10,y+52,420,58,XANH,'Thí nghiệm 23.377 người: giảm nguồn cùng phe từ 53,7% xuống 36,2%|trong ba tháng, tám thước đo thái độ không đổi đo được. Guess 2023:|bảng tin xếp theo thời gian cũng không giảm phân cực đáng kể.',{s:10,a:'start'});
n+=chuthich(y+128,'Bảng do web vẽ; ba dòng mẫu màu xám là ví dụ giả định.')+chuthich(y+142,'Số bài cần đếm (20) do web đề nghị; nguồn không quy định.');
return svg(id,y+152,'Bảng tự kiểm 20 bài đầu tiên trên bảng tin, chia theo cùng ý, ngược ý, trung lập, không rõ nguồn, kèm kết quả nghiên cứu Nyhan 2023 và Guess 2023',n)}

/* tl4 – 4. Phiếu ghi 7 ngày */
function phieu4(){var id='tla4',n=ch(220,22,'Phiếu ghi bảy ngày: thiên kiến xác nhận của chính tôi',{s:13,a:'middle',b:1});
var t=bang(34,[58,100,88,88,86],[['Ngày','Tin hay ý kiến|tôi tin ngay','Tôi đã tìm|bằng chứng|ngược chưa?','Tôi chấm hai|phía cùng một|tiêu chuẩn?','Kết luận|sau khi kiểm'],['Thứ 2','Tin “bắt cóc|trẻ em” ở chợ','Có: tìm trang|công an tỉnh','Có','Chưa xác|nhận: không|chia sẻ'],['Thứ 3','Bài chê đối thủ|của đội tôi thích','Chưa','Không: chỉ soi|bài ngược ý','Phải đọc lại|bài ngược ý'],['Thứ 4','','','',''],['…','','','',''],['Chủ nhật','','','','']],{xam:{1:1,2:1}});
n+=t.n;var y=t.y+10;
n+=hop(10,y,420,58,DO,'!Lỗi hay gặp|Chỉ ghi những lần mình kiểm đúng; chấm bài thuận ý dễ dãi hơn bài ngược ý|(đúng điều Lord và cộng sự 1979 đo được); bỏ cột “bằng chứng ngược” vì ngại.',{s:10,a:'start'});
n+=chuthich(y+76,'Phiếu do web thiết kế từ các nghiên cứu trong bài; hai dòng xám là ví dụ giả định.');
n+=chuthich(y+90,'Số ngày ghi (7) do web đề nghị; nguồn không quy định.');
return svg(id,y+100,'Phiếu ghi bảy ngày để tự phát hiện thiên kiến xác nhận, có cột tìm bằng chứng ngược và chấm cùng tiêu chuẩn',n)}

/* tl13 – 1. Tín hiệu số đông trên màn hình */
function tinHieu(){var id='tla5',n=ch(220,22,'Nhận diện tín hiệu số đông trên một bài đăng',{s:13,a:'middle',b:1});
n+='<rect x="14" y="38" width="170" height="282" rx="18" fill="#fafafa" stroke="'+VIEN+'" stroke-width="2"/>';
n+=ch(99,58,'Trang bán hàng (giả định)',{s:10,a:'middle',b:1});
n+='<rect x="26" y="66" width="146" height="84" fill="#dde3ea" stroke="#bbb"/>'+ch(99,112,'Ảnh sản phẩm',{s:10,a:'middle',c:'#555'});
n+=hop(26,160,146,26,'#fff','Lượt thích: 12,5 nghìn',{s:10.5,b:1});
n+=hop(26,194,146,26,'#fff','Lượt xem: 1,2 triệu',{s:10.5,b:1});
n+=hop(26,228,146,26,'#fff','Đã bán: 9.999',{s:10.5,b:1});
n+=hop(26,262,146,46,'#fff','“Chốt 2 hộp!”|“Hàng tốt lắm!”',{s:10.5,i:1});
n+=hop(212,40,218,72,VANG,'Muchnik 2013: một phiếu tích cực|giả đặt đầu tiên làm người sau|bình chọn tích cực nhiều hơn 32%,|điểm cuối cao hơn trung bình 25%.',{s:10,a:'start'});
n+=hop(212,122,218,58,DO,'Người theo dõi, lượt xem có thể là|giả, do máy hoặc tài khoản bị chiếm|tạo ra: FTC (Mỹ) cấm mua bán, 2024.',{s:10,a:'start'});
n+=hop(212,190,218,72,XANH,'Bình luận “chốt đơn” do ai viết?|Con số “đã bán” do ai đếm? Không|kiểm được thì chưa phải bằng chứng|về chất lượng (nhận định của web).',{s:10,a:'start'});
n+=ln(172,173,212,76,'#888',1,{dash:1})+ln(172,207,212,151,'#888',1,{dash:1})+ln(172,241,212,226,'#888',1,{dash:1})+ln(172,285,212,240,'#888',1,{dash:1});
n+=hop(212,272,218,48,LUC,'Tự hỏi: nếu che hết các con số,|tôi còn muốn thích, mua hay|bình luận nữa không?',{s:10,a:'start',b:1});
n+=chuthich(338,'Sơ đồ do web vẽ; trang bán hàng và các con số bên trái là giả định để minh hoạ.');
return svg(id,348,'Hình một bài đăng bán hàng giả định với lượt thích, lượt xem, số đã bán và bình luận, kèm chú thích nghiên cứu về tín hiệu số đông',n)}

/* tl13 – 2. Chờ và kiểm trước khi mua theo livestream */
function choKiem(){var id='tla6',n=ch(220,22,'Bài tập “chờ và kiểm” trước khi mua theo livestream',{s:13,a:'middle',b:1});
var B=[['1. Thấy lời giục: “Sắp hết hàng!”, “Chốt ngay!”,|“Hàng trăm nghìn người đang xem”',VANG],['2. Rời màn hình, chờ rồi mới quyết định|!Chờ bao lâu: nguồn không quy định',XANH],['3. Kiểm: nhãn và thành phần, thông tin công bố,|cơ quan chức năng đã cảnh báo hay xử lý chưa?',XANH],['4. Tự hỏi: mình muốn mua vì sản phẩm, hay vì|thấy đông người mua và người nổi tiếng khen?',XANH],['5. Kiểm được mới mua; không kiểm được thì bỏ qua',LUC]];
var y=36;for(var i=0;i<B.length;i++){n+=hop(10,y,420,40,B[i][1],B[i][0],{s:10.5});if(i<B.length-1)n+=mt(220,y+40,220,y+52,id);y+=52}
n+=hop(10,y+2,420,72,DO,'!Ca có thật: kẹo rau củ Kera|Tuổi Trẻ ngày 3/4/2026, dẫn kết luận của Cơ quan điều tra Bộ Công an:|sáu phiên livestream có hàng trăm nghìn lượt xem; hơn 129.000 hộp|bán cho hơn 56.000 khách; bột rau công bố 28,13%, thực tế 0,61–0,75%.',{s:10,a:'start'});
n+=chuthich(y+92,'Sơ đồ do web vẽ để tóm tắt các bước trong bài.')+chuthich(y+106,'Bước 2 và bước 4 là đề nghị của web, chưa có thử nghiệm riêng.');
return svg(id,y+116,'Sơ đồ năm bước chờ và kiểm trước khi mua hàng theo livestream, kèm số liệu ca kẹo rau củ Kera',n)}

/* tl13 – 3. Vòng phẫn nộ và danh sách trước khi bình luận */
function phanNo(){var id='tla7',n=ch(220,22,'Vòng tự khuếch đại của phẫn nộ trên mạng',{s:13,a:'middle',b:1});
n+=hop(10,40,190,50,DO,'Bài dùng từ ngữ|đạo đức kèm cảm xúc',{s:10.5,b:1});
n+=hop(240,40,190,50,VANG,'Lan xa hơn: mỗi từ như vậy|thêm khoảng 20% (Brady 2017)',{s:10});
n+=hop(240,130,190,50,VANG,'Người đăng nhận nhiều|lượt thích và chia sẻ',{s:10.5});
n+=hop(10,130,190,50,VANG,'Được gấp đôi lượt thích, chia sẻ:|hôm sau phẫn nộ nhiều hơn|2–3% (Brady 2021)',{s:9.5});
n+=mt(200,65,238,65,id)+mt(335,90,335,128,id)+mt(240,155,202,155,id)+mt(105,130,105,92,id);
n+=ch(220,106,'vòng',{s:10,a:'middle',c:'#555',i:1})+ch(220,119,'lặp lại',{s:10,a:'middle',c:'#555',i:1});
n+='<rect x="10" y="196" width="420" height="128" rx="6" fill="'+LUC+'" stroke="'+VIEN+'" stroke-width="1.2"/>';
n+=ch(20,214,'Trước khi bình luận vào một làn sóng phẫn nộ, tự hỏi:',{s:11,b:1});
n+=ch(20,233,'1. Người bị nhắm tới đã được cơ quan chức năng xác định chưa?|    Ca Reddit 2013: đám đông trên mạng nghi oan một sinh viên.|2. Mình viết vì thấy đúng, hay vì đang có nhiều người viết vậy?|3. Nếu mình nhầm, lời đã viết có rút lại được hậu quả không?|4. Chưa kiểm được thì chờ tin chính thức, chưa bình luận.',{s:10.5,lh:17});
n+=chuthich(342,'Sơ đồ do web vẽ từ hai nghiên cứu của Brady; bốn câu hỏi là đề nghị của web.');
n+=chuthich(356,'Số 2–3% là liên hệ quan sát được, chưa chứng minh nhân quả (theo tác giả).');
return svg(id,366,'Sơ đồ vòng tự khuếch đại của phẫn nộ trên mạng theo Brady 2017 và 2021, kèm bốn câu hỏi trước khi bình luận',n)}

/* tl13 – 4. Phiếu ghi áp lực đám đông */
function phieu13(){var id='tla8',n=ch(220,22,'Phiếu ghi: áp lực đám đông tôi gặp trong tuần',{s:13,a:'middle',b:1});
var t=bang(34,[58,96,100,80,86],[['Ngày','Tình huống|(mua, thích,|bình luận)','Tín hiệu số|đông tôi thấy','Tôi đã chờ|và kiểm gì?','Quyết định|cuối cùng'],['Thứ 2','Livestream|bán kem dưỡng','“Đã bán 9.999”,|bình luận chốt','Chờ đến tối,|tra nhãn','Không mua'],['Thứ 4','Làn sóng chê|một quán ăn','Hàng nghìn|bình luận chê','Chưa kiểm gì','Đã bình luận|theo đám đông'],['Thứ 5','','','',''],['…','','','',''],['Chủ nhật','','','','']],{xam:{1:1,2:1}});
n+=t.n;var y=t.y+10;
n+=hop(10,y,420,58,DO,'!Lỗi hay gặp|Coi con số lớn là bằng chứng chất lượng; chỉ ghi lần mình cưỡng lại được;|bình luận ngay khi đang giận rồi quên ghi lại.',{s:10,a:'start'});
n+=chuthich(y+76,'Phiếu do web thiết kế; hai dòng xám là ví dụ giả định.')+chuthich(y+90,'Ghi trong bao lâu: nguồn không quy định.');
return svg(id,y+100,'Phiếu ghi áp lực đám đông trong tuần: tình huống, tín hiệu số đông, đã chờ và kiểm gì, quyết định cuối',n)}

window.HINH_TL_A={kiemTin:kiemTin(),kyThuat:kyThuat(),bangTin:bangTin(),phieu4:phieu4(),tinHieu:tinHieu(),choKiem:choKiem(),phanNo:phanNo(),phieu13:phieu13()};
})();
