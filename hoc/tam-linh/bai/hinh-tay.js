/* Hình tự vẽ cho tlc4115 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_TAY={
thay:svg(150,c(170,20,'Việc nào mời thầy nào',{a:'middle',b:1,s:14})
 +"<rect x='12' y='34' width='150' height='100' rx='10' fill='#eceff1'/><rect x='178' y='34' width='150' height='100' rx='10' fill='#fff3cd'/><path d='M40 92 h40 l8 14 h-56Z' fill='#90a4ae'/><circle cx='226' cy='84' r='13' fill='#d9a441'/><path d='M236 76 L300 58' stroke='#8d6e63' stroke-width='5'/>"
 +c(87,54,'Người đã mất',{a:'middle',b:1,s:13})+c(120,102,'tang lễ',{a:'middle',s:13})+c(87,126,'Tạo, có nơi Mo',{a:'middle',s:13})
 +c(253,54,'Người đang sống',{a:'middle',b:1,s:13})+c(272,92,'cầu an, tìm hồn',{a:'middle',s:12})+c(253,126,'Then, Pụt',{a:'middle',s:13})),
mam:svg(160,c(170,20,'Mâm lễ đi tìm hồn',{a:'middle',b:1,s:14})
 +"<ellipse cx='170' cy='92' rx='150' ry='46' fill='#efe0c8'/><path d='M44 78 h44 q-4 26 -22 26 q-18 0 -22 -26Z' fill='#fff' stroke='#8d6e63'/><path d='M46 78 q20 -16 40 0Z' fill='#fffde7'/><ellipse cx='66' cy='68' rx='7' ry='9' fill='#ffe0b2' stroke='#8d6e63'/><path d='M128 98 q-6 -26 12 -28 q4 -12 10 0 q16 6 6 28Z' fill='#e57373'/><path d='M194 72 q14 -14 28 0 v24 h-28Z' fill='#fbc02d'/><rect x='252' y='74' width='40' height='26' rx='5' fill='#64b5f6'/>"
 +c(66,124,'gạo, trứng',{a:'middle',s:12})+c(142,124,'gà gọi hồn',{a:'middle',s:12})+c(208,112,'chuông',{a:'middle',s:12})+c(272,116,'áo cả nhà',{a:'middle',s:12})+c(170,154,'Bát gạo với trứng là xe chở hồn về',{a:'middle',b:1,s:13})),
duong:svg(190,c(170,20,'Đường từ cầu thang tới cung trời',{a:'middle',b:1,s:14})
 +"<path d='M24 168 Q90 168 96 138 T190 112 T262 70 T318 40' fill='none' stroke='#90a4ae' stroke-width='3' stroke-dasharray='6 4'/><circle cx='24' cy='168' r='7' fill='#8d6e63'/><circle cx='84' cy='158' r='7' fill='#66bb6a'/><circle cx='128' cy='125' r='7' fill='#78909c'/><circle cx='186' cy='113' r='7' fill='#e57373'/><circle cx='232' cy='92' r='7' fill='#fbc02d'/><circle cx='276' cy='61' r='7' fill='#42a5f5'/><circle cx='318' cy='40' r='7' fill='#ab47bc'/>"
 +c(12,154,'nhà',{s:12})+c(94,172,'miếu thổ công',{s:12})+c(68,116,'đồng ma',{s:12})+c(192,132,'hang Da Dun',{s:12})+c(152,88,'chợ trời',{s:12})+c(204,60,'biển sao',{s:12})+c(266,36,'cung trời',{a:'middle',s:12})),
dadun:svg(150,c(170,20,'Mượn gậy của bà chằn',{a:'middle',b:1,s:14})
 +"<path d='M20 134 V84 Q70 26 126 84 V134Z' fill='#b0bec5'/><circle cx='72' cy='82' r='20' fill='#a5d6a7'/><path d='M62 76 h5 M78 76 h5' stroke='#222' stroke-width='4'/><path d='M62 92 h20 v7 h-4 v-6 h-4 v6 h-4 v-6 h-4 v6 h-4Z' fill='#fff' stroke='#555'/><path d='M54 134 L50 92 M92 134 L96 92' stroke='#81c784' stroke-width='9'/><path d='M136 96 L190 78' stroke='#fbc02d' stroke-width='6'/><circle cx='232' cy='68' r='12' fill='#ffcc80'/><path d='M218 56 h28 l-6 -14 h-16Z' fill='#5c6bc0'/><path d='M216 124 L220 82 h24 L248 124Z' fill='#5c6bc0'/>"
 +c(162,72,'gậy phép',{a:'middle',s:12})+c(294,86,'thắng, mượn,',{a:'middle',s:12})+c(294,104,'xong việc trả',{a:'middle',s:12})+c(72,146,'Da Dun',{a:'middle',s:12})+c(232,142,'thầy Pụt',{a:'middle',s:12})),
bien:svg(140,c(170,20,'Vượt biển sao',{a:'middle',b:1,s:14})
 +"<rect x='10' y='32' width='320' height='84' rx='10' fill='#1a2a4f'/><path d='M10 92 Q90 66 170 88 T330 78 V116 H10Z' fill='#5c7cba'/><circle cx='40' cy='48' r='2' fill='#fff'/><circle cx='96' cy='58' r='2' fill='#fff'/><circle cx='176' cy='46' r='2' fill='#fff'/><circle cx='216' cy='60' r='2' fill='#fff'/><path d='M50 84 h50 l-10 14 h-30Z' fill='#fbc02d'/><path d='M130 88 h50 l-10 14 h-30Z' fill='#eceff1'/><path d='M258 92 L286 44 L314 92Z' fill='#a1887f'/>"
 +c(75,132,'thuyền vàng',{a:'middle',s:12})+c(160,132,'thuyền bạc',{a:'middle',s:12})+c(286,132,'núi Su Mi',{a:'middle',s:12})),
hoc:svg(140,c(170,20,'Một trò, hai thầy',{a:'middle',b:1,s:14})
 +"<rect x='12' y='36' width='104' height='72' rx='10' fill='#f8d7da'/><rect x='224' y='36' width='104' height='72' rx='10' fill='#d6eaf8'/><circle cx='170' cy='70' r='13' fill='#ffcc80'/><path d='M154 108 L160 84 h20 L186 108Z' fill='#66bb6a'/><path d='M118 72 h30 M222 72 h-30' stroke='#555' stroke-width='3'/><path d='M150 72 l-8 -5 v10Z M190 72 l8 -5 v10Z' fill='#555'/>"
 +c(64,62,'thầy mẹ',{a:'middle',b:1,s:13})+c(64,84,'dạy bằng miệng',{a:'middle',s:12})+c(276,62,'thầy cha',{a:'middle',b:1,s:13})+c(276,84,'đọc từ sách',{a:'middle',s:12})+c(170,130,'trò nhớ hàng nghìn câu',{a:'middle',s:13}))
};
})();
