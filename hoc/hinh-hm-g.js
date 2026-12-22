/* Hình SVG cho bài hm15 (bói toán, hầu đồng, bùa) và hm16 (ứng dụng theo mục tiêu), 23/12/2026. Hàm vẽ chép từ hinh-hm-e.js. */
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

function hm15trai(){var id='hmg1',n=ch(220,22,'Ba lá bài làm ba câu hỏi, không làm ba lời đoán',{s:12.5,a:'middle',b:1});
var b=[['Cáo','Điều khoản nào mình|thấy cấn mà lờ đi?'],['Thư','Mình đã đọc hết|hợp đồng chưa?'],['Mỏ neo','Mình muốn ổn định|trong bao lâu?']],v=['chỗ mình đang né','tin còn thiếu','điều mình cần'];
for(var i=0;i<3;i++){var x=12+i*92;n+='<rect x="'+x+'" y="38" width="84" height="104" rx="7" fill="#fff" stroke="'+VIEN+'" stroke-width="1.4"/>'+ch(x+42,58,'Lá '+(i+1),{s:9,a:'middle',c:'#777'})+ch(x+42,96,b[i][0],{s:15,a:'middle',b:1})+ch(x+42,130,v[i],{s:8.6,a:'middle',c:XD})+mt(x+42,142,x+42,158,id)+hop(x-3,160,90,46,XANH,b[i][1],{s:8.6})}
var c=['Viết câu hỏi có động từ','Ghi đang nghiêng: __ %','Viết phản ứng đầu tiên','Đổi mỗi lá ra một câu hỏi','Chốt một việc trong 24 giờ'];for(i=0;i<5;i++){n+=hop(296,38+i*35,136,28,i===4?LUC:VANG,c[i],{s:9});n+=so(296,40+i*35,i+1,XD)}
n+=hop(12,222,420,34,DO,'Không lật lại vì chê lá xấu. Một câu hỏi, một lần, cách nhau ít nhất một tuần.',{s:10,b:1});
n+=chuthich(276,'Ví dụ minh hoạ; ý “dẫn dắt phán đoán, không đoán vận” theo Crowley 1929, tr. 170');
return svg(id,288,'Ba lá bài với câu hỏi tương ứng và năm bước ghi',n)}
function hm15mu(){var id='hmg2',n=ch(220,22,'Thử mù: chọn quẻ của mình trong năm quẻ',{s:12.5,a:'middle',b:1});
n+=hop(10,38,120,44,XANH,'Người đọc bài|viết 5 quẻ, không tên',{s:9.5})+mt(130,60,154,60,id)+hop(156,38,126,44,VANG,'Người thứ ba|đánh số, trộn, giữ sổ',{s:9.5})+mt(282,60,306,60,id)+hop(308,38,124,44,LUC,'Mỗi người chọn|quẻ “của mình”',{s:9.5});
for(var i=0;i<5;i++)n+='<rect x="'+(146+i*30)+'" y="94" width="24" height="32" rx="3" fill="#fff" stroke="'+VIEN+'"/>'+ch(158+i*30,115,String(i+1),{s:11,a:'middle',b:1});
n+=ch(220,150,'Đoán bừa 10 lượt thì được gì?',{s:11,a:'middle',b:1});
var p=[10.74,26.84,30.20,20.13,8.81,2.64,0.55,0.08],x0=60;for(i=0;i<8;i++){var hh=p[i]*2.6,x=x0+i*42;n+='<rect x="'+x+'" y="'+(250-hh)+'" width="30" height="'+Math.max(hh,1)+'" fill="'+(i>=5?DOD:XD)+'"/>'+ch(x+15,245-hh,(p[i]<1?'dưới 1':Math.round(p[i]))+'%',{s:8.6,a:'middle'})+ch(x+15,264,String(i),{s:9.5,a:'middle',b:1})}
n+='<line x1="52" y1="250" x2="400" y2="250" stroke="'+VIEN+'"/>'+ch(220,281,'số lượt đúng trong 10',{s:9.5,a:'middle'})+ch(300,206,'Cột đỏ: từ 5 trở lên,|cộng lại khoảng 3%',{s:9.5,c:DOD});
n+=chuthich(302,'Phép tính do web làm: nhị thức n = 10, p = 1/5; cách thử theo các thí nghiệm trong Hofer 2009');
return svg(id,314,'Quy trình thử mù và xác suất đoán đúng nhờ may',n)}
function hm15dong(){var id='hmg3',n=ch(220,22,'Giống ở chất liệu, khác ở nền',{s:12.5,a:'middle',b:1});
function r(a){a.mau=[XAM,'#fff','#fff'];return a}
n+=bang(10,36,[92,160,168],['','Chaos magic: hoá thân','Hầu đồng: thờ Mẫu'],[r(['Chất liệu','áo, mặt nạ, vai, câu thoại','khăn áo, hát văn, vũ đạo']),r(['Ai làm','ai muốn cũng được','người có căn, đã trình đồng']),r(['Với ai','một mình hoặc nhóm nhỏ','bản hội, thủ nhang, cung văn']),r(['Các vị','chọn theo việc, đổi được,|cả nhân vật hư cấu','hàng thánh có thứ bậc,|giáng theo thứ tự']),r(['Khi xong','thoát vai, trục xuất','thánh thăng, phát lộc']),r(['Niềm tin','công cụ tạm dùng','đạo, gắn với cộng đồng'])],{hh:28,rh:34});
n+=hop(10,280,420,32,VANG,'Hàng đầu giống nhau. Năm hàng sau khác nhau, nên không gộp làm một.',{s:10,b:1});
n+=chuthich(332,'Theo Carroll 2020; UNESCO 2016; Lauser 2018; Nguyễn Thị Hiền 2008');
return svg(id,344,'Bảng so sánh phép hoá thân của chaos magic và hầu đồng',n)}
function hm15loc(){var id='hmg4',n=ch(220,22,'Năm câu lọc trước khi trả tiền',{s:12.5,a:'middle',b:1});
var b=['Có hứa chắc kết quả không?','Có hứa điều khiển người khác không?','Có doạ hạn nặng nếu không làm không?','Có giục chuyển tiền hôm nay không?','Chỉ có tài khoản, không có địa chỉ thật?'];
for(var i=0;i<5;i++){var y=38+i*42;n+=hop(14,y,268,32,'#fff',b[i],{s:10.5});n+=so(14,y+2,i+1,XD)+mt(282,y+16,326,y+16,id,{do:1})+ch(304,y+11,'có',{s:9.5,a:'middle',c:DOD,b:1});if(i<4)n+=mt(148,y+32,148,y+41,id)}
n+=hop(328,38,104,200,DO,'DỪNG|Chụp lại|tin nhắn và|số tài khoản|rồi mới chặn',{s:11,b:1});
n+=mt(148,238,148,256,id)+ch(160,250,'cả năm: không',{s:9.5,c:LD,b:1})+hop(14,258,418,34,LUC,'Vẫn chỉ trả mức tiền mất cũng không tiếc, và coi là để tham khảo',{s:10,b:1});
n+=chuthich(312,'Dấu hiệu rút từ các vụ ở Hà Nam (2024) và Phú Thọ (2025)');
return svg(id,324,'Năm câu hỏi nhận diện lừa đảo bùa và quẻ',n)}
function hm16chuoi(){var id='hmg5',n=ch(220,22,'Sáu mắt xích từ ý định tới con số',{s:12.5,a:'middle',b:1});
var b=[['1. Ý định','“22:30 tôi tắt đèn”',XANH,30],['2. Màu, vật nhắc','kẹp giấy đen trên bàn chải',XANH,30],['3. Mở, dưới 60 giây','úp điện thoại, nói một câu',VANG,30],['4. Hành động','Nếu đánh răng xong thì|viết 5 dòng việc ngày mai',LUC,56],['5. Đóng và ghi','gấp giấy; ghi giờ tắt đèn',VANG,30],['6. Đối chiếu','14 ngày sau, đã hẹn trong lịch',XANH,30]],y=36;
for(var i=0;i<6;i++){var x=i===3?10:26,w=i===3?172:140;n+=hop(x,y,w,b[i][3],b[i][2],b[i][0],{s:i===3?13:10,b:1})+ch(196,y+b[i][3]/2+(b[i][1].indexOf('|')>0?-3:4),b[i][1],{s:10.5,b:i===3?1:0});if(i<5)n+=mt(96,y+b[i][3],96,y+b[i][3]+11,id);y+=b[i][3]+12}
n+=ch(400,y-150,'gánh gần|hết việc',{s:9.5,a:'middle',c:LD,b:1});
n+=chuthich(y+12,'Khung do web soạn từ các bài hm4, hm11, hm12, hm13; ví dụ là mục tiêu ngủ sớm');
return svg(id,y+24,'Sáu mắt xích với ví dụ ngủ sớm',n)}
function hm16sau(){var id='hmg6',n=ch(220,22,'Sáu mục tiêu: việc nên làm và cái bẫy',{s:12.5,a:'middle',b:1});
var b=[['Tiền','dán đúng tên mục đích|lên chỗ hay tiêu','bẫy: nhắc chung chung','#c4dcf7'],['Việc làm','sửa hồ sơ, tập phỏng vấn,|có người đi cùng','bẫy: chỉ lấy tinh thần','#ffd3a3'],['Học','gấp sách tự hỏi,|rải ra nhiều ngày','bẫy: tô màu, đọc lại','#fff0a8'],['Ngủ','5 phút viết|việc ngày mai','bẫy: kể việc đã xong','#ddd'],['Quan hệ','mỗi tuần chủ động|gọi một người','bẫy: ép người khác đổi','#c9ebc9'],['Tự tin','nhập vai ngắn|rồi tập thật','bẫy: vai không thoát ra','#f7bdb8']];
for(var i=0;i<6;i++){var x=10+(i%3)*142,y=36+Math.floor(i/3)*124;n+='<rect x="'+x+'" y="'+y+'" width="136" height="114" rx="7" fill="#fff" stroke="'+VIEN+'" stroke-width="1.2"/>'+hop(x,y,136,26,b[i][3],b[i][0],{s:12,b:1})+ch(x+68,y+50,b[i][1],{s:10,a:'middle',lh:14})+ch(x+68,y+100,b[i][2],{s:9.2,a:'middle',c:DOD})}
n+=chuthich(296,'Karlan 2010; Liu 2014; Dunlosky 2013; Scullin 2018; Lasgaard 2026; White 2017 (qua BPS)');
return svg(id,308,'Sáu thẻ mục tiêu với hành động và cái bẫy',n)}
var L16='NSNNSSNSNNSSNS',DN=[14,18,15,20,16,19,17],DS=[13,15,16,12,17,14,11];
function hm16xu(){var id='hmg7',n=ch(220,22,'Lịch 14 ngày do rút giấy quyết định',{s:12.5,a:'middle',b:1}),a=0,c=0;
for(var i=0;i<14;i++){var x=14+(i%7)*59,y=40+Math.floor(i/7)*88,N=L16[i]==='N',v=N?DN[a++]:DS[c++];n+='<rect x="'+x+'" y="'+y+'" width="54" height="78" rx="6" fill="'+(N?VANG:'#fff')+'" stroke="'+VIEN+'"/>'+ch(x+27,y+15,'ngày '+(i+1),{s:8.6,a:'middle',c:'#666'})+ch(x+27,y+38,N?'N':'S',{s:17,a:'middle',b:1,c:N?'#b26a00':XD})+ch(x+27,y+53,N?'có mở':'vào thẳng',{s:8.6,a:'middle'})+ch(x+27,y+70,v+' từ',{s:10,a:'middle',b:1})}
n+=hop(14,222,203,40,VANG,'7 ngày N (có khung mở):|trung bình 17 từ',{s:10.5,b:1})+hop(225,222,203,40,XANH,'7 ngày S (vào thẳng):|trung bình 14 từ',{s:10.5,b:1});
n+=chuthich(282,'Số liệu minh hoạ do web đặt ra, không phải kết quả nghiên cứu');
return svg(id,294,'Lịch 14 ngày chia ngẫu nhiên hai nhóm với số từ nhớ được',n)}
function hm16doc(){var id='hmg8',n=ch(220,22,'Hai đám chấm có tách nhau không?',{s:12.5,a:'middle',b:1});
function X(v){return 60+(v-10)*33}
function hang(y,d,c,t,tb){var r=ch(12,y+4,t,{s:10,b:1})+'<line x1="60" y1="'+y+'" x2="400" y2="'+y+'" stroke="#ccc"/>';d.forEach(function(v){r+='<circle cx="'+X(v)+'" cy="'+y+'" r="7" fill="'+c+'" stroke="'+VIEN+'"/>'});return r+'<line x1="'+X(tb)+'" y1="'+(y-17)+'" x2="'+X(tb)+'" y2="'+(y+17)+'" stroke="'+DOD+'" stroke-width="3"/>'+ch(X(tb),y-21,'TB '+tb,{s:9.5,a:'middle',c:DOD,b:1})}
n+=hang(72,DN,'#ffd27a','Có mở',17)+hang(124,DS,'#9cc3ea','Không',14);for(var v=10;v<=20;v+=2)n+=ch(X(v),160,String(v),{s:9,a:'middle',c:'#555'});n+=ch(220,175,'số từ nhớ đúng',{s:9.5,a:'middle'});
n+=hop(12,186,416,28,XAM,'Chia bừa 14 số này: 60 trong 3.432 cách cho mức chênh từ 3 trở lên (1,7%)',{s:9.8});
var b=[['Tách rõ','giữ, thử lại|một đợt nữa',LUC],['Chồng nhau','bỏ, hoặc giữ|chỉ vì vui',VANG],['Tệ đi','bỏ ngay',DO]];for(var i=0;i<3;i++){n+=mt(80+i*140,214,80+i*140,228,id)+hop(14+i*140,230,132,52,b[i][2],b[i][0]+'|'+b[i][1],{s:10.2,b:1})}
n+=chuthich(302,'Số liệu minh hoạ; phép tính hoán vị do web làm');
return svg(id,314,'Hai hàng chấm so sánh ngày có và không có khung mở, và ba quyết định',n)}
window.HINH_HM_G={hm15trai:hm15trai(),hm15mu:hm15mu(),hm15dong:hm15dong(),hm15loc:hm15loc(),hm16chuoi:hm16chuoi(),hm16sau:hm16sau(),hm16xu:hm16xu(),hm16doc:hm16doc()};
})();
