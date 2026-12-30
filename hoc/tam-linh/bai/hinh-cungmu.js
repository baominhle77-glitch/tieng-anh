/* Hình tự vẽ cho tlc1301 */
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
window.HINH_CUNGMU={
tuvong:thanh('Trẻ mất trước một tuổi, trên 1.000 em',[['Hà Nội 1925',440,'440'],['Hà Nội 1930',370,'370'],['Hà Nội 1938',190,'190'],['Cả nước 1964',61,'61'],['Cả nước 2024',12,'12']],'hai nguồn khác nhau, để hình dung'),
cocmoc:di('Những cái cọc cắm trong năm đầu',['Ngày 3: đầy cữ','Ngày 30: đầy tháng','Ngày 100: đầy tuổi tôi','Tròn năm: thôi nôi','3, 6, 9, 12 tuổi: cúng căn'],'qua một cọc, nhẹ một phần lo'),
bamu:o('Vài bà trong mười hai bà Mụ',2,[['Lâm Cửu Nương','thụ thai'],['Vạn Tứ Nương','thai nghén'],['Lưu Thất Nương','nặn hình hài'],['Lý Đại Nương','chuyển dạ'],['Hứa Đại Nương','hộ sản'],['Cao Tứ Nương','ở cữ']],'mỗi bà một việc'),
congtru:tang('Bé trai sinh ngày 18: cúng ngày nào?',[['Công thức trồi 2','ngày 20'],['Công thức kém 2','ngày 16'],['Công thức của bài này','ngày mẹ khoẻ']]),
bocdo:o('Khay bốc đồ an toàn',3,[['Sách vải',''],['Bút sáp to',''],['Muỗng gỗ',''],['Thước mềm',''],['Bóng vải',''],['Lược nhựa','']],'không nhọn, không nhỏ lọt miệng'),
hiemmuon:thanh('Trong 1.000 cặp vợ chồng',[['Hiếm muộn',77,'77 cặp'],['Còn lại',923,'923 cặp']],'khảo sát 14.300 cặp ở tám tỉnh')
};})();
