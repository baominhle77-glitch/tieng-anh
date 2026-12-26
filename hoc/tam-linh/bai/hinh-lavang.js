/* Hình tự vẽ cho tlc0504 */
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
window.HINH_LAVANG={
khan:tang('Ba lời khấn',[['Khiết tịnh','không lập gia đình'],['Khó nghèo','của chung, không giữ riêng'],['Vâng phục','đi đâu do nhà dòng sắp']],'gác ba nỗi bận để lo một việc'),
hailoai:o('Hai kiểu nhà dòng',2,[['Dòng kín','chuyên cầu nguyện'],['Dòng hoạt động','trường, bệnh viện']],'cả hai đều có giờ kinh chung'),
moc:di('Mến Thánh Giá qua năm tháng',['1670: có ở Đàng Ngoài','1671: có ở Đàng Trong','Lúc đầu sống chung, không khấn','Thế kỷ 20: thành hội dòng có lời khấn','2005: 24 hội dòng tự lập']),
lai:tang('Lái Thiêu và trẻ em',[['1886','trường cho trẻ câm điếc'],['1903','các sơ Thánh Phaolô nuôi dạy'],['1910','cô nhi viện, 305 trẻ sau 3 năm'],['1972–1973','600 em, đông nhất']]),
dem:thanh('Số tu sĩ Công giáo ở Việt Nam',[['Năm 1995',10345,'10.345'],['Năm 2004',13254,'13.254'],['Năm 2015',23192,'23.192'],['Đầu năm 2026',31000,'gần 31.000']],'cả nam và nữ',34000),
namnu:thanh('Tu sĩ ở TP.HCM năm 2015',[['Nam',1717,'1.717'],['Nữ',5479,'5.479']],'cứ một nam thì hơn ba nữ',6200),
chuyen:di('Lời truyền năm 1798',['Có lệnh cấm đạo','Giáo dân trốn vào rừng La Vang','Tối đọc kinh dưới gốc cây lớn','Tin là thấy Đức Mẹ, được chỉ hái lá','Năm 1802 về làng, chuyện lan ra'],'đây là điều giáo dân kể và tin'),
ten:o('Tên La Vang từ đâu?',2,[['Lá vằng','cây có nhiều ở vùng này'],['La vang','tiếng la trong rừng']],'thuyết lá vằng được nhiều người chọn'),
nhatho:tang('Dựng lên, đổ xuống',[['1820','miếu nhỏ bên gốc cây'],['1885','bị phá'],['1901','nhà thờ ngói'],['1928','nhà thờ lớn hơn'],['1972','sập trong chiến tranh']]),
congnhan:o('Công nhận cái gì?',2,[['Nơi cầu nguyện','danh hiệu năm 1961'],['Việc hiện ra','chưa có công nhận']],'hai việc khác nhau'),
daihoi:thanh('Người dự đại hội La Vang',[['Năm 1955',20000,'khoảng 20.000'],['Năm 2026',200000,'trên 200.000']],'cả hai là số ước lượng',300000),
hoi5:di('Hỏi một nhà dòng',['Chép tên dòng','Lập năm nào, ở đâu','Việc chính là gì','Dậy lúc mấy giờ','Về viết ba dòng'])
};})();
