/* Hình tự vẽ cho tlc2404 */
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
window.HINH_TRAU={
khi:o('Khi nào dâng trâu?',2,[['Mừng','khoẻ, được mùa, nhà rông'],['Tạ ơn','theo điềm mơ'],['Chữa bệnh','thầy bói nói Yang đòi','#ffcdd2'],['Tiễn người mất','lễ Têng Ping']],'cùng một con trâu, bốn chuyện khác nhau'),
neu:svg(230,dau('Cây gâng: vũ trụ giữa sân làng')+"<path d='M120 40 V190' stroke='#8d6e63' stroke-width='7'/><path d='M120 48 l34 -10 M120 48 l-34 -10 M120 62 l30 4 M120 62 l-30 4' stroke='#ef6c00' stroke-width='3'/><path d='M66 190 h108' stroke='#6d4c41' stroke-width='8'/>"+r(196,38,136,36,'#bbdefb')+c(264,60,'ngọn: trời',{a:'middle',b:1})+r(196,92,136,36,'#c8e6c9')+c(264,114,'thân: khoảng giữa',{a:'middle',b:1})+r(196,152,136,36,'#d7ccc8')+c(264,174,'gốc: cõi dưới',{a:'middle',b:1})+c(120,212,'dàn tế, nơi buộc trâu',{a:'middle',s:12})),
khoc:di('Người Cơ Tu tiễn con trâu, lễ Têng Ping',['Cúng sống, khoảng 4, 5 giờ sáng','Người thân khóc trâu','Con rể đâm, vì khác dòng họ','Đổ xôi, rượu vào miệng trâu','Đắp vải đẹp lên vết thương, cúng chín']),
tien:thanh('Tiền một lễ trâu ở người Brâu',[['Cầu may, năm 2023',20,'khoảng 20 triệu'],['Chữa bệnh, mức thấp',30,'30 triệu'],['Chữa bệnh, mức cao',60,'60 triệu']],'lễ chữa bệnh một nhà phải lo'),
doi:tang('Tây Giang, Quảng Nam',[['2013','bắt đầu bàn với già làng'],['2016','90 làng thôi đâm trâu'],['Giữ','buộc trâu vào nêu, khấn, múa','#c8e6c9'],['Đổi','mổ ở chỗ khác, hoặc gà lợn','#ffe0b2']]),
bon:o('Bốn ô để bàn một tục lệ',2,[['Ai được lợi','ghi tên'],['Ai chịu thiệt','ghi tên'],['Phần cốt lõi','bỏ là mất lễ'],['Phần đổi được','bỏ vẫn là lễ']],'rồi hỏi: ai phải đồng ý trước?')
};})();
