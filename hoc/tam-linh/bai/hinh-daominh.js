/* Hình tự vẽ cho tlc0901 */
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
window.HINH_DAOMINH={
ve:di('Con đường tu theo Tiên Thiên đạo',['Trời cho tính lành','Mải việc đời, quên mất','Gặp thầy, giữ giới, làm phước','Về với Mẹ ở cung Diêu Trì'],'đây là niềm tin của người theo'),
vao:di('Đường đạo tới đất Việt',['Quảng Đông: Tiên Thiên đạo','Xiêm: trưởng lão Đông Sơ','Hà Tiên, khoảng năm 1863','Phật đường khắp Nam Bộ'],'miền Bắc có thể có dấu vết sớm hơn'),
banha:o('Ba nhà, ba phần việc',3,[['Nho','ở đời, hiếu nghĩa'],['Phật','giới, ăn chay'],['Đạo','ngồi tịnh, luyện']],'trên bàn thờ có tổ của cả ba'),
caodai:tang('Từ nhóm Minh sang Cao Đài',[['Thờ Diêu Trì Kim Mẫu','có ở cả hai'],['Gộp ba đạo','có ở cả hai'],['Chín bậc','có ở cả hai'],['Cầu cơ','có ở cả hai']],'Cao Đài ra đời năm 1926'),
dem1924:di('Minh Lý khai đạo',['23/12/1924: cầu cơ ở nhà ông Âu Kiệt Lâm','Sáu người mở đạo','Lập Tam Tông Miếu','1927: mở phòng khám miễn phí','2008: được công nhận']),
tho:svg(170,dau('Thờ chữ, không thờ tượng')+[60,140,220].map(function(x,i){return r(x,40,60,86,'#ffe0b2','#a1887f')+c(x+30,62,['Phật','Ngọc','Đạo'][i],{a:'middle',b:1,s:13})+c(x+30,82,['Tổ','Hoàng','Tổ'][i],{a:'middle',b:1,s:13})+c(x+30,114,'bài vị',{a:'middle',s:10})}).join('')+r(40,130,260,10,'#8d6e63')+c(170,160,'tên viết bằng chữ Hán, đặt trên bàn thờ',{a:'middle',s:12})),
lich:svg(200,dau('Một tờ lịch xé có hai phần')+r(90,32,160,140,'#ffffff','#90a4ae')+r(96,38,148,62,'#dcedc8')+c(170,58,'ngày dương, ngày âm',{a:'middle',s:12})+c(170,78,'thứ, tiết khí',{a:'middle',s:12})+c(170,94,'tính được',{a:'middle',b:1,s:11})+r(96,104,148,62,'#ffe0b2')+c(170,124,'nên cưới, kỵ động thổ',{a:'middle',s:12})+c(170,144,'giờ tốt, giờ xấu',{a:'middle',s:12})+c(170,160,'lời khuyên',{a:'middle',b:1,s:11})+c(170,192,'hai phần cần hai cách kiểm',{a:'middle',s:12})),
kham:thanh('Đạo ít người, việc nhiều người',[['Tín đồ năm 2020',650,'650 người'],['Lượt khám mỗi năm, trung bình',7618,'7.600 lượt']],'83.802 lượt trong 11 năm'),
so:tang('Số người, hai lần đếm',[['Minh Lý, năm 2008','khoảng 1.000'],['Minh Lý, năm 2020','650'],['Minh Sư, theo nghiên cứu','gần 12.000'],['Minh Sư, cuối 2021','hơn 5.000']],'khác năm, khác cách đếm'),
hailop:o('Hai màu trên tờ lịch',2,[['Khoanh xanh','tính được, khớp nhau','#dcedc8'],['Khoanh cam','lời khuyên, hay lệch','#ffe0b2']])
};})();
