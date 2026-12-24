/* Hình tự vẽ cho yka17 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_TAOBON={
mua:svg(130,c(170,20,'Đang nhịn, không phải đang rặn',{a:'middle',b:1,s:14})
 +[['nhón gót',0],['khép chân',1],['trốn góc',2]].map(function(d,i){var x=60+i*110;return "<circle cx='"+x+"' cy='46' r='11' fill='#ef9a9a'/><rect x='"+(x-9)+"' y='58' width='18' height='26' rx='6' fill='#42a5f5'/>"+(d[1]===0?"<path d='M"+(x-5)+" 84 L"+(x-7)+" 100 M"+(x+5)+" 84 L"+(x+3)+" 100' stroke='#555' stroke-width='4'/>":d[1]===1?"<path d='M"+(x-5)+" 84 L"+(x+4)+" 102 M"+(x+5)+" 84 L"+(x-4)+" 102' stroke='#555' stroke-width='4'/>":"<path d='M"+(x-5)+" 84 V102 M"+(x+5)+" 84 V102' stroke='#555' stroke-width='4'/><path d='M"+(x+22)+" 32 V102' stroke='#8d6e63' stroke-width='8'/>")+c(x,122,d[0],{a:'middle',b:1,s:13})}).join('')),
lop:svg(130,c(170,20,'Lớp 33 cháu, chừng 4 cháu táo bón',{a:'middle',b:1,s:14})
 +(function(){var r='';for(var i=0;i<33;i++){r+="<circle cx='"+(30+(i%11)*28)+"' cy='"+(48+Math.floor(i/11)*27)+"' r='10' fill='"+([4,13,19,30].indexOf(i)>=0?'#e53935':'#90caf9')+"'/>"}return r})()),
vong:svg(180,c(170,20,'Vòng luẩn quẩn',{a:'middle',b:1,s:14})
 +"<rect x='112' y='34' width='116' height='34' rx='9' fill='#ffcdd2'/><rect x='214' y='116' width='116' height='34' rx='9' fill='#ffe0b2'/><rect x='10' y='116' width='116' height='34' rx='9' fill='#d7ccc8'/><path d='M222 72 L262 110 M210 134 H134 M80 112 L118 74' stroke='#c62828' stroke-width='4'/><path d='M254 110 L270 114 L266 98 Z M138 127 L126 134 L138 141 Z M108 74 L124 70 L120 86 Z' fill='#c62828'/>"
 +c(170,56,'đi đau',{a:'middle',b:1,s:13.5})+c(272,138,'sợ, nhịn',{a:'middle',b:1,s:13.5})+c(68,138,'to và cứng',{a:'middle',b:1,s:13.5})+c(170,172,'cắt ở đây: làm phân mềm',{a:'middle',s:12.5})),
ri:svg(150,c(170,20,'Vì sao táo bón mà són phân lỏng?',{a:'middle',b:1,s:13.5})
 +"<rect x='20' y='44' width='250' height='62' rx='31' fill='#ffe0b2' stroke='#d84315' stroke-width='4'/><rect x='28' y='54' width='104' height='42' rx='20' fill='#bcaaa4'/><ellipse cx='196' cy='75' rx='52' ry='24' fill='#5d4037'/><path d='M126 58 Q196 40 266 66 L316 82' fill='none' stroke='#a1887f' stroke-width='7'/>"
 +c(80,80,'lỏng',{a:'middle',b:1,s:13})+c(196,80,'khối cứng',{a:'middle',b:1,s:13,f:'#fff'})+c(304,112,'rỉ ra',{a:'middle',b:1,s:13})+c(170,138,'thuốc cầm chỉ bịt nốt cái khe',{a:'middle',s:12.5})),
ngoi:svg(150,c(170,20,'Chân phải có chỗ đạp',{a:'middle',b:1,s:14})
 +"<rect x='46' y='82' width='40' height='40' rx='4' fill='#cfd8dc'/><circle cx='62' cy='42' r='10' fill='#ef9a9a'/><path d='M62 52 V80 H98 V100' fill='none' stroke='#42a5f5' stroke-width='9'/><rect x='214' y='82' width='40' height='40' rx='4' fill='#cfd8dc'/><circle cx='234' cy='42' r='10' fill='#ef9a9a'/><path d='M234 52 L228 80 L266 70 V100' fill='none' stroke='#42a5f5' stroke-width='9'/><rect x='254' y='102' width='34' height='20' rx='3' fill='#8d6e63'/>"
 +c(78,142,'chân lơ lửng: khó',{a:'middle',b:1,s:12.5})+c(252,142,'kê ghế: dễ đẩy',{a:'middle',b:1,s:12.5})),
thang:svg(120,c(170,20,'Chữa táo bón tính bằng tháng',{a:'middle',b:1,s:14})
 +"<rect x='10' y='44' width='54' height='30' rx='5' fill='#ef9a9a'/><rect x='66' y='44' width='190' height='30' rx='5' fill='#ffe082'/><rect x='258' y='44' width='72' height='30' rx='5' fill='#a5d6a7'/>"
 +c(37,64,'dọn',{a:'middle',b:1,s:13})+c(161,64,'giữ phân mềm',{a:'middle',b:1,s:13})+c(294,64,'giảm dần',{a:'middle',b:1,s:12.5})+c(37,96,'vài ngày',{a:'middle',s:12.5})+c(161,96,'nhiều tuần tới nhiều tháng',{a:'middle',s:12.5}))
};
})();
