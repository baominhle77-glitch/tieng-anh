/* Hình SVG cho bài hm12 (nghi thức mở, đóng, trục xuất), 22/12/2026. Hàm vẽ chép từ hinh-hm-a.js. */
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
/* ===== hm10 ===== */
function hm12khung(){var id='hme1',n=ch(220,22,'Khung mở và đóng của một buổi thực hành',{s:12.5,a:'middle',b:1});
var b=[['1. Dọn chỗ, dọn mình','Bỏ vật không cần; chỉ giữ|vật dùng cho đúng một việc',XANH],['2. Mở (trục xuất)','Động tác ngắn, luôn giống nhau:|“từ đây chỉ làm một việc”',XANH],['3. Phần chính','Sigil, thiền, viết, hình dung…|có giờ kết thúc định trước',VANG],['4. Đóng (cho phép ra về)','Lời kết và động tác kết:|“việc này xong, tôi trở lại”',LUC],['5. Ghi nhật ký ngay','Viết khi chưa rời chỗ;|so với dự đoán đã ghi',LUC]];
for(var i=0;i<5;i++){var y=38+i*56;n+=hop(14,y,150,42,b[i][2],b[i][0],{s:10,b:1});n+=ch(178,y+18,b[i][1],{s:10,lh:14});if(i<4)n+=mt(89,y+42,89,y+55,id)}
n+=chuthich(332,'Thứ tự theo Crowley 1929, tr. 103–104 và 139–140; lời diễn giải của web');
return svg(id,344,'Năm bước của khung mở và đóng: dọn, mở, phần chính, đóng, ghi nhật ký',n)}
function hm12ngu(){var id='hme2',n=ch(220,22,'Nghi thức ngũ giác nhỏ nhìn từ trên xuống',{s:12.5,a:'middle',b:1});
n+=ch(220,42,'Người đứng giữa, bắt đầu quay mặt về hướng Đông',{s:10,a:'middle',c:'#555'});
n+=hop(145,54,150,50,VANG,'ĐÔNG: Ye-ho-wau|trước mặt: Raphael',{s:10});n+=hop(300,128,132,50,DO,'NAM: Adonai|bên phải: Michael',{s:10});n+=hop(145,204,150,50,XANH,'TÂY: Eheieh|sau lưng: Gabriel',{s:10});n+=hop(8,128,132,50,LUC,'BẮC: Agla|bên trái: Auriel',{s:10});
n+=hop(180,136,80,34,'#fff','Người làm',{s:10.5,b:1});
n+=mt(297,84,345,125,id)+mt(362,181,298,222,id)+mt(143,222,78,181,id)+mt(78,125,143,84,id,{dash:1});
n+=ch(220,276,'Trước và sau vòng này: làm “chữ thập” chạm trán,|ngực, vai phải, vai trái, rồi chắp tay trước ngực',{s:10,a:'middle',lh:14});
n+=chuthich(312,'Theo lời in trong Liber O (1909), tr. 19; mũi tên là thứ tự quay');
return svg(id,324,'Sơ đồ bốn hướng, bốn tên và bốn vị trong nghi thức ngũ giác nhỏ',n)}
function hm12doi(){var id='hme3',n=ch(220,22,'Bản mở và đóng không cần niềm tin, 60 giây mỗi lần',{s:12.5,a:'middle',b:1});
n+=hop(10,34,205,24,XANH,'MỞ',{s:11,b:1})+hop(225,34,205,24,LUC,'ĐÓNG',{s:11,b:1});
var a=['Úp điện thoại, dọn mặt bàn','Đứng yên, thở như bình thường 3 lần','Nhìn lần lượt bốn phía phòng','Nói: “20 phút này tôi chỉ làm…”','Bấm giờ, bắt đầu'],c=['Chuông reo thì dừng, dù chưa xong','Viết việc dở: lúc nào, ở đâu, làm gì','Bỏ giấy vào phong bì, dán lại','Nói: “Việc này xong cho hôm nay”','Đứng dậy, uống nước, đổi chỗ'];
for(var i=0;i<5;i++){var y=68+i*38;n+=hop(10,y,205,30,'#fff',a[i],{s:9.6})+hop(225,y,205,30,'#fff',c[i],{s:9.6});n+=so(12,y+2,i+1,XD)+so(227,y+2,i+1,LD)}
n+=chuthich(274,'Web soạn; bước 2 và 3 cột Đóng dựa trên Smit 2015 và Li 2010');
return svg(id,286,'Hai cột năm bước: mở và đóng bản không tôn giáo',n)}
function hm12dung(){var id='hme4',n=ch(220,22,'Nghi thức đang giúp hay đang giữ mình lại?',{s:12.5,a:'middle',b:1});
n+=hop(90,34,260,36,VANG,'Bỏ một buổi không làm, chuyện gì xảy ra?',{s:10.5,b:1});
n+=mt(150,70,105,92,id)+mt(290,70,335,92,id,{do:1});
n+=hop(10,95,200,52,LUC,'Hơi tiếc, vẫn làm việc|và ngủ bình thường',{s:10.5})+hop(230,95,200,52,DO,'Sợ có chuyện xấu, phải làm lại|cho “đúng”, càng ngày càng dài',{s:10});
n+=mt(110,147,110,172,id)+mt(330,147,330,172,id,{do:1});
n+=hop(10,175,200,52,LUC,'Đang là công cụ:|giữ ngắn, 1 phút',{s:10.5,b:1})+hop(230,175,200,52,DO,'Ngừng nghi thức và gặp|người có chuyên môn',{s:10.5,b:1});
n+=chuthich(248,'Dấu hiệu bên phải theo mô tả của NHS về ám ảnh cưỡng chế');
return svg(id,260,'Sơ đồ phân biệt nghi thức là công cụ và nghi thức thành cưỡng chế',n)}
window.HINH_HM_E={hm12khung:hm12khung(),hm12ngu:hm12ngu(),hm12doi:hm12doi(),hm12dung:hm12dung()};
})();
