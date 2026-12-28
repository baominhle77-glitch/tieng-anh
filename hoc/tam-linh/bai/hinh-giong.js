/* Hình tự vẽ cho tlc1103 */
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
window.HINH_GIONG={
truyen:di('Truyện ông Gióng',['Mẹ giẫm vết chân lạ','Ba tuổi chưa nói','Nghe giặc tới, cất tiếng','Ăn, lớn vụt, ra trận','Lên núi Sóc, bay về trời']),
sachco:tang('Ông Gióng trong sách cổ',[['Việt điện u linh','Sóc Thiên Vương'],['Thiền uyển tập anh','nối với Tỳ Sa Môn'],['Lĩnh Nam chích quái','giặc Ân, ngựa sắt'],['Truyện kể ngày nay','cậu bé làng Gióng']],'mỗi đời dặm thêm một nét'),
onghieu:o('Năm ông Hiệu',2,[['Hiệu cờ','múa trên chiếu'],['Hiệu trống','báo trận'],['Hiệu chiêng','báo trận'],['Hiệu trung quân','người của đạo quân'],['Hiệu tiểu cổ','nhỏ nhất, dưới 16']],'không ai đóng vai Thánh'),
haituong:o('Hai phía của trận',2,[['Phía dương','Thánh, ông Hiệu cờ'],['Phía âm','28 cô tướng'],['Có','cờ, trống, chiêng'],['Có','kiệu, lọng, áo đẹp']]),
chientruong:svg(250,dau('Chiến trường trên chiếu')+[0,1,2].map(i=>r(20+i*104,44,92,120,'#fff8e1','#c8a45c',6)+r(38+i*104,72,56,56,'#ffffff','#b0bec5',4)+'<path d="M'+(46+i*104)+' 116 A20 22 0 0 1 '+(86+i*104)+' 116 Z" fill="#a5d6a7" stroke="#5b7083"/>'+c(46+i*104,154,'chiếu '+(i+1),12)).join('')+c(66,190,'bát úp là núi, tờ giấy là mây',13,1)+c(66,212,'ba chiếu là đồng bằng Bắc Bộ',12)+c(66,234,'hai bãi như vậy, tất cả sáu chiếu',12)),
bavong:o('Sáu ván cờ ở Đống Đàm',2,[['Ba ván xuôi','theo kim đồng hồ'],['Ba ván ngược','quay trở lại']],'Nguyễn Chí Bền đọc là đường mặt trời'),
mua:tang('Dưới áo ông tướng',[['Lớp trên','người đánh giặc'],['Lớp giữa','Thánh giữ mùa màng'],['Lớp dưới','ông Đổng, thần sấm']],'cách đọc của nhà nghiên cứu'),
amduong:di('Trận đánh đọc như lễ cưới',['Lửa và nắng ra bãi','Gặp nước và đất','Bát lật, giấy bay','Trời mưa','Hai bên ăn chung']),
hoatre:di('Đường đi của một nhánh hoa tre',['Vót cho tua ra','Nhuộm màu','Cắm thành giò','Rước, dâng Thánh','Thành lộc mang về'])
};})();
