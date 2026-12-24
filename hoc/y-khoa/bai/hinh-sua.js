/* Hình tự vẽ cho ykc18 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_SUA={
keo:svg(170,c(170,20,'Chiếc kéo cắt đường sữa',{a:'middle',b:1,s:14})
 +"<circle cx='40' cy='72' r='15' fill='#ffcc80'/><circle cx='68' cy='72' r='15' fill='#90caf9'/><path d='M96 72 h36' stroke='#555' stroke-width='3'/><path d='M150 54 l34 36 M150 90 l34 -36' stroke='#c62828' stroke-width='5'/><circle cx='146' cy='50' r='7' fill='none' stroke='#c62828' stroke-width='4'/><circle cx='146' cy='94' r='7' fill='none' stroke='#c62828' stroke-width='4'/><path d='M200 72 h36' stroke='#555' stroke-width='3'/><circle cx='262' cy='58' r='15' fill='#ffcc80'/><circle cx='304' cy='86' r='15' fill='#90caf9'/>"
 +c(54,112,'lactose',{a:'middle',s:13})+c(166,122,'men lactase',{a:'middle',b:1,s:13})+c(284,122,'ruột hút được',{a:'middle',s:13})+c(170,154,'Ít kéo thì đường còn dính đôi, trôi tiếp',{a:'middle',s:12})),
ruotgia:svg(170,c(170,20,'Ở ruột già',{a:'middle',b:1,s:14})
 +"<rect x='20' y='42' width='300' height='64' rx='30' fill='#ffe0b2' stroke='#fb8c00' stroke-width='3'/><g fill='#8bc34a'><rect x='54' y='66' width='26' height='12' rx='6'/><rect x='92' y='80' width='26' height='12' rx='6'/><rect x='92' y='54' width='26' height='12' rx='6'/></g><g fill='#fff' stroke='#90a4ae' stroke-width='2'><circle cx='166' cy='62' r='9'/><circle cx='188' cy='82' r='12'/><circle cx='210' cy='60' r='7'/></g><path d='M262 58 q-12 20 0 28 q12 -8 0 -28Z' fill='#29b6f6'/><path d='M290 58 q-12 20 0 28 q12 -8 0 -28Z' fill='#29b6f6'/>"
 +c(86,126,'vi khuẩn ăn đường',{a:'middle',s:12})+c(196,126,'khí: căng',{a:'middle',s:12})+c(280,126,'nước: lỏng',{a:'middle',s:12})+c(170,156,'Khó chịu trong vài giờ, không làm ruột bị thương',{a:'middle',s:12})),
tuoi:svg(170,c(170,20,'Lượng men theo tuổi',{a:'middle',b:1,s:14})
 +"<path d='M40 130 H320 M40 130 V36' stroke='#555' stroke-width='2'/><path d='M44 48 H312' stroke='#1976d2' stroke-width='4'/><path d='M44 50 C100 54 110 104 170 112 S280 120 312 121' stroke='#e64a19' stroke-width='4' fill='none'/>"
 +c(236,42,'nhiều người Bắc Âu',{a:'middle',s:12})+c(244,106,'phần lớn người châu Á',{a:'middle',s:12})+c(64,148,'tuổi bú',{a:'middle',s:12})+c(180,148,'đi học',{a:'middle',s:12})+c(290,148,'người lớn',{a:'middle',s:12})+c(170,166,'Hình vẽ để dễ hiểu, không theo số đo',{a:'middle',s:11})),
haibenh:svg(190,c(170,20,'Hai chuyện dễ lẫn',{a:'middle',b:1,s:14})
 +"<rect x='8' y='32' width='158' height='146' rx='10' fill='#fff8e1'/><rect x='174' y='32' width='158' height='146' rx='10' fill='#ffebee'/>"
 +c(87,54,'Thiếu men',{a:'middle',b:1,s:13})+c(253,54,'Dị ứng đạm sữa',{a:'middle',b:1,s:13})
 +c(18,80,'do đường sữa',{s:12})+c(18,102,'chỉ khó chịu ở bụng',{s:12})+c(18,124,'uống ít thì nhẹ',{s:12})+c(18,146,'hay gặp ở người lớn',{s:12})+c(18,168,'chỉnh cách uống',{b:1,s:12})
 +c(184,80,'do chất đạm',{s:12})+c(184,102,'mề đay, sưng, khó thở',{s:12})+c(184,124,'một ngụm cũng nguy',{s:12})+c(184,146,'hay gặp ở trẻ nhỏ',{s:12})+c(184,168,'nặng: gọi 115',{b:1,s:12})),
mu:svg(170,c(170,20,'148 người tin mình không hợp sữa',{a:'middle',b:1,s:14})
 +"<rect x='90' y='36' width='222' height='26' rx='5' fill='#cfd8dc'/><rect x='90' y='70' width='121' height='26' rx='5' fill='#ffe082'/><rect x='90' y='104' width='67' height='26' rx='5' fill='#ef9a9a'/>"
 +c(8,54,'tự nhận',{s:12})+c(8,88,'thiếu men',{s:12})+c(8,122,'đúng là vậy',{b:1,s:12})+c(300,54,'148',{a:'end',b:1,s:13})+c(218,88,'81',{b:1,s:13})+c(164,122,'45',{b:1,s:13})+c(170,156,'Sau khi thử cả cốc thật lẫn cốc giả',{a:'middle',s:12})),
lich:svg(150,c(170,20,'Cùng một lượng sữa, hai cách uống',{a:'middle',b:1,s:14})
 +"<rect x='8' y='34' width='158' height='104' rx='10' fill='#ffebee'/><rect x='174' y='34' width='158' height='104' rx='10' fill='#e8f5e9'/><path d='M66 56 h42 l-6 46 h-30Z' fill='#fff' stroke='#90a4ae' stroke-width='3'/><path d='M190 72 h22 l-3 24 h-16Z M242 72 h22 l-3 24 h-16Z M294 72 h22 l-3 24 h-16Z' fill='#fff' stroke='#90a4ae' stroke-width='2'/>"
 +c(87,126,'một ly to, bụng rỗng',{a:'middle',s:12})+c(253,126,'chia nhỏ, trong bữa',{a:'middle',b:1,s:12})),
tap:svg(170,c(170,20,'Tập uống theo bậc thang',{a:'middle',b:1,s:14})
 +"<path d='M20 130 h60 v-20 h60 v-22 h60 v-24 h60 v-20 h60 V130Z' fill='#c8e6c9' stroke='#388e3c' stroke-width='3'/>"
 +c(50,124,'30 ml',{a:'middle',b:1,s:13})+c(110,104,'60',{a:'middle',b:1,s:13})+c(170,82,'100',{a:'middle',b:1,s:13})+c(230,58,'150',{a:'middle',b:1,s:13})+c(290,38,'200',{a:'middle',b:1,s:13})+c(170,154,'Mỗi bậc vài ngày. Khó chịu thì lùi một bậc.',{a:'middle',s:12})),
cantho:svg(150,c(170,20,'Bé tiêu chảy cấp ở Cần Thơ khỏi sau mấy ngày?',{a:'middle',b:1,s:13})
 +"<rect x='120' y='40' width='154' height='28' rx='5' fill='#90caf9'/><rect x='120' y='80' width='168' height='28' rx='5' fill='#ffcc80'/>"
 +c(8,58,'không lactose',{s:12})+c(8,98,'sữa thường',{s:12})+c(282,58,'2,2',{b:1,s:13})+c(296,98,'2,4',{b:1,s:13})+c(170,136,'66 bé, khác biệt không đáng kể',{a:'middle',s:12})),
canxi:svg(150,c(170,20,'Canxi của phụ nữ một huyện Hà Nội',{a:'middle',b:1,s:14})
 +"<rect x='20' y='44' width='288' height='36' fill='#a5d6a7'/><rect x='308' y='44' width='12' height='36' fill='#ffcc80'/>"
 +c(160,67,'cá, rau, đậu, cơm và món khác',{a:'middle',b:1,s:13})+c(294,100,'sữa: 4 phần trăm',{a:'middle',s:12})+c(170,130,'Khoảng 535 miligam mỗi ngày, còn thiếu',{a:'middle',s:12}))
};
})();
