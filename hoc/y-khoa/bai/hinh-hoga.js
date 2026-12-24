/* Hình tự vẽ cho yka14 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_HOGA={
bachang:svg(160,c(170,20,'Ba chặng của ho gà',{a:'middle',b:1,s:14})
 +"<path d='M14 120 L104 108 Q130 34 170 40 Q214 46 236 92 Q270 116 326 120 Z' fill='#ffccbc' stroke='#d84315' stroke-width='3'/><path d='M104 32 V124 M236 32 V124' stroke='#90a4ae' stroke-dasharray='4 4'/>"
 +c(58,142,'Như cảm',{a:'middle',b:1,s:13})+c(170,142,'Ho thành tràng',{a:'middle',b:1,s:13})+c(282,142,'Bớt dần',{a:'middle',b:1,s:13})+c(58,156,'khoảng 1 tuần',{a:'middle',s:11.5})+c(170,156,'nặng về đêm',{a:'middle',s:11.5})+c(282,156,'nhiều tuần',{a:'middle',s:11.5})),
lonbe:svg(160,c(170,20,'Cùng bệnh, hai dáng vẻ',{a:'middle',b:1,s:14})
 +[['Trẻ lớn','#c8e6c9',['Ho tràng dài','Tiếng rít to','Nôn sau cơn']],['Bé vài tuần','#ffcdd2',['Ho yếu, ít tiếng','Môi tím, xám','Quãng ngừng thở']]].map(function(d,i){var x=10+i*164;return "<rect x='"+x+"' y='32' width='156' height='118' rx='12' fill='"+d[1]+"'/>"+c(x+78,56,d[0],{a:'middle',b:1,s:15})+d[2].map(function(s,j){return c(x+78,84+j*24,s,{a:'middle',s:13.5})}).join('')}).join('')),
goi:svg(150,"<rect x='10' y='10' width='110' height='130' rx='16' fill='#c62828'/>"+c(65,72,'115',{a:'middle',b:1,s:34,f:'#fff'})+c(65,102,'gọi ngay',{a:'middle',b:1,s:14,f:'#fff'})
 +['Môi, da tím hoặc xám','Ngừng thở, dù thoáng qua','Thở nông, khó thở','Co giật'].map(function(s,i){var y=12+i*33;return "<rect x='130' y='"+y+"' width='200' height='28' rx='8' fill='#ffebee'/>"+c(140,y+19,s,{b:1,s:13})}).join('')),
haiao:svg(160,c(170,20,'Hai lớp che cho bé',{a:'middle',b:1,s:14})
 +"<path d='M20 118 V44 L250 118 Z' fill='#ce93d8' opacity='.8'/><path d='M90 118 L150 96 L210 66 L320 40 V118 Z' fill='#64b5f6' opacity='.75'/><path d='M14 118 H328' stroke='#546e7a' stroke-width='2'/>"
 +c(28,96,'Mẹ gửi',{b:1,s:13})+c(312,96,'Bé tự làm',{a:'end',b:1,s:13})+c(20,136,'mới sinh',{s:12})+c(90,136,'2 tháng',{a:'middle',s:12})+c(320,136,'đủ mũi',{a:'end',s:12})+c(170,154,'hình vẽ ý, không phải số đo',{a:'middle',s:11.5}))
};
})();
