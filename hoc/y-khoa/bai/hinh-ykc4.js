/* Hình tự vẽ cho ykc4 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_YKC4={
cua:svg(222,c(170,20,'Cánh cửa đóng và cánh cửa hở',{a:'middle',b:1,s:14})
 +[[20,1,'Đóng: axit ở lại dưới'],[185,0,'Hở: axit trào lên']].map(function(d){var x=d[0],dong=d[1];return "<rect x='"+(x+52)+"' y='36' width='26' height='68' fill='#fbe3dc' stroke='#a1685a'/><path d='M"+(x+20)+" 112 h90 q16 40 -14 66 q-36 22 -72 0 q-24 -26 -4 -66z' fill='#fbe3dc' stroke='#a1685a' stroke-width='2'/><path d='M"+(x+14)+" 142 h103 q-2 22 -22 36 q-34 20 -68 0 q-14 -14 -13 -36z' fill='#e6b800'/>"
 +(dong?"<rect x='"+(x+48)+"' y='101' width='34' height='12' rx='5' fill='#a1392b'/>":"<rect x='"+(x+42)+"' y='101' width='12' height='12' rx='5' fill='#a1392b'/><rect x='"+(x+76)+"' y='101' width='12' height='12' rx='5' fill='#a1392b'/><path d='M"+(x+65)+" 148 V58 M"+(x+57)+" 68 l8 -12 l8 12' stroke='#b38600' stroke-width='5' fill='none'/>")
 +c(x+65,212,d[2],{a:'middle',b:1,f:dong?'#1b5e20':'#b3261e'})}).join('')),
gio:svg(140,c(170,20,'Axit nằm trong thực quản, mỗi 24 giờ',{a:'middle',b:1,s:14})
 +c(12,52,'Trước')+"<rect x='66' y='38' width='192' height='20' rx='3' fill='#d9822b'/>"+c(264,53,'1 giờ 55')
 +c(12,86,'Giảm cân')+"<rect x='66' y='72' width='132' height='20' rx='3' fill='#7cb342'/>"+c(204,87,'1 giờ 19')
 +c(170,122,'Người béo phì, đo bằng que suốt một ngày đêm',{a:'middle',s:11,f:'#555'})),
nam:svg(208,c(170,20,'Chồng gối và kê chân giường',{a:'middle',b:1,s:14})
 +c(14,46,'Chồng gối: gập cổ, gập bụng, ép thêm',{b:1,f:'#b3261e'})+"<rect x='30' y='92' width='270' height='8' fill='#8d6e63'/><rect x='34' y='70' width='46' height='20' rx='6' fill='#cfd8dc'/><circle cx='52' cy='60' r='9' fill='#f0c9a4'/><path d='M62 66 L112 86 H290' stroke='#5c8fc9' stroke-width='12' fill='none' stroke-linecap='round'/>"
 +c(14,130,'Kê chân giường 10 tới 20 cm: cả ngực cao hơn bụng',{b:1,f:'#1b5e20'})+"<path d='M30 158 L300 186' stroke='#8d6e63' stroke-width='8'/><rect x='30' y='162' width='22' height='32' fill='#a1887f'/><circle cx='50' cy='145' r='9' fill='#f0c9a4'/><path d='M66 150 L290 174' stroke='#5c8fc9' stroke-width='12' stroke-linecap='round'/>"),
nam2:svg(176,c(170,20,'Nghiêng trái: cửa nằm cao hơn vũng axit',{a:'middle',b:1,s:13})
 +[[14,'Nghiêng trái','#1b5e20',0],[180,'Nghiêng phải','#b3261e',1]].map(function(d){var x=d[0];return "<ellipse cx='"+(x+72)+"' cy='92' rx='60' ry='40' fill='#fbe3dc' stroke='#a1685a' stroke-width='2'/><path d='M"+(x+20)+" 108 Q"+(x+72)+" 150 "+(x+124)+" 108z' fill='#e6b800'/><circle cx='"+(x+72)+"' cy='"+(d[3]?130:54)+"' r='8' fill='#a1392b'/>"+c(x+72,d[3]?150:42,'cửa',{a:'middle',s:11})+c(x+72,170,d[1],{a:'middle',b:1,f:d[2]})}).join('')),
thu:svg(204,c(170,20,'Uống thuốc hai tuần, ai thấy đỡ?',{a:'middle',b:1,s:14})
 +c(84,44,'100 người CÓ bệnh',{a:'middle',b:1})+o(100,10,30,52,11,function(i){return i<54?'#7cb342':'#cfd8dc'})+c(84,180,'54 người đỡ',{a:'middle',b:1,f:'#33691e'})
 +c(254,44,'100 người KHÔNG bệnh',{a:'middle',b:1})+o(100,10,200,52,11,function(i){return i<35?'#7cb342':'#cfd8dc'})+c(254,180,'35 người cũng đỡ',{a:'middle',b:1,f:'#b3261e'})
 +c(170,198,'Nên “đỡ” không cho biết mình ở ô nào.',{a:'middle',s:11}))
};
})();
