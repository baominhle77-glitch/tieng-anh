/* Hình SVG cho bài hm1–hm4 (chuyên đề Hỗn mang và chaos magic) — người viết a. Chạy được trên Safari iOS 16: chỉ dùng rect, line, polygon, polyline, text, tspan. */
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
var NET={T:[[[0,0],[100,0]],[[50,0],[50,100]]],N:[[[0,100],[0,0],[100,100],[100,0]]],M:[[[0,100],[0,0],[50,50],[100,0],[100,100]]],
G:[[[90,30],[70,12],[30,12],[12,40],[12,70],[32,90],[72,90],[90,72],[90,55],[60,55]]],S:[[[82,24],[58,12],[30,20],[30,42],[70,58],[72,80],[46,90],[18,80]]]};
function net(x,y,k,ds,mau,w){var r='',a=[];for(var c=0;c<ds.length;c++){var L=NET[ds[c]];for(var i=0;i<L.length;i++){var p=[];for(var j=0;j<L[i].length;j++)p.push((x+L[i][j][0]*k).toFixed(1)+','+(y+L[i][j][1]*k).toFixed(1));r+='<polyline points="'+p.join(' ')+'" fill="none" stroke="'+(mau||VIEN)+'" stroke-width="'+(w||2.2)+'" stroke-linejoin="round" stroke-linecap="round"/>'}}return r}
function gon(x,y,k,mau,w){/* hình đã làm gọn: khung M + gạch chéo N + thanh T + móc S nhỏ */
var L=[[[0,100],[0,0],[50,50],[100,0],[100,100]],[[0,0],[100,100]],[[50,50],[50,100]],[[-12,0],[112,0]],[[70,78],[46,90],[30,80]]],r='';
for(var i=0;i<L.length;i++){var p=[];for(var j=0;j<L[i].length;j++)p.push((x+L[i][j][0]*k).toFixed(1)+','+(y+L[i][j][1]*k).toFixed(1));r+='<polyline points="'+p.join(' ')+'" fill="none" stroke="'+(mau||VIEN)+'" stroke-width="'+(w||2.6)+'" stroke-linejoin="round" stroke-linecap="round"/>'}return r}

/* ===== hm1 ===== */
function hm1dong(){var id='hma1',n=ch(220,22,'Dòng thời gian: chữ “chaos” và trào lưu chaos magic',{s:13,a:'middle',b:1});
var m=[['Hy Lạp cổ','bản Anh 1914','Hesiod, Theogony (dòng 116–123): “Chaos” là cái có ra trước tiên,|rồi mới tới Đất. Nghĩa là khởi nguyên, không phải “lộn xộn”.',XAM],
['1887','bản Anh 1899','Nietzsche, Phả hệ đạo đức (III, mục 24) gán câu «Nought is true,|all is permitted» cho dòng Assassins. Hassan-i Sabbah nói: chưa kiểm.',XAM],
['1913','tự xuất bản','Austin Osman Spare, The Book of Pleasure: sigil, Kia, niềm tin,|trạng thái “trống rỗng”. Sách chưa có cụm từ “chaos magic”.',XANH],
['1921, 1927','sách khác','Chữ “Zos” xuất hiện trong The Focus of Life (1921) và|The Anathema of Zos (1927). Sách năm 1913 không có chữ này.',XANH],
['1960','theo Otto','Burroughs, Minutes to Go: nơi chaos magic lấy khẩu hiệu|«Nothing is true, everything is permitted» (Otto, tr. 770).',VANG],
['1976–78','nguồn lệch','Carroll và Sherwin công bố một dòng tu mới trên The New Equinox|(1976–77); năm 1978 in Liber Null và The Book of Results.',VANG],
['1987','Raabs, Áo','Tuyên ngôn “The Pact” (tháng 8/1987) và cuộc họp World Pact|đầu tiên ở Raabs, Áo (Otto, tr. 775; IOT British Isles).',LUC],
['đầu 1990','chia rẽ','“Ice Magick War”: chia rẽ lớn, Carroll nói mất khoảng 30% thành viên;|ông rời vai trò đứng đầu năm 1991 (theo IOT British Isles).',DO],
['2026','một nguồn','Theo IOT British Isles, Peter J. Carroll mất ngày 22/4/2026.|Chỉ có nguồn của chính IOT, chưa đối chiếu nguồn độc lập.',XAM]];
for(var i=0;i<m.length;i++){var y=36+i*50;n+=ch(76,y+22,m[i][0],{s:9.6,a:'end',b:1});n+=ch(76,y+35,m[i][1],{s:7.8,a:'end',c:'#555'});
n+=hop(86,y+3,346,42,m[i][3],m[i][2],{s:8.4,a:'start'})}
var yy=36+m.length*50+6;
n+=chuthich(yy+8,'Hình do web vẽ. Nguồn: Hesiod (1914); Nietzsche (1899); Spare 1913, 1921, 1927;|Otto (2020); Woodman (2003); IOT British Isles.|Năm lập IOT: các nguồn ghi 1976, 1977 hoặc 1978.');
return svg(id,yy+46,'Dòng thời gian từ chữ Chaos trong Hesiod tới trào lưu chaos magic và tổ chức IOT',n)}

function hm1chu(){var id='hma2',n=ch(220,22,'Ba nghĩa của chữ “chaos” — đừng trộn với nhau',{s:13,a:'middle',b:1});
var c=[['Chaos trong Hesiod','Bản dịch Loeb 1914:|«at the first Chaos|came to be»','Nghĩa: cái có trước|tiên, khoảng trống|nguyên sơ.','BC: đọc văn bản gốc',XANH],
['Nghĩa thường ngày','Lộn xộn, hỗn độn,|không có trật tự.','Ví dụ: “căn phòng|hỗn loạn”.','Nghĩa phổ thông|trong từ điển',XAM],
['Lý thuyết hỗn loạn','Toán học, vật lý: hệ|có quy luật xác định|nhưng rất nhạy với|điều kiện ban đầu.','Không liên quan|tới phép thuật.','Định nghĩa phổ thông;|chưa dẫn nguồn ở đây',LUC]];
for(var i=0;i<3;i++){var x=10+i*143;n+=hop(x,36,137,30,c[i][4],c[i][0],{s:10,b:1});n+=hop(x,72,137,66,'#fff',c[i][1],{s:9});n+=hop(x,144,137,50,'#fff',c[i][2],{s:9});n+=hop(x,200,137,34,XAM,c[i][3],{s:8.4})}
n+=mt(220,240,220,256,id);
n+=hop(10,260,420,64,VANG,'Chữ “chaos” trong “chaos magic” (từ khoảng năm 1978): Carroll định nghĩa thế nào|thì web CHƯA đọc, vì sách của ông còn bản quyền. Học giả Otto mô tả trào lưu|qua cách làm: thử nghiệm, nhìn vào kết quả, “thực dụng nghi lễ”, chứ không qua|một học thuyết về vũ trụ. Spare 1913 chỉ dùng “chaos” 2 lần với nghĩa thường.',{s:9,a:'start'});
n+=chuthich(342,'Hình do web vẽ. Nguồn: Hesiod (1914, dòng 116); Otto (2020), tr. 767;|Spare 1913 (tìm chữ trong bản chép).');
return svg(id,368,'Bảng ba nghĩa của chữ chaos: trong Hesiod, nghĩa thường ngày và trong lý thuyết hỗn loạn',n)}

function hm1khau(){var id='hma3',n=ch(220,22,'Lần theo khẩu hiệu “Nothing is true, everything is permitted”',{s:12,a:'middle',b:1});
var b=[['Truyền thuyết về dòng Assassins (Nizari Ismaili) và Hassan-i Sabbah:|ông có nói câu này không? Không có nguồn gốc nào web đọc được → CHƯA KIỂM.',DO,1],
['Nietzsche 1887 (bản Anh 1899, III mục 24): «Nought is true, all is permitted»|là “mật khẩu” chỉ dành cho bậc cao nhất của dòng Assassins. → BC (đọc gốc)',XANH,0],
['Burroughs, Minutes to Go (1960): chaos magic lấy câu từ đây (Otto, tr. 770,|chú 30). Sách còn bản quyền, web chưa đọc → BC qua nguồn học thuật.',VANG,0],
['Song song: Discordianism (Malaclypse the Younger, 1965): «Everything is true;|everything is permissible». Chaos magic đảo một phần câu này (theo Otto).',VANG,0],
['Chaos magic: châm ngôn phổ biến, thể hiện thuyết tương đối về niềm tin|(Woodman 2003, tr. 14–15). Không phải lời cho phép làm hại người khác (GT).',LUC,0]];
for(var i=0;i<b.length;i++){var y=36+i*62;n+=so(22,y+24,i+1,i===0?DOD:XD);n+=hop(38,y,394,46,b[i][1],b[i][0],{s:8.7,a:'start',dash:b[i][2]});if(i<b.length-1)n+=mt(235,y+46,235,y+60,id,{do:i===0})}
n+=chuthich(36+b.length*62+6,'Mũi tên đỏ nét đứt: mắt xích chưa kiểm. Hình do web vẽ.|Nguồn: Nietzsche (1899); Otto (2020), tr. 770; Woodman (2003), tr. 14–15.');
return svg(id,36+b.length*62+32,'Chuỗi nguồn gốc của khẩu hiệu Nothing is true everything is permitted, có đánh dấu mắt xích chưa kiểm',n)}

/* ===== hm2 ===== */
function hm2vong(){var id='hmb1',n=ch(220,22,'Thử một niềm tin như thử một giả thuyết: vòng 5 bước',{s:12.5,a:'middle',b:1});
var b=[['Chọn 1 niềm tin|thử, viết 1 câu',XANH],['Viết dự đoán|đo được + hạn',XANH],['Hành động|“như thể” tin',VANG],['Ghi kết quả|thật bằng số',LUC],['Giữ, bỏ hay|đổi niềm tin',LUC]];
var P=[[20,44],[160,44],[300,44],[230,128],[90,128]];
for(var i=0;i<5;i++){n+=hop(P[i][0],P[i][1],120,50,b[i][1],b[i][0],{s:10,b:i===4});n+=so(P[i][0]+8,P[i][1]+8,i+1,XD)}
n+=mt(140,69,158,69,id);n+=mt(280,69,298,69,id);n+=mt(340,94,310,126,id);n+=mt(230,153,212,153,id);n+=mt(120,128,90,96,id,{dash:1});
n+=hop(10,196,205,96,XANH,'Chaos magic (BC qua học giả):|người thực hành “nên bắt đầu|kiểm soát các hệ niềm tin”|(Otto, tr. 770); kết quả phụ thuộc|niềm tin đặt vào (Woodman, tr. 16).',{s:8.8,a:'start'});
n+=hop(225,196,205,96,LUC,'Tâm lý học (BC):|kỳ vọng có cơ sở → nỗ lực và kết|quả tốt hơn; mơ tưởng tích cực →|kém hơn (Oettingen và Mayer 2002).|Bước 4 là chỗ phân biệt hai loại.',{s:8.8,a:'start'});
n+=hop(10,302,420,40,DO,'Giới hạn: vòng này chỉ đo thay đổi ở chính bạn (cảm nhận, hành vi). Không dùng|để thử thuốc, bệnh, tiền lớn hay việc pháp lý.',{s:9,a:'start'});
n+=chuthich(360,'Cách chia 5 bước là của web, dựa trên lối “thử nghiệm,|nhìn vào kết quả” mà Otto mô tả (tr. 767).');
return svg(id,384,'Vòng năm bước thử một niềm tin như một giả thuyết, đối chiếu chaos magic với tâm lý học',n)}

function hm2bang(){var id='hmb2',n=ch(220,22,'Cùng một ý, ba cách nói: Spare 1913, chaos magic và tâm lý học',{s:12,a:'middle',b:1});
n+=bang(5,34,[100,160,170],['Ý','Spare 1913 / chaos magic','Tâm lý học đo được'],[
['Niềm tin tạo|trải nghiệm','«Belief creates its necessary|experience» (Spare 1913)','Kỳ vọng phản ứng: tin sẽ|thấy → dễ thấy (Kirsch 1985)'],
['Niềm tin là|công cụ','Kết quả phụ thuộc niềm tin|đặt vào (Woodman, tr. 16)','Giả dược công khai: 5,0 so với|3,9 (Kaptchuk 2010, ruột kích thích)'],
['Đổi hệ hình','Kiểm soát, thay hệ niềm tin|(Otto, tr. 770)','Đóng khung: đổi cách nói, đổi|lựa chọn (Tversky và Kahneman 1981)'],
['Hành động|như thể tin','Thực dụng nghi lễ, nhìn vào|kết quả (Otto, tr. 767)','Bất hoà nhận thức: làm trước,|nghĩ theo sau (Festinger 1959)'],
['Mơ về điều|muốn','«Conscious desire is|non-attractive» (Spare 1913)','Mơ tưởng tích cực làm giảm|năng lượng (Kappes 2011)'],
['Thế giới vật|chất đổi theo?','Lời tuyên bố của người|thực hành, không có đối chứng',''],
],{rh:36});
n+='<rect x="265" y="246" width="170" height="36" fill="'+DO+'" stroke="'+VIEN+'" stroke-width="0.8"/>'+ch(350,261,'Chưa có bằng chứng|(xem bài hm5)',{s:8.6,a:'middle',lh:12,b:1,c:DOD});
n+=chuthich(300,'Ô đỏ: tuyên bố chưa có bằng chứng. Mọi ô ở cột phải đo trên con người|(cảm nhận, lựa chọn, hành vi), không phải tác động lên sự kiện|bên ngoài. Hình do web vẽ.');
return svg(id,336,'Bảng đối chiếu ý niềm tin là công cụ trong Spare 1913, chaos magic và tâm lý học',n)}

function hm2nhat(){var id='hmb3',n=ch(220,22,'Mẫu nhật ký 7 ngày: thử một niềm tin (ví dụ đã điền)',{s:12.5,a:'middle',b:1});
var r=[['Niềm tin thử','“Tôi là người bắt chuyện được với người lạ.”',XANH],['Thời hạn','7 ngày, từ thứ Hai đến Chủ nhật.',XANH],['Dự đoán đo được','Ít nhất 4/7 ngày tôi chủ động hỏi han 1 người lạ.',VANG],
['Việc làm mỗi ngày','Chào và hỏi 1 câu với người bán hàng hoặc hàng xóm.',VANG],['Kết quả thật','Đánh dấu từng ngày bên dưới; đếm số ngày làm được.',LUC],['Quyết định','Đạt dự đoán → giữ thêm 7 ngày; không đạt → đổi câu.',LUC]];
for(var i=0;i<r.length;i++){var y=36+i*36;n+=hop(10,y,120,30,r[i][2],r[i][0],{s:9.4,b:1});n+=hop(136,y,294,30,'#fff',r[i][1],{s:9,a:'start'})}
var d=['T2','T3','T4','T5','T6','T7','CN'],k=[1,1,0,1,1,0,1];
for(var j=0;j<7;j++){var x=40+j*54;n+='<rect x="'+x+'" y="262" width="40" height="34" rx="5" fill="'+(k[j]?LUC:XAM)+'" stroke="'+VIEN+'"/>'+ch(x+20,276,d[j],{s:9,a:'middle',b:1})+ch(x+20,290,k[j]?'có':'không',{s:8.4,a:'middle',c:k[j]?LD:'#777'})}
n+=ch(220,314,'Ví dụ: 5/7 ngày → đạt dự đoán (≥ 4/7) → giữ thêm 7 ngày.',{s:9.4,a:'middle',b:1});
n+=hop(10,324,420,38,DO,'Không dùng mẫu này cho niềm tin về bệnh, thuốc, đầu tư hay vay nợ: người tin|“manifestation” dễ từng phá sản hơn (tương quan; Dixon và cộng sự 2023).',{s:9,a:'start'});
n+=chuthich(378,'Mẫu do web soạn; con số 7 ngày và 4/7 là ví dụ, không do nguồn nào quy định.');
return svg(id,390,'Mẫu nhật ký bảy ngày để thử một niềm tin, có ví dụ đã điền và ô theo dõi từng ngày',n)}

/* ===== hm3 ===== */
function hm3hai(){var id='hmc1',n=ch(220,22,'Gnosis: hai đường, và đường web hướng dẫn',{s:12,a:'middle',b:1});
n+=hop(100,34,240,44,XANH,'Gnosis = trạng thái ý thức khác thường|(Woodman, tr. 12; Otto, tr. 772)',{s:9,b:1});
n+=mt(170,78,110,100,id);n+=mt(270,78,330,100,id,{do:1});
n+=hop(10,102,205,96,LUC,'Đường ức chế (inhibitory)|tĩnh lặng, thiền, giảm kích thích|giác quan.|→ Web chỉ hướng dẫn bản nhẹ:|thở chậm và tập trung (Phần 2).',{s:8.8,a:'start'});
n+=hop(225,102,205,96,DO,'Đường kích thích (excitatory)|kích thích mạnh, xuất thần.|→ Web KHÔNG hướng dẫn: không|thở dồn, không nhịn ăn, không|thức trắng, không chất kích thích.',{s:8.8,a:'start',v:DOD});
n+=hop(10,208,420,62,VANG,'Spare 1913: «Vacuity is obtained by exhausting the mind and body by some means|or another.» và nên «choose the most pleasant» — danh sách của ông có cả quần vợt|và chơi bài xếp (Patience). Chú thích 28: «Drugs are useless.» (thuốc kích thích|là vô ích). Một biến thể “death posture” có thở dồn tới choáng: web không đưa vào.',{s:8.8,a:'start'});
n+=hop(10,280,205,62,LUC,'Thiền chánh niệm: giảm lo âu|mức trung bình, hệ số 0,38 sau|8 tuần (Goyal 2014, 47 thử|nghiệm có nhóm chứng).',{s:8.8,a:'start'});
n+=hop(225,280,205,62,DO,'Tác dụng bất lợi của thiền:|8,3% (83 nghiên cứu, 6.703 người);|hay gặp nhất là lo âu và trầm|cảm (Farias 2020).',{s:8.8,a:'start',v:DOD});
n+=chuthich(360,'Hình do web vẽ. Số liệu thiền không chứng minh “gnosis” làm ước muốn thành sự thật.');
return svg(id,372,'Sơ đồ hai đường gnosis: ức chế và kích thích, kèm lời Spare 1913 và số liệu nghiên cứu về thiền',n)}

function hm3tho(){var id='hmc2',n=ch(220,22,'Buổi tập 5 phút: thở chậm và tập trung vào một hình',{s:12.5,a:'middle',b:1});
var s=[['Phút 0','Ngồi ghế, chân chạm đất,|hẹn giờ 5 phút.',XAM],['Phút 0–1','Thở tự nhiên qua mũi,|không nín, không gắng.',XANH],['Phút 1–3','Đếm hơi thở ra 1→10,|rồi đếm lại từ 1.',XANH],['Phút 3–4','Mắt nhìn nhẹ một hình|đơn giản (chấm, sigil).',LUC],['Phút 4–5','Nhắm mắt vài hơi; mở mắt,|cử động tay chân, ghi 1 dòng.',VANG]];
for(var i=0;i<s.length;i++){var y=36+i*48;n+=so(22,y+20,i+1,XD);n+=hop(38,y,86,40,s[i][2],s[i][0],{s:9.6,b:1});n+=hop(130,y,170,40,'#fff',s[i][1],{s:8.8});if(i<4)n+=mt(80,y+40,80,y+48,id)}
/* sóng thở */
var p=[];for(var x=0;x<=120;x+=4){p.push((310+x)+','+(120+18*Math.sin(x/120*2*Math.PI*2)).toFixed(1))}
n+=ch(370,52,'Nhịp thở chậm,|đều, thoải mái',{s:9,a:'middle',b:1});n+='<polyline points="'+p.join(' ')+'" fill="none" stroke="'+XD+'" stroke-width="2"/>';
n+=ch(370,160,'(hình minh hoạ,|không phải nhịp chuẩn)',{s:8,a:'middle',c:'#555'});
n+=hop(310,190,120,70,DO,'Dừng ngay nếu:|hoảng sợ, chóng mặt,|tê tay, thấy mình|“không thật”.',{s:8.6,a:'start',v:DOD});
n+=hop(10,280,420,40,VANG,'Ý nghĩ trôi đến là bình thường: nhận ra “mình đang nghĩ”, rồi quay về đếm.|Không cần “đạt” trạng thái gì. Mục tiêu là tập trung nhẹ, không phải xuất thần.',{s:9,a:'start'});
n+=chuthich(338,'Các bước và thời lượng do web gợi ý (PHỎNG ĐOÁN), không nguồn nào|quy định. Dấu hiệu dừng dựa trên tác dụng bất lợi hay gặp|(Farias 2020) và lẽ thường an toàn.');
return svg(id,374,'Các bước một buổi tập năm phút thở chậm và tập trung, kèm dấu hiệu phải dừng',n)}

function hm3an(){var id='hmc3',n=ch(220,22,'Trước khi tập: ai không nên tự tập một mình?',{s:12.5,a:'middle',b:1});
var q=[['Đang hoặc từng bị loạn thần, hưng cảm, phân ly,|nghe/thấy điều người khác không thấy?','Không tự tập. Hỏi bác sĩ|tâm thần trước.'],
['Có động kinh, bệnh tim, hen, đang mang thai,|hoặc đang dùng thuốc an thần?','Hỏi bác sĩ trước; tuyệt đối|không làm bài thở mạnh.'],
['Đang trầm cảm, lo âu nặng, mất ngủ kéo dài,|hoặc vừa trải qua sang chấn?','Chỉ tập khi có người hướng|dẫn có chuyên môn.']];
for(var i=0;i<q.length;i++){var y=38+i*72;n+=hop(10,y,250,50,VANG,q[i][0],{s:8.8,a:'start'});n+=mt(260,y+25,290,y+25,id,{do:1});n+=ch(275,y+19,'Có',{s:9,a:'middle',b:1,c:DOD});
n+=hop(292,y,138,50,DO,q[i][1],{s:8.8,v:DOD});n+=mt(135,y+50,135,y+70,id);n+=ch(150,y+64,'Không',{s:9,b:1,c:LD})}
n+=hop(10,254,420,40,LUC,'Không có điều nào ở trên → có thể thử buổi 5 phút (Phần 2), ngồi, không nín thở,|không nhịn ăn, không rượu bia hay chất kích thích, dừng khi có dấu hiệu lạ.',{s:9,a:'start'});
n+=hop(10,302,420,40,XANH,'Mức bằng chứng: lo âu và trầm cảm là tác dụng bất lợi hay gặp nhất của thiền|(BC, Farias 2020). Các nhóm còn lại: PHỎNG ĐOÁN thận trọng của web, chưa kiểm.',{s:9,a:'start'});
n+=chuthich(360,'Hình do web vẽ để sàng lọc an toàn; không thay cho ý kiến bác sĩ.');
return svg(id,372,'Sơ đồ sàng lọc an toàn trước khi tập trạng thái tập trung sâu',n)}

/* ===== hm4 ===== */
function hm4hai(){var id='hmd1',n=ch(220,22,'Sigil: điều Spare 1913 viết và cách làm phổ biến về sau',{s:12.5,a:'middle',b:1});
n+=hop(10,34,205,30,XANH,'Spare 1913 (đọc nguyên văn)',{s:10,b:1});n+=hop(225,34,205,30,VANG,'Cách phổ biến về sau',{s:10,b:1});
var a=['Viết câu ý muốn. Mẫu của Spare:|«This my wish to obtain the|strength of a tiger.»','«combining the letters of the|alphabet simplified»: ghép các|chữ cái, nét đơn giản hoá.','Hình gọn, dễ hình dung, «not too|much pictorial relation» với|điều mong muốn.','Lúc “trống rỗng” chỉ giữ hình;|ngoài lúc đó: «a deliberate|striving to forget it».'];
var b=['Viết câu ý định (thường ở thì|hiện tại, khẳng định).','!Bỏ nguyên âm và chữ trùng|(Vice 2021 mô tả).|Spare 1913 KHÔNG có bước này.','Sắp các chữ còn lại thành|một hình (giống Spare).','“Nạp” (charge) rồi quên|(giống Spare về ý).'];
for(var i=0;i<4;i++){var y=72+i*66;n+=so(22,y+28,i+1,XD);n+=hop(36,y,179,56,XANH,a[i],{s:8.6,a:'start'});n+=hop(225,y,205,56,i===1?DO:VANG,b[i],{s:8.6,a:'start',v:i===1?DOD:VIEN})}
n+=hop(10,340,420,40,XAM,'Người đầu tiên đưa bước “bỏ chữ trùng”: chưa xác định (sách của Carroll 1978 còn|bản quyền, web chưa đọc). Otto chỉ viết «re-arranging the letters above one another».',{s:8.8,a:'start'});
n+=chuthich(398,'Nguồn: Spare 1913, mục “Sigils. Belief with Protection” và “Sigils. The Psychology of Believing”;|Vice (22/2/2021); Otto (2020), tr. 766. Hình do web vẽ.');
return svg(id,422,'So sánh bốn bước làm sigil theo Spare 1913 với cách làm phổ biến về sau',n)}

function hm4ve(){var id='hmd2',n=ch(220,22,'Vẽ thử một sigil từng bước (ví dụ: “TÔI NGỦ SỚM”)',{s:12.5,a:'middle',b:1});
n+=so(20,46,1,XD);n+=hop(34,34,396,26,XANH,'Câu ý muốn, viết không dấu cho dễ ghép:  T O I   N G U   S O M',{s:9.6,a:'start',b:1});
n+=so(20,84,2,XD);n+=hop(34,70,396,30,VANG,'Theo Spare 1913: dùng các chữ, đơn giản hoá nét. Cách phổ biến: bỏ nguyên âm và|chữ trùng → còn T N G S M. Hình dưới dùng 5 chữ này cho dễ nhìn.',{s:8.8,a:'start'});
var L=['T','N','G','S','M'];for(var i=0;i<5;i++){var x=60+i*70;n+='<rect x="'+x+'" y="110" width="56" height="62" rx="6" fill="#fff" stroke="#bbb"/>'+net(x+10,116,0.36,[L[i]])+ch(x+28,166,L[i],{s:9,a:'middle',b:1,c:'#555'})}
n+=so(20,196,3,XD);n+=ch(36,200,'Ghép chồng mọi nét vào một khung',{s:9.6,b:1});
n+='<rect x="40" y="210" width="150" height="150" rx="8" fill="'+XAM+'" stroke="#bbb"/>'+net(65,235,1,L,VIEN,2);
n+=mt(196,285,236,285,id);
n+=so(250,196,4,XD);n+=ch(266,200,'Làm gọn, thêm dấu riêng',{s:9.6,b:1});
n+='<rect x="244" y="210" width="150" height="150" rx="8" fill="'+LUC+'" stroke="#bbb"/>'+gon(269,235,1,'#1d3550',3);
n+=hop(10,372,420,40,VANG,'Bước 5 (theo Spare): lúc thả lỏng, chỉ giữ hình này trong đầu đến khi nó mờ đi;|ngoài lúc đó thì cố ý không nghĩ tới nó. Không có hình mẫu của Spare trong bản đã đọc.',{s:8.8,a:'start'});
n+=chuthich(430,'Cách ghép và làm gọn ở bước 3–4 do web tự vẽ để minh hoạ; mỗi người|ghép một kiểu (Spare, chú thích 27: «from which anyone can|evolve his own system»).');
return svg(id,464,'Các bước vẽ thử một sigil từ câu TÔI NGỦ SỚM: chữ cái, ghép chồng và làm gọn',n)}

function hm4kh(){var id='hmd3',n=ch(220,22,'Ghép sigil với phần có bằng chứng: kế hoạch nếu–thì',{s:12.5,a:'middle',b:1});
n+='<rect x="10" y="36" width="120" height="120" rx="8" fill="'+LUC+'" stroke="#bbb"/>'+gon(30,56,0.8,'#1d3550',2.6);
n+=ch(70,170,'Sigil (nghi thức)',{s:9,a:'middle',b:1});
var r=[['Ý muốn','Tôi ngủ sớm.',XANH],['Mục tiêu cụ thể','Tắt đèn trước 22:30, 5 tối mỗi tuần.',XANH],['Nếu–thì','Nếu đồng hồ báo 22:00 thì tôi cắm sạc|điện thoại ở phòng khách.',VANG],['Trở ngại|và cách gỡ','Nếu muốn xem nốt video thì tôi lưu lại|xem vào sáng mai.',VANG]];
for(var i=0;i<r.length;i++){var y=36+i*44;n+=hop(140,y,90,38,r[i][2],r[i][0],{s:8.8,b:1});n+=hop(234,y,196,38,'#fff',r[i][1],{s:8.6,a:'start'})}
n+=ch(220,226,'Theo dõi 14 ngày (đánh dấu tối nào tắt đèn trước 22:30)',{s:9.4,a:'middle',b:1});
var k=[1,1,0,1,1,1,0,1,1,1,1,0,1,1];for(var j=0;j<14;j++){var x=15+j*30;n+='<rect x="'+x+'" y="236" width="26" height="26" rx="4" fill="'+(k[j]?LUC:XAM)+'" stroke="'+VIEN+'"/>'+ch(x+13,253,k[j]?'✓':'–',{s:10,a:'middle',b:1,c:k[j]?LD:'#777'})}
n+=hop(10,274,420,54,XANH,'Bằng chứng nằm ở cột phải: mục tiêu cụ thể (Locke và Latham 2002) và kế hoạch|nếu–thì, tổng hợp 94 nghiên cứu, hơn 8.000 người, d = 0,65 (Gollwitzer và Sheeran|2006, qua Parks-Stamm và Gollwitzer 2009). Sigil chưa có nghiên cứu đo riêng.',{s:8.8,a:'start'});
n+=chuthich(346,'Ví dụ do web soạn; giờ giấc và 14 ngày là gợi ý, không do nguồn quy định.');
return svg(id,358,'Phiếu ghép sigil với mục tiêu cụ thể, kế hoạch nếu thì và bảng theo dõi mười bốn ngày',n)}

window.HINH_HM_A={hm1dong:hm1dong(),hm1chu:hm1chu(),hm1khau:hm1khau(),hm2vong:hm2vong(),hm2bang:hm2bang(),hm2nhat:hm2nhat(),hm3hai:hm3hai(),hm3tho:hm3tho(),hm3an:hm3an(),hm4hai:hm4hai(),hm4ve:hm4ve(),hm4kh:hm4kh()};
})();
