/* Hình tự vẽ cho ykc14 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_TRI={
hai:svg(130,"<path d='M120 14 V70 Q120 92 134 118 M220 14 V70 Q220 92 206 118' fill='none' stroke='#8d6e63' stroke-width='6'/><circle cx='132' cy='56' r='13' fill='#7e57c2'/><circle cx='208' cy='62' r='10' fill='#7e57c2'/><circle cx='122' cy='108' r='11' fill='#e53935'/><path d='M104 82 H236' stroke='#999' stroke-dasharray='5 4'/>"
 +c(6,48,'trĩ trong:',{b:1,s:13})+c(6,65,'máu, ít đau',{s:13})+c(6,102,'trĩ ngoài:',{b:1,s:13})+c(6,119,'đau, ngứa',{s:13})+c(240,50,'bên trong',{s:12.5})+c(240,112,'da bên ngoài',{s:12.5})),
do:svg(140,c(170,18,'Bốn độ của trĩ trong',{a:'middle',b:1,s:14})
 +[['I','ở trong'],['II','ra, tự vào'],['III','phải đẩy'],['IV','không vào']].map(function(d,i){var x=8+i*83;return "<rect x='"+x+"' y='28' width='76' height='74' rx='8' fill='#fff3e0'/><path d='M"+x+" 70 h26 M"+(x+50)+" 70 h26' stroke='#8d6e63' stroke-width='5'/><circle cx='"+(x+38)+"' cy='"+[52,68,80,88][i]+"' r='"+[8,9,11,13][i]+"' fill='#7e57c2'/>"+c(x+10,46,d[0],{b:1,s:14})+c(x+38,120,d[1],{a:'middle',b:1,s:12.5})}).join('')),
luc:svg(130,c(170,18,'Những lực đẩy mỗi ngày',{a:'middle',b:1,s:14})
 +[['rặn','#ef9a9a'],['ngồi bồn lâu','#ffcc80'],['phân cứng','#d7ccc8'],['mang thai','#f8bbd0'],['bê nặng','#b0bec5'],['tuổi tác','#e1bee7']].map(function(d,i){var x=8+(i%3)*110,y=30+Math.floor(i/3)*48;return "<rect x='"+x+"' y='"+y+"' width='104' height='38' rx='8' fill='"+d[1]+"'/>"+c(x+52,y+24,d[0],{a:'middle',b:1,s:13})}).join('')),
phut:svg(120,c(170,18,'Ngồi quá 5 phút, trên 100 người',{a:'middle',b:1,s:14})
 +[['mang điện thoại',37,'#ef9a9a'],['không mang',7,'#a5d6a7']].map(function(d,i){var y=34+i*40;return c(8,y+19,d[0],{b:1,s:13})+"<rect x='122' y='"+y+"' width='"+(d[1]*4.6)+"' height='28' rx='5' fill='"+d[2]+"'/>"+c(128+d[1]*4.6,y+19,String(d[1]),{b:1,s:14})}).join('')),
hoi:svg(130,c(170,18,'Máu đỏ: đừng dừng ở chữ trĩ',{a:'middle',b:1,s:14})
 +[['trên 40 tuổi có ra máu','soi ruột'],['thiếu máu, sụt cân','tìm bệnh khác'],['nhà có người ung thư ruột','khám sớm']].map(function(d,i){var y=28+i*34;return "<rect x='6' y='"+y+"' width='200' height='28' rx='7' fill='#ffe0b2'/><rect x='218' y='"+y+"' width='116' height='28' rx='7' fill='#ffab91'/>"+c(106,y+19,d[0],{a:'middle',s:12.5,b:1})+c(276,y+19,d[1],{a:'middle',b:1,s:12.5})}).join('')),
xo:svg(120,c(170,18,'Nguy cơ chảy máu, so với 100 của nhóm không xơ',{a:'middle',b:1,s:12.5})
 +[['không thêm xơ',100,'#ef9a9a'],['thêm xơ',50,'#81c784']].map(function(d,i){var y=34+i*40;return c(8,y+19,d[0],{b:1,s:13})+"<rect x='112' y='"+y+"' width='"+(d[1]*1.85)+"' height='28' rx='5' fill='"+d[2]+"'/>"+c(118+d[1]*1.85,y+19,String(d[1]),{b:1,s:14})}).join('')),
viet:svg(120,c(170,18,'202 người ở Việt Nam, số triệu chứng',{a:'middle',b:1,s:14})
 +"<rect x='40' y='30' width='76' height='70' rx='6' fill='#ef9a9a'/><rect x='224' y='84' width='76' height='16' rx='4' fill='#81c784'/><path d='M130 56 Q172 50 206 78' fill='none' stroke='#555' stroke-width='3'/><path d='M200 66 L211 82 L194 80 Z' fill='#555'/>"
 +c(78,70,'4,6',{a:'middle',b:1,s:16})+c(262,76,'1,0',{a:'middle',b:1,s:16})+c(78,115,'lúc đầu',{a:'middle',s:12.5})+c(262,115,'sau 4 tuần',{a:'middle',s:12.5})),
vong:svg(120,c(170,18,'Thắt vòng cao su',{a:'middle',b:1,s:14})
 +[[60,17,'#7e57c2','đặt vòng'],[170,10,'#b39ddb','teo lại'],[280,0,'#fff','rụng, để sẹo']].map(function(d,i){return "<path d='M"+(d[0]-40)+" 40 H"+(d[0]+40)+"' stroke='#8d6e63' stroke-width='6'/>"+(d[1]?"<ellipse cx='"+d[0]+"' cy='"+(50+d[1])+"' rx='"+d[1]+"' ry='"+d[1]+"' fill='"+d[2]+"'/><path d='M"+(d[0]-9)+" 50 H"+(d[0]+9)+"' stroke='#fbc02d' stroke-width='6'/>":"<path d='M"+(d[0]-8)+" 40 h16' stroke='#ef9a9a' stroke-width='8'/>")+c(d[0],110,d[3],{a:'middle',b:1,s:13})}).join(''))
};
})();
