/* Hình tự vẽ cho tlc4114 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_TEMIAR={
hon:svg(140,c(170,20,'Thân ngủ, hồn đi chơi',{a:'middle',b:1,s:14})
 +"<rect x='14' y='98' width='120' height='14' rx='6' fill='#a1887f'/><circle cx='34' cy='88' r='11' fill='#ffcc80'/><rect x='46' y='80' width='80' height='18' rx='9' fill='#4db6ac'/><path d='M40 74 Q90 24 160 50' fill='none' stroke='#90a4ae' stroke-width='2' stroke-dasharray='5 4'/><path d='M168 52 q-12 -16 -16 0 q4 12 16 4 q12 8 16 -4 q-4 -16 -16 0Z' fill='#fbc02d'/>"
 +"<path d='M226 104 L244 60 L262 104Z' fill='#66bb6a'/><path d='M286 48 V104 M296 48 V104 M306 48 V104' stroke='#64b5f6' stroke-width='6'/>"
 +c(74,130,'người nằm yên',{a:'middle',s:13})+c(168,80,'hồn',{a:'middle',b:1,s:13})+c(244,124,'cây',{a:'middle',s:13})+c(296,124,'thác',{a:'middle',s:13})),
loc:svg(140,c(170,20,'Lọc giấc mơ',{a:'middle',b:1,s:14})
 +"<rect x='10' y='36' width='92' height='84' rx='8' fill='#eceff1'/><path d='M112 46 L176 70 V88 L112 112Z' fill='#ffe082'/><rect x='190' y='36' width='140' height='38' rx='8' fill='#cfd8dc'/><rect x='190' y='82' width='140' height='38' rx='8' fill='#a5d6a7'/>"
 +c(56,62,'ngã',{a:'middle',s:13})+c(56,82,'đánh nhau',{a:'middle',s:13})+c(56,102,'gặp thần',{a:'middle',s:13})+c(260,60,'mơ vặt: bỏ qua',{a:'middle',b:1,s:13})+c(260,106,'có tên, có bài hát',{a:'middle',b:1,s:13})),
ban:svg(130,c(170,20,'Hổ bạn che hổ lạ',{a:'middle',b:1,s:14})
 +"<path d='M20 96 V66 L48 44 L76 66 V96Z' fill='#d7b98e'/><circle cx='150' cy='72' r='24' fill='#ffb74d'/><path d='M138 58 l4 10 M150 54 v12 M162 58 l-4 10' stroke='#5d4037' stroke-width='3'/><path d='M206 38 V104' stroke='#43a047' stroke-width='5'/><circle cx='280' cy='72' r='24' fill='#b0bec5'/><path d='M268 58 l4 10 M280 54 v12 M292 58 l-4 10' stroke='#263238' stroke-width='3'/>"
 +c(48,118,'làng',{a:'middle',b:1,s:13})+c(150,118,'đã cho bài hát',{a:'middle',b:1,s:13})+c(280,118,'kẻ lạ',{a:'middle',b:1,s:13})),
dem:svg(140,c(170,20,'Đêm hát: ai làm gì',{a:'middle',b:1,s:14})
 +"<circle cx='60' cy='56' r='13' fill='#ffcc80'/><rect x='46' y='70' width='28' height='32' rx='8' fill='#e57373'/>"
 +[140,164,188].map(function(x){return "<circle cx='"+x+"' cy='56' r='10' fill='#ffcc80'/><rect x='"+(x-10)+"' y='68' width='20' height='34' rx='6' fill='#ba68c8'/>"}).join('')
 +[258,274,290].map(function(x,i){return "<rect x='"+x+"' y='"+(44+i*7)+"' width='10' height='"+(58-i*7)+"' rx='4' fill='#9ccc65'/>"}).join('')
 +c(60,122,'người có thần bạn',{a:'middle',s:12})+c(166,122,'các bà hát theo',{a:'middle',s:12})+c(278,122,'gõ ống tre',{a:'middle',s:12})),
phong:svg(150,c(170,20,'Ở với người Senoi bao lâu? (tháng)',{a:'middle',b:1,s:14})
 +[['Stewart, thật',2.1,'#e57373'],['Stewart, luận án',10,'#ffb74d'],['Dentan',14,'#4db6ac'],['Benjamin',18,'#4db6ac'],['Roseman',24,'#4db6ac']].map(function(d,i){var y=32+i*23;return c(6,y+14,d[0],{s:12.5,b:1})+"<rect x='118' y='"+y+"' width='"+(d[1]*7.4)+"' height='17' rx='4' fill='"+d[2]+"'/>"+c(124+d[1]*7.4,y+14,i?String(d[1]):'hơn 2',{b:1,s:12.5})}).join(''))
};
})();
