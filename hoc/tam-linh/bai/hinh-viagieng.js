/* Hình tự vẽ cho tlc1203 */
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
window.HINH_VIAGIENG={
mamtroi:o('Mâm vía Trời, nếp đang làm',3,[['9 chén trà',''],['Cặp mía','còn lá'],['Hoa, đèn',''],['Trái cây',''],['Tháp đường',''],['Chè','']],'ngoài trời, từ 23 giờ mùng 8'),
nhieuthan:tang('Thần Tài có nhiều gốc',[['Ấn Độ','Kubera'],['Trung Hoa, quan võ','Triệu Công Minh, Quan Công'],['Trung Hoa, quan văn','Tỷ Can, Phạm Lãi'],['Thái Lan','Nang Kwak'],['Sau 1986','Di Lặc bụng to']]),
ngaymuon:tang('Ngày vía ghi trong nghiên cứu ở quận 5',[['Ngũ Hiển Thần Tài','2 tháng Giêng'],['Quan Công','24 tháng sáu'],['Triệu Công Minh','22 tháng bảy'],['Mùng 10 tháng Giêng','không thấy ghi']],'mùng mười vốn là vía Đất'),
chenh:thanh('Một lượng vàng, ngày vía 2025',[['Tiệm bán cho bạn',90.3,'90,3 triệu'],['Tiệm mua lại của bạn',86.8,'86,8 triệu']],'ra khỏi cửa là hụt 3,5 triệu'),
gianam:thanh('Giá vàng nhẫn đúng ngày vía',[['2018',37.2,'37,2 triệu'],['2021',54.9,'54,9 triệu'],['2022',54.2,'54,2 triệu'],['2025',89.8,'89,8 triệu'],['2026',180.7,'180,7 triệu']],'có năm giảm; số cũ không đoán được năm tới'),
tamnguyen:tang('Ba ngày rằm lớn',[['Rằm tháng Giêng','Thiên quan ban phước'],['Rằm tháng bảy','Địa quan xá tội'],['Rằm tháng mười','Thuỷ quan giải ách']],'bộ ba của Đạo giáo'),
cungsao:di('Giáo hội nói về cúng sao',['20/2/2019: không phải nghi lễ Phật giáo','6/1/2020: không dùng chữ giải hạn','Thay bằng: lễ cầu an, tiết kiệm']),
cauan:o('Cầu an mười phút',3,[['Một cái tên','người mình lo'],['Một nỗi lo','nói thật'],['Một việc','làm trong tháng']]),
bonngay:o('Bốn ngày để chọn',4,[['Đêm 8','vía Trời'],['Mùng 10','Đất, Tài'],['15','rằm'],['Tự chọn','cầu an']],'làm, làm nhỏ, hoặc thôi')
};})();
