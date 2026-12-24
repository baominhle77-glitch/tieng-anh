/* Hình tự vẽ cho tlc2003 */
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
window.HINH_PATHEN={
le:di('Đêm nhảy lửa',['Bày lễ, thắp hương, khấn mời','Gõ đàn 20 tới 30 phút','Người ngồi chờ rung lắc','Nhảy vào than, bới than, tung than','Lửa tàn, thầy tiễn thần, cảm ơn'],'cả buổi chừng 2 tới 3 tiếng'),
khay:o('Cùng trong một lò nóng',3,[['Không khí','chịu được'],['Ruột bánh','chạm nhanh thì được'],['Khay kim loại','bỏng ngay','#ef9a9a']],'than củi giống ruột bánh hơn là giống khay'),
bong:o('Năm điều biến lửa thành tai nạn',2,[['Đứng lại','nhiệt vào sâu'],['Lún sâu','than trùm mu chân'],['Than ẩm','đưa nhiệt nhanh hơn'],['Có sắt, đinh','bỏng tức thì'],['Chân ướt','than dính vào da']],'xem thì được, đừng thử'),
so:thanh('Người thiểu số theo Tin Lành, miền núi phía Bắc',[['Năm 2005',110,'110.000'],['Năm 2015',205,'205.000'],['Năm 2019',235.6,'235.643']],'năm 2019: cứ 100 người thì 93 là người Mông'),
tang:o('Đám tang ở Điện Biên, hai lý',2,[['Lý cũ','khoảng 40 triệu'],['Lý mới','khoảng một nửa'],['Hát chỉ đường, khèn','về với tổ tiên'],['Thánh ca, cầu nguyện','lên thiên đàng']],'cả hai đều là lời tiễn'),
thia:o('Một cốc nước ấm, hai cái thìa',2,[['Thìa kim loại','đưa nhiệt nhanh: nóng'],['Thìa gỗ','đưa nhiệt chậm: âm ấm']],'than củi giống thìa nào?')
};})();
