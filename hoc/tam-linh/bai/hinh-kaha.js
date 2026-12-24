/* Hình tự vẽ cho tlc4117 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_KAHA={
cay:svg(210,c(170,20,'Batang Garing, cây sự sống',{a:'middle',b:1,s:14})
 +"<circle cx='170' cy='46' r='13' fill='#fbc02d'/><path d='M150 70 q20 -18 42 0 l16 2 l-16 6 q-22 10 -42 -8Z' fill='#37474f'/><path d='M170 76 V166' stroke='#6d4c41' stroke-width='7'/><path d='M170 96 q-34 4 -46 -14 M170 96 q34 4 46 -14 M170 118 q-36 -2 -50 16 M170 118 q36 -2 50 16 M170 142 q-30 2 -42 -12 M170 142 q30 2 42 -12' stroke='#43a047' stroke-width='5' fill='none'/><path d='M150 166 h40 q10 24 -20 26 q-30 -2 -20 -26Z' fill='#4fc3f7'/>"
 +c(52,52,'mặt trời',{a:'middle',s:12})+c(280,76,'chim mỏ sừng',{a:'middle',s:12})+c(58,112,'cành lên,',{a:'middle',s:12})+c(58,128,'cành xuống',{a:'middle',s:12})+c(276,186,'bình nước thiêng',{a:'middle',s:12})),
duong:svg(170,c(170,20,'Đường đi của hồn',{a:'middle',b:1,s:14})
 +"<rect x='8' y='104' width='84' height='34' rx='8' fill='#d7ccc8'/><path d='M124 138 q46 -76 92 0Z' fill='#a5d6a7'/><rect x='246' y='44' width='86' height='38' rx='8' fill='#fff59d' stroke='#f9a825'/><path d='M94 118 h28 M212 108 L244 80' stroke='#555' stroke-width='3' stroke-dasharray='6 4'/>"
 +c(50,126,'ngôi mộ',{a:'middle',s:13})+c(170,126,'đồi chờ',{a:'middle',b:1,s:13})+c(289,68,'làng trời',{a:'middle',b:1,s:13})+c(104,96,'3 ngày',{a:'middle',s:12})+c(192,64,'lễ tiwah',{a:'middle',s:12})+c(170,160,'Có khi chờ tới mười năm',{a:'middle',s:13})),
hon:svg(170,c(170,20,'Ba phần hồn của một người',{a:'middle',b:1,s:14})
 +"<circle cx='60' cy='76' r='30' fill='#ffe082'/><circle cx='170' cy='76' r='30' fill='#ffab91'/><circle cx='280' cy='76' r='30' fill='#eceff1' stroke='#90a4ae' stroke-width='2'/><path d='M60 60 v28 M48 72 h24' stroke='#f57f17' stroke-width='4'/><circle cx='170' cy='66' r='7' fill='#bf360c'/><path d='M158 94 q12 -26 24 0Z' fill='#bf360c'/><path d='M264 76 h32' stroke='#78909c' stroke-width='7'/><circle cx='263' cy='72' r='5' fill='#78909c'/><circle cx='263' cy='80' r='5' fill='#78909c'/><circle cx='297' cy='72' r='5' fill='#78909c'/><circle cx='297' cy='80' r='5' fill='#78909c'/>"
 +c(60,126,'hồn sự sống',{a:'middle',s:13})+c(170,126,'hồn thân thể',{a:'middle',s:13})+c(280,126,'hồn của xương',{a:'middle',b:1,s:13})+c(170,156,'Lo đủ cả ba thì người mới đi trọn',{a:'middle',s:13})),
gop:svg(160,c(170,20,'Mỗi nhà phải lo bao nhiêu',{a:'middle',b:1,s:14})
 +"<rect x='92' y='40' width='200' height='30' rx='5' fill='#ef9a9a'/><rect x='92' y='88' width='20' height='30' rx='4' fill='#81c784'/>"
 +c(46,60,'làm riêng',{a:'middle',s:13})+c(46,108,'góp chung',{a:'middle',s:13})+c(192,60,'50 tới 100 triệu',{a:'middle',b:1,s:13})+c(178,108,'5 tới 10 triệu',{a:'middle',b:1,s:13})+c(170,146,'Đơn vị: rupiah, tiền Indonesia',{a:'middle',s:12})),
bay:svg(200,c(170,20,'Bảy ngày chính của tiwah',{a:'middle',b:1,s:14})
 +"<g fill='#e3f2fd' stroke='#64b5f6'><rect x='6' y='36' width='78' height='58' rx='8'/><rect x='90' y='36' width='78' height='58' rx='8'/><rect x='174' y='36' width='78' height='58' rx='8'/><rect x='258' y='36' width='78' height='58' rx='8'/><rect x='48' y='106' width='78' height='58' rx='8'/><rect x='132' y='106' width='78' height='58' rx='8'/></g><rect x='216' y='106' width='78' height='58' rx='8' fill='#fff59d' stroke='#f9a825'/>"
 +c(45,54,'1',{a:'middle',b:1,s:14})+c(129,54,'2',{a:'middle',b:1,s:14})+c(213,54,'3',{a:'middle',b:1,s:14})+c(297,54,'4',{a:'middle',b:1,s:14})+c(87,124,'5',{a:'middle',b:1,s:14})+c(171,124,'6',{a:'middle',b:1,s:14})+c(255,124,'7',{a:'middle',b:1,s:14})
 +c(45,78,'nhà lễ',{a:'middle',s:12})+c(129,78,'cụm tre',{a:'middle',s:12})+c(213,78,'buộc trâu',{a:'middle',s:12})+c(297,78,'hồn về',{a:'middle',s:12})+c(87,148,'mở mộ',{a:'middle',s:12})+c(171,148,'giết vật tế',{a:'middle',s:12})+c(255,148,'vào sandung',{a:'middle',s:12})+c(170,188,'Theo lời kể ở vùng Cempaga',{a:'middle',s:12})),
nha:svg(190,c(170,20,'Sandung, nhà của xương',{a:'middle',b:1,s:14})
 +"<path d='M96 74 L170 36 L244 74Z' fill='#8d6e63'/><path d='M96 74 q-14 -4 -18 -16 M244 74 q14 -4 18 -16' stroke='#8d6e63' stroke-width='6' fill='none'/><rect x='110' y='74' width='120' height='46' fill='#ffcc80' stroke='#6d4c41' stroke-width='3'/><rect x='134' y='84' width='72' height='26' fill='#fff8e1' stroke='#6d4c41'/><path d='M126 120 v44 M214 120 v44' stroke='#5d4037' stroke-width='10'/><path d='M80 166 h180' stroke='#7cb342' stroke-width='6'/>"
 +c(170,102,'tên người',{a:'middle',s:12})+c(46,46,'mái chạm chim',{a:'middle',s:12})+c(296,102,'xương ở trong',{a:'middle',s:12})+c(292,142,'cột cao',{a:'middle',s:12})+c(170,184,'Gỗ ulin, ngày nay có cả xi măng',{a:'middle',s:12})),
day:svg(180,c(170,20,'Sợi dây chia hai cách cư xử',{a:'middle',b:1,s:14})
 +"<ellipse cx='170' cy='92' rx='122' ry='54' fill='#fff8e1' stroke='#6d8b3c' stroke-width='4' stroke-dasharray='10 5'/><g fill='#558b2f'><path d='M66 60 l-6 14 l12 -2Z'/><path d='M120 40 l-4 14 l11 -3Z'/><path d='M222 40 l-4 14 l11 -3Z'/><path d='M276 62 l-4 14 l11 -3Z'/></g><path d='M146 82 L170 62 L194 82Z' fill='#8d6e63'/><rect x='152' y='82' width='36' height='16' fill='#d7a86e'/>"
 +c(170,118,'không cãi, không say',{a:'middle',s:13})+c(170,134,'không trộm',{a:'middle',s:13})+c(170,170,'Khách bước vào cũng phải giữ',{a:'middle',b:1,s:13})),
ten:svg(150,c(170,20,'Con đường của một cái tên',{a:'middle',b:1,s:14})
 +"<path d='M20 70 H320' stroke='#90a4ae' stroke-width='4'/><g fill='#5c6bc0'><circle cx='60' cy='70' r='9'/><circle cx='170' cy='70' r='9'/><circle cx='280' cy='70' r='9'/></g>"
 +c(60,50,'1950',{a:'middle',b:1,s:14})+c(170,50,'1980',{a:'middle',b:1,s:14})+c(280,50,'2017',{a:'middle',b:1,s:14})+c(60,98,'tên Kaharingan',{a:'middle',s:12})+c(60,114,'dùng rộng',{a:'middle',s:12})+c(170,98,'xếp vào',{a:'middle',s:12})+c(170,114,'Ấn Độ giáo',{a:'middle',s:12})+c(280,98,'nhận tín ngưỡng',{a:'middle',s:12})+c(280,114,'bản địa',{a:'middle',s:12}))
};
})();
