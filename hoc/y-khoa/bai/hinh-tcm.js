/* Hình tự vẽ cho yka10 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_TCM={
lay:svg(196,c(170,20,'Bốn cửa ra, một cửa vào',{a:'middle',b:1,s:14})
 +['ho, hắt hơi','nước bọt','nước trong nốt','phân, tã'].map(function(t,i){var y=36+i*36;return "<rect x='8' y='"+y+"' width='112' height='28' rx='8' fill='#ffebee' stroke='#b3261e'/>"+c(64,y+18,t,{a:'middle',s:12})+"<path d='M122 "+(y+14)+" L160 104' stroke='#999'/>"}).join('')
 +"<circle cx='190' cy='104' r='30' fill='#ffe0b2' stroke='#ef6c00'/><path d='M222 104 H262' stroke='#555' stroke-width='3'/><circle cx='294' cy='104' r='30' fill='#e3f2fd' stroke='#1565c0'/>"
 +c(190,108,'bàn tay',{a:'middle',b:1,s:12})+c(294,108,'miệng',{a:'middle',b:1,s:12})+c(242,162,'Rửa tay cắt ở đây',{a:'middle',b:1,s:12,f:'#2e7d32'})+"<path d='M242 148 V116' stroke='#2e7d32' stroke-width='3'/>"),
so:svg(150,c(170,20,'Hai con số phải đặt cạnh nhau',{a:'middle',b:1,s:14})
 +"<rect x='20' y='36' width='300' height='34' rx='6' fill='#90caf9'/><rect x='20' y='90' width='2' height='26' fill='#b3261e'/>"
 +c(170,58,'hơn 130.000 ca (1/2025 – 4/2026)',{a:'middle',b:1,s:12.5})+c(30,108,'8 em mất, báo cáo trong năm 2026',{b:1,s:12.5,f:'#b3261e'})+c(170,140,'Hiếm, nhưng là tám gia đình thật',{a:'middle',s:11.5})),
uong:svg(150,c(170,20,'Hai thìa nhỏ mỗi 5 phút',{a:'middle',b:1,s:14})
 +[0,1,2,3,4,5,6,7,8,9,10,11].map(function(i){var x=22+i*27;return "<rect x='"+(x-9)+"' y='40' width='18' height='30' rx='4' fill='#e3f2fd' stroke='#1565c0'/><rect x='"+(x-8)+"' y='52' width='16' height='17' fill='#64b5f6'/>"}).join('')
 +c(170,92,'12 lần, mỗi lần 10 ml',{a:'middle',s:12})+c(170,116,'Một giờ: 120 ml',{a:'middle',b:1,s:14})+c(170,140,'Con không phải nuốt ngụm to nào',{a:'middle',s:11.5})),
nao:svg(200,c(170,20,'Vì sao thân não là chỗ hiểm',{a:'middle',b:1,s:14})
 +"<ellipse cx='100' cy='84' rx='74' ry='46' fill='#ffe0b2' stroke='#ef6c00'/><path d='M92 124 h28 v32 h-28 z' fill='#ef5350' stroke='#b3261e'/><path d='M98 156 h16 v34 h-16 z' fill='#ffcc80' stroke='#ef6c00'/><path d='M122 140 H196' stroke='#b3261e'/>"
 +c(100,88,'não',{a:'middle',b:1})+c(200,104,'Thân não giữ:',{b:1,s:12.5})+c(200,126,'nhịp tim',{s:12})+c(200,146,'nhịp thở',{s:12})+c(200,166,'huyết áp',{s:12})+c(124,186,'tuỷ sống',{s:11})),
dau:svg(196,c(170,18,'57 em có bệnh thần kinh do EV-A71, Sydney',{a:'middle',b:1,s:12.5})
 +[['Sốt',100,'#90a4ae'],['Giật mình kiểu cơ',86,'#b3261e'],['Loạng choạng',54,'#ef6c00'],['Nôn',54,'#fb8c00']].map(function(d,i){var y=28+i*39;return c(12,y+11,d[0],{s:12})+"<rect x='12' y='"+(y+16)+"' width='"+(d[1]*2.7)+"' height='14' rx='4' fill='"+d[2]+"'/>"+c(20+d[1]*2.7,y+28,''+d[1],{b:1})}).join('')+c(170,192,'Trên 100 em',{a:'middle',s:11})),
canh:svg(182,c(170,20,'Nhìn vào đâu?',{a:'middle',b:1,s:14})
 +"<rect x='8' y='34' width='158' height='130' rx='10' fill='#eceff1' stroke='#90a4ae'/><rect x='174' y='34' width='158' height='130' rx='10' fill='#ffebee' stroke='#b3261e'/>"
 +c(87,56,'Ít nói về độ nặng',{a:'middle',b:1,s:12})+c(253,56,'Nói rất nhiều',{a:'middle',b:1,s:12})
 +['nốt ở bàn tay','nốt ở bàn chân'].map(function(t,i){return c(87,86+i*24,t,{a:'middle',s:12})}).join('')+['run tay chân','lừ đừ, co giật','khó thở','sốt quá 3 ngày, nôn'].map(function(t,i){return c(253,80+i*22,t,{a:'middle',s:12})}).join('')),
rua:svg(176,c(170,20,'Cứ 10 ca ở trường không dạy rửa tay',{a:'middle',b:1,s:13})
 +[['Không dạy',10,'#b3261e'],['Dạy ở trường',4,'#ef6c00'],['Dạy cả gia đình',3,'#2e7d32']].map(function(d,r){var y=54+r*40,s=c(10,y+4,d[0],{s:12});for(var i=0;i<10;i++)s+="<circle cx='"+(128+i*21)+"' cy='"+y+"' r='8' fill='"+(i<d[1]?d[2]:'#e0e0e0')+"'/>";return s}).join('')+c(170,168,'Làm tròn từ 39 và 30 phần trăm',{a:'middle',s:11}))
};
})();
