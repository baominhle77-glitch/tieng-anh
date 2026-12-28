/* Hình tự vẽ cho tlc0802 */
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
window.HINH_BANDOMAU={
khung:o('Bốn cõi của Tứ phủ',2,[['Thiên phủ','trời','#ffcdd2'],['Địa phủ','đất, nơi người sống','#fff59d'],['Thoải phủ','sông, biển, suối','#f5f5f5'],['Nhạc phủ','rừng núi','#c8e6c9']],'mỗi cõi một Mẫu trông'),
mau:o('Bảng màu miền Bắc',4,[['Đỏ','Trời','#ef9a9a'],['Vàng','Đất','#fff176'],['Trắng','Nước','#eeeeee'],['Xanh','Rừng núi','#a5d6a7']],'nhìn áo, khăn, nến là biết cõi'),
hang:tang('Sáu hàng từ trên xuống',[['Mẫu','bốn bà Mẹ'],['Quan lớn','năm vị hay về'],['Chầu bà','mười hai vị'],['Ông Hoàng','mười vị'],['Cô','mười hai vị'],['Cậu','mười vị']]),
bonmau:o('Ba ghế, bốn Mẹ',3,[['Thượng Ngàn','áo xanh','#a5d6a7'],['Ghế giữa','Trời, kiêm Đất','#ef9a9a'],['Mẫu Thoải','áo trắng','#eeeeee']],'chỗ hai bên có đền đặt ngược lại'),
bat:o('Chầu Tám, hai lối hầu',2,[['Võ tướng','áo vàng, kiếm, cờ lệnh'],['Bà chúa rừng','khăn piêu, múa mồi']],'phần đông theo lối võ tướng'),
datdai:di('Tên thánh kèm tên đất',['Chầu Bé: Bắc Lệ','Chầu Mười: Đồng Mỏ','Ông Hoàng Bảy: Bảo Hà','Ông Hoàng Chín: Cờn Môn','Ông Hoàng Mười: Nghệ An'],'đọc tên là biết đường đi'),
hue:o('Ghế giữa đổi người',2,[['Đền phủ miền Bắc','Mẫu Liễu Hạnh','#ffcdd2'],['Điện ở Huế','Thiên Y A Na','#fff59d']],'ở Huế, Liễu Hạnh ngồi hàng dưới'),
mauhue:tang('Cùng cõi, khác màu',[['Trời, miền Bắc','đỏ','#ef9a9a'],['Trời, Huế','vàng','#fff176'],['Đất, miền Bắc','vàng','#fff176'],['Trung Thiên, Huế','đỏ','#ef9a9a'],['Rừng núi, cả hai','xanh','#a5d6a7'],['Nước, cả hai','trắng','#eeeeee']]),
hangthue:o('Đặt hai bản đồ cạnh nhau',2,[['Bắc: năm Quan lớn',''],['Huế: sáu Tôn Ông',''],['Bắc: các Chầu bà',''],['Huế: năm Thánh Bà',''],['Bắc: Đức Thánh Trần',''],['Huế: Quan Công','']],'khung giống, tên ghế khác'),
khung6:svg(236,dau('Khung để bạn điền')+[0,1,2,3].map(function(i){return r(70+i*66,32,62,24,['#ef9a9a','#fff176','#eeeeee','#a5d6a7'][i])+c(101+i*66,48,['Trời','Đất','Nước','Rừng'][i],{a:'middle',b:1})}).join('')+['Mẫu','Quan','Chầu','Hoàng','Cô','Cậu'].map(function(t,j){return c(10,78+j*28,t,{b:1})+[0,1,2,3].map(function(i){return r(70+i*66,62+j*28,62,24,'#fafafa','#b0bec5')}).join('')}).join(''))
};})();
