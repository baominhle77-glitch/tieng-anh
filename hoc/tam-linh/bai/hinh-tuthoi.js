/* Hình tự vẽ cho tlc0603 */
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
window.HINH_TUTHOI={
vaodao:di('Vào đạo theo Tân Luật',['Có hai người hạnh tốt giới thiệu','Tới thánh thất ghi tên','Đứng trước bàn thờ nói lời hứa','Người giới thiệu tiếp tục dìu dắt']),
banthotg:tang('Bàn thờ trong nhà',[['Trên cao','hình Thiên Nhãn'],['Ngay dưới','đèn, hương, hoa, quả'],['Ở giữa','chung rượu, chung trà'],['Bàn dưới','ông bà, tổ tiên']]),
bongio:o('Bốn thời cúng trong ngày',4,[['6 giờ','Mẹo'],['12 giờ','Ngọ'],['18 giờ','Dậu'],['0 giờ','Tý']],'cách nhau đều sáu tiếng'),
tambuu:o('Tam Bửu, ba món quý',3,[['Hoa',''],['Rượu',''],['Trà','']],'kèm hương, đèn, trái cây; không có thịt'),
tambuu2:tang('Dâng ba món là dâng mình',[['Hoa','thân xác, đẹp rồi tàn'],['Rượu','sức sống'],['Trà','tinh thần, sự tỉnh']],'cách giảng của tín đồ'),
doithat:o('Luật và đời thật',2,[['Ngày thường','hai hoặc ba thời'],['Lễ lớn','đủ bốn thời']],'theo nghiên cứu năm 2023, 2024'),
chay:thanh('Số ngày chay trong một tháng',[['Mức một',6,'6 ngày'],['Mức hai',10,'10 ngày'],['Chay trường',30,'cả tháng']],'chức sắc bậc cao thường chay trường',40),
namcam:di('Năm điều cấm',['Không giết hại','Không trộm cắp','Không tà dâm','Không say sưa rượu thịt','Không nói dối'],'gần như năm giới nhà Phật'),
tang:tang('Khi có người mất',[['Chuông','nam 7 tiếng, nữ 9 tiếng'],['Tấm phủ','vuông 1,2 m, thêu Thiên Nhãn'],['Trên quan tài','9 ngọn đèn'],['Cấm','giết con vật, phô trương']]),
tuan:tang('Đếm ngày sau tang',[['9 tuần × 9 ngày','ngày 81'],['Thêm 200 ngày','Tiểu Tường, ngày 281'],['Thêm 300 ngày','Đại Tường, ngày 581']]),
lelon:tang('Lễ lớn theo âm lịch',[['Mùng 9 tháng Giêng','vía Đức Chí Tôn'],['Rằm tháng Giêng, Bảy','hai rằm lớn'],['Rằm tháng Tám','mừng Phật Mẫu'],['Rằm tháng Mười','kỷ niệm khai đạo']]),
khach:tang('Khách dự lễ nhớ năm điều',[['Áo quần','che vai, che gối'],['Ở thềm','bỏ mũ, cởi giày'],['Lối đi','nam phải, nữ trái'],['Chỗ đứng','ban công'],['Máy ảnh','không đèn, không dí sát']])
};})();
