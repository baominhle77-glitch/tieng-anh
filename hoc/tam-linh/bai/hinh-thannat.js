/* Hình tự vẽ cho tlc4102 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_THANNAT={
canh:svg(180,c(170,20,'Mỗi chỗ một vị',{a:'middle',b:1,s:14})
 +[['Núi, rừng','vị giữ rừng, giữ núi','#a5d6a7'],['Làng','vị ở miếu đầu xóm','#ffe082'],['Nhà','quả dừa của Mahagiri','#ffab91'],['Dòng họ','vị bên cha, vị bên mẹ','#b39ddb']].map(function(d,i){var y=32+i*36;return "<rect x='14' y='"+y+"' width='312' height='30' rx='15' fill='"+d[2]+"'/>"+c(30,y+20,d[0],{b:1,s:12.5})+c(314,y+20,d[1],{a:'end',s:12.5})}).join('')),
song:svg(190,c(170,20,'Đường đi của khúc gỗ',{a:'middle',b:1,s:14})
 +"<path d='M50 40 C130 70 30 110 150 130' fill='none' stroke='#64b5f6' stroke-width='12' stroke-linecap='round'/><circle cx='50' cy='42' r='9' fill='#c62828'/><circle cx='154' cy='130' r='9' fill='#ef6c00'/><path d='M200 150 L262 62 L326 150 Z' fill='#a5d6a7' stroke='#2e7d32'/><path d='M168 126 Q204 92 244 92' fill='none' stroke='#6d4c41' stroke-width='2.5' stroke-dasharray='5 4'/>"
 +c(66,46,'Tagaung: bị thiêu ở gốc cây',{s:12})+c(154,160,'Bagan: báo mộng',{a:'middle',s:12})+c(263,130,'núi Popa',{a:'middle',b:1,s:12.5})+c(170,184,'thành người giữ cổng, giữ nhà',{a:'middle',s:12})),
dua:svg(170,c(170,20,'Tượng bị phá, quả dừa treo lên',{a:'middle',b:1,s:14})
 +"<rect x='40' y='52' width='50' height='70' rx='8' fill='#ffe0b2' stroke='#ef6c00'/><circle cx='65' cy='74' r='11' fill='#ef6c00'/><path d='M34 46 L98 128 M98 46 L34 128' stroke='#c62828' stroke-width='4'/><path d='M130 88 H190 M178 78 L192 88 L178 98' fill='none' stroke='#555' stroke-width='3'/><path d='M258 32 V54' stroke='#6d4c41' stroke-width='3'/><circle cx='258' cy='88' r='34' fill='#8d6e63'/>"
 +c(65,146,'pho tượng',{a:'middle',s:12.5})+c(258,146,'quả dừa',{a:'middle',s:12.5})+c(170,164,'nhìn vào: chỉ là một quả dừa',{a:'middle',s:12})),
nam:svg(150,c(170,20,'Khoảng trống sáu trăm năm',{a:'middle',b:1,s:14})
 +"<path d='M20 80 H320' stroke='#90a4ae' stroke-width='4'/><path d='M44 80 H214' stroke='#ffcdd2' stroke-width='14'/><circle cx='36' cy='80' r='9' fill='#c62828'/><circle cx='222' cy='80' r='9' fill='#1565c0'/><circle cx='266' cy='80' r='9' fill='#2e7d32'/>"
 +c(8,58,'vua, thế kỉ 11',{s:12,b:1})+c(212,58,'danh sách sớm nhất',{a:'middle',s:12,b:1})+c(222,108,'thế kỉ 17',{a:'middle',s:12})+c(290,108,'1766',{a:'middle',s:12})+c(128,108,'chỉ có lời kể',{a:'middle',s:12.5})+c(170,136,'càng xa, càng cần dấu hỏi',{a:'middle',s:12})),
hai:svg(150,c(170,20,'Hai việc, hai nơi để hỏi',{a:'middle',b:1,s:14})+cot(32,'#fffde7','#f9a825','Chùa',['đường dài: sống tốt, bớt khổ'])+cot(92,'#fbe9e7','#d84315','Miếu nat',['việc gấp: con ốm, mùa màng, buôn bán'])),
khuon:svg(170,c(170,20,'Bốn ô, hai câu chuyện',{a:'middle',b:1,s:14})
 +[['','Mahagiri','Mẹ núi Popa'],['Là ai','thợ rèn rất khoẻ','yêu tinh ăn hoa'],['Ai có quyền','vua Tagaung','vua Bagan'],['Chết','bị thiêu','đau lòng'],['Nay','giữ nhà','giữ núi']].map(function(d,i){var y=30+i*27;return "<rect x='10' y='"+y+"' width='320' height='25' fill='"+(i?(i%2?'#f5f5f5':'#ffffff'):'#ffe0b2')+"' stroke='#d7ccc8'/>"+c(16,y+17,d[0],{b:1,s:12})+c(100,y+17,d[1],{s:12,b:i?0:1})+c(220,y+17,d[2],{s:12,b:i?0:1})}).join(''))
};
})();
