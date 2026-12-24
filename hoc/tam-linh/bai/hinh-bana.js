/* Hình tự vẽ cho tlc2401 */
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
window.HINH_BANA={
thanbana:tang('Các vị của người Ba Na',[['Ông bà tạo hoá','Bok Kơi Yơi, Yă Kơn Keh'],['Thần sét','Bok Glaih'],['Thần nước','Yang Đak'],['Thần lúa','Yang Sơri'],['Thần cây, thần ghè','gần người nhất']]),
bacho:o('Ba nơi thiêng của làng',3,[['Nhà rông','Giàng giữ làng'],['Giọt nước','thần nước'],['Khu mộ','tổ tiên']],'dời làng thì hỏi ba chỗ này trước'),
nhahre:svg(200,dau('Nhà người Hrê, nhìn cắt ngang')+"<path d='M40 84 L170 40 L300 84 Z' fill='#ffcc80' stroke='#8d6e63' stroke-width='2'/><path d='M46 82 q-14 -14 -8 -30 M294 82 q14 -14 8 -30' stroke='#5d4037' stroke-width='5' fill='none'/>"+r(56,84,72,62,'#e1bee7','#8d6e63')+r(132,84,76,62,'#ffcdd2','#8d6e63')+r(212,84,72,62,'#c8e6c9','#8d6e63')+c(92,112,'gian thờ',{a:'middle',b:1})+c(92,130,'mum-chin',{a:'middle',s:11})+c(170,112,'bếp thiêng',{a:'middle',b:1})+c(248,112,'cửa chính',{a:'middle',b:1})+c(248,130,'cúng tổ tiên',{a:'middle',s:11})+c(170,168,'hai đầu mái có hình sừng trâu',{a:'middle',s:12})+c(170,188,'hình vẽ để nhớ, không theo tỷ lệ',{a:'middle',s:11.5})),
muale:di('Lễ đi theo cây lúa rẫy',['Chọn đất, cúng đất','Trỉa lúa','Lúa mới: cúng rồi mới ăn','Rước hồn lúa về kho','Nghỉ rẫy: mùa cưới, mùa lễ'],'hết rẫy, hết lễ hội'),
khokho:tang('Lễ mở kho lúa, ba ngày',[['Ngày 1','rót rượu, mở kho, xin lửa'],['Ngày 2','cả làng dâng trâu'],['Ngày 3','tiễn thần'],['Sau lễ','cơm lam, rượu, múa hát']],'khoảng tháng 11, 12'),
khaosat:thanh('Người Ba Na theo Công giáo ở Đắk Hà',[['Đi lễ nhà thờ hằng tuần',87.5,'87,5%'],['Thấy giọt nước là thiêng',74.2,'74,2%'],['Thấy nhà rông thiêng',68.3,'68,3%'],['Hay tới nhà rông',32.5,'32,5%']],'120 người trả lời, ba thôn',100),
bando:o('Bản đồ chỗ thiêng của xóm',2,[['Tô đỏ','nơi thắp hương, cúi đầu','#ffcdd2'],['Tô xanh','nơi hay gặp nhau','#bbdefb'],['Vừa đỏ vừa xanh','nhà rông của xóm bạn','#e1bee7'],['Câu hỏi','chỗ nào không được dời?','#fff59d']])
};})();
