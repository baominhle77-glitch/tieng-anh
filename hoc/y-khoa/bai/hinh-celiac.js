/* Hình tự vẽ cho ykc17 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_CELIAC={
hat:svg(168,c(170,20,'Hạt nào có gluten?',{a:'middle',b:1,s:14})
 +"<rect x='8' y='30' width='156' height='128' rx='10' fill='#ffebee'/><rect x='176' y='30' width='156' height='128' rx='10' fill='#e8f5e9'/>"
 +c(86,50,'CÓ',{a:'middle',b:1,s:14,f:'#c62828'})+c(254,50,'KHÔNG',{a:'middle',b:1,s:14,f:'#2e7d32'})
 +['lúa mì','lúa mạch','lúa mạch đen','mạch nha'].map(function(t,i){return "<ellipse cx='26' cy='"+(68+i*24)+"' rx='9' ry='5' fill='#d7a86e'/>"+c(42,72+i*24,t,{b:1})}).join('')
 +['gạo, nếp','khoai, sắn','ngô, đậu','kiều mạch, kê'].map(function(t,i){return "<ellipse cx='194' cy='"+(68+i*24)+"' rx='9' ry='5' fill='#a5d6a7'/>"+c(210,72+i*24,t,{b:1})}).join('')),
long:svg(150,c(170,20,'Lòng ruột non: khăn bông và vải trơn',{a:'middle',b:1,s:14})
 +"<path d='M12 108 V104 "+[0,1,2,3,4,5].map(function(i){var x=12+i*24;return "Q"+(x+4)+" 40 "+(x+12)+" 40 Q"+(x+20)+" 40 "+(x+24)+" 104"}).join(' ')+" V112 H12Z' fill='#ef9a9a'/>"
 +"<path d='M186 108 V98 "+[0,1,2,3,4,5].map(function(i){var x=186+i*24;return "Q"+(x+12)+" 88 "+(x+24)+" 98"}).join(' ')+" V112 H186Z' fill='#bcaaa4'/>"
 +c(84,130,'lành: hút được nhiều',{a:'middle',b:1,f:'#2e7d32',s:12.5})+c(258,130,'celiac: hút được ít',{a:'middle',b:1,f:'#c62828',s:12.5})),
gen:svg(168,c(170,20,'Trong 100 người',{a:'middle',b:1,s:14})
 +Array.apply(null,{length:100}).map(function(_,i){var x=22+(i%20)*15.6,y=40+Math.floor(i/20)*18;return "<circle cx='"+x+"' cy='"+y+"' r='6' fill='"+(i===0?'#d32f2f':i<30?'#ffb74d':'#cfd8dc')+"'/>"}).join('')
 +"<circle cx='22' cy='142' r='6' fill='#ffb74d'/>"+c(34,146,'30 người mang gen',{b:1})+"<circle cx='190' cy='142' r='6' fill='#d32f2f'/>"+c(202,146,'chừng 1 phát bệnh',{b:1})),
viet:svg(140,c(170,20,'1.961 trẻ thử máu ở Hà Nội',{a:'middle',b:1,s:14})
 +"<rect x='10' y='34' width='320' height='26' rx='6' fill='#bbdefb'/>"+c(170,52,'thử máu lần một: 1.961 em',{a:'middle',b:1})
 +"<rect x='110' y='68' width='120' height='26' rx='6' fill='#ffe082'/>"+c(170,86,'dương tính: 21 em',{a:'middle',b:1,s:12.5})
 +"<rect x='110' y='102' width='120' height='26' rx='6' fill='#c8e6c9'/>"+c(170,120,'thử chặt hơn: 0 em',{a:'middle',b:1,s:12.5})),
ba:svg(172,c(170,20,'Ba chuyện khác nhau',{a:'middle',b:1,s:14})
 +[['Dị ứng lúa mì','đến nhanh, có thể ngạt thở','gọi 115','#ffcdd2','#b71c1c'],['Celiac','âm thầm, ruột bị phá','kiêng cả đời','#ffe0b2','#e65100'],['Nhạy bụng','khó chịu, ruột không hỏng','giảm lượng','#c8e6c9','#1b5e20']].map(function(d,i){var y=30+i*46;return "<rect x='8' y='"+y+"' width='324' height='40' rx='8' fill='"+d[3]+"'/>"+c(18,y+17,d[0],{b:1,s:13.5,f:d[4]})+c(18,y+33,d[1],{s:12.5})+c(322,y+25,d[2],{b:1,s:13,a:'end'})}).join('')),
oan:svg(150,c(170,20,'Điểm khó chịu sau ba loại thanh',{a:'middle',b:1,s:14})
 +[['fructan',38.6,'#ffb74d'],['thanh giả',34.3,'#cfd8dc'],['gluten',33.1,'#90caf9']].map(function(d,i){var y=34+i*32;return c(8,y+16,d[0],{b:1})+"<rect x='80' y='"+y+"' width='"+(d[1]*5)+"' height='22' rx='5' fill='"+d[2]+"'/>"+c(86+d[1]*5,y+16,String(d[1]).replace('.',','),{b:1})}).join('')+c(170,142,'59 người, điểm càng cao càng khó chịu',{a:'middle',s:12})),
lieu:svg(150,c(170,20,'Bao nhiêu người celiac có phản ứng?',{a:'middle',b:1,s:14})
 +[['3 mg',17],['90 mg',36],['1.000 mg',83]].map(function(d,i){var y=34+i*32;return c(8,y+16,d[0],{b:1})+"<rect x='76' y='"+y+"' width='"+(d[1]*2.4)+"' height='22' rx='5' fill='"+['#ffe082','#ffb74d','#e57373'][i]+"'/>"+c(82+d[1]*2.4,y+16,d[1]+'',{b:1})}).join('')+c(170,142,'tính trên 100 người, đo trong máu',{a:'middle',s:12}))
};
})();
