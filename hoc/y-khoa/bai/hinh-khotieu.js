/* Hình tự vẽ cho ykb25 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_KHOTIEU={
bon:svg(140,c(170,20,'Bốn cảm giác, hai nhóm',{a:'middle',b:1,s:14})
 +"<rect x='8' y='34' width='158' height='92' rx='10' fill='#bbdefb'/><rect x='174' y='34' width='158' height='92' rx='10' fill='#ffccbc'/>"
 +c(87,58,'Chật',{a:'middle',b:1,s:14.5})+c(87,84,'đầy nặng sau ăn',{a:'middle',s:13})+c(87,106,'vài miếng đã no',{a:'middle',s:13})
 +c(253,58,'Rát',{a:'middle',b:1,s:14.5})+c(253,84,'đau trên rốn',{a:'middle',s:13})+c(253,106,'nóng trên rốn',{a:'middle',s:13})),
tui:svg(150,c(170,20,'Cùng nửa bát cơm',{a:'middle',b:1,s:14})
 +"<path d='M50 36 Q18 52 26 92 Q40 122 90 116 Q136 108 132 74 Q124 38 86 44 Z' fill='#c8e6c9' stroke='#2e7d32' stroke-width='3'/><ellipse cx='78' cy='96' rx='36' ry='15' fill='#fff8e1' stroke='#a1887f'/><path d='M236 44 Q214 58 220 90 Q230 116 262 112 Q290 106 286 78 Q280 48 258 50 Z' fill='#ffcdd2' stroke='#c62828' stroke-width='3'/><ellipse cx='253' cy='82' rx='29' ry='22' fill='#fff8e1' stroke='#a1887f'/>"
 +c(80,140,'túi nở: thoải mái',{a:'middle',b:1,s:13})+c(253,140,'túi cứng: chật',{a:'middle',b:1,s:13})),
loa:svg(130,c(170,20,'Cùng một tín hiệu, hai âm lượng',{a:'middle',b:1,s:14})
 +"<path d='M30 60 H46 L64 44 V92 L46 76 H30 Z' fill='#66bb6a'/><path d='M74 58 Q82 68 74 78' fill='none' stroke='#66bb6a' stroke-width='4'/><path d='M190 60 H206 L224 44 V92 L206 76 H190 Z' fill='#e53935'/><path d='M234 58 Q242 68 234 78 M246 48 Q262 68 246 88 M260 38 Q284 68 260 98' fill='none' stroke='#e53935' stroke-width='4'/>"
 +c(66,116,'hơi căng bụng',{a:'middle',b:1,s:13})+c(238,116,'báo thành đau',{a:'middle',b:1,s:13})),
hai:svg(130,c(170,20,'Đường dây hai chiều',{a:'middle',b:1,s:14})
 +"<circle cx='58' cy='68' r='30' fill='#ce93d8'/><circle cx='282' cy='68' r='30' fill='#ffcc80'/><path d='M96 58 H238' stroke='#7b1fa2' stroke-width='4'/><path d='M236 50 L250 58 L236 66 Z' fill='#7b1fa2'/><path d='M102 82 H244' stroke='#ef6c00' stroke-width='4'/><path d='M104 74 L90 82 L104 90 Z' fill='#ef6c00'/>"
 +c(58,73,'não',{a:'middle',b:1,s:14})+c(282,73,'bụng',{a:'middle',b:1,s:14})+c(170,48,'lo làm bụng thắt',{a:'middle',s:12.5})+c(170,106,'đau lâu làm lo',{a:'middle',s:12.5})),
soi:svg(120,c(170,20,'100 người dưới 60, không dấu nguy hiểm',{a:'middle',b:1,s:13.5})
 +"<rect x='10' y='40' width='258' height='32' fill='#a5d6a7'/><rect x='268' y='40' width='50' height='32' fill='#fff59d'/><rect x='318' y='40' width='12' height='32' fill='#e53935'/>"
 +c(139,61,'81 người: không thấy gì',{a:'middle',b:1,s:13})+c(228,92,'15: chuyện nhỏ',{a:'middle',s:12.5})+c(330,110,'4: bệnh đáng kể',{a:'end',b:1,s:12.5})),
muoilam:svg(120,c(170,20,'15 người uống, thêm 1 người đỡ nhờ thuốc',{a:'middle',b:1,s:13})
 +(function(){var r='';for(var i=0;i<15;i++){r+="<circle cx='"+(44+(i%8)*36)+"' cy='"+(54+Math.floor(i/8)*38)+"' r='13' fill='"+(i===7?'#43a047':'#cfd8dc')+"'/>"}return r})())
};
})();
