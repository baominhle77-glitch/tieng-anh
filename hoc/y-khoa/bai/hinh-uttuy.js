/* Hình tự vẽ cho ykc9 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_UTTUY={
dauduoi:svg(158,c(170,20,'U ở đầu, u ở đuôi',{a:'middle',b:1,s:14})
 +"<path d='M40 70 Q60 40 110 52 Q200 66 310 50 Q326 66 300 80 Q200 104 118 102 Q56 108 40 70 Z' fill='#ffcc80'/><path d='M86 28 Q82 70 92 116' fill='none' stroke='#7cb342' stroke-width='9'/><circle cx='74' cy='76' r='13' fill='#b71c1c'/><circle cx='280' cy='66' r='13' fill='#b71c1c'/>"
 +c(78,132,'chèn ống mật',{a:'middle',b:1,s:12.5})+c(78,150,'vàng da, lộ sớm',{a:'middle',s:12})+c(262,132,'không chèn ống nào',{a:'middle',b:1,s:12.5})+c(262,150,'lớn lặng lẽ',{a:'middle',s:12})),
giaidoan:svg(176,c(170,20,'Bao nhiêu người sống qua 5 năm?',{a:'middle',b:1,s:13.5})
 +[['Còn gọn trong tuỵ',44,'#66bb6a','15 ca'],['Ra hạch cạnh bên',17,'#ffb74d','28 ca'],['Đã lan xa',3,'#e53935','51 ca']].map(function(d,i){var y=36+i*38;return c(10,y+18,d[0],{s:12})+"<rect x='122' y='"+y+"' width='"+(d[1]*2.9)+"' height='26' rx='5' fill='"+d[2]+"'/>"+c(128+d[1]*2.9,y+18,''+d[1],{b:1,s:13})+c(330,y+18,d[3],{a:'end',s:12})}).join('')+c(170,164,'cột phải: trong 100 ca, tìm ra lúc ấy',{a:'middle',s:12})),
baonham:svg(150,c(170,20,'Soi 100.000 người khoẻ',{a:'middle',b:1,s:14})
 +"<circle cx='110' cy='78' r='46' fill='#ffe0b2'/><circle cx='268' cy='78' r='6' fill='#e53935'/>"+c(110,76,'1.000',{a:'middle',b:1,s:15})+c(110,94,'báo nhầm',{a:'middle',s:12})+c(268,106,'14 người',{a:'middle',b:1,s:13})+c(268,123,'có bệnh thật',{a:'middle',s:12})+c(170,144,'giả sử báo nhầm 1 trên 100',{a:'middle',s:12})),
duongmoi:svg(164,c(170,20,'Tiểu đường mới: hỏi thêm ba câu',{a:'middle',b:1,s:13.5})
 +[['Có thừa cân không?','có: thường gặp','không: để ý'],['Nhà có ai bị không?','có: thường gặp','không: để ý'],['Đang sụt cân không?','không: bớt lo','có: đi khám']].map(function(d,i){var y=32+i*44;return "<rect x='10' y='"+y+"' width='136' height='36' rx='8' fill='#eceff1'/><rect x='152' y='"+y+"' width='86' height='36' rx='8' fill='#c8e6c9'/><rect x='244' y='"+y+"' width='88' height='36' rx='8' fill='#ffcdd2'/>"+c(78,y+23,d[0],{a:'middle',s:11.5})+c(195,y+23,d[1],{a:'middle',s:11})+c(288,y+23,d[2],{a:'middle',s:11.5})}).join('')),
sanla:svg(150,c(170,20,'Từ đĩa gỏi tới ống mật',{a:'middle',b:1,s:14})
 +[['cá sống','#b3e5fc'],['sán vào ống mật','#c5e1a5'],['viêm nhiều năm','#ffe0b2'],['có thể ung thư','#ef9a9a']].map(function(d,i){var x=8+i*83;return "<rect x='"+x+"' y='40' width='74' height='56' rx='10' fill='"+d[1]+"'/>"+d[0].split(' ').reduce(function(a,w,j){var h=Math.floor(j/2);a[h]=(a[h]?a[h]+' ':'')+w;return a},[]).map(function(w,j){return c(x+37,64+j*17,w,{a:'middle',s:11.5,b:1})}).join('')+(i<3?"<path d='M"+(x+75)+" 68 h7' stroke='#555' stroke-width='3'/>":'')}).join('')
 +"<path d='M45 104 V122 H210 V104' fill='none' stroke='#8d6e63' stroke-width='2' stroke-dasharray='5 4'/>"+c(128,140,'ăn lại thì nhiễm lại',{a:'middle',s:12}))
};
})();
