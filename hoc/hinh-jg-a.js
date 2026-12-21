/* Hình SVG cho bài jg1, jg2, jg3 (chuyên đề Carl Jung) — người viết a. Chạy được trên Safari iOS 16: chỉ dùng rect, line, polygon, text, tspan. */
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
function chuthich(y,t){return ch(220,y,t,{s:9.5,a:'middle',c:'#555',i:1})}
function bang(x,y,cot,tieude,hang,o){o=o||{};var r='',hh=o.hh||36,rh=o.rh||30,xx,i,j;
xx=x;for(i=0;i<cot.length;i++){r+=hop(xx,y,cot[i],hh,XANH,tieude[i],{s:9.5,b:1});xx+=cot[i]}
for(j=0;j<hang.length;j++){xx=x;var yy=y+hh+j*rh;for(i=0;i<cot.length;i++){var f=(hang[j].mau&&hang[j].mau[i])||'#fff';r+='<rect x="'+xx+'" y="'+yy+'" width="'+cot[i]+'" height="'+rh+'" fill="'+f+'" stroke="'+VIEN+'" stroke-width="0.8"/>';var t=hang[j][i]||'',n=t.split('|').length;if(t)r+=ch(xx+cot[i]/2,yy+rh/2-(n-1)*6+3.5,t,{s:9,a:'middle',lh:12});xx+=cot[i]}}
return r}

/* ===== jg1 ===== */
/* 1. Dòng thời gian cuộc đời Jung */
function jg1dong(){var id='a1a',n=ch(220,22,'Dòng thời gian: Carl Jung (1875–1961) và di sản',{s:13,a:'middle',b:1});
var m=[['1875','Sinh ngày 26/7 ở Kesswil (Thuỵ Sĩ); cha là mục sư.',XAM],
['1895–1900','Học y khoa ở Đại học Basel.',XAM],
['1900','Vào bệnh viện Burghölzli (Zürich), làm dưới quyền Eugen Bleuler.',XANH],
['1902','Luận án tiến sĩ về “các hiện tượng gọi là huyền bí”.',XANH],
['1904–1905','Lập phòng thí nghiệm tâm lý; được phong giảng sư nhờ|công trình thí nghiệm liên tưởng từ.',XANH],
['1906–1913','Thư từ với Freud; 1909 cùng Freud nhận tiến sĩ danh dự|ở Đại học Clark (Mỹ); chủ tịch Hội Phân tâm học Quốc tế.',VANG],
['1913','Chia tay Freud: Freud bác quan niệm libido không chỉ|là tình dục và ý tưởng vô thức tập thể của Jung.',DO],
['1913–1914','Viết và vẽ “Sách Đỏ” (Liber Novus), giữ kín nhiều thập kỷ.',TIM],
['1921','Công bố học thuyết các kiểu tâm lý.',LUC],
['1933–1940','Biên tập tạp chí của hội trị liệu do Đức dẫn dắt; giai đoạn|này đến nay vẫn gây tranh cãi.',DO],
['1948','Thành lập Viện C. G. Jung ở Zürich.',LUC],
['1952','Cùng nhà vật lý Wolfgang Pauli công bố thuyết đồng bộ.',LUC],
['1961','Mất ngày 6/6 ở Küsnacht.',XAM],
['2009','Sách Đỏ được in lần đầu (Norton, Shamdasani biên tập).',TIM]];
n+=ln(82,36,82,36+m.length*31,VIEN,2);
for(var i=0;i<m.length;i++){var y=38+i*31,hai=m[i][1].indexOf('|')>=0;
n+='<rect x="77" y="'+(y+8)+'" width="10" height="10" rx="5" fill="'+XD+'"/>';
n+=ch(70,y+17,m[i][0],{s:9.5,a:'end',b:1});
n+=hop(94,y+1,338,27,m[i][2],m[i][1],{s:hai?8.6:9.5,a:'start'})}
var yy=38+m.length*31+6;
n+=hop(12,yy,420,24,XAM,'Màu: xám đời tư · xanh thực nghiệm · vàng, đỏ Freud và tranh cãi · tím Sách Đỏ',{s:8.6});
n+=chuthich(yy+40,'Sơ đồ do web vẽ. Nguồn: HLS (Graf-Nold 2014); Psychiatric News (Levin 2010).');
return svg(id,yy+50,'Dòng thời gian cuộc đời Carl Jung từ 1875 đến 1961 và năm in Sách Đỏ 2009',n)}

/* 2. Kiểm một câu “trích Jung” trên mạng */
function jg1trich(){var id='a1b',n=ch(220,22,'Năm bước kiểm một câu “Carl Jung nói” trên mạng',{s:13,a:'middle',b:1});
var b=[['Chép nguyên văn câu trích và ghi nơi bạn thấy nó','(tài khoản nào, ngày nào, có ghi tên sách hay không).'],
['Tìm thông tin nguồn đi kèm: tên tác phẩm, số tập','trong bộ Collected Works, số đoạn, hoặc tên lá thư.'],
['Tra trong bản in có nhà xuất bản (Princeton, Routledge)','bằng một cụm từ đặc trưng, không tra cả câu dài.'],
['So từng chữ với văn bản gốc hoặc bản dịch có nguồn:','trùng nguyên văn, chỉ là diễn ý, hay hoàn toàn không có.'],
['Kết luận theo ba mức ở dưới và chỉ chia sẻ','kèm mức kết luận của bạn.']];
for(var i=0;i<5;i++){var y=36+i*50;n+=so(22,y+20,i+1)+hop(36,y,396,40,XANH,b[i][0]+'|'+b[i][1],{s:10,a:'start'});if(i<4)n+=mt(234,y+40,234,y+49,id)}
var y2=290;
n+=hop(12,y2,134,62,LUC,'Có nguồn rõ:|trùng văn bản,|ghi tác phẩm, đoạn',{s:9.5,b:0,v:LD});
n+=hop(153,y2,134,62,VANG,'Diễn ý:|ý gần giống,|chữ khác — ghi rõ',{s:9.5});
n+=hop(294,y2,138,62,DO,'Chưa tìm thấy:|không gán cho Jung,|không chia sẻ như lời Jung',{s:9.5,v:DOD});
n+=hop(12,y2+70,420,36,XAM,'Câu có hình nền đẹp, nhiều lượt thích hoặc nằm trên trang “trích dẫn hay”|không phải là bằng chứng về nguồn gốc.',{s:9.5});
n+=chuthich(y2+124,'Sơ đồ do web soạn; nguồn không quy định quy trình này.|Bộ tác phẩm tiếng Đức của Jung có 20 tập (HLS).');
return svg(id,y2+148,'Quy trình năm bước kiểm nguồn gốc một câu được gán cho Carl Jung và ba mức kết luận',n)}

/* 3. So sánh Freud và Jung */
function jg1sosanh(){var id='a1c',n=ch(220,22,'Freud và Jung: khác nhau ở đâu, bằng chứng đến đâu',{s:13,a:'middle',b:1});
var cot=[104,158,158],td=['Điểm so sánh','Sigmund Freud','Carl Jung'];
var h=[['Libido','Gắn chủ yếu với tình dục;|bác quan niệm của Jung','Năng lượng tâm thần rộng|hơn, không chỉ tình dục'],
['Vô thức','Không chấp nhận ý tưởng|vô thức tập thể của Jung','Thêm tầng vô thức tập thể|chung cho loài người'],
['Công cụ|thực nghiệm','Không phải chủ đề|của bài này','Thí nghiệm liên tưởng từ:|đo thời gian, điện da (1904–1910)'],
['Phần được|kiểm chứng','Một số cơ chế phòng vệ được|ủng hộ (Baumeister 1998)','Đo phản ứng cảm xúc với từ:|có dữ liệu; cổ mẫu thì chưa'],
['Phần khó|kiểm chứng','Popper lấy làm ví dụ thuyết|“không thể bác bỏ”','Vô thức tập thể: chưa có nền|khoa học vững (Roesler 2012)'],
['Tên trường|phái','Phân tâm học','Tâm lý học phân tích']];
h[3].mau=['#fff',LUC,LUC];h[4].mau=['#fff',DO,DO];h[0].mau=h[1].mau=['#fff',VANG,VANG];
n+=bang(10,34,cot,td,h,{rh:40,hh:26});
var y=34+26+6*40+10;
n+=hop(10,y,420,38,XANH,'Cuộc chia tay năm 1913 xoay quanh hai hàng màu vàng (theo HLS). Hàng xanh lá:|có bằng chứng thực nghiệm. Hàng đỏ: chưa kiểm chứng được hoặc khó bác bỏ.',{s:9.2,a:'start'});
n+=chuthich(y+54,'Bảng do web soạn. Nguồn: HLS 2014; Baumeister và cộng sự 1998;|Stanford Encyclopedia of Philosophy mục Popper; Roesler 2012.');
return svg(id,y+78,'Bảng so sánh Freud và Jung theo sáu điểm, tô màu phần có bằng chứng và phần khó kiểm chứng',n)}

/* ===== jg2 ===== */
/* 4. Các tầng tâm thần theo Jung */
function jg2tang(){var id='a2a',n=ch(220,22,'Cấu trúc tâm thần theo Jung và mức bằng chứng',{s:13,a:'middle',b:1});
n+=hop(20,36,250,58,XANH,'Ý thức, trung tâm là CÁI TÔI (ego):|những gì ta đang biết và gọi là “tôi”',{s:10,b:0});
n+='<rect x="20" y="104" width="250" height="110" rx="6" fill="'+VANG+'" stroke="'+VIEN+'" stroke-width="1.2"/>';
n+=ch(145,124,'VÔ THỨC CÁ NHÂN',{s:10.5,a:'middle',b:1});
n+=ch(145,140,'điều từng trải qua nhưng bị quên, bị gạt đi',{s:9.5,a:'middle'});
var pc=[[40,152],[110,170],[180,152]];for(var i=0;i<3;i++){n+=hop(pc[i][0],pc[i][1],72,30,CAM,'phức cảm',{s:9.5,b:1})}
n+=hop(20,224,250,74,TIM,'VÔ THỨC TẬP THỂ (theo Jung):|tầng chung cho loài người, chứa|cổ mẫu — xem bài jg3',{s:10,b:0,dash:1});
n+=hop(286,36,146,58,LUC,'Quan sát trực tiếp|được qua lời kể|và hành vi',{s:9.5,v:LD});
n+=hop(286,104,146,110,LUC,'Dấu vết đo được:|phản ứng chậm, quên|câu trả lời, điện da|thay đổi khi từ chạm|vào phức cảm',{s:9.5,v:LD});
n+=hop(286,224,146,74,DO,'Chưa có nền khoa|học vững cho việc|truyền bẩm sinh|(Roesler 2012)',{s:9.5,v:DOD});
n+=mt(270,65,285,65,id)+mt(270,159,285,159,id)+mt(270,261,285,261,id,{do:1});
n+=hop(20,308,412,40,XAM,'Phức cảm (complex) theo Jung: một cụm ý nghĩ, ký ức và cảm xúc quanh một chủ đề;|khi một từ chạm vào cụm này, phản ứng bị nhiễu (Jung 1910; Peterson và Jung 1907).',{s:9.2,a:'start'});
n+=chuthich(366,'Sơ đồ do web vẽ để minh hoạ khái niệm; vị trí các ô không phải vị trí trong não.');
return svg(id,376,'Ba tầng tâm thần theo Jung: ý thức với cái tôi, vô thức cá nhân với các phức cảm, vô thức tập thể; cột bên phải ghi mức bằng chứng',n)}

/* 5. Quy trình thí nghiệm liên tưởng từ */
function jg2quytrinh(){var id='a2b',n=ch(220,22,'Thí nghiệm liên tưởng từ của Jung diễn ra thế nào',{s:13,a:'middle',b:1});
var b=[['Người thử đọc từng từ kích thích trong danh sách soạn sẵn.','Chỉ dẫn: trả lời thật nhanh bằng từ đầu tiên nảy ra (Jung 1910).'],
['Ghi lại từ trả lời và thời gian phản ứng.','Peterson và Jung (1907) dùng đồng hồ bấm chia tới 1/5 giây.'],
['Có thể đo thêm điện da bằng điện kế và nhịp thở','bằng phế động ký trong lúc trả lời (Peterson và Jung 1907).'],
['Đọc lại cả danh sách, hỏi người làm còn nhớ','câu trả lời cũ không: đó là phương pháp tái hiện.'],
['Đánh dấu các dấu hiệu nhiễu ở từng từ','rồi tìm chủ đề chung của những từ bị nhiễu.']];
for(var i=0;i<5;i++){var y=34+i*48;n+=so(22,y+19,i+1)+hop(36,y,396,38,i==2?XAM:XANH,b[i][0]+'|'+b[i][1],{s:9.6,a:'start',dash:i==2});if(i<4)n+=mt(234,y+38,234,y+47,id)}
var y2=280;n+=ch(220,y2,'Bảy dấu hiệu nhiễu Jung liệt kê (1910)',{s:11,a:'middle',b:1});
var d=['Thời gian dài|bất thường','Không trả lời|được','Trả lời nhiều|từ thay vì một','Lặp lại|từ kích thích','Lặp một câu trả|lời cho nhiều từ','Tái hiện sai|hoặc quên','Cười, nói nhịu|hay mắc lỗi'];
for(var k=0;k<7;k++){var x=12+(k%4)*106,yy=y2+10+Math.floor(k/4)*44;n+=hop(x,yy,100,38,DO,d[k],{s:9.2,v:DOD})}
n+=hop(10,y2+100,420,38,LUC,'Từ bị nhiễu tụ lại quanh một chủ đề → Jung|xem đó là dấu vết của một phức cảm.',{s:9.4,a:'start',v:LD});
n+=chuthich(y2+156,'Sơ đồ do web vẽ; bước 3 là tuỳ chọn (ô nét đứt).|Nguồn: Jung 1910; Peterson và Jung 1907.');
return svg(id,y2+180,'Năm bước của thí nghiệm liên tưởng từ và bảy dấu hiệu nhiễu mà Jung dùng để nhận ra phức cảm',n)}

/* 6. Phiếu tự quan sát “nút nhạy cảm” */
function jg2phieu(){var id='a2c',n=ch(220,22,'Phiếu tự quan sát “nút nhạy cảm” trong một tuần',{s:13,a:'middle',b:1});
var cot=[96,90,110,46,78],td=['Tình huống|hoặc từ','Phản ứng|của tôi','Dấu hiệu|nhiễu','Mức|0–10','Chủ đề|chung?'];
var h=[['Mẹ hỏi “bao giờ|cưới?”','Im lặng lâu,|đổi chủ đề','Chậm trả lời,|nói nhịu','7','Bị so sánh?'],
['Sếp nói “cần|nói chuyện”','Tim đập nhanh,|nghĩ tới lỗi','Lặp lại câu|của sếp','6','Bị đánh giá?'],
['Bình luận chê|ảnh của tôi','Muốn xoá|ảnh ngay','Không nhớ đã|đọc gì','5','Bị đánh giá?'],
['','','','',''],['','','','','']];
h[0].mau=h[1].mau=h[2].mau=[VANG,VANG,VANG,VANG,VANG];
n+=bang(10,34,cot,td,h,{rh:34,hh:30});
var y=34+30+5*34+10;
n+=hop(10,y,420,40,LUC,'Cách dùng: ghi ngay sau tình huống, không phân tích sâu lúc đang xúc động.|Cuối tuần xem cột cuối: chủ đề nào lặp lại nhiều lần thì đáng để ý.',{s:9.2,a:'start',v:LD});
n+=hop(10,y+48,420,52,DO,'Dừng bài tập nếu ký ức đau ùa về hoặc khó chịu kéo dài. Có ý nghĩ tự hại:|nói với người tin cậy hoặc nhân viên y tế; nguy hiểm ngay thì gọi cấp cứu|(WHO). Đây không phải công cụ chẩn đoán.',{s:9.2,a:'start',v:DOD});
n+=chuthich(y+118,'Phiếu do web soạn, ba dòng vàng là ví dụ tự đặt.|Thang 0–10 và thời gian một tuần: nguồn không quy định.');
return svg(id,y+142,'Phiếu năm cột để tự ghi những tình huống làm mình phản ứng mạnh, kèm cảnh báo an toàn',n)}

/* ===== jg3 ===== */
/* 7. Bốn cách giải thích mô-típ giống nhau */
function jg3giaithich(){var id='a3a',n=ch(220,22,'Vì sao truyện ở nhiều nơi có mô-típ giống nhau?',{s:13,a:'middle',b:1});
n+=hop(120,34,200,40,XAM,'Hiện tượng: người mẹ hiền, kẻ|lừa lọc, người hùng lên đường…',{s:9.6,b:1});
var g=[[12,'1. Cổ mẫu bẩm sinh|(Jung): khuôn mẫu|có sẵn trong vô thức|tập thể của mọi|người','Chưa có nền|khoa học vững|(Roesler 2012)',DO,TIM],
[120,'2. Truyền văn hoá:|truyện được kể lại|qua các thế hệ và|dân tộc có chung|tổ tiên','275 truyện, 50|dân tộc: gắn với|cây phả hệ ngôn|ngữ (da Silva 2016)',LUC,XANH],
[228,'3. Cơ thể và trải|nghiệm chung: ai|cũng có mẹ, lớn|lên, sợ chết…','Mới là đề xuất|lý thuyết|(Goodwyn 2024)',VANG,VANG],
[336,'4. Mô tả rộng nên|dễ “khớp”: mô-típ|định nghĩa lỏng|thì đâu cũng thấy','Giống hiệu ứng|Barnum (Dickson|và Kelly 1985)',VANG,XAM]];
for(var i=0;i<4;i++){var x=g[i][0];n+=mt(220,74,x+46,96,id)+hop(x,98,92,96,g[i][4],g[i][1],{s:8.8})+hop(x,202,92,58,g[i][3],g[i][2],{s:8.6,v:g[i][3]==DO?DOD:(g[i][3]==LUC?LD:VIEN)})}
n+=hop(12,270,416,50,XANH,'Các cách giải thích không loại trừ nhau. Cách 2 có dữ liệu định lượng tốt nhất|trong các nguồn đã đọc; cách 1 là cách duy nhất cần giả định truyền bẩm sinh|những biểu tượng phức tạp, và đó chính là chỗ chưa có bằng chứng.',{s:9.2,a:'start'});
n+=chuthich(338,'Sơ đồ do web vẽ. Ô đỏ: chưa có bằng chứng; ô xanh lá: có dữ liệu;|ô vàng: đề xuất hoặc suy luận.');
return svg(id,362,'Bốn cách giải thích vì sao truyện ở nhiều nơi giống nhau, kèm mức bằng chứng của từng cách',n)}

/* 8. Nhận ra cổ mẫu trong quảng cáo rồi hỏi bằng chứng */
function jg3quangcao(){var id='a3b',n=ch(220,22,'Năm bước đọc một quảng cáo “theo cổ mẫu”',{s:13,a:'middle',b:1});
var b=[['Tả cái thấy được, chưa đặt nhãn:','nhân vật, hành động, màu, nhạc, lời thoại.'],
['Đặt thử một nhãn cổ mẫu và ghi lý do:','ví dụ “người hùng” vì nhân vật cứu người gặp nạn.'],
['Thử một nhãn khác cũng hợp:','nếu hai ba nhãn đều hợp, nhãn đó chỉ là một cách đọc.'],
['Hỏi người khác, nhất là người khác văn hoá:','họ có đọc ra cùng nhãn không?'],
['Hỏi bằng chứng: nhãn này có đo bằng công cụ','đã chuẩn hoá và có thử nghiệm về doanh số không?']];
for(var i=0;i<5;i++){var y=34+i*46;n+=so(22,y+18,i+1)+hop(36,y,250,36,XANH,b[i][0]+'|'+b[i][1],{s:8.9,a:'start'});if(i<4)n+=mt(160,y+36,160,y+45,id)}
n+='<rect x="296" y="34" width="136" height="226" rx="6" fill="'+VANG+'" stroke="'+VIEN+'" stroke-width="1.2"/>';
n+=ch(364,52,'Ca thật',{s:10.5,a:'middle',b:1});
n+=ch(304,70,'Bechter và cộng sự|(2016): 102 học viên|xem quảng cáo khách|sạn có bầy sói cứu|người lạc đường.',{s:8.8,lh:12})+ch(304,142,'Bài kiểm cổ mẫu ra|“người hùng”, nhưng|điểm nét tính cách|cao nhất lại là “nhà|ảo thuật” (3,92).',{s:8.8,lh:12})+ch(304,214,'Người châu Á và châu|Âu đọc hình ảnh khác|nhau. Tác giả tự gọi|kết quả là sơ bộ.',{s:8.8,lh:12});
n+=hop(12,272,420,40,LUC,'Bước 3 và bước 4 chống lại việc “thấy gì cũng ra cổ mẫu”. Bước 5 tách cách đọc|sáng tạo khỏi tuyên bố rằng cổ mẫu làm quảng cáo hiệu quả hơn.',{s:9.2,a:'start',v:LD});
n+=chuthich(330,'Sơ đồ do web soạn; nguồn không quy định các bước.|Số liệu ô vàng: Bechter và cộng sự 2016.');
return svg(id,354,'Năm bước đọc quảng cáo theo cổ mẫu rồi kiểm bằng chứng, kèm một ca nghiên cứu thật',n)}

/* 9. Phân biệt mô tả hữu ích và tuyên bố khoa học */
function jg3phanbiet(){var id='a3c',n=ch(220,22,'Mô tả hữu ích hay tuyên bố khoa học?',{s:13,a:'middle',b:1});
var cot=[150,86,184],td=['Câu nói','Loại câu','Cần gì để tin'];
var h=[['“Truyện này có mô-típ|người hùng lên đường”','Mô tả','Đọc lại văn bản; người khác|đọc có thấy giống không'],
['“Nhân vật kẻ lừa lọc|xuất hiện ở nhiều nền|văn hoá”','Mô tả có|thể đếm','Đếm trong tuyển tập truyện|có hệ thống, định nghĩa rõ'],
['“Ai sinh ra cũng mang sẵn|hình ảnh người mẹ”','Tuyên bố|khoa học','Dữ liệu di truyền, phát triển,|xuyên văn hoá — hiện chưa có'],
['“Thương hiệu theo cổ mẫu|người hùng bán chạy hơn”','Tuyên bố|nhân quả','Thử nghiệm có nhóm so sánh|và số liệu doanh số'],
['“Bạn là cổ mẫu Nhà|thám hiểm” (bài trắc|nghiệm trên mạng)','Kết quả|công cụ','Độ tin cậy, độ hiệu lực của|công cụ; cảnh giác Barnum']];
h[0].mau=h[1].mau=['#fff',LUC,'#fff'];h[2].mau=h[3].mau=['#fff',DO,'#fff'];h[4].mau=['#fff',VANG,'#fff'];
n+=bang(10,34,cot,td,h,{rh:44,hh:26});
var y=34+26+5*44+10;
n+=hop(10,y,420,40,XANH,'Mẹo: câu có chữ “mọi người”, “bẩm sinh”, “chắc chắn”, “làm tăng” là tuyên bố|cần bằng chứng; câu chỉ nói “có thể đọc theo cách này” là một cách mô tả.',{s:9.2,a:'start'});
n+=chuthich(y+58,'Bảng do web soạn. Dòng 3: Roesler 2012; dòng 4: Bechter 2016;|dòng 5: Dickson và Kelly 1985.');
return svg(id,y+82,'Bảng năm câu nói về cổ mẫu, phân loại thành mô tả, tuyên bố khoa học, tuyên bố nhân quả hay kết quả công cụ, kèm điều cần để tin',n)}

/* 4. Thuật ngữ đổi qua các năm (đọc nguyên văn) */
function jg3thuatngu(){var id='a3d',n=ch(220,22,'Jung gọi “tầng chung” bằng chữ gì, năm nào?',{s:13,a:'middle',b:1});
var m=[['1916','(bản Anh của|sách Đức 1912)','Psychology of the Unconscious: hình ảnh thần thoại được đọc là|biểu tượng của libido. «The city is a maternal symbol…»|Phần đã đọc chưa thấy chữ “primordial image”.',XAM],
['1917','Collected|Papers','Chương XV: “impersonal unconscious”, “collective psyche”,|“primordial image”; mục lục phân tích có “dominants”.|!Chưa thấy chữ “archetype” trong phần đã đọc.',XANH],
['1919','Contributions|(bản dịch 1928)','“Instinct and the Unconscious” (đọc ở London 12/7/1919, web đọc|qua bản in 1928): «It is this factor which I term the archetype,|the primordial image.» (tr. 280). Chữ “archetype” có từ đây.',CAM],
['1923','Psychological|Types','Mục “Image”: primordial image «elsewhere also termed the|\'archetype\'» (tr. 555); mục “Unconscious”: «I term these contents|the collective unconscious.» (tr. 616). Không có mục riêng “Archetype”.',VANG],
['1928','Two Essays','“archetype” = “primordial image” = “dominants” (tr. 68, 139).|«The archetype is a disposition to produce over and over again|the same, or similar mythical conceptions.» (tr. 71)',LUC],
['1934–1954','Collected|Works 9/1','Các bài về cổ mẫu người mẹ, đứa trẻ, kẻ lừa lọc… (theo mục lục|của Nhà xuất bản Đại học Princeton). Web chưa đọc toàn văn.',TIM]];
n+=ln(80,40,80,40+m.length*62,VIEN,2);
for(var i=0;i<m.length;i++){var y=40+i*62;
n+='<rect x="75" y="'+(y+22)+'" width="10" height="10" rx="5" fill="'+XD+'"/>';
n+=ch(68,y+22,m[i][0],{s:9.6,a:'end',b:1});n+=ch(68,y+35,m[i][1],{s:7.6,a:'end',c:'#555'});
n+=hop(92,y+3,340,52,m[i][3],m[i][2],{s:8.4,a:'start',dash:i===m.length-1})}
var yy=40+m.length*62+4;
n+=hop(10,yy,420,40,DO,'“Shadow” (cái bóng): đến năm 1928 vẫn chỉ là cách nói mô tả (“shadow side”),|chưa phải thuật ngữ trong các sách đã đọc. Câu “Jung discovered the collective|unconscious” trong Two Essays là lời người dịch, không phải lời Jung.',{s:8.6,a:'start'});
n+=chuthich(yy+56,'Hình do web vẽ từ câu trích đã chép (chưa đối chiếu ảnh trang gốc).|Nguồn: Hinkle 1916; Long 1917; Baynes 1923; Baynes 1928 (Two Essays, Contributions); Princeton (CW 9/1).');
return svg(id,yy+80,'Dòng thời gian các thuật ngữ Jung dùng cho tầng vô thức chung, từ năm 1916 đến 1928 (có mốc 1919 đọc qua bản dịch 1928), kèm câu trích nguyên văn',n)}

window.HINH_JG_A={jg1dong:jg1dong(),jg1trich:jg1trich(),jg1sosanh:jg1sosanh(),jg2tang:jg2tang(),jg2quytrinh:jg2quytrinh(),jg2phieu:jg2phieu(),jg3giaithich:jg3giaithich(),jg3quangcao:jg3quangcao(),jg3phanbiet:jg3phanbiet(),jg3thuatngu:jg3thuatngu()};
})();
