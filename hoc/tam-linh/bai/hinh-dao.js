/* Hình tự vẽ cho tlc2002 */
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
window.HINH_DAO={
khoi:o('891.151 người Dao, hai khối',2,[['Kiềm Miền, hơn 60%','ở cao, treo tranh, đèn'],['Kiềm Mùn, gần 40%','thấp hơn, mặt nạ']],'cùng thờ Bàn Vương'),
tranh:o('Mở bộ tranh thờ ra có gì',2,[['Tam Thanh','ba vị cao nhất'],['Ngọc Hoàng, Thánh chủ','ngồi hai bên'],['Các nguyên soái','tướng giữ đàn'],['Mười vua địa ngục','xét tội'],['Tổ tiên, Bàn Vương','ông tổ chung'],['Bốn công tào','đưa sớ đi bốn cõi']],'19 tới 21 bức, trưởng tộc giữ'),
thu:o('Bốn người đưa thư của trời',2,[['Cưỡi hạc','lên trời, coi năm'],['Cưỡi ngựa','cõi người, coi tháng'],['Cưỡi rồng','xuống nước, coi ngày'],['Cưỡi hổ','xuống đất, coi giờ']],'thầy viết sớ, họ mang đi'),
sachthan:thanh('Sách Thần Mục ghi 425 vị',[['Phủ trời',170,'170'],['Phủ đất',37,'37'],['Phủ nước',18,'18'],['Chưa rõ phủ',200,'200']]),
den:thanh('Bậc đèn và số lính âm (Kiềm Miền)',[['Ba đèn',36,'36 lính'],['Bảy đèn, thường 25 tới 30 tuổi',72,'72 lính'],['Mười hai đèn, thường từ 40 tuổi',120,'120 lính']]),
tien:thanh('Lễ 12 đèn: làm riêng và làm chung',[['Làm riêng',50,'30–50 triệu'],['Làm chung, mỗi cặp',12,'10–12 triệu']],'chung thầy, chung lợn, chung khách'),
doc:di('Đọc bộ tranh trong năm bước',['Ba vị ngồi giữa','Bốn con thú: hạc, ngựa, rồng, hổ','Toà án và mười vua','Ông tổ Bàn Vương','Lùi lại, nhìn cả hàng'])
};})();
