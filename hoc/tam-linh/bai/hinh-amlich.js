/* Hình tự vẽ cho tlc1201 */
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
window.HINH_AMLICH={
phatrang:o('Trăng trong một tháng',4,[['Mùng 1','tối hẳn'],['Mùng 7, 8','nửa trăng'],['15, 16','tròn'],['22, 23','nửa trăng']],'từ tối tới tròn rồi về tối: 29 ngày rưỡi'),
tronngay:thanh('Trăng tròn nhất vào ngày mấy?',[['Ngày 14',3,'3 tháng'],['Ngày 15 (rằm)',236,'236 tháng'],['Ngày 16',289,'289 tháng'],['Ngày 17',90,'90 tháng']],'618 tháng, năm 2000 tới 2049, bài tự tính'),
nhuan:thanh('Vì sao cần tháng nhuận',[['12 tháng trăng',354,'354 ngày'],['Một năm mặt trời',365,'365 ngày']],'mỗi năm hụt chừng 11 ngày'),
lech:tang('Tết hai nước lệch nhau',[['1985','ta 21/1, Trung Quốc 20/2'],['2007','ta 17/2, Trung Quốc 18/2'],['2030','ta 2/2, Trung Quốc 3/2']],'vì giờ Hà Nội chậm hơn Bắc Kinh một giờ'),
cong7:di('Tính mùng một Tết 2030',['Trăng mới: 16 giờ 07 giờ quốc tế, 2/2','Cộng 7: thành 23 giờ 07, vẫn ngày 2/2','Mùng một của ta: 2/2','Bắc Kinh cộng 8: 0 giờ 07 ngày 3/2'],'lệch bảy phút, khác một ngày'),
haingay:o('Hai điểm hẹn không cần đồng hồ',2,[['Sóc: mùng một','trời tối hẳn'],['Vọng: rằm','trăng đầy']],'ngẩng đầu là biết'),
pewh:thanh('Người Việt với tổ tiên, 12 tháng qua',[['Thắp hương',96,'96%'],['Dâng hoa, thắp nến',90,'90%'],['Kể chuyện đời mình',45,'45%']],'Pew, 2024',100),
banthuong:o('Một bàn cúng nhỏ',3,[['Hoa','tươi'],['Nước','sạch'],['Quả','có gì dùng nấy'],['Hương','có người trông'],['Món quen','người nhà thích'],['Một phút','đứng yên']])
};})();
