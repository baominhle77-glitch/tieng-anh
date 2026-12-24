/* Hình tự vẽ cho tlc4104 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_DOTORAJA={
duong:svg(156,c(170,20,'Hai cách nhìn cái chết',{a:'middle',b:1,s:14})
 +c(12,48,'Mình hay nghĩ:',{b:1,s:12.5})+"<path d='M20 64 H150' stroke='#66bb6a' stroke-width='12'/><path d='M154 52 V76' stroke='#333' stroke-width='4'/><path d='M158 64 H320' stroke='#90a4ae' stroke-width='12'/>"
 +c(12,102,'Người Toraja:',{b:1,s:12.5})+"<path d='M20 118 H120' stroke='#66bb6a' stroke-width='12'/><path d='M120 118 H230' stroke='#ffd54f' stroke-width='12'/><path d='M230 118 H320' stroke='#90a4ae' stroke-width='12'/>"
 +c(70,146,'sống',{a:'middle',s:12})+c(175,146,'“đang ngủ”',{a:'middle',s:12})+c(275,146,'lên đường',{a:'middle',s:12})),
sono:svg(168,c(170,20,'Cuốn sổ đi và về',{a:'middle',b:1,s:14})
 +"<rect x='14' y='48' width='96' height='54' rx='10' fill='#ffe0b2'/><rect x='230' y='48' width='96' height='54' rx='10' fill='#c5cae9'/><path d='M116 62 H222 M212 54 L224 62 L212 70' fill='none' stroke='#6d4c41' stroke-width='3'/><path d='M224 90 H118 M128 82 L116 90 L128 98' fill='none' stroke='#6d4c41' stroke-width='3' stroke-dasharray='6 4'/>"
 +c(62,80,'Nhà A',{a:'middle',b:1})+c(278,80,'Nhà B',{a:'middle',b:1})+c(170,50,'một trâu, năm nay',{a:'middle',s:12})+c(170,116,'một trâu, năm nào đó',{a:'middle',s:12})+c(170,150,'chưa trả xong thì còn là người quen',{a:'middle',s:12.5})),
ngo:svg(170,c(170,20,'Ai được gọi sang?',{a:'middle',b:1,s:14})
 +[0,1,2,3,4,5,6].map(function(i){var x=12+i*46,g=(i>=1&&i<=5),m=(i===3);return "<path d='M"+x+" 86 L"+(x+20)+" 62 L"+(x+40)+" 86 V118 H"+x+" Z' fill='"+(m?'#ef6c00':(g?'#ffcc80':'#eceff1'))+"' stroke='#8d6e63'/>"}).join('')
 +c(170,140,'nhà cam: chủ; nhà vàng: được mời',{a:'middle',s:12.5})+c(170,159,'tính theo cửa, không theo thân sơ',{a:'middle',s:12.5})),
hai:svg(156,c(170,20,'Hai kiểu khâu một tấm vải',{a:'middle',b:1,s:14})
 +"<path d='M20 60 Q90 34 170 60 T320 60' fill='none' stroke='#8d6e63' stroke-width='7'/><path d='M20 118 H320' stroke='#1e88e5' stroke-width='4' stroke-dasharray='9 7'/>"
 +c(170,88,'Toraja: ít lần, món to, nối các họ ở xa',{a:'middle',s:12.5})+c(170,142,'Java: nhiều lần, món nhỏ, nối nhà sát vách',{a:'middle',s:12.5}))
};
})();
