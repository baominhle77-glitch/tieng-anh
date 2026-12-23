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
// ===== tld22 =====
H.tinh=svg('gv1',250,'Tính con số chủ đạo của ngày 29/9/1992 từng bước',
 ch(220,18,'Ngày 29 / 9 / 1992: cộng dồn tới khi còn một chữ số',{s:12,a:'middle',b:1})
 +hop(14,34,124,46,XANH,'Ngày 29|2 + 9 = 11')+hop(158,34,124,46,XANH,'Tháng 9|giữ nguyên 9')+hop(302,34,124,46,XANH,'Năm 1992|1+9+9+2 = 21|2 + 1 = 3',{s:10})
 +mt(76,82,170,116,'gv1')+mt(220,82,220,116,'gv1')+mt(364,82,270,116,'gv1')
 +hop(120,118,200,34,VANG,'11 + 9 + 3 = 23',{b:1,s:12})+mt(220,154,220,176,'gv1')+hop(120,178,200,34,LUC,'2 + 3 = 5',{b:1,s:13})
 +ch(220,234,'Số 11 ở ô ngày được giữ lại vì hệ này coi 11 và 22 là số đặc biệt.',{a:'middle',s:10.5,c:'#555'}));
H.ba=svg('gv2',236,'Một ngày sinh, ba cách tính, ba con số',
 hop(130,8,180,34,VANG,'Sinh ngày 15/8/1990',{b:1,s:12})
 +mt(170,44,76,74,'gv2')+mt(220,44,220,74,'gv2')+mt(270,44,364,74,'gv2')
 +hop(8,76,136,86,XANH,'Cách 1. Rút gọn|từng phần|6 + 8 + 1 = 15|1 + 5 = 6')+hop(152,76,136,86,XANH,'Cách 2. Cộng mọi|chữ số một lượt|1+5+8+1+9+9+0|= 33, giữ lại')+hop(296,76,136,86,XANH,'Cách 3. Cheiro|chỉ lấy ngày 15|1 + 5 = 6|bỏ tháng và năm')
 +hop(36,172,80,30,LUC,'Số 6',{b:1,s:13})+hop(180,172,80,30,DO,'Số 33',{b:1,s:13,v:DOD})+hop(324,172,80,30,LUC,'Số 6',{b:1,s:13})
 +ch(220,224,'Hai số 6 trùng nhau ở ngày này. Tính chung thì chỉ khoảng 1 ngày trong 9 trùng.',{a:'middle',s:10.5,c:'#555'}));
H.moc=svg('gv3',262,'Dòng thời gian của thần số học hiện đại',
 '<line x1="40" y1="16" x2="40" y2="246" stroke="'+VIEN+'" stroke-width="2"/>'
 +so(40,30,1,XD)+ch(60,28,'Thế kỷ 6 trước Công nguyên: Pythagoras sống|ở Hy Lạp và Nam Ý, không để lại sách nào',{})
 +so(40,78,2,XD)+ch(60,76,'1905: bà L. Dow Balliett in sách ở Mỹ, gắn|chữ cái A tới Z và ngày sinh với “rung động”',{})
 +so(40,126,3,XD)+ch(60,124,'1926: Ariel Yvon Taylor gọi đó là khoa học|cổ của tên và số',{})
 +so(40,174,4,XD)+ch(60,172,'Cùng thời: Cheiro dạy một bảng chữ khác,|chỉ dùng ngày trong tháng',{})
 +so(40,222,5,DOD)+ch(60,220,'Nay: ứng dụng và khoá học tiếng Việt tính|con số trong vài giây',{}));
H.lap=svg('gv4',262,'Lập luận của thần số học và chỗ đứt',
 hop(20,8,400,32,XANH,'P1. Ngày sinh rút gọn được thành một chữ số')
 +ch(434,28,'',{})+mt(220,42,220,58,'gv4')
 +hop(20,60,400,40,DO,'P2. Mỗi chữ số có sẵn một tính cách|(không ai chỉ ra vì sao)',{v:DOD,dash:1})
 +mt(220,102,220,118,'gv4',{do:1})
 +hop(20,120,400,40,DO,'P3. Tính cách của chữ số truyền sang người sinh ngày ấy|(chưa phép thử nào thấy)',{v:DOD,dash:1,s:10.5})
 +mt(220,162,220,178,'gv4',{do:1})
 +hop(20,180,400,34,VANG,'C. Con số cho biết tôi là người thế nào',{b:1})
 +ch(220,236,'P1 là phép cộng, ai làm cũng ra. Hai khung đỏ là chỗ phải chứng minh,|và chúng không được chứng minh bởi phép cộng ở P1.',{a:'middle',c:DOD,s:10.5}));
H.deu=(function(){var p=[11.1,11.1,11.1,11.1,11.1,11.1,11.1,11.1,11.1],r='',i;for(i=0;i<9;i++){var x=36+i*44;r+='<rect x="'+x+'" y="60" width="30" height="100" fill="'+XANH+'" stroke="'+VIEN+'"/>'+ch(x+15,54,'11,1%',{s:10,a:'middle'})+ch(x+15,178,String(i+1),{s:13,a:'middle',b:1})}
return svg('gv5',230,'Các con số từ 1 tới 9 chia đều mọi ngày sinh',ch(220,20,'Mọi ngày sinh từ 1950 tới 2019, rút hết về một chữ số',{s:12,a:'middle',b:1})+r+ch(220,204,'Cứ 9 người thì có khoảng 1 người chung số với bạn. Phép tính chia người|thành chín giỏ bằng nhau, không xét gì tới tính cách của họ.',{a:'middle',s:10.5,c:'#555'}))})();
H.mu=svg('gv6',300,'Quy trình thử mù ba bản mô tả',
 hop(20,8,400,36,XANH,'Người giúp việc giữ ngày sinh, in bản mô tả,|xoá mọi con số và ngày')
 +mt(220,46,220,62,'gv6')
 +hop(20,64,400,36,XANH,'Mỗi người nhận 3 bản: 1 bản của mình, 2 bản của số khác,|thứ tự bốc thăm',{s:10.5})
 +mt(220,102,220,118,'gv6')
 +hop(20,120,400,36,VANG,'Người ấy chọn bản giống mình nhất. Người đưa phiếu|cũng không biết bản nào đúng')
 +mt(130,158,110,186,'gv6')+mt(310,158,330,186,'gv6')
 +hop(14,188,196,52,DO,'12 người, đúng từ 0 tới 7:|không khác đoán bừa',{v:DOD})+hop(230,188,196,52,LUC,'12 người, đúng từ 8 trở lên:|đáng làm lại với nhóm khác',{v:LD})
 +ch(220,264,'Đoán bừa thì trung bình đúng 4 người. Mức 8 trở lên chỉ xảy ra|khoảng 1,9% số lần nếu mọi người đoán bừa.',{a:'middle',s:10.5,c:'#555'}));
// ===== tld21 =====
function vt(cx,cy,k){var r='<ellipse cx="'+cx+'" cy="'+cy+'" rx="44" ry="56" fill="#fffaf2" stroke="'+VIEN+'" stroke-width="1.4"/>',i;
if(k==='cung')for(i=0;i<7;i++){var y=cy+34-i*13,w=[34,39,41,42,39,33,22][i],b=[4,8,14,18,14,10,6][i];r+='<path d="M'+(cx-w)+' '+y+' Q'+(cx-w/2.4)+' '+y+' '+cx+' '+(y-b)+' T'+(cx+w)+' '+y+'" fill="none" stroke="#8a6d3b" stroke-width="2"/>'}
if(k==='quai'){r+='<clipPath id="gvq"><ellipse cx="'+cx+'" cy="'+cy+'" rx="42" ry="54"/></clipPath><g clip-path="url(#gvq)"><g transform="rotate(32 '+cx+' '+cy+')">';for(i=0;i<6;i++){var w=4+i*8;r+='<path d="M'+(cx-w)+' '+(cy+90)+' L'+(cx-w)+' '+(cy-2)+' A'+w+' '+w+' 0 0 1 '+(cx+w)+' '+(cy-2)+' L'+(cx+w)+' '+(cy+90)+'" fill="none" stroke="#8a6d3b" stroke-width="2"/>'}r+='</g></g>'}
if(k==='xoay'){for(i=1;i<5;i++)r+='<ellipse cx="'+cx+'" cy="'+(cy-6)+'" rx="'+(i*8)+'" ry="'+(i*9.5)+'" fill="none" stroke="#8a6d3b" stroke-width="2"/>';r+='<path d="M'+(cx-36)+' '+(cy+36)+' Q'+cx+' '+(cy+32)+' '+(cx+36)+' '+(cy+36)+'" fill="none" stroke="#8a6d3b" stroke-width="2"/>'}return r}
H.van=svg('gv7',196,'Ba kiểu vân tay chính',ch(220,18,'Ba kiểu vân chính (hình vẽ giản lược)',{s:12,a:'middle',b:1})+vt(76,88,'cung')+vt(220,88,'quai')+vt(364,88,'xoay')+ch(76,164,'Vân cung|vồng lên rồi đi qua',{a:'middle'})+ch(220,164,'Vân quai|vòng lại cùng phía',{a:'middle'})+ch(364,164,'Vân xoáy|xoay quanh tâm',{a:'middle'}));
H.nhay=svg('gv8',290,'Lập luận của sinh trắc vân tay và chỗ đứt',
 hop(20,8,400,34,LUC,'P1. Vân tay hình thành từ trong bụng mẹ và giữ suốt đời',{v:LD})
 +mt(220,44,220,58,'gv8')
 +hop(20,60,400,34,LUC,'P2. Não cũng phát triển trong thời gian ấy',{v:LD})
 +mt(220,96,220,110,'gv8',{do:1})
 +hop(20,112,400,46,DO,'P3. Vậy mỗi ngón tay ghi lại sức mạnh của|một vùng não, đọc ngón là biết não',{v:DOD,dash:1})
 +mt(220,160,220,174,'gv8',{do:1})
 +hop(20,176,400,36,VANG,'C. Vân tay cho biết con giỏi gì, hợp nghề nào',{b:1})
 +ch(220,236,'P1 và P2 đúng. Nhưng cùng lớn lên một lúc không có nghĩa là cái này|chép lại cái kia: nhiều bộ phận khác cũng hình thành lúc ấy.|!Chỗ đứt nằm ở P3.',{a:'middle',s:10.5,c:'#555'}));
H.haiban=svg('gv9',276,'Phép thử hai bản báo cáo',
 hop(20,8,180,44,XANH,'Báo cáo thật|của con')+hop(240,8,180,44,XAM,'Báo cáo của|một đứa trẻ khác')
 +mt(110,54,180,82,'gv9')+mt(330,54,260,82,'gv9')
 +hop(70,84,300,36,VANG,'Che tên, tuổi, giới tính. Tung đồng xu để đặt tên A, B')
 +mt(220,122,220,138,'gv9')
 +hop(70,140,300,36,VANG,'Cha mẹ hoặc cô giáo chọn bản tả đúng đứa trẻ hơn')
 +mt(220,178,220,194,'gv9')
 +hop(70,196,300,30,LUC,'Mở phong bì, đếm số lần chọn đúng',{v:LD})
 +ch(220,246,'Báo cáo vô nghĩa thì chọn đúng một nửa. Với 12 đứa trẻ, phải đúng|từ 10 mới khó giải thích bằng may rủi (khoảng 1,9%).',{a:'middle',s:10.5,c:'#555'}));
window.HINH_GIAKHOAVN=H;})();
