/* Hình tự vẽ cho tlc4112 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_BATEK={
loi:svg(140,c(170,20,'Lối mòn là cuốn sách',{a:'middle',b:1,s:14})
 +"<path d='M14 104 Q70 40 130 86 T250 70 T328 96' fill='none' stroke='#8d6e63' stroke-width='6' stroke-dasharray='10 6'/><path d='M40 70 L56 46 L72 70 Z' fill='#558b2f'/><circle cx='150' cy='58' r='16' fill='#388e3c'/><rect x='146' y='72' width='8' height='14' fill='#6d4c41'/><circle cx='143' cy='56' r='3' fill='#ffca28'/><circle cx='156' cy='52' r='3' fill='#ffca28'/><path d='M236 52 Q258 34 280 52' fill='none' stroke='#1e88e5' stroke-width='5'/>"
 +c(56,124,'trại cũ',{a:'middle',s:12.5})+c(154,124,'cây quả ngọt',{a:'middle',s:12.5})+c(262,124,'chỗ lội suối',{a:'middle',s:12.5})),
hai:svg(190,c(170,20,'Trại nhỏ nằm giữa hai vị',{a:'middle',b:1,s:14})
 +"<path d='M60 52 Q66 34 92 40 Q108 28 126 42 Q150 42 146 60 H66 Q54 60 60 52 Z' fill='#78909c'/><path d='M104 62 L92 82 H104 L94 100' fill='none' stroke='#fbc02d' stroke-width='5'/><path d='M150 112 L172 88 L194 112 Z' fill='#7cb342'/><rect x='10' y='112' width='320' height='10' fill='#a1887f'/><rect x='10' y='122' width='320' height='54' fill='#b3e5fc'/><path d='M40 156 Q80 126 120 152 T200 152 T286 146' fill='none' stroke='#e53935' stroke-width='4'/><path d='M40 161 Q80 131 120 157 T200 157 T286 151' fill='none' stroke='#fdd835' stroke-width='4'/><path d='M40 166 Q80 136 120 162 T200 162 T286 156' fill='none' stroke='#43a047' stroke-width='4'/>"
 +c(160,56,'Gobar: sấm, bão',{b:1,s:13})+c(202,104,'trại',{b:1,s:13})+c(236,140,'rắn cầu vồng',{b:1,s:12.5})),
ba:svg(150,c(170,20,'Ba nhóm điều cấm',{a:'middle',b:1,s:14})
 +[['lawac','thú, bếp, máu,','tiếng cười','#c8e6c9'],['tolah','cư xử thiếu','lễ độ','#fff59d'],['ceman','nặng nhất:','loạn luân','#ffab91']].map(function(d,i){var x=8+i*110;return "<rect x='"+x+"' y='36' width='104' height='92' rx='10' fill='"+d[3]+"'/>"+c(x+52,62,d[0],{a:'middle',b:1,s:14})+c(x+52,88,d[1],{a:'middle',s:12.5})+c(x+52,106,d[2],{a:'middle',s:12.5})}).join('')),
cuoi:svg(130,c(170,20,'Hai kiểu cười',{a:'middle',b:1,s:14})
 +"<circle cx='56' cy='62' r='20' fill='#ffe082'/><circle cx='102' cy='62' r='20' fill='#ffe082'/><path d='M46 66 Q56 78 66 66 M92 66 Q102 78 112 66' fill='none' stroke='#5d4037' stroke-width='3'/><circle cx='222' cy='54' r='24' fill='#ffe082'/><path d='M210 58 Q222 74 234 58' fill='none' stroke='#5d4037' stroke-width='3'/><circle cx='288' cy='74' r='14' fill='#a1887f'/><path d='M281 80 Q288 72 295 80' fill='none' stroke='#3e2723' stroke-width='3'/>"
 +c(79,112,'cười cùng nhau',{a:'middle',b:1,s:13})+c(252,112,'cười vào kẻ yếu',{a:'middle',b:1,s:13})),
nong:svg(120,c(170,20,'Bệnh ke’oy: ai chữa cho ai?',{a:'middle',b:1,s:14})
 +"<circle cx='64' cy='60' r='26' fill='#ef5350'/><circle cx='276' cy='60' r='26' fill='#ffcc80'/><path d='M100 60 H232' stroke='#29b6f6' stroke-width='5' stroke-dasharray='9 6'/><path d='M230 51 L246 60 L230 69 Z' fill='#29b6f6'/>"
 +c(166,50,'nguội lại, thổi mát',{a:'middle',s:12.5})+c(64,108,'người giận',{a:'middle',b:1,s:13})+c(276,108,'người ốm',{a:'middle',b:1,s:13})),
trai:svg(150,c(170,20,'Một người phạm, cả trại ướt',{a:'middle',b:1,s:14})
 +"<path d='M50 50 Q60 32 100 38 Q140 26 176 38 Q230 28 262 40 Q296 40 290 58 H56 Q44 58 50 50 Z' fill='#78909c'/>"
 +[0,1,2,3,4].map(function(i){var x=62+i*54;return "<path d='M"+(x-8)+" 66 L"+(x-14)+" 86 M"+(x+10)+" 66 L"+(x+4)+" 86' stroke='#29b6f6' stroke-width='3'/><path d='M"+(x-20)+" 122 L"+x+" 96 L"+(x+20)+" 122 Z' fill='"+(i===3?'#e53935':'#7cb342')+"'/>"}).join('')
 +c(224,142,'lều này gây lỗi',{a:'middle',b:1,s:13})),
rong:svg(130,c(170,20,'Vòng giận của Gobar rộng ra',{a:'middle',b:1,s:14})
 +"<circle cx='170' cy='76' r='48' fill='#ffcdd2'/><circle cx='170' cy='76' r='31' fill='#ef9a9a'/><circle cx='170' cy='76' r='14' fill='#e53935'/><path d='M184 76 H236 M196 56 L236 48 M206 104 L236 108' stroke='#555' stroke-width='2'/>"
 +c(240,80,'trong trại',{b:1,s:12.5})+c(240,52,'mìn, máy cưa',{b:1,s:12.5})+c(240,112,'chiến tranh xa',{b:1,s:12.5}))
};
})();
