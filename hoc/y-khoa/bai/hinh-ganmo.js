/* Hình tự vẽ cho ykc13 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_GANMO={
kho:svg(130,c(170,20,'Bếp hoá thành kho',{a:'middle',b:1,s:14})
 +"<path d='M20 52 Q70 28 140 44 Q144 80 96 94 Q50 100 26 86 Z' fill='#a1553c'/><path d='M200 52 Q250 28 320 44 Q324 80 276 94 Q230 100 206 86 Z' fill='#c98b5e'/>"
 +[[226,62],[246,50],[266,64],[286,52],[304,62],[240,78],[262,82],[284,74]].map(function(p){return "<circle cx='"+p[0]+"' cy='"+p[1]+"' r='8' fill='#ffee58'/>"}).join('')
 +c(80,118,'gan khoẻ',{a:'middle',b:1,s:13})+c(262,118,'gan cất mỡ',{a:'middle',b:1,s:13})),
lop:svg(120,c(170,20,'100 người đi khám: 29 người mắc',{a:'middle',b:1,s:14})
 +(function(){var r='';for(var i=0;i<100;i++){r+="<rect x='"+(20+(i%20)*15)+"' y='"+(34+Math.floor(i/20)*16)+"' width='12' height='12' rx='3' fill='"+(i<29?'#f9a825':'#cfd8dc')+"'/>"}return r})()),
nguon:svg(130,c(170,20,'100 phần mỡ trong gan từ đâu?',{a:'middle',b:1,s:14})
 +"<rect x='10' y='38' width='188' height='34' fill='#ffb74d'/><rect x='198' y='38' width='84' height='34' fill='#f06292'/><rect x='282' y='38' width='48' height='34' fill='#90caf9'/>"
 +c(104,60,'59',{a:'middle',b:1,s:14})+c(240,60,'26',{a:'middle',b:1,s:14})+c(306,60,'15',{a:'middle',b:1,s:14})
 +c(90,92,'kho mỡ cơ thể',{a:'middle',s:12.5})+c(216,112,'gan tự làm, như từ đường',{a:'middle',s:12.5})+c(330,92,'mỡ vừa ăn',{a:'end',s:12.5})),
chang4:svg(120,c(170,20,'Bốn chặng, thường im lặng',{a:'middle',b:1,s:14})
 +[['mỡ','#ffee58'],['viêm','#ffa726'],['sẹo','#bf7b5a'],['xơ gan','#6d4c41']].map(function(d,i){var x=8+i*83;return "<rect x='"+x+"' y='40' width='72' height='44' rx='9' fill='"+d[1]+"'/>"+c(x+36,67,d[0],{a:'middle',b:1,s:13.5,f:i===3?'#fff':'#222'})+(i<3?"<path d='M"+(x+73)+" 56 L"+(x+81)+" 62 L"+(x+73)+" 68 Z' fill='#555'/>":'')}).join('')
 +c(124,106,'còn đường quay lại',{a:'middle',s:12.5})),
seo:svg(150,c(170,20,'Nguy cơ chết so với người không sẹo',{a:'middle',b:1,s:13.5})
 +[['0',1],['1',1.6],['2',2.5],['3',3.5],['4',6.4]].map(function(d,i){var h=d[1]*14,x=22+i*62;return "<rect x='"+x+"' y='"+(124-h)+"' width='40' height='"+h+"' fill='"+['#a5d6a7','#fff176','#ffb74d','#ff8a65','#e53935'][i]+"'/>"+c(x+20,118-h,'×'+String(d[1]).replace('.',','),{a:'middle',b:1,s:12.5})+c(x+20,142,'sẹo '+d[0],{a:'middle',s:12.5})}).join('')),
do:svg(120,c(170,20,'Sàng từ rẻ tới kỹ',{a:'middle',b:1,s:14})
 +"<rect x='8' y='38' width='102' height='48' rx='9' fill='#c8e6c9'/><rect x='119' y='38' width='102' height='48' rx='9' fill='#fff59d'/><rect x='230' y='38' width='102' height='48' rx='9' fill='#ffccbc'/>"
 +c(59,67,'tính FIB-4',{a:'middle',b:1,s:13})+c(170,67,'đo độ cứng',{a:'middle',b:1,s:13})+c(281,67,'lấy mẩu gan',{a:'middle',b:1,s:13})+c(59,106,'nhiều người',{a:'middle',s:12.5})+c(170,106,'khi nghi ngờ',{a:'middle',s:12.5})+c(281,106,'rất ít người',{a:'middle',s:12.5})),
can:svg(120,c(170,20,'Người 80 kg, hai mốc',{a:'middle',b:1,s:14})
 +"<path d='M20 62 H320' stroke='#90a4ae' stroke-width='6'/><circle cx='30' cy='62' r='10' fill='#78909c'/><circle cx='160' cy='62' r='12' fill='#fbc02d'/><circle cx='300' cy='62' r='14' fill='#43a047'/>"
 +c(30,42,'80 kg',{a:'middle',b:1,s:13})+c(160,42,'76 kg',{a:'middle',b:1,s:13})+c(296,42,'72 kg',{a:'middle',b:1,s:13})+c(160,94,'mỡ bớt',{a:'middle',s:13})+c(330,94,'viêm, sẹo có thể lùi',{a:'end',s:12.5}))
};
})();
