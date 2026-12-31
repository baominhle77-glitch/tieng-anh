/* Hình tự vẽ cho tlc0902 */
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
window.HINH_CUSI={
ongdao:di('Ba đường đi của ba người thầy',['Minh Trí: lập hội, mở phòng thuốc','Ông Trần: khai hoang, dựng Nhà Lớn','Đạo Dừa: ngồi cồn, xin hoà bình'],'cùng đất Nam Bộ'),
phuochue:o('Phước huệ song tu',2,[['Phước','làm việc thiện'],['Huệ','học kinh cho sáng trí']],'hai chân cùng bước'),
thuoc:di('Một buổi sáng ở phòng thuốc Nam',['Phơi lá, chặt rễ','Bắt mạch, hỏi bệnh','Bốc thuốc theo toa','Gói, dặn cách sắc','Không thu tiền'],'người góp công coi đó là tu'),
conso:thanh('Tịnh độ Cư sĩ, năm 2020',[['Lượt người bệnh',3.36,'3,36 triệu'],['Thang thuốc',14.0,'14 triệu']],'số do hội báo cáo, nhóm nghiên cứu dẫn lại'),
ongtran:di('Đường ông Trần tới Long Sơn',['1885: theo thầy Ngô Lợi ở An Giang','1891: vượt biển, chừng 20 người','Khoảng 1900: tới đảo Long Sơn','1910 tới 1929: dựng Nhà Lớn','1935: ông mất']),
tang:o('Cưới, tang ở Long Sơn',2,[['Cưới','mùng 1 hoặc 16 âm lịch'],['Tang','chôn trong 24 giờ'],['Xem ngày','không'],['Áo quan','một kiểu cho mọi nhà']],'đỡ tốn, đỡ so bì'),
odd:di('Đời ông Đạo Dừa',['1910: sinh ở Bến Tre','1928 tới 1935: học hoá ở Pháp','1958: gửi thư phản đối, bị bắt','1963: lập đạo ở cồn Phụng','Thời chiến: ghi tên tranh cử','1990: mất']),
con:svg(180,dau('Sân chín rồng trên cồn Phụng')+"<ellipse cx='170' cy='105' rx='158' ry='56' fill='#bbdefb'/><ellipse cx='170' cy='105' rx='132' ry='40' fill='#dcedc8'/>"+[0,1,2,3,4,5,6,7,8].map(function(i){var x=58+i*28;return r(x-5,72,10,44,'#ffcc80','#ef6c00')+"<path d='M"+(x-5)+" 110 Q"+(x+9)+" 100 "+(x-5)+" 92 Q"+(x+9)+" 84 "+x+" 74' stroke='#c62828' stroke-width='2.5' fill='none'/>"}).join('')+c(170,136,'cồn giữa sông Tiền',{a:'middle',s:11})+c(170,174,'hình vẽ phác: chín cột, chín con rồng',{a:'middle',s:12})),
bacau:o('Ba câu hỏi cho một nhóm',3,[['Việc chung?','làm mỗi ngày'],['Người thay?','khi trưởng nghỉ'],['Luật ngắn?','nói được ba câu']])
};})();
