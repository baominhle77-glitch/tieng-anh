/* Hình tự vẽ cho ykc16 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_TAOBONLON={
phan:svg(158,c(170,20,'Nhìn hình phân, đoán thời gian nằm lại',{a:'middle',b:1,s:14})
 +[14,30,46,22,38].map(function(x,i){return "<circle cx='"+(x+6)+"' cy='"+(i<3?56:72)+"' r='7' fill='#6d4c41'/>"}).join('')
 +"<rect x='94' y='50' width='64' height='26' rx='12' fill='#795548'/><path d='M108 50 l5 12 M124 50 l-3 14 M140 50 l4 11' stroke='#3e2723' stroke-width='2'/>"
 +"<rect x='180' y='50' width='64' height='24' rx='12' fill='#a1743f'/><path d='M262 74 q8 -22 18 -6 q10 -18 20 0 q12 -8 14 8Z' fill='#c79a5b'/>"
 +c(38,100,'viên rời',{a:'middle',b:1})+c(126,100,'khúc nứt',{a:'middle',b:1})+c(212,100,'khúc trơn',{a:'middle',b:1})+c(288,100,'nhão',{a:'middle',b:1})
 +c(38,118,'nằm rất lâu',{a:'middle'})+c(126,118,'hơi lâu',{a:'middle'})+c(212,118,'vừa',{a:'middle',f:'#2e7d32',b:1})+c(288,118,'quá nhanh',{a:'middle'})
 +"<path d='M320 138 H20' stroke='#8d6e63' stroke-width='3'/><path d='M22 132 L12 138 L22 144Z' fill='#8d6e63'/>"+c(170,154,'càng về trái càng khô',{a:'middle'})),
dem:svg(150,c(170,20,'Trong 100 người, mấy người táo bón?',{a:'middle',b:1,s:14})
 +[['người lớn',9.5],['trẻ em',12],['người già',19.9],['nam',10.6],['nữ',14.6]].map(function(d,i){var y=32+i*22;return c(8,y+13,d[0],{b:1})+"<rect x='80' y='"+y+"' width='"+(d[1]*10)+"' height='16' rx='4' fill='"+['#90caf9','#a5d6a7','#ffb74d','#80cbc4','#f48fb1'][i]+"'/>"+c(86+d[1]*10,y+13,String(d[1]).replace('.',','),{b:1})}).join('')),
duong:svg(140,c(170,20,'Nằm càng lâu càng cạn nước',{a:'middle',b:1,s:14})
 +"<path d='M16 66 H324' stroke='#ffccbc' stroke-width='44' stroke-linecap='round'/>"
 +[[40,15,'#c8b07a'],[122,14,'#a1743f'],[204,12,'#795548'],[286,9,'#4e342e']].map(function(d){return "<circle cx='"+d[0]+"' cy='66' r='"+d[1]+"' fill='"+d[2]+"'/>"}).join('')
 +[[80,3],[162,2],[244,1]].map(function(d){var r='';for(var i=0;i<d[1];i++)r+="<path d='M"+(d[0]-8+i*10)+" 40 q-4 -7 0 -11 q4 4 0 11Z' fill='#42a5f5'/>";return r}).join('')
 +c(40,106,'lỏng',{a:'middle',b:1})+c(122,106,'sệt',{a:'middle',b:1})+c(204,106,'thành khuôn',{a:'middle',b:1})+c(290,106,'khô cứng',{a:'middle',b:1})+c(170,130,'giọt xanh: nước bị ruột hút về',{a:'middle'})),
ba:svg(172,c(170,20,'Ba chỗ kẹt, ba cách gỡ',{a:'middle',b:1,s:14})
 +[['1. Phân khô','cứng, lổn nhổn','xơ, nước','#ffe0b2','#e65100'],['2. Ruột chậm','ít khi buồn đi','thuốc giúp ruột đẩy','#bbdefb','#0d47a1'],['3. Cửa siết ngược','phân mềm vẫn không ra','tập thả cơ','#e1bee7','#6a1b9a']].map(function(d,i){var y=30+i*46;return "<rect x='8' y='"+y+"' width='324' height='40' rx='8' fill='"+d[3]+"'/>"+c(18,y+17,d[0],{b:1,s:13.5,f:d[4]})+c(18,y+33,d[1],{s:12.5})+c(322,y+26,d[2],{b:1,s:13,a:'end'})}).join('')),
xo:svg(128,c(170,20,'Khá lên, tính trên 100 người',{a:'middle',b:1,s:14})
 +c(8,52,'thêm xơ',{b:1})+"<rect x='92' y='36' width='198' height='24' rx='5' fill='#81c784'/>"+c(296,53,'66',{b:1,s:14})
 +c(8,88,'không thêm',{b:1})+"<rect x='92' y='72' width='123' height='24' rx='5' fill='#cfd8dc'/>"+c(221,89,'41',{b:1,s:14})+c(170,120,'16 thử nghiệm, 1.251 người',{a:'middle',s:12})),
ngoi:svg(170,c(170,20,'Kê chân: đầu gối cao hơn hông',{a:'middle',b:1,s:14})
 +"<rect x='40' y='100' width='44' height='46' rx='6' fill='#cfd8dc'/><circle cx='64' cy='44' r='10' fill='#ffcc80'/><path d='M64 54 V98 H108 V146' stroke='#5c6bc0' stroke-width='9' fill='none' stroke-linejoin='round'/>"
 +"<rect x='200' y='100' width='44' height='46' rx='6' fill='#cfd8dc'/><rect x='262' y='126' width='50' height='20' rx='4' fill='#8d6e63'/><circle cx='246' cy='48' r='10' fill='#ffcc80'/><path d='M242 58 L224 98 L276 82 L286 124' stroke='#43a047' stroke-width='9' fill='none' stroke-linejoin='round'/>"
 +c(78,164,'ngồi thẳng',{a:'middle',b:1})+c(256,164,'có ghế kê chân',{a:'middle',b:1,f:'#2e7d32'})),
ket:svg(134,c(170,20,'Rỉ nước mà vẫn đang kẹt',{a:'middle',b:1,s:14})
 +"<path d='M20 70 H320' stroke='#ffccbc' stroke-width='56'/><ellipse cx='196' cy='70' rx='62' ry='22' fill='#5d4037'/><path d='M30 60 Q110 46 160 46 Q230 40 316 58 M30 82 Q110 96 160 95 Q230 100 316 84' stroke='#c79a5b' stroke-width='4' fill='none'/>"
 +c(196,75,'cục phân cứng',{a:'middle',b:1,f:'#fff'})+c(70,75,'phân lỏng',{a:'middle',b:1})+c(170,122,'nước lách qua khe, cục phân còn nguyên',{a:'middle'}))
};
})();
