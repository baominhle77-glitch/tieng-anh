/* Hình tự vẽ cho ykb32 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_SAUCAT={
kho:svg(160,c(170,20,'Có người gác và mất người gác',{a:'middle',b:1,s:13})
 +"<rect x='14' y='36' width='130' height='70' rx='30' fill='#ffcc80'/><rect x='74' y='104' width='10' height='14' fill='#6d4c41'/><circle cx='79' cy='126' r='4' fill='#ef6c00'/><circle cx='79' cy='138' r='4' fill='#ef6c00'/><rect x='206' y='36' width='90' height='34' rx='16' fill='#ffcc80'/><path d='M226 70 H276 L284 138 H218 Z' fill='#ef6c00' opacity='.8'/>"
 +c(79,76,'kho lớn',{a:'middle',s:12})+c(92,134,'nhả từng chút',{s:12})+c(251,58,'kho nhỏ',{a:'middle',s:12})+c(251,108,'đổ ập',{a:'middle',b:1,s:13})),
sutcan:svg(140,c(170,20,'Người suy dinh dưỡng ở Bệnh viện 108, trên 100',{a:'middle',b:1,s:12})
 +[['Trước mổ',13],['Sau 7 ngày',82],['Sau 1 tháng',55]].map((d,i)=>c(8,54+i*32,d[0],{s:12})+"<rect x='92' y='"+(38+i*32)+"' width='"+(d[1]*2.4)+"' height='22' rx='5' fill='"+['#a5d6a7','#ef9a9a','#ffcc80'][i]+"'/>"+c(98+d[1]*2.4,54+i*32,''+d[1],{b:1,s:12})).join('')),
thoigian:svg(140,c(170,20,'Đồng hồ sau bữa ăn',{a:'middle',b:1,s:13})
 +"<rect x='20' y='52' width='100' height='34' fill='#ef9a9a'/><rect x='120' y='52' width='200' height='34' fill='#ffe082'/><path d='M20 92 V44 M120 92 V44 M220 92 V80 M320 92 V44' stroke='#5d4037' stroke-width='2'/>"
 +c(70,74,'SỚM',{a:'middle',b:1,s:13})+c(220,74,'MUỘN',{a:'middle',b:1,s:13})+c(20,106,'ăn',{a:'middle',s:12})+c(120,106,'1 giờ',{a:'middle',s:12})+c(220,106,'2 giờ',{a:'middle',s:12})+c(316,106,'3 giờ',{a:'middle',s:12})+c(70,130,'ruột bị dội',{a:'middle',s:12})+c(220,130,'đường máu tụt',{a:'middle',s:12})),
tanxuat:svg(150,c(170,20,'100 người đã cắt dạ dày',{a:'middle',b:1,s:13})
 +[[68,'#ef9a9a',0],[38,'#ffe082',178]].map(d=>Array.from({length:100},(_,i)=>"<circle cx='"+(16+d[2]+(i%10)*15)+"' cy='"+(38+Math.floor(i/10)*9)+"' r='4' fill='"+(i<d[0]?d[1]:'#e0e0e0')+"'/>").join('')).join('')
 +c(83,142,'68 khó chịu sớm',{a:'middle',s:12})+c(261,142,'38 khó chịu muộn',{a:'middle',s:12})),
bac:svg(150,c(170,20,'Leo từng bậc, đừng nhảy cóc',{a:'middle',b:1,s:13})
 +[['Cách ăn','nhỏ, khô, bớt ngọt','#c8e6c9'],['Thuốc','bác sĩ kê','#ffe082'],['Can thiệp','rất ít người','#ef9a9a']].map((d,i)=>"<rect x='"+(6+i*112)+"' y='"+(76-i*20)+"' width='106' height='"+(66+i*20)+"' rx='8' fill='"+d[2]+"'/>"+c(59+i*112,104,d[0],{a:'middle',b:1,s:12})+c(59+i*112,126,d[1],{a:'middle',s:11})).join('')),
thieumau:svg(150,c(170,20,'Người từng thiếu máu, trên 100',{a:'middle',b:1,s:13})
 +"<path d='M50 118 H310' stroke='#8d6e63' stroke-width='2'/><rect x='90' y='"+(118-19*2)+"' width='54' height='"+(19*2)+"' fill='#ffab91'/><rect x='210' y='"+(118-40*2)+"' width='54' height='"+(40*2)+"' fill='#e57373'/>"
 +c(117,74,'19',{a:'middle',b:1,s:13})+c(237,56,'40',{a:'middle',b:1,s:13})+c(117,136,'sau 1 năm',{a:'middle',s:12})+c(237,136,'sau 5 năm',{a:'middle',s:12})),
soi:svg(130,c(170,20,'Có sỏi mật sau một năm, trên 100 người',{a:'middle',b:1,s:12})
 +[['Giả dược',17,'#ffcc80'],['Có thuốc ngừa',5,'#a5d6a7']].map((d,i)=>c(8,60+i*38,d[0],{s:12})+"<rect x='104' y='"+(43+i*38)+"' width='"+(d[1]*11)+"' height='24' rx='5' fill='"+d[2]+"'/>"+c(112+d[1]*11,60+i*38,i?'4 đến 5':'17',{b:1,s:12})).join('')),
lich:svg(172,c(170,20,'Tờ nhắc dán tủ lạnh',{a:'middle',b:1,s:13})
 +['Công thức máu, sắt','Vitamin B12','Mật độ xương','Siêu âm túi mật','Soi phần dạ dày còn lại'].map((d,i)=>"<rect x='14' y='"+(32+i*27)+"' width='312' height='22' rx='6' fill='"+['#ffcdd2','#ffe0b2','#fff9c4','#dcedc8','#b3e5fc'][i]+"'/>"+c(24,48+i*27,d,{s:12})+c(316,48+i*27,'hẹn ngày ........',{a:'end',s:11})).join(''))
};
})();
