/* Hình tự vẽ cho tlc4107 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_YANGBANA={
cacyang:svg(178,c(170,20,'Quanh nhà có những ai?',{a:'middle',b:1,s:14})
 +[['mặt trời','nóng tính','#ffcc80'],['mặt trăng','dịu mát','#c5cae9'],['sấm','dễ giận','#ef9a9a'],['nước','thích hội','#b3e5fc'],['lúa','nuôi người','#fff59d'],['rừng','có luật','#a5d6a7']].map(function(d,i){var x=12+(i%3)*108,y=34+Math.floor(i/3)*70;return "<rect x='"+x+"' y='"+y+"' width='100' height='60' rx='14' fill='"+d[2]+"'/>"+c(x+50,y+26,d[0],{a:'middle',b:1,s:13.5})+c(x+50,y+46,d[1],{a:'middle',s:12.5})}).join('')),
xinhua:svg(160,c(170,20,'Có qua có lại',{a:'middle',b:1,s:14})
 +"<circle cx='54' cy='84' r='36' fill='#ffe0b2'/><circle cx='286' cy='84' r='36' fill='#c8e6c9'/><path d='M98 58 H236 M228 50 L240 58 L228 66' fill='none' stroke='#6d4c41' stroke-width='3'/><path d='M242 84 H104 M112 76 L100 84 L112 92' fill='none' stroke='#2e7d32' stroke-width='3'/><path d='M98 110 H236 M228 102 L240 110 L228 118' fill='none' stroke='#c62828' stroke-width='3'/>"
 +c(54,89,'người',{a:'middle',b:1,s:13.5})+c(286,89,'yang',{a:'middle',b:1,s:13.5})+c(170,50,'xin và hứa',{a:'middle',s:12.5})+c(170,78,'mùa tốt, khoẻ',{a:'middle',s:12.5})+c(170,130,'trả lễ',{a:'middle',s:12.5,b:1})),
dienle:svg(158,c(170,20,'Một lễ, hai người xem',{a:'middle',b:1,s:14})
 +[['Khách ở Hà Nội',['thấy tiết mục','xong thì về'],'#e1bee7'],['Yang ở quê',['nghe lời hứa','chờ lễ thật'],'#c8e6c9']].map(function(d,i){var x=10+i*166;return "<rect x='"+x+"' y='34' width='154' height='110' rx='12' fill='"+d[2]+"'/>"+c(x+77,64,d[0],{a:'middle',b:1})+d[1].map(function(v,j){return c(x+77,94+j*26,v,{a:'middle',s:13})}).join('')}).join('')),
lichmua:svg(170,c(170,20,'Lịch mùa giữ nguyên, lời khấn đổi hướng',{a:'middle',b:1,s:13})
 +['chọn đất','chặt cây','đốt rẫy','trỉa lúa','cầu mưa','vào kho'].map(function(d,i){var x=12+(i%3)*108,y=34+Math.floor(i/3)*42;return "<rect x='"+x+"' y='"+y+"' width='100' height='34' rx='10' fill='#fff9c4' stroke='#fbc02d'/>"+c(x+50,y+22,d,{a:'middle',b:1,s:13})}).join('')
 +c(12,142,'trước: thưa với các yang',{s:13})+c(12,162,'nay: thưa với Bă Yang, là Chúa',{s:13,b:1}))
};
})();
