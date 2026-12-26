/* Hình tự vẽ cho tlc0703 */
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
window.HINH_TUGIA={
banve:svg(196,dau('Bàn thông thiên trước sân')+r(110,58,120,10,'#a1887f')+r(164,68,12,92,'#8d6e63')+r(20,160,300,8,'#c8e6c9')+r(128,42,14,16,'#bbdefb')+r(198,40,14,18,'#f8bbd0')+"<path d='M170 58 V34' stroke='#e53935' stroke-width='3'/>"+c(62,56,'mặt 40 × 40 cm',{a:'middle',s:12})+c(268,120,'cột cao 130 cm',{a:'middle',s:12})+c(135,186,'nước',{a:'middle',s:12})+c(170,186,'nhang',{a:'middle',s:12})+c(207,186,'hoa',{a:'middle',s:12})),
tangban:tang('Đếm tầng bàn thờ Trời',[['Hoà Hảo','một mặt'],['Bửu Sơn Kỳ Hương','hai tầng: Trời, Đất'],['Tứ Ân Hiếu Nghĩa','hai tầng: Trời, Đất'],['Tứ Ân Đạo Phật','ba tầng']]),
babang:tang('Ba chỗ thờ của một nhà',[['Ngoài sân','bàn thông thiên'],['Trong nhà, cao nhất','tấm vải nâu, thờ Phật'],['Bàn bên dưới','ông bà nhiều đời']],'không có bàn Thần Tài, Ông Địa'),
bamon:o('Ba món cúng Phật',3,[['Nước lạnh','sự sạch'],['Hoa','sự trong lành'],['Nhang','lòng kính']]),
bonnguyen:di('Bốn lời nguyện theo thứ tự',['Gửi Đức Phật','Hướng về vị vua sáng của đời mới','Cho cha mẹ, bà con còn và mất','Cho người mình muốn giúp'],'không có lời nào xin cho riêng mình'),
lay:o('Lạy ai, xá ai?',2,[['Lạy, ngửa tay','Phật, ông bà'],['Xá, cúi 15 độ','người sống, kể cả thầy']]),
chay:o('Ngày chay trong tháng âm lịch',4,[['14',''],['15',''],['29',''],['30','']],'tháng thiếu: ngày 29 và mùng một'),
tang:o('Đám tang Hoà Hảo',2,[['Có','niệm Phật, bạn đạo giúp'],['Không','thầy mướn, vàng mã']],'tiễn gọn, không mắc nợ')
};})();
