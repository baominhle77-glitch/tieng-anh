/* Hình tự vẽ cho tlc0704 */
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
window.HINH_HIEUNGHIA={
moc:di('Tứ Ân Hiếu Nghĩa qua năm tháng',['1867: Ngô Lợi mở đạo','1877: dựng ngôi thờ đầu tiên','1890: đã có 16 chùa, đình, miếu','4/1978: thảm sát Ba Chúc','2015: đạo báo khoảng 60.000 tín đồ']),
day:o('Hai chữ gốc của đạo',2,[['Hiếu','với người sinh ra mình'],['Nghĩa','với người cùng sống']],'cộng bốn ơn và mười hai điều dạy'),
ganh:o('Một gánh lo những gì?',2,[['Mai mối','xem tuổi, chọn ngày'],['Cưới','điều hành sáu lễ'],['Tang','liệm, chôn, cúng'],['Giỗ','họp ở nhà chung']],'cả đạo có 24 gánh'),
noitho:tang('Năm loại nơi thờ',[['Tam Bửu tự','chùa của làng'],['Đình','thần đất của làng'],['Miếu','các vị dân gian'],['Mộc hương','nhà nhỏ cạnh chùa'],['Tam Bửu gia','nhà chung của gánh']]),
batquai:o('Tám hình của bát quái',4,[['Trời',''],['Đầm',''],['Lửa',''],['Sấm',''],['Gió',''],['Nước',''],['Núi',''],['Đất','']],'toàn thứ người đi rẫy gặp mỗi ngày'),
sosanh:thanh('Số chỗ thờ trong một nhà',[['Hoà Hảo',3,'3 chỗ'],['Tứ Ân Hiếu Nghĩa',11,'có nhà tới 11']],'một nhánh dọn bớt, một nhánh mời thêm',15),
tang:tang('Đám tang theo nếp đạo',[['Liệm','không dùng quan tài gỗ'],['Kèm theo','lòng phái, xấp giấy có chữ'],['Chôn','thường ngay trong ngày'],['Nay','theo quy định địa phương']]),
bale:tang('Ba lễ nhớ ông bà, âm lịch',[['Chánh Đán','tháng Giêng tới tháng Ba'],['Đoan Ngũ','tháng Năm, tháng Sáu'],['Đối Kỵ','đúng ngày mất']],'mỗi lễ bốn bước cúng'),
talon:di('Đạo Hiếu Nghĩa Tà Lơn',['1889: Nguyễn Ngọc An ra đời ở Cái Bè','Đi tìm thầy, tu núi Tà Lơn','1915 hoặc 1921: mở đạo','1972: ông mất','8/8/2023: được công nhận pháp nhân']),
phanbiet:o('Khỏi lẫn hai tên',2,[['Tứ Ân Hiếu Nghĩa','núi Tượng, Ngô Lợi'],['Hiếu Nghĩa Tà Lơn','núi Tà Lơn, Ngọc An'],['Năm 1867','có 24 gánh'],['Đầu thế kỷ 20','Kiên Giang, An Giang']])
};})();
