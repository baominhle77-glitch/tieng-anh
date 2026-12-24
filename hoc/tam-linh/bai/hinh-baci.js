/* Hình tự vẽ cho tlc4113 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_BACI={
via:svg(140,c(170,20,'Một người, nhiều vía',{a:'middle',b:1,s:14})
 +"<circle cx='90' cy='52' r='14' fill='#ffcc80'/><rect x='76' y='68' width='28' height='38' rx='8' fill='#4db6ac'/><circle cx='250' cy='52' r='14' fill='#e0e0e0'/><rect x='236' y='68' width='28' height='38' rx='8' fill='#b0bec5'/>"
 +[[66,44],[114,44],[62,76],[118,76],[70,100],[112,100]].map(function(p){return "<circle cx='"+p[0]+"' cy='"+p[1]+"' r='5' fill='#fbc02d'/>"}).join('')
 +[[206,34],[300,40],[194,66],[318,80],[202,108],[306,110]].map(function(p){return "<circle cx='"+p[0]+"' cy='"+p[1]+"' r='5' fill='#fbc02d'/>"}).join('')
 +c(90,130,'vía đủ: khoẻ, vui',{a:'middle',b:1,s:13})+c(250,130,'vía lạc: ngơ ngẩn, ốm',{a:'middle',b:1,s:13})),
so:svg(140,c(170,20,'Mỗi nơi đếm một khác',{a:'middle',b:1,s:14})
 +[['Khmer',19],['Lào',32],['Thái Đen',80],['Thái Đỏ',120]].map(function(d,i){var y=34+i*26;return c(8,y+15,d[0],{s:13,b:1})+"<rect x='76' y='"+y+"' width='"+(d[1]*1.8)+"' height='19' rx='4' fill='"+['#ce93d8','#ffb74d','#4db6ac','#e57373'][i]+"'/>"+c(82+d[1]*1.8,y+15,String(d[1]),{b:1,s:13})}).join('')),
thap:svg(150,"<path d='M100 118 L140 26 L180 118 Z' fill='#66bb6a'/><path d='M112 90 H168 M122 66 H158' stroke='#2e7d32' stroke-width='3'/><circle cx='140' cy='26' r='6' fill='#ffb300'/><circle cx='122' cy='88' r='5' fill='#ffb300'/><circle cx='158' cy='88' r='5' fill='#ffb300'/><circle cx='140' cy='62' r='5' fill='#ffb300'/><path d='M126 60 Q92 74 90 112 M154 60 Q188 74 190 112' fill='none' stroke='#90a4ae' stroke-width='2.5'/><ellipse cx='140' cy='122' rx='78' ry='11' fill='#cfd8dc'/><circle cx='84' cy='116' r='7' fill='#fff8e1' stroke='#a1887f'/><circle cx='196' cy='116' r='7' fill='#fff8e1' stroke='#a1887f'/>"
 +c(214,40,'hoa: lời chúc',{b:1,s:13})+c(214,76,'chỉ trắng',{b:1,s:13})+c(228,118,'trứng, xôi',{b:1,s:13})+c(140,146,'mâm cho vía thấy đường về',{a:'middle',s:12.5})),
buoc:svg(120,c(170,20,'Ba bước của lời gọi vía',{a:'middle',b:1,s:14})
 +[['kể','vía lạc ở đâu','#bbdefb'],['giục','mau về đi','#ffe082'],['giữ','ở yên nhé','#c8e6c9']].map(function(d,i){var x=8+i*112;return "<rect x='"+x+"' y='36' width='98' height='66' rx='10' fill='"+d[2]+"'/>"+c(x+49,62,d[0],{a:'middle',b:1,s:15})+c(x+49,86,d[1],{a:'middle',s:12.5})+(i<2?"<path d='M"+(x+100)+" 62 L"+(x+110)+" 69 L"+(x+100)+" 76 Z' fill='#555'/>":'')}).join('')),
tay:svg(120,c(170,20,'Mỗi sợi một lời',{a:'middle',b:1,s:14})
 +"<path d='M10 52 H150 Q168 40 186 48 L206 56 V84 L186 92 Q168 100 150 88 H10 Z' fill='#ffcc80'/>"
 +[86,96,106,116,126].map(function(x){return "<path d='M"+x+" 50 V90' stroke='#fff' stroke-width='4'/><path d='M"+x+" 90 l-3 10' stroke='#b0bec5' stroke-width='2.5'/>"}).join('')
 +c(222,50,'đi bình an',{s:13,b:1})+c(222,74,'mau khoẻ',{s:13,b:1})+c(222,98,'nhớ về nhé',{s:13,b:1})),
lop:svg(130,c(170,20,'Các lớp nằm chồng lên nhau',{a:'middle',b:1,s:14})
 +"<rect x='70' y='34' width='200' height='26' rx='6' fill='#ffcc80'/><rect x='45' y='64' width='250' height='26' rx='6' fill='#fff59d'/><rect x='20' y='94' width='300' height='26' rx='6' fill='#a5d6a7'/>"
 +c(170,52,'Phật: chùa, dâng cơm',{a:'middle',b:1,s:13})+c(170,82,'vía khwan: thầy lễ, buộc chỉ',{a:'middle',b:1,s:13})+c(170,112,'phi: thần đất, tổ tiên, cây to',{a:'middle',b:1,s:13}))
};
})();
