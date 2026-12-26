/* Hình tự vẽ cho tlc0505 */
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
window.HINH_TINLANH={
hai:o('Hai nghi lễ chính',2,[['Báp-têm','nước, nhận vào đạo'],['Tiệc Thánh','bánh và chén, để nhớ']],'phần đông Tin Lành chỉ giữ hai'),
moc:tang('Tin Lành vào nước ta',[['1911','cứ điểm đầu tiên ở Đà Nẵng'],['1926','in trọn bộ Kinh Thánh tiếng Việt'],['1927','hơn 80 chi hội, 4.236 tín đồ'],['2001','Hội thánh miền Nam được công nhận'],['2022','khoảng 1,2 triệu tín đồ']]),
taynguyen:thanh('Tín đồ Tin Lành ở Tây Nguyên',[['1954',6000,'khoảng 6.000'],['1975',60000,'khoảng 60.000'],['2019',519468,'519.468'],['2023',547903,'547.903']],'',780000),
aitheo:thanh('Trên 100 tín đồ Tin Lành cả nước',[['Người dân tộc thiểu số',76,'76'],['Người Kinh, người Hoa',24,'24']],'số liệu năm 2022',110),
hoi:o('Vài tên hội hay gặp',2,[['Miền Bắc','Hội thánh Tin Lành VN'],['Miền Nam','Hội thánh Tin Lành VN'],['Báp-tít','báp-têm khi đủ lớn'],['Phục Lâm','nhóm vào thứ Bảy']],'11 tổ chức được công nhận'),
trinhtu:di('Một buổi nhóm, 1 giờ 30 phút',['Nhạc, câu Kinh Thánh, hát chung','Cầu nguyện, đọc tín điều','Ban hát, đọc đối đáp','Thông báo, dâng hiến, cầu thay','Bài giảng','Hát, chúc phước'],'theo mẫu của Hội thánh miền Bắc'),
hainuoc:thanh('Năm 1973, nam Trường Sơn',[['Đã báp-têm',13500,'13.500'],['Tín đồ nói chung',50000,'khoảng 50.000']],'hai cách đếm, hai con số',72000),
hieu:o('Đặt chữ hiếu vào lúc nào?',2,[['Nếp cúng giỗ','nhớ khi đã mất'],['Nếp Tin Lành','chăm khi còn sống']],'nhiều nhà làm cả hai'),
boncau:di('Bốn câu hỏi một nhóm lạ',['Thuộc tổ chức nào, đăng ký chưa?','Người giảng là ai?','Tiền dâng có sổ chung không?','Muốn thôi có bị doạ không?']),
ghi5:o('Năm phần cần đánh dấu',5,[['Hát',''],['Đọc',''],['Dâng',''],['Giảng',''],['Phước','']])
};})();
