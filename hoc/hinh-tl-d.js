/* Hình SVG cho bài tl2, tl5 (ca mạng xã hội) — người viết d. Chạy được trên Safari iOS 16: chỉ dùng rect, line, polygon, text, tspan. */
(function(){
var VIEN='#33475b',XANH='#e3effa',VANG='#fff4d6',DO='#fde3e1',LUC='#e4f4e4',TIM='#efe4f7',XAM='#f2f2f2',DOD='#b3261e',XD='#2f6fb0',LD='#2e7d32';
function svg(id,h,tieude,n){return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 '+h+'" width="100%" font-family="sans-serif" style="max-width:640px;display:block;margin:8px auto;background:#fff;border:1px solid #ddd;border-radius:10px"><title>'+tieude+'</title><defs><marker id="'+id+'" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><polygon points="0,0 10,5 0,10" fill="'+VIEN+'"/></marker><marker id="'+id+'d" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><polygon points="0,0 10,5 0,10" fill="'+DOD+'"/></marker></defs>'+n+'</svg>'}
/* chữ nhiều dòng: dòng cách bằng |, dòng bắt đầu bằng ! tô đỏ đậm */
function ch(x,y,t,o){o=o||{};var s=o.s||11,lh=o.lh||Math.round(s*1.3),p=t.split('|'),r='<text x="'+x+'" y="'+y+'" font-size="'+s+'" fill="'+(o.c||'#222')+'"'+(o.a?' text-anchor="'+o.a+'"':'')+(o.b?' font-weight="bold"':'')+(o.i?' font-style="italic"':'')+'>';
for(var i=0;i<p.length;i++){var d=p[i],dd='';if(d.charAt(0)==='!'){d=d.slice(1);dd=' fill="'+DOD+'" font-weight="bold"'}r+='<tspan x="'+x+'" dy="'+(i?lh:0)+'"'+dd+'>'+d+'</tspan>'}return r+'</text>'}
function hop(x,y,w,h,f,t,o){o=o||{};var r='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="6" fill="'+f+'" stroke="'+(o.v||VIEN)+'" stroke-width="1.2"'+(o.dash?' stroke-dasharray="4 3"':'')+'/>';
var n=t.split('|').length,s=o.s||11,lh=Math.round(s*1.3),ty=y+h/2-(n-1)*lh/2+s*0.36;return r+ch(o.a==='start'?x+8:x+w/2,ty,t,{s:s,a:o.a||'middle',b:o.b,c:o.c})}
function mt(x1,y1,x2,y2,id,o){o=o||{};return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+(o.do?DOD:VIEN)+'" stroke-width="1.4"'+(o.dash?' stroke-dasharray="5 4"':'')+' marker-end="url(#'+id+(o.do?'d':'')+')"/>'}
function ln(x1,y1,x2,y2,c,w,o){o=o||{};return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+c+'" stroke-width="'+w+'"'+(o.dash?' stroke-dasharray="4 3"':'')+'/>'}
function so(x,y,k,c){return '<rect x="'+(x-8)+'" y="'+(y-8)+'" width="16" height="16" rx="8" fill="'+(c||DOD)+'"/>'+ch(x,y+4,String(k),{s:10,a:'middle',b:1,c:'#fff'})}
function chuthich(y,t){return ch(220,y,t,{s:10,a:'middle',c:'#555',i:1})}
/* bảng: cột = mảng độ rộng, tiêu đề = mảng chữ (có |), hàng = mảng mảng chữ */
function bang(x,y,cot,tieude,hang,o){o=o||{};var r='',hh=o.hh||36,rh=o.rh||30,xx,i,j,W=0;for(i=0;i<cot.length;i++)W+=cot[i];
xx=x;for(i=0;i<cot.length;i++){r+=hop(xx,y,cot[i],hh,XANH,tieude[i],{s:9.5,b:1});xx+=cot[i]}
for(j=0;j<hang.length;j++){xx=x;var yy=y+hh+j*rh;for(i=0;i<cot.length;i++){r+='<rect x="'+xx+'" y="'+yy+'" width="'+cot[i]+'" height="'+rh+'" fill="'+(hang[j].mh?VANG:'#fff')+'" stroke="'+VIEN+'" stroke-width="0.8"/>';var t=hang[j][i]||'',n=t.split('|').length;if(t)r+=ch(xx+cot[i]/2,yy+rh/2-(n-1)*6+3.5,t,{s:9,a:'middle',lh:12});xx+=cot[i]}}
return r}


/* ===== tl2 ===== */
/* 1. Mỏ neo giá gạch ngang */
function tl2neo(){var id='tld1',n=ch(220,22,'Giá gạch ngang làm mỏ neo: mắt so với cái gì?',{s:13,a:'middle',b:1});
n+=hop(10,34,420,22,DO,'Cách mắt bị neo: so giá bán với con số gạch ngang',{s:11,b:1,c:DOD,v:DOD});
n+=ch(14,80,'Giá gạch ngang',{s:10.5,b:1});n+='<rect x="120" y="66" width="250" height="20" fill="'+DO+'" stroke="'+DOD+'" stroke-width="1"/>'+ch(245,80,'890.000đ (con số neo)',{s:10.5,a:'middle',b:1,c:DOD});
n+=ch(14,112,'Giá bán',{s:10.5,b:1});n+='<rect x="120" y="98" width="98" height="20" fill="'+LUC+'" stroke="'+LD+'" stroke-width="1"/>'+ch(226,112,'350.000đ',{s:10.5,b:1,c:LD});
n+=ln(218,124,370,124,DOD,1,{dash:1})+ch(294,140,'Cảm giác: “được” 540.000đ, giảm 61%',{s:10.5,a:'middle',c:DOD,b:1});
n+=hop(10,158,420,22,LUC,'Cách so đúng: so giá bán với giá thật đang bán ở nơi khác',{s:11,b:1,c:LD,v:LD});
n+=ch(14,204,'Giá bán',{s:10.5,b:1});n+='<rect x="120" y="190" width="98" height="20" fill="'+LUC+'" stroke="'+LD+'" stroke-width="1"/>'+ch(226,204,'350.000đ',{s:10.5,b:1,c:LD});
n+=ch(14,236,'Giá nơi khác',{s:10.5,b:1});n+='<rect x="120" y="222" width="250" height="20" fill="#fff" stroke="'+VIEN+'" stroke-width="1" stroke-dasharray="4 3"/>'+ch(245,236,'? bạn tự tra ở nơi khác và xem giá trước đây',{s:10,a:'middle',c:'#333'});
n+=hop(10,256,420,40,VANG,'Câu hỏi đúng không phải “giảm bao nhiêu phần trăm?”|mà là “350.000đ có rẻ hơn giá đang bán ở nơi khác không?”',{s:10.5});
n+=chuthich(314,'Sơ đồ do web vẽ; con số là giả định để minh hoạ, không phải giá của cửa hàng thật.');
n+=chuthich(328,'Cơ chế: Tversky và Kahneman 1974. Chiêu nâng giá gốc: Uỷ ban')+chuthich(342,'Cạnh tranh Quốc gia, Tuổi Trẻ 9/12/2025.');
return svg(id,352,'Hai cách so giá: so với giá gạch ngang (bị neo) và so với giá đang bán ở nơi khác (so đúng)',n)}

/* 2. Bảng so sánh giá */
function tl2bang(){var id='tld2',n=ch(220,22,'Bảng so sánh giá trước khi bấm “mua ngay”',{s:13,a:'middle',b:1});
var cot=[62,52,68,52,52,70,64],td=['Món hàng','Giá gạch|ngang','Giá bán|trong phiên','Nơi bán|thứ hai','Nơi bán|thứ ba','Giá trước|đây','Kết luận'];
var h=[['Nồi chiên|(ví dụ)','890.000','350.000','340.000','365.000','khoảng|350.000','Giá gạch|là mỏ neo'],['','','','','','',''],['','','','','','',''],['','','','','','','']];h[0].mh=1;
n+=bang(10,36,cot,td,h,{rh:32});
n+=hop(10,212,420,92,XAM,'Cách điền: (1) chụp màn hình giá gạch và giá bán, ghi giờ chụp. (2) Tra giá|cùng mẫu, cùng dung tích ở ít nhất hai nơi khác (số nơi: nguồn không quy định).|(3) Nếu có công cụ theo dõi giá, ghi giá trước đây. (4) Giá bán xấp xỉ giá nơi|khác và giá trước đây thì “giảm 61%” chỉ là so với một con số neo, không|phải món hời thật.',{s:10,a:'start'});
n+=chuthich(322,'Phiếu do web soạn; hàng vàng là ví dụ giả định. Các bước theo lời khuyên của Uỷ ban');
n+=chuthich(336,'Cạnh tranh Quốc gia (theo dõi giá, so giá, lưu ảnh chụp màn hình), Tuổi Trẻ 9/12/2025.');
return svg(id,346,'Bảng so sánh giá: giá gạch ngang, giá bán, giá ở hai nơi khác, giá trước đây và kết luận',n)}

/* 3. Chuỗi thiên kiến sẵn có trên bảng tin */
function tl2bangtin(){var id='tld3',n=ch(220,22,'Vì sao bảng tin làm chuyện hiếm trông như chuyện thường?',{s:13,a:'middle',b:1});
var B=[['Chuyện hiếm nhưng đáng sợ|(tai nạn, bắt cóc, tội phạm)',XAM,'BC'],['Được chia sẻ nhiều vì mới lạ,|gây sợ hãi, ghê tởm, ngạc nhiên',DO,'BC'],['Bảng tin của bạn có|nhiều ca như vậy',VANG,'GT'],['Dễ nhớ ra ví dụ',VANG,'GT'],['Đánh giá rủi ro|cao hơn thực tế',DO,'GT']],y=38;
for(var i=0;i<5;i++){n+=hop(12,y,214,40,B[i][1],B[i][0],{s:10.5,b:i==4});n+='<rect x="229" y="'+(y+12)+'" width="20" height="16" rx="4" fill="'+(B[i][2]=='BC'?LD:'#b26b00')+'"/>'+ch(239,y+24,B[i][2],{s:9,a:'middle',b:1,c:'#fff'});if(i<4)n+=mt(119,y+40,119,y+52,id);y+=52}
n+='<rect x="252" y="38" width="178" height="248" rx="8" fill="'+LUC+'" stroke="'+LD+'" stroke-width="1.4"/>';
n+=ch(341,58,'Ba câu hỏi chặn lại',{s:12,a:'middle',b:1,c:LD});
n+=ch(262,84,'1. Đây là một ca, hay là|số liệu tổng hợp của|nhiều năm, nhiều nơi?',{s:10.5,lh:14});
n+=ch(262,142,'2. Cơ quan chức năng hoặc|báo chính thống đã xác|nhận hay bác bỏ chưa?',{s:10.5,lh:14});
n+=ch(262,200,'3. Mình nhớ chuyện này vì|nó hay xảy ra, hay vì nó|đáng sợ và mới lạ?',{s:10.5,lh:14});
n+=ch(262,248,'Chưa trả lời được thì|đừng chia sẻ và đừng|vội kết luận.',{s:10.5,lh:14,b:1,c:DOD});
n+=chuthich(304,'Ô xanh “BC”: bằng chứng (Vosoughi, Roy và Aral 2018). Ô cam “GT”:');
n+=chuthich(318,'chuỗi giả thuyết nối với tính sẵn có (Tversky và Kahneman 1974).')+chuthich(332,'Sơ đồ do web vẽ, không phải hình của nguồn.');
return svg(id,342,'Chuỗi từ chuyện hiếm gây sợ đến đánh giá rủi ro quá cao, và ba câu hỏi để chặn chuỗi đó',n)}

/* 4. Phiếu tự theo dõi một tuần */
function tl2phieu(){var id='tld4',n=ch(220,22,'Phiếu một tuần: bắt quả tang mỏ neo và tính sẵn có',{s:13,a:'middle',b:1});
var cot=[40,78,88,76,68,70],td=['Ngày','Gặp gì','Con số neo|hoặc ca gây sợ','Đã kiểm gì','Kết quả|kiểm','Quyết định|cuối cùng'];
var h=[['Thứ hai','Giá gạch trong|phiên trực tiếp','890.000đ|→ 350.000đ','So hai nơi|khác','Giá|thường','Không|mua'],['Thứ tư','Tin bắt cóc|trên Facebook','Một ca, chưa|ai xác nhận','Tìm tin|công an','Đã bị|bác bỏ','Không|chia sẻ'],['','','','','',''],['','','','','',''],['','','','','','']];h[0].mh=1;h[1].mh=1;
n+=bang(10,36,cot,td,h,{rh:34});
n+=hop(10,252,420,50,XAM,'Cuối tuần, đếm: bao nhiêu lần con số neo hoặc ca gây sợ suýt làm bạn quyết|định ngay? Bao nhiêu lần việc kiểm làm bạn đổi ý? Thời gian ghi một tuần là do|web đặt để dễ làm; nguồn không quy định thời lượng.',{s:10,a:'start'});
n+=chuthich(320,'Phiếu do web soạn; hai hàng vàng là ví dụ giả định, không phải dữ liệu thật.');
return svg(id,330,'Phiếu theo dõi một tuần: ngày, điều đã gặp, con số neo hoặc ca gây sợ, đã kiểm gì, kết quả, quyết định',n)}

/* ===== tl5 ===== */
/* 5. Bốn cách giảm bất hoà */
function tl5vong(){var id='tld5',n=ch(220,22,'Bất hoà sinh ra thế nào, và bốn cách não tự gỡ',{s:13,a:'middle',b:1});
n+=hop(12,34,200,44,XANH,'Nhận thức A: “Tôi là người|chi tiêu khôn ngoan”',{s:10.5});
n+=hop(228,34,200,44,XANH,'Nhận thức B: “Tôi vừa mua một|khoá học 20 triệu không dùng”',{s:10.5});
n+=mt(112,78,190,98,id)+mt(328,78,250,98,id);
n+=hop(120,98,200,32,DO,'Bất hoà: khó chịu, muốn giảm',{s:11,b:1,c:DOD,v:DOD});
var K=[['1. Bỏ nhận thức trái','“Khoá học đó đâu có vô ích”'],['2. Thêm nhận thức thuận','“Mình còn quen được nhiều bạn”'],['3. Giảm tầm quan trọng|của nhận thức trái','“20 triệu cũng chẳng là bao”'],['4. Tăng tầm quan trọng|của nhận thức thuận','“Quan trọng là mình dám học”']];
var P=[[12,150],[228,150],[12,214],[228,214]];
n+=mt(220,130,112,148,id)+mt(220,130,328,148,id);
for(var i=0;i<4;i++){var x=P[i][0],y=P[i][1];n+='<rect x="'+x+'" y="'+y+'" width="200" height="56" rx="6" fill="'+VANG+'" stroke="'+VIEN+'" stroke-width="1.2"/>';var t=K[i][0].split('|').length;n+=ch(x+8,y+16,K[i][0],{s:10.5,b:1,lh:13});n+=ch(x+8,y+(t>1?47:40),K[i][1],{s:10,i:1,c:'#444'})}
n+=hop(12,280,416,40,LUC,'Cách lành mạnh: thừa nhận B là đúng, rút kinh nghiệm cho lần sau.|Nhận thức A không cần đổi thành “tôi là người kém”.',{s:10.5,v:LD});
n+=chuthich(338,'Bốn cách giảm bất hoà theo Harmon-Jones và Mills (2019);')+chuthich(352,'câu ví dụ do web soạn để minh hoạ.');
return svg(id,362,'Hai nhận thức trái nhau gây bất hoà, và bốn cách giảm bất hoà kèm câu ví dụ',n)}

/* 6. Phiếu lý do trước và sau khi mua */
function tl5phieu(){var id='tld6',n=ch(220,22,'Phiếu “lý do trước khi mua và sau khi mua”',{s:13,a:'middle',b:1});
n+=hop(10,34,205,30,XANH,'TRƯỚC khi mua (ghi ngày giờ)',{s:11,b:1});n+=hop(225,34,205,30,TIM,'SAU khi mua (che cột trái)',{s:11,b:1});
var L=['Món hoặc khoá học, giá tiền:','Ba lý do mình muốn mua:','Mình mong đạt được điều gì:','Điều gì sẽ cho thấy mua sai:'],R=['Hài lòng mức nào (1 đến 5):','Ba lý do mình thấy nó đáng:','Đã đạt điều mong muốn chưa:','So hai cột: lý do nào MỚI?'];
for(var i=0;i<4;i++){var y=72+i*50;n+='<rect x="10" y="'+y+'" width="205" height="44" rx="4" fill="#fff" stroke="'+VIEN+'" stroke-width="0.8"/>'+ch(16,y+15,L[i],{s:10.5});n+=ln(16,y+34,208,y+34,'#bbb',0.8,{dash:1});
n+='<rect x="225" y="'+y+'" width="205" height="44" rx="4" fill="'+(i==3?DO:'#fff')+'" stroke="'+(i==3?DOD:VIEN)+'" stroke-width="0.8"/>'+ch(231,y+15,R[i],{s:10.5,b:i==3,c:i==3?DOD:'#222'});n+=ln(231,y+34,423,y+34,'#bbb',0.8,{dash:1})}
n+=hop(10,276,420,44,VANG,'Lý do mới xuất hiện sau khi mua, nhất là khi món không đạt điều mong muốn,|là dấu hiệu có thể bạn đang tự bào chữa. Thời gian chờ giữa hai cột:|nguồn không quy định; hãy chờ đủ lâu để đã dùng thử món hàng.',{s:10,a:'start'});
n+=chuthich(338,'Phiếu do web soạn, dựa trên thí nghiệm của Brehm (1956) và Aronson và Mills (1959)');
n+=chuthich(352,'được tóm tắt trong Harmon-Jones và Mills (2019). Thang 1 đến 5 do web đặt.');
return svg(id,362,'Phiếu hai cột: lý do trước khi mua và đánh giá sau khi mua, để phát hiện lý do mới xuất hiện',n)}

/* 7. Khi thần tượng gặp bê bối */
function tl5fan(){var id='tld7',n=ch(220,22,'Khi thần tượng bị khởi tố: bất hoà và các lối thoát',{s:13,a:'middle',b:1});
n+=hop(12,34,200,36,XANH,'“Tôi yêu quý, ủng hộ|người này”',{s:10.5});n+=hop(228,34,200,36,XANH,'“Báo đưa tin người này bị|khởi tố vì làm sai”',{s:10.5});
n+=mt(112,70,190,86,id)+mt(328,70,250,86,id)+hop(120,86,200,26,DO,'Bất hoà',{s:11,b:1,c:DOD,v:DOD});
n+=ch(112,134,'Lối thoát báo ghi nhận (Znews 2025)',{s:10.5,a:'middle',b:1,c:DOD});
var F=[['“Làm bao việc tốt không ai nhắc”','→ thêm nhận thức thuận'],['“Chỉ bị người khác dụ dỗ”','→ giảm trách nhiệm của người đó'],['“Chỉ là lỗi lầm nhỏ”','→ giảm tầm quan trọng điều trái']];
for(var i=0;i<3;i++){var y=140+i*50;n+='<rect x="12" y="'+y+'" width="200" height="44" rx="6" fill="'+VANG+'" stroke="'+VIEN+'" stroke-width="1.2"/>'+ch(20,y+17,F[i][0],{s:10,i:1})+ch(20,y+34,F[i][1],{s:10,b:1,c:'#7a4b00'})}
n+=ch(328,134,'Cách xử lý tỉnh táo',{s:10.5,a:'middle',b:1,c:LD});
n+='<rect x="228" y="140" width="200" height="144" rx="6" fill="'+LUC+'" stroke="'+LD+'" stroke-width="1.2"/>';
n+=ch(236,158,'1. Chờ kết luận của cơ quan|điều tra và toà án.|2. Viết trước: bằng chứng nào|sẽ khiến mình đổi ý?|3. Đọc nhiều nguồn, không chỉ|đọc trong nhóm người hâm mộ.|4. Viết về giá trị của mình|trước khi đọc tin (bước 4).',{s:10,lh:16});
n+=mt(190,112,150,121,id)+mt(250,112,290,121,id);
n+=chuthich(304,'Câu trích là bình luận của người hâm mộ do Znews (11/4/2025) đưa.');
n+=chuthich(318,'Việc xếp chúng vào các cách giảm bất hoà là giả thuyết của bài.')+chuthich(332,'Sơ đồ do web vẽ, không phải hình của nguồn.');
return svg(id,342,'Tin thần tượng bị khởi tố gây bất hoà; ba lối thoát báo ghi nhận và bốn cách xử lý tỉnh táo',n)}

/* 8. Bài viết tự khẳng định giá trị */
function tl5khangdinh(){var id='tld8',n=ch(220,22,'Tách niềm tin khỏi bản thân: viết về giá trị trước',{s:13,a:'middle',b:1});
var S=['Chọn một giá trị quan trọng nhất|với bạn (gia đình, sự trung thực…)','Viết vì sao giá trị đó quan trọng|và một lần nó thể hiện trong đời bạn','Sau đó mới đọc thông tin trái ý|(bài chê món đã mua, tin xấu…)','Tự hỏi: nếu điều này đúng, tôi|vẫn giữ được giá trị nào của mình?'],y=38;
for(var i=0;i<4;i++){n+=hop(30,y,230,44,i==2?DO:XANH,S[i],{s:10.5,a:'start'});n+=so(18,y+22,i+1,XD);if(i<3)n+=mt(145,y+44,145,y+56,id);y+=56}
n+='<rect x="272" y="38" width="158" height="212" rx="8" fill="'+VANG+'" stroke="'+VIEN+'" stroke-width="1.2"/>';
n+=ch(351,58,'Vì sao có tác dụng',{s:11,a:'middle',b:1});
n+=ch(280,80,'Cohen và Sherman (2014):|viết về giá trị cốt lõi làm|rộng cái nhìn về bản thân,|nên một thông tin trái ý bớt|là mối đe doạ, và người ta|bớt phải tự vệ.|Thời lượng viết: nguồn|không quy định.',{s:10,lh:14});
n+=ch(280,206,'Can thiệp này đã được|thử trong giáo dục, sức|khoẻ và quan hệ.',{s:10,lh:14,b:1,c:LD});
n+=chuthich(272,'Thứ tự bốn bước do web sắp xếp từ tổng quan của Cohen và Sherman');
n+=chuthich(286,'(2014); bước 4 là câu hỏi do web đặt. Sơ đồ do web vẽ.');
return svg(id,296,'Bốn bước viết về giá trị bản thân trước khi đọc thông tin trái ý, và cơ chế theo Cohen và Sherman 2014',n)}

window.HINH_TL_D={tl2neo:tl2neo(),tl2bang:tl2bang(),tl2bangtin:tl2bangtin(),tl2phieu:tl2phieu(),tl5vong:tl5vong(),tl5phieu:tl5phieu(),tl5fan:tl5fan(),tl5khangdinh:tl5khangdinh()};
})();
