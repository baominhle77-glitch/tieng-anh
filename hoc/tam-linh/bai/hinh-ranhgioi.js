(function(){
/* Hàm vẽ: chép nguyên khối này vào đầu hinh-<k>.js, trong (function(){ ... })(); */
var VIEN='#33475b',XANH='#e3effa',VANG='#fff4d6',DO='#fde3e1',LUC='#e4f4e4',TIM='#efe4f7',XAM='#f2f2f2',DOD='#b3261e',XD='#2f6fb0',LD='#2e7d32';
function svg(id,h,tieude,n){return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 '+h+'" font-family="sans-serif" style="background:#fff"><title>'+tieude+'</title><defs><marker id="'+id+'" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><polygon points="0,0 10,5 0,10" fill="'+VIEN+'"/></marker><marker id="'+id+'d" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><polygon points="0,0 10,5 0,10" fill="'+DOD+'"/></marker></defs>'+n+'</svg>'}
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
var H={};
// ===== tld2 =====
H.tach=svg('rg1',252,'Tách lời khen thầy bói thành tiền đề và kết luận',
 ch(220,18,'Câu nói đời thường được tách ra thành bốn mảnh',{s:12,a:'middle',b:1})
 +hop(12,34,128,62,XANH,'P1. Thầy nói|“tôi hay lo nghĩ,|nhà có người ốm”')
 +hop(156,34,128,62,XANH,'P2. Cả hai câu|đều đúng|với tôi')
 +hop(300,34,128,62,DO,'P3 (không nói ra).|Người thường khó|nói đúng như vậy',{dash:1,v:DOD})
 +mt(76,98,180,160,'rg1')+mt(220,98,220,160,'rg1')+mt(364,98,262,160,'rg1',{do:1})
 +hop(100,164,240,40,VANG,'C. Thầy có khả năng biết|chuyện riêng của tôi',{b:1})
 +ch(220,226,'Khung đỏ nét đứt là tiền đề ẩn. Người nói không nhắc tới,|nhưng bỏ nó ra thì P1 và P2 không còn dẫn tới C.',{a:'middle',c:DOD}));
H.loai=svg('rg2',270,'Bốn loại câu và cách xử lý',
 hop(130,8,180,32,VANG,'Một câu tôi đang tin',{b:1,s:12})
 +mt(170,42,62,74,'rg2')+mt(200,42,168,74,'rg2')+mt(240,42,274,74,'rg2')+mt(270,42,380,74,'rg2')
 +hop(8,78,102,46,LUC,'Câu về|sự việc',{b:1})+hop(116,78,102,46,XANH,'Câu về|cách gọi tên',{b:1})+hop(224,78,102,46,TIM,'Câu về|giá trị',{b:1})+hop(332,78,102,46,XAM,'Câu siêu hình',{b:1})
 +ch(59,146,'“Cúng đủ thì|ít tai nạn hơn”',{a:'middle',i:1})+ch(167,146,'“Vong là phần|còn lại của|người chết”',{a:'middle',i:1})+ch(275,146,'“Con cháu phải|nhớ ơn|tổ tiên”',{a:'middle',i:1})+ch(383,146,'“Có một đấng|ngoài không gian|và thời gian”',{a:'middle',i:1})
 +mt(59,184,59,204,'rg2')+mt(167,184,167,204,'rg2')+mt(275,184,275,204,'rg2')+mt(383,184,383,204,'rg2')
 +hop(8,208,102,52,'#fff','Đếm, đo,|làm phép thử')+hop(116,208,102,52,'#fff','Thống nhất|nghĩa của từ')+hop(224,208,102,52,'#fff','Bàn lý lẽ|về lẽ phải')+hop(332,208,102,52,'#fff','Xét lập luận|có chặt không'));
H.vung=svg('rg3',236,'Hợp lệ và đúng là hai chuyện khác nhau',
 ch(280,18,'Các tiền đề có đúng không?',{a:'middle',b:1,s:12})
 +hop(130,28,148,26,XANH,'Đúng hết',{b:1})+hop(284,28,148,26,XANH,'Có cái sai',{b:1})
 +hop(8,60,116,78,XANH,'Đường nối|hợp lệ',{b:1})+hop(8,144,116,78,XANH,'Đường nối|bị đứt',{b:1})
 +hop(130,60,148,78,LUC,'LẬP LUẬN VỮNG|Kết luận chắc chắn|đúng',{v:LD})+hop(284,60,148,78,VANG,'Khung nhà chắc|nhưng móng hỏng.|Kết luận chưa được đỡ')
 +hop(130,144,148,78,VANG,'Móng tốt mà|không có khung.|Kết luận chưa được đỡ')+hop(284,144,148,78,DO,'Hỏng cả hai.|Kết luận chưa được đỡ,|nhưng vẫn có thể đúng'));
H.dang=svg('rg4',262,'Ba kiểu đi từ lý do tới kết luận',
 hop(8,8,136,30,XANH,'DIỄN DỊCH',{b:1,s:12})+hop(152,8,136,30,LUC,'QUY NẠP',{b:1,s:12})+hop(296,8,136,30,TIM,'GIẢI THÍCH TỐT NHẤT',{b:1})
 +hop(8,48,136,66,'#fff','Mọi vé đều đã bán.|Tờ này là vé.')+hop(152,48,136,66,'#fff','Đã xem 50 người|được mách thuốc:|40 người đỡ ho.')+hop(296,48,136,66,'#fff','Sáng dậy thấy|bát bẩn trong bếp.')
 +mt(76,116,76,140,'rg4')+mt(220,116,220,140,'rg4',{dash:1})+mt(364,116,364,140,'rg4',{dash:1})
 +hop(8,144,136,52,VANG,'Tờ này đã bán.')+hop(152,144,136,52,VANG,'Người thứ 51|có lẽ cũng đỡ.')+hop(296,144,136,52,VANG,'Chắc đêm qua|có người ăn khuya.')
 +ch(76,216,'Tiền đề đúng thì|kết luận buộc|phải đúng',{a:'middle',c:LD,b:1})+ch(220,216,'Kết luận chỉ|có khả năng đúng.|Hỏi: mẫu có lệch?',{a:'middle',c:XD,b:1})+ch(364,216,'Kết luận là lời giải|hay nhất đang có.|Hỏi: còn lời giải nào?',{a:'middle',c:'#6a3d9a',b:1}));
H.bayes=svg('rg5',262,'Vì sao một lời đúng mà dễ đúng thì gần như không nói lên điều gì',
 ch(220,18,'Hình dung 10.000 thầy, trong đó 100 người có khả năng thật',{a:'middle',b:1,s:12})
 +hop(12,32,200,36,LUC,'100 thầy có khả năng thật',{b:1})+hop(228,32,200,36,XAM,'9.900 thầy không có khả năng',{b:1})
 +mt(112,70,112,98,'rg5')+mt(328,70,328,98,'rg5')+ch(120,88,'95% nói trúng')+ch(336,88,'80% nói trúng')
 +hop(12,102,200,36,LUC,'95 người nói trúng',{b:1})+hop(228,102,200,36,XAM,'7.920 người nói trúng',{b:1})
 +ch(220,162,'Gom mọi người nói trúng vào một hàng:',{a:'middle'})
 +'<rect x="20" y="172" width="400" height="26" fill="'+XAM+'" stroke="'+VIEN+'"/><rect x="20" y="172" width="4.8" height="26" fill="'+LD+'"/>'
 +mt(60,222,24,202,'rg5')+ch(64,230,'Vạch xanh: 95 trên 8.015, khoảng 1,2%',{b:1,c:LD})
 +ch(220,252,'Trước khi nghe là 1%, sau khi nghe là 1,2%: gần như không đổi.',{a:'middle'}));
H.tambuoc=svg('rg6',340,'Tám bước phân tích một niềm tin',
 (function(){var T=['Viết thành một câu rõ:|ai, cái gì, khi nào, bao nhiêu','Xếp loại câu: sự việc,|cách gọi, giá trị, siêu hình','Liệt kê lý do thành|P1, P2 và kết luận C','Đào tiền đề ẩn: thiếu|câu nào thì C sập?','Gọi tên đường nối:|chắc chắn, có lẽ, giải thích?','Kiểm từng tiền đề:|ai đo, đo thế nào?','Nghĩ lời giải thích khác|và cân xem bên nào hợp hơn','Kết luận, ghi nhãn, và nói|điều gì sẽ làm tôi đổi ý'],r='';
 for(var i=0;i<8;i++){var c=i<4?0:1,y=12+(i%4)*80,x=c?232:12;r+=hop(x,y,196,54,i<3?XANH:i<5?VANG:i<7?LUC:TIM,T[i])+so(x+4,y+4,i+1);if(i%4<3)r+=mt(x+98,y+56,x+98,y+78,'rg6')}
 return r+'<polyline points="110,308 110,326 220,326 220,39 226,39" fill="none" stroke="'+VIEN+'" stroke-width="1.4"/>'+mt(222,39,231,39,'rg6')})());
H.bon=svg('rg7',262,'Bốn ô phải đếm, và ô duy nhất người ta nhìn thấy',
 ch(278,16,'Kết quả sau đó',{a:'middle',b:1,s:12})
 +hop(128,24,148,26,XANH,'Được việc',{b:1})+hop(284,24,148,26,XANH,'Không được việc',{b:1})
 +hop(8,56,114,74,XANH,'1.000 người|có đi cầu',{b:1})+hop(8,136,114,74,XANH,'1.000 người|không cầu',{b:1})
 +hop(128,56,148,74,LUC,'300 người|Quay lại tạ lễ, kể|cho người khác nghe',{b:1,v:LD})+hop(284,56,148,74,XAM,'700 người|Im lặng, ít ai|biết tới',{dash:1})
 +hop(128,136,148,74,XAM,'300 người|Không ai nhắc|tới đền',{dash:1})+hop(284,136,148,74,XAM,'700 người|Không ai|để ý',{dash:1})
 +ch(220,230,'Số trong hình là ví dụ đặt ra. Hai hàng cùng được 30%, nên cầu|không làm khác đi. Nhưng ai chỉ thấy ô xanh sẽ tưởng cầu là được.',{a:'middle'}));
H.me=svg('rg8',240,'Bước nhảy từ mỗi vật có một đấng sang một đấng cho mọi vật',
 ch(108,18,'Điều tiền đề cho phép',{a:'middle',b:1,s:12})+ch(332,18,'Điều kết luận nói',{a:'middle',b:1,s:12})
 +hop(12,152,56,34,XANH,'vật 1')+hop(80,152,56,34,XANH,'vật 2')+hop(148,152,56,34,XANH,'vật 3')
 +hop(12,42,56,42,TIM,'đấng A')+hop(80,42,56,42,TIM,'đấng B')+hop(148,42,56,42,TIM,'đấng C')
 +mt(40,86,40,149,'rg8')+mt(108,86,108,149,'rg8')+mt(176,86,176,149,'rg8')
 +hop(236,152,56,34,XANH,'vật 1')+hop(304,152,56,34,XANH,'vật 2')+hop(372,152,56,34,XANH,'vật 3')
 +hop(272,42,120,42,VANG,'một đấng duy nhất',{b:1})
 +mt(310,86,268,149,'rg8')+mt(332,86,332,149,'rg8')+mt(354,86,396,149,'rg8')
 +'<line x1="220" y1="30" x2="220" y2="190" stroke="#999" stroke-dasharray="4 4"/>'
 +ch(220,208,'Giống như: từ “mỗi người đều có một người mẹ” không suy ra|“có một người là mẹ của mọi người”. Cần thêm một lập luận nữa.',{a:'middle',c:DOD}));
H.nam=svg('rg9',292,'Đường thứ năm của Tôma Aquinô viết thành từng bước',
 hop(20,8,400,38,XANH,'P1. Vật không có trí khôn vẫn vận hành hướng tới một|đích, và gần như lần nào cũng theo cùng một cách.')
 +hop(20,60,400,38,DO,'P2. Vật không có trí khôn chỉ hướng tới đích được|khi có ai đó có trí khôn hướng dẫn nó.',{v:DOD})
 +mt(220,100,220,120,'rg9')
 +hop(20,124,400,38,VANG,'C1. Vậy mỗi vật tự nhiên đều được một trí khôn|nào đó hướng dẫn.')
 +mt(220,164,220,184,'rg9',{do:1,dash:1})
 +hop(20,188,400,30,VANG,'C2. Có một trí khôn duy nhất hướng dẫn mọi vật.')
 +mt(220,220,220,240,'rg9',{do:1,dash:1})
 +hop(20,244,400,30,VANG,'C3. Đấng ấy là Thiên Chúa.')
 +ch(232,179,'cần thêm lập luận về số một',{c:DOD})+ch(232,235,'cần thêm lập luận về tính cách',{c:DOD}));
// ===== tld1 =====
H.cay=svg('rg10',392,'Cây quyết định: năm loại hiểu biết',
 hop(90,8,260,40,VANG,'Hỏi 1. Nó có khẳng định một sự việc|mà người ta có thể quan sát hay đo không?',{b:1})
 +mt(130,50,84,84,'rg10')+ch(66,68,'Không',{b:1,c:DOD})+mt(300,50,300,84,'rg10')+ch(308,70,'Có',{b:1,c:LD})
 +hop(8,88,158,62,TIM,'PHI KHOA HỌC|đạo đức, nghệ thuật,|phần siêu hình của tôn giáo')
 +hop(186,88,246,40,VANG,'Hỏi 2. Nó có tự nhận là hiểu biết|đáng tin nhất về việc ấy không?',{b:1})
 +mt(230,130,180,176,'rg10')+ch(138,170,'Không',{b:1,c:DOD})+mt(330,130,330,176,'rg10')+ch(338,158,'Có',{b:1,c:LD})
 +hop(8,180,176,62,TIM,'PHI KHOA HỌC|phong tục, trò vui, kinh nghiệm|kể lại, không hứa chắc')
 +hop(210,180,222,52,VANG,'Hỏi 3. Người trong nghề có cho thử,|có sửa hoặc bỏ khi thử thấy sai không?',{b:1,s:10.8})
 +mt(260,234,120,282,'rg10')+ch(140,262,'Có',{b:1,c:LD})+mt(350,234,350,282,'rg10')+ch(358,262,'Không',{b:1,c:DOD})
 +hop(8,286,228,44,LUC,'KHOA HỌC|kể cả thuyết sau này bị bác',{v:LD})
 +hop(260,286,172,44,DO,'GIẢ KHOA HỌC',{b:1,v:DOD})
 +ch(220,364,'Một thuyết sai mà chịu sửa vẫn nằm ở ô xanh. Một câu tình cờ đúng|mà không chịu cho thử vẫn có thể nằm ở ô đỏ.',{a:'middle'}));
H.moc=svg('rg11',330,'Năm câu trả lời cho câu hỏi ranh giới',
 '<line x1="40" y1="24" x2="40" y2="306" stroke="'+VIEN+'" stroke-width="2"/>'
 +[['Popper','Hỏi: có cách nào để thấy nó sai không?|Vướng: có thuyết sai rõ ràng mà vẫn được bênh tiếp.',XANH],['Kuhn','Hỏi: khi thất bại, có nảy ra câu đố để giải không?|Vướng: nhìn thói quen của nghề, khó đo ngay.',LUC],['Lakatos','Hỏi: có đoán trước được điều mới không?|Vướng: phải theo dõi lâu, có lúc tụt rồi lại lên.',VANG],['Thagard, 1978','Hỏi: có tiến bộ không, và người trong nghề có lo|giải quyết chỗ hỏng, có so với thuyết khác không?',TIM],['Hansson, Mahner','Hỏi: có bao nhiêu dấu hiệu xấu cùng lúc?|Vướng: danh sách dài thì khó áp dụng.',XAM]].map(function(a,i){var y=12+i*62;return so(40,y+26,i+1,XD)+hop(60,y,372,52,a[2],' ')+ch(70,y+16,a[0],{b:1,c:XD})+ch(70,y+31,a[1])}).join(''));
H.halley=svg('rg12',236,'Chương trình tiến lên và chương trình thoái hoá',
 hop(8,8,204,30,LUC,'TIẾN LÊN',{b:1,s:12,v:LD})+hop(228,8,204,30,DO,'THOÁI HOÁ',{b:1,s:12,v:DOD})
 +hop(8,50,204,44,'#fff','Nói trước một điều chưa ai biết:|sao chổi sẽ trở lại')+mt(110,96,110,114,'rg12')
 +hop(8,118,204,44,'#fff','72 năm sau nó trở lại|đúng lúc, đúng chỗ')+mt(110,164,110,182,'rg12')
 +hop(8,186,204,40,LUC,'Thuyết đáng tin hơn trước',{b:1})
 +hop(228,50,204,44,'#fff','Nói trước một điều,|rồi điều ấy không xảy ra')+mt(330,96,330,114,'rg12')
 +hop(228,118,204,44,'#fff','Thêm lý do để giải thích|vì sao không xảy ra')+mt(330,164,330,182,'rg12')
 +hop(228,186,204,40,DO,'Không đoán thêm được gì mới',{b:1}));
H.thagard=svg('rg13',262,'Hai điều kiện của Thagard ghép lại',
 hop(120,8,200,34,VANG,'Một ngành tự nhận là khoa học',{b:1})
 +mt(170,44,112,66,'rg13')+mt(270,44,328,66,'rg13')
 +hop(8,70,206,80,XANH,'Điều kiện 1: về KẾT QUẢ|Lâu nay không tiến bộ,|còn nhiều câu hỏi chưa giải')+hop(226,70,206,80,TIM,'Điều kiện 2: về CON NGƯỜI|Ít lo giải chỗ hỏng, không so|với thuyết khác, chỉ chọn|bằng chứng hợp ý')
 +mt(112,152,170,186,'rg13')+mt(328,152,270,186,'rg13')+ch(220,172,'VÀ',{a:'middle',b:1,s:13,c:DOD})
 +hop(120,190,200,34,DO,'GIẢ KHOA HỌC',{b:1,v:DOD})
 +ch(220,246,'Thiếu một trong hai điều kiện thì chưa được kết luận.',{a:'middle'}));
H.carlson=svg('rg14',236,'Kết quả ghép lá số với hồ sơ tính cách',
 ch(220,18,'116 lá số, mỗi lá chọn 1 trong 3 hồ sơ',{a:'middle',b:1,s:12})
 +[['Đoán bừa',33.3,XAM],['Nhà chiêm tinh làm được',34,VANG],['Nhà chiêm tinh nói trước|là sẽ đạt ít nhất',50,TIM]].map(function(a,i){var y=36+i*52;return ch(150,y+(a[0].indexOf('|')>0?12:18),a[0],{a:'end'})+'<rect x="160" y="'+y+'" width="'+(a[1]*4.4).toFixed(1)+'" height="28" fill="'+a[2]+'" stroke="'+VIEN+'"/>'+ch(168+a[1]*4.4,y+18,String(a[1]).replace('.',',')+'%',{b:1})}).join('')
 +'<line x1="306.7" y1="28" x2="306.7" y2="184" stroke="'+DOD+'" stroke-dasharray="4 3"/>'
 +ch(220,204,'Vạch đỏ là mức may rủi. Kết quả của các nhà chiêm tinh|nằm sát vạch, sai số khoảng 4,4 điểm phần trăm.',{a:'middle'}));
// ===== tld3 =====
H.mu=svg('rg20',250,'Ba mức che thông tin',
 [['KHÔNG MÙ',DO,'Người thử BIẾT','Người đưa mẫu BIẾT','Kỳ vọng và gợi ý|đều lọt vào'],['MÙ ĐƠN',VANG,'Người thử không biết','Người đưa mẫu BIẾT','Vẫn có thể gợi ý|bằng mắt, bằng giọng'],['MÙ ĐÔI',LUC,'Người thử không biết','Người đưa mẫu|không biết','Không ai trong phòng|có gì để lộ']].map(function(a,i){var x=8+i*144;return hop(x,8,136,30,a[1],a[0],{b:1,s:12})+hop(x,48,136,40,'#fff',a[2])+hop(x,98,136,40,'#fff',a[3])+mt(x+68,140,x+68,160,'rg20')+hop(x,164,136,48,a[1],a[4])}).join('')
 +ch(220,234,'Danh sách đáp án nằm trong phong bì kín, mở sau cùng.',{a:'middle'}));
H.vuon=svg('rg21',262,'Vườn cây ở Passy năm 1784',
 (function(){function cay(x,y,m,n){return '<circle cx="'+x+'" cy="'+y+'" r="22" fill="'+m+'" stroke="'+VIEN+'"/><rect x="'+(x-4)+'" y="'+(y+22)+'" width="8" height="18" fill="#a1887f" stroke="'+VIEN+'"/>'+ch(x,y+4,n,{a:'middle',b:1})}
 return ch(220,18,'Cậu bé bịt mắt được dắt qua bốn cây, không cây nào được truyền từ',{a:'middle',b:1})
 +cay(56,76,LUC,'1')+cay(160,76,LUC,'2')+cay(264,76,LUC,'3')+cay(372,76,DO,'4')
 +mt(80,76,136,76,'rg21')+mt(184,76,240,76,'rg21')+mt(288,76,348,76,'rg21')
 +ch(56,132,'đổ mồ hôi|cách 27 bộ',{a:'middle'})+ch(160,132,'choáng, đau đầu|cách 36 bộ',{a:'middle'})+ch(264,132,'choáng hơn nữa|cách 38 bộ',{a:'middle'})+ch(372,132,'!NGẤT|cách 24 bộ',{a:'middle'})
 +cay(56,196,VANG,'★')+ch(92,192,'Cây được truyền từ thật. Cậu bé không chạm tới nó.|“Cách … bộ” là khoảng cách từ mỗi cây tới cây này|(một bộ dài khoảng một bàn chân).')})());
H.lo=svg('rg22',318,'Phép thử muối ở Nuremberg năm 1835',
 hop(110,8,220,32,VANG,'100 lọ đánh số, xáo kỹ',{b:1})+mt(170,42,112,60,'rg22')+mt(270,42,328,60,'rg22')
 +hop(20,64,184,36,XANH,'50 lọ: nước tuyết cất')+hop(236,64,184,36,TIM,'50 lọ: muối pha cực loãng')
 +hop(120,112,200,32,XAM,'Danh sách số lọ: niêm phong',{dash:1})
 +mt(112,102,112,156,'rg22')+mt(328,102,328,156,'rg22')
 +hop(20,160,400,34,'#fff','54 người nhận lọ, không ai biết mình có gì. 50 người báo lại.')
 +mt(130,196,130,214,'rg22')+mt(320,196,320,214,'rg22')
 +hop(20,218,220,34,LUC,'42 người: không thấy gì lạ',{b:1})+hop(252,218,168,34,DO,'8 người: thấy gì đó',{b:1})
 +mt(300,254,280,272,'rg22')+mt(372,254,384,272,'rg22')
 +hop(204,276,120,34,TIM,'5 người uống muối')+hop(332,276,100,34,XANH,'3 người|uống nước')
 +ch(20,284,'5 và 3 trên 8 người:|may rủi cũng hay|ra như vậy.',{c:DOD,b:1}));
H.cot=svg('rg23',268,'Nếu chỉ đoán bừa 20 lần thì hay đúng mấy lần',
 (function(){var P=[1.48,3.70,7.39,12.01,16.02,17.62,16.02,12.01,7.39,3.70,1.48],r=ch(220,16,'Trong 100 người đoán bừa 20 lần, bao nhiêu người đạt từng mức',{a:'middle',b:1});
 for(var i=0;i<P.length;i++){var k=i+5,x=24+i*37,h=P[i]*8.6,y=196-h;r+='<rect x="'+x+'" y="'+y.toFixed(1)+'" width="30" height="'+h.toFixed(1)+'" fill="'+(k>=15?DOD:k==10?VANG:XANH)+'" stroke="'+VIEN+'"/>'+ch(x+15,y-4,P[i].toFixed(1).replace('.',','),{a:'middle'})+ch(x+15,212,String(k),{a:'middle',b:1})}
 return r+'<line x1="14" y1="196" x2="430" y2="196" stroke="'+VIEN+'"/>'+'<line x1="390" y1="60" x2="390" y2="196" stroke="'+DOD+'" stroke-dasharray="4 3"/>'+ch(388,54,'ngưỡng 15',{a:'middle',c:DOD,b:1})+ch(220,234,'Số lần đúng trên 20. Từ 8 tới 12 lần đúng là chuyện rất thường:|khoảng 74 người trong 100. Từ 15 trở lên chỉ khoảng 2 người.',{a:'middle'})})());
H.chot=svg('rg24',300,'Năm chốt chặn của một phép thử công bằng',
 [['Viết trước','câu cần thử, số lần, ngưỡng đạt','chặn: đổi luật sau khi thấy kết quả',XANH],['Để đồng xu chọn','thứ tự mẫu do tung xu quyết định','chặn: đoán ra quy luật sắp xếp',LUC],['Che mắt cả hai bên','người thử và người đưa đều không biết','chặn: kỳ vọng và gợi ý',VANG],['Có mẫu so sánh','luôn có loại “không có gì” để so','chặn: khen mẫu nào cũng hay',TIM],['Ghi hết, đếm hết','làm đủ số lần, không bỏ lần nào','chặn: chỉ kể lần trúng',XAM]].map(function(a,i){var y=8+i*58;return hop(24,y,408,50,a[3],' ')+so(24,y+25,i+1)+ch(44,y+20,a[0],{b:1,s:12})+ch(44,y+38,a[1])+ch(424,y+20,a[2],{a:'end',c:DOD})}).join(''));
H.suc=svg('rg25',236,'Thử ít lần thì dễ bỏ sót khả năng có thật',
 ch(220,18,'Một người đúng thật 70% số lần có vượt được ngưỡng không?',{a:'middle',b:1})
 +[[10,15,'9'],[20,42,'15'],[30,73,'20'],[50,86,'32']].map(function(a,i){var y=32+i*44;return ch(118,y+13,'Thử '+a[0]+' lần|(ngưỡng '+a[2]+')',{a:'end'})+'<rect x="128" y="'+y+'" width="240" height="26" fill="'+XAM+'" stroke="'+VIEN+'"/><rect x="128" y="'+y+'" width="'+a[1]*2.4+'" height="26" fill="'+LUC+'" stroke="'+LD+'"/>'+ch(376,y+17,a[1]+'%',{b:1})}).join('')
 +ch(220,222,'Phần xanh: cơ may phép thử nhận ra khả năng ấy.',{a:'middle'}));
window.HINH_RANHGIOI=H;})();
