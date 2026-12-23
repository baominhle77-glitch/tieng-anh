/* Hình tự vẽ cho tlc2201 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_DTKHMER={
da:svg(190,c(170,20,'Miếu ông Tà',{a:'middle',b:1,s:14})
 +"<path d='M250 170 V96' stroke='#6d4c41' stroke-width='14'/><circle cx='250' cy='74' r='42' fill='#81c784'/><path d='M60 84 L118 48 L176 84 Z' fill='#bcaaa4' stroke='#5d4037'/><path d='M72 84 V150 M164 84 V150' stroke='#5d4037' stroke-width='5'/><rect x='66' y='138' width='104' height='12' fill='#d7ccc8' stroke='#5d4037'/><ellipse cx='118' cy='120' rx='20' ry='18' fill='#90a4ae' stroke='#455a64'/><ellipse cx='88' cy='130' rx='9' ry='8' fill='#b0bec5' stroke='#455a64'/><ellipse cx='148' cy='130' rx='9' ry='8' fill='#b0bec5' stroke='#455a64'/><path d='M0 172 H340' stroke='#7cb342' stroke-width='5'/>"
 +c(118,124,'ông',{a:'middle',s:11,b:1})+c(118,166,'hòn nhỏ: lính của ông',{a:'middle',s:11})),
sosanh:svg(170,cot(10,'#fff3e0','#ef6c00','Thành hoàng: người được cử tới',['có tên, có công, có sắc vua phong','ở đình to giữa làng'])+cot(86,'#e8f5e9','#2e7d32','Ông Tà: người chủ tại chỗ',['không cần giấy tờ','ở miếu nhỏ bên ruộng, gốc cây'])),
haicach:svg(196,c(170,20,'Có người ngất: hai việc, làm theo thứ tự',{a:'middle',b:1,s:13})
 +cot(32,'#ffebee','#c62828','1. Chăm người ngay',['chỗ thoáng, gọi 115','xem nóng, đói, hơi hoá chất, giờ làm'])+cot(108,'#e8f5e9','#2e7d32','2. Nghe điều họ kể',['đất này trước là gì, ai chưa được xin phép','cúng nếu công nhân muốn, và vẫn sửa xưởng'])),
tuong:svg(176,c(170,20,'Họ đứng ngoài tường',{a:'middle',b:1,s:14})
 +"<rect x='164' y='40' width='12' height='100' fill='#8d6e63'/><path d='M200 74 h100 v66 h-100 z' fill='#fff8e1' stroke='#ef6c00'/><path d='M194 74 L250 44 L306 74 Z' fill='#ffcc80' stroke='#ef6c00'/>"
 +[40,80,120].map(function(x){return "<circle cx='"+x+"' cy='82' r='10' fill='#eceff1' stroke='#607d8b'/><path d='M"+(x-12)+" 138 V104 q12 -14 24 0 V138 l-6 -6 l-6 6 l-6 -6 z' fill='#eceff1' stroke='#607d8b'/>"}).join('')+c(250,104,'vua làm phước',{a:'middle',s:12})+c(250,122,'quên gọi tên',{a:'middle',s:12,f:'#c62828'})+c(80,162,'người thân đã mất, đang chờ',{a:'middle',s:12})),
bangay:svg(176,c(170,20,'Ba ngày chính',{a:'middle',b:1,s:14})
 +[['Ngày 1: đón','cơm ở nhà, rồi mời ông bà vào chùa','#e8f5e9','#2e7d32'],['Ngày 2: chung','cơm ở chùa, cho ông bà của mọi nhà','#fff3e0','#ef6c00'],['Ngày 3: tiễn','cúng ở nhà, có nơi thả thuyền','#e3f2fd','#1565c0']].map(function(d,i){var y=32+i*46;return "<rect x='14' y='"+y+"' width='312' height='38' rx='8' fill='"+d[2]+"' stroke='"+d[3]+"'/>"+c(26,y+16,d[0],{b:1,s:12.5,f:d[3]})+c(26,y+31,d[1],{s:12})}).join('')),
cau:svg(160,c(170,20,'Phước đi qua cây cầu',{a:'middle',b:1,s:14})
 +[['Con cháu','nấu, gọi tên',56,'#e8f5e9','#2e7d32'],['Nhà sư','ăn, tụng kinh',170,'#fff3e0','#ef6c00'],['Ông bà','nhận phước',284,'#ede7f6','#5e35b1']].map(function(d){return "<rect x='"+(d[2]-48)+"' y='44' width='96' height='54' rx='12' fill='"+d[3]+"' stroke='"+d[4]+"'/>"+c(d[2],66,d[0],{a:'middle',b:1})+c(d[2],85,d[1],{a:'middle',s:11.5})}).join('')+"<path d='M105 71 h16 m-5 -5 l5 5 l-5 5 M219 71 h16 m-5 -5 l5 5 l-5 5' stroke='#444' stroke-width='2' fill='none'/>"+c(113,120,'cơm: thấy được',{a:'middle',s:11.5})+c(227,120,'phước: niềm tin',{a:'middle',s:11.5})+c(170,146,'thương người chết bằng cách nuôi người sống',{a:'middle',s:12,b:1})),
mieu:svg(150,cot(10,'#e8f5e9','#2e7d32','Nhìn trong miếu',['chỉ có đá: nếp cũ','tượng và đá: hai thời ở cạnh nhau'])+cot(80,'#fff3e0','#ef6c00','Nhìn chỗ đặt miếu',['góc ruộng: giữ lúa','trong chùa: giữ chùa']))
};
})();
