/* Hình tự vẽ cho tlc1105 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
var M=['#c8e6c9','#ffe0b2','#bbdefb','#e1bee7','#ffcdd2','#fff59d','#b2dfdb','#d7ccc8'];
function r(x,y,w,h,f,v){return "<rect x='"+x+"' y='"+y+"' width='"+w+"' height='"+h+"' rx='8' fill='"+f+"'"+(v?" stroke='"+v+"'":"")+"/>";}
function dau(t){return c(170,20,t,{a:'middle',b:1,s:14});}
/* o: ô chia cột [đậm, nhạt] */
function o(t,cot,ds,chan){var w=Math.floor((332-(cot-1)*6)/cot),n=Math.ceil(ds.length/cot),h=34+n*52+(chan?22:4);return svg(h,dau(t)+ds.map(function(d,i){var x=4+(i%cot)*(w+6),y=32+Math.floor(i/cot)*52;return r(x,y,w,46,d[2]||M[i%8])+c(x+w/2,y+(d[1]?19:28),d[0],{a:'middle',b:1,s:12.5})+(d[1]?c(x+w/2,y+36,d[1],{a:'middle',s:11.5}):'');}).join('')+(chan?c(170,h-7,chan,{a:'middle',s:12}):''));}
/* tang: các tầng xếp chồng */
function tang(t,ds,chan){var h=34+ds.length*42+(chan?22:4);return svg(h,dau(t)+ds.map(function(d,i){var y=32+i*42;return r(14,y,312,36,d[2]||M[i%8])+c(24,y+22,d[0],{b:1,s:12.5})+c(316,y+22,d[1],{a:'end',s:11.5});}).join('')+(chan?c(170,h-7,chan,{a:'middle',s:12}):''));}
/* cotn: thanh ngang [tên, số, chữ] */
function thanh(t,ds,chan,lon){var m=lon||Math.max.apply(null,ds.map(function(d){return d[1]})),h=34+ds.length*38+(chan?22:4);return svg(h,dau(t)+ds.map(function(d,i){var y=30+i*38,w=Math.max(4,d[1]/m*250);return c(8,y+11,d[0],{s:12})+r(8,y+15,w,17,d[3]||M[(i+2)%8])+c(14+w,y+28,d[2],{b:1,s:12});}).join('')+(chan?c(170,h-7,chan,{a:'middle',s:12}):''));}
/* di: đường đi có số */
function di(t,ds,chan){var h=36+ds.length*32+(chan?22:4);return svg(h,dau(t)+"<path d='M24 48 V"+(48+(ds.length-1)*32)+"' stroke='#90a4ae' stroke-width='3'/>"+ds.map(function(d,i){var y=48+i*32;return "<circle cx='24' cy='"+y+"' r='12' fill='"+M[i%8]+"' stroke='#607d8b'/>"+c(24,y+4,i+1,{a:'middle',b:1,s:12})+c(44,y+4,d,{s:12});}).join('')+(chan?c(170,h-7,chan,{a:'middle',s:12}):''));}
window.HINH_TRANHCAI={
demphieu:thanh('Ai đang bỏ phiếu về làng?',[['Người bấm phiếu trên mạng',36000,'36.000'],['Dân làng Ném Thượng',4000,'4.000']],'phiếu mạng không cho biết làng nghĩ gì'),
nemdoi:di('Con đường của tục chém lợn',['2013: thư phản đối gửi tới Bộ','2015: vẫn làm trước sân đình','Cuối 2015: thông tư về bạo lực','2016: làm sau bạt che','Từ đó: trong lều kín'],'rước vẫn còn, chỗ giết thì khép lại'),
tinhphoc:di('Đêm và sáng ở Tứ Xã',['Các cụ tế trong miếu','Tắt hết đèn nến','Một đôi nam nữ làm lễ mật','Đủ ba tiếng cạch, đèn sáng','Sáng: rước bông lúa quanh làng'],'xin cho đất sinh sôi'),
la9:thanh('Bao nhiêu lá ấn?',[['Lệ cũ, theo thủ từ',9,'9 lá'],['Mỗi năm, ước tính',100000,'hơn 100.000']],'cột trên nhỏ tới mức gần như không thấy'),
hoatre:tang('Đổi cách chia lộc ở đền Sóc',[['Trước 2018','giật trên đường rước'],['Từ 2018','một phần cất hậu cung'],['Người dân','xếp hàng nhận']]),
phet:di('Hội phết Hiền Quan',['Tích xưa: Thiều Hoa cho quân tập','Quả phết gọt từ gốc tre','16/2/2019: đám đông phá rào','Ngưng phần đánh phết','Phần lễ và trò khác vẫn mở']),
nam:di('Cái cân năm câu hỏi',['Ai chịu đau, chịu hại?','Có chọn được không?','Gốc của lễ hay mọc thêm?','Ai được tiền?','Người làng đã được hỏi chưa?'],'câu 1 và câu 2 nặng nhất'),
canbon:o('Cái hại nằm ở đâu',2,[['Chém lợn','con vật đau'],['Tình phộc','máy quay soi vào'],['Lá ấn','chen lấn, hứa suông'],['Cướp lộc, phết','người bị thương']],'sửa đúng chỗ hại, giữ phần còn lại')
};})();
