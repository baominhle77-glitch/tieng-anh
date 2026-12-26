/* Hình tự vẽ cho tlc0601 */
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
window.HINH_KHAIDAO={
moc:di('Năm mốc đầu của đạo',['1921: con mắt ở Phú Quốc','7/1925: nhóm Sài Gòn xây bàn','Giáng sinh 1925: Đấng Cao Đài xưng danh','7/10/1926: Tuyên ngôn','11/1926: Khai đạo ở Gò Kén'],'theo lời kể và giấy tờ của đạo'),
ban:di('Xây bàn làm thế nào?',['Vài người đặt tay lên bàn nhỏ','Bàn nghiêng, gõ chân xuống nền','Đếm tiếng gõ thành chữ cái','Người ngồi cạnh chép lại']),
hailoi:o('Hai lối tu từ buổi đầu',2,[['Vô vi','tu kín, thiền ở nhà'],['Phổ độ','toà thánh, lễ lớn']],'ông Chiêu theo lối thứ nhất'),
tuyenngon:tang('Bản Tuyên ngôn năm 1926',[['Ngày','7 tháng 10'],['Gửi cho','nhà cầm quyền Pháp'],['Đứng ký','28 người có tiếng'],['Kèm theo','hơn 200 tên tín đồ']]),
tang:thanh('Số tín đồ những năm đầu',[['Tháng 10/1926',247,'hơn 200'],['Năm 1928',150000,'khoảng 150.000'],['Năm 1935',1000000,'khoảng 1 triệu']],'số ước, do nhiều bên đưa',1500000),
cobut:o('Hai cách nhận lời',2,[['Cầu cơ','hai người giữ giỏ có mỏ'],['Chấp bút','một người cầm bút viết']],'có người đọc, có người chép'),
baky:tang('Ba lần cứu giúp, theo đạo',[['Lần một, lần hai','các bậc thầy ở từng vùng'],['Lần ba, từ 1926','Đấng tối cao dạy qua cơ bút'],['Mục đích','gom các đạo về một nhà']]),
nuphai:tang('71 người nữ được phong, năm 1927',[['Phối Sư','2 người'],['Giáo Sư','8 người'],['Giáo Hữu','28 người'],['Lễ Sanh','33 người']]),
hoithanh:thanh('Tín đồ vài hội thánh, năm 2020',[['Tây Ninh',1000000,'chừng 1 triệu'],['Ban Chỉnh Đạo',800000,'khoảng 800.000'],['Tiên Thiên',80000,'80.000'],['Truyền Giáo',50000,'50.000']],'',1500000),
demnguoi:thanh('Năm 2021, ai đếm bao nhiêu?',[['Đạo báo cáo',2.6,'2,6 triệu'],['Ban Tôn giáo Chính phủ',1.24,'1,24 triệu']],'trích số thì ghi kèm người đếm',3.4),
conlac:tang('Thử nhẫn treo sợi chỉ',[['Tay','cố giữ yên'],['Đầu','nghĩ một hướng'],['Nhẫn','đi theo hướng đang nghĩ'],['Ghi','cả lần đúng lẫn lần sai']])
};})();
