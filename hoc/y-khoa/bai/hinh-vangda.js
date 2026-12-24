/* Hình tự vẽ cho yka11 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_VANGDA={
dondep:svg(156,c(170,20,'Ai dọn chất vàng?',{a:'middle',b:1,s:14})
 +"<rect x='10' y='34' width='154' height='86' rx='12' fill='#f8bbd0'/><rect x='176' y='34' width='154' height='86' rx='12' fill='#fff9c4'/><circle cx='64' cy='76' r='24' fill='#ffcc80'/><path d='M88 76 Q106 60 120 76' fill='none' stroke='#ad1457' stroke-width='5'/><ellipse cx='136' cy='76' rx='16' ry='26' fill='#c2185b'/><circle cx='216' cy='76' r='24' fill='#ffe082'/><path d='M256 66 Q290 50 316 66 Q306 96 268 94 Q252 86 256 66 Z' fill='#a1662f'/>"
 +c(87,138,'trong bụng: nhau dọn',{a:'middle',s:12.5})+c(253,138,'ra đời: gan mới tập',{a:'middle',s:12.5})),
lich:svg(150,c(170,20,'Lịch của vàng da',{a:'middle',b:1,s:14})
 +"<rect x='14' y='46' width='34' height='34' fill='#e53935'/><rect x='48' y='46' width='176' height='34' fill='#fff176'/><rect x='224' y='46' width='46' height='34' fill='#ffb74d'/><rect x='270' y='46' width='56' height='34' fill='#e57373'/>"
 +c(31,96,'ngày 1',{a:'middle',s:11.5})+c(136,68,'ngày 2 tới 14',{a:'middle',b:1,s:13})+c(247,96,'tuần 3',{a:'middle',s:11.5})+c(300,96,'lâu hơn',{a:'middle',s:11.5})
 +c(14,120,'đỏ: đi ngay',{s:12.5})+c(326,120,'nhìn phân, đi khám',{a:'end',s:12.5})+c(170,142,'vàng: thường gặp, vẫn nên đo',{a:'middle',s:12.5})),
mat:svg(176,c(170,20,'100 bé vàng nặng, mắt thấy mấy bé?',{a:'middle',b:1,s:13.5})
 +o(100,20,20,34,15,function(i){return i<16?'#43a047':'#ffcc80'})+c(170,132,'xanh: 16 bé được nhận ra',{a:'middle',b:1,s:13})+c(170,154,'cam: 84 bé bị sót',{a:'middle',b:1,s:13})),
nang:svg(156,c(170,20,'Đèn và nắng khác nhau chỗ nào?',{a:'middle',b:1,s:13.5})
 +[['Đèn chiếu',['chỉ ánh xanh','biết liều','có người canh'],'#bbdefb'],['Nắng cửa sổ',['kèm tia cực tím','không biết liều','dễ quên đi đo'],'#ffe0b2']].map(function(d,i){var x=10+i*166;return "<rect x='"+x+"' y='32' width='154' height='114' rx='12' fill='"+d[2]+"'/>"+c(x+77,56,d[0],{a:'middle',b:1})+d[1].map(function(v,j){return c(x+77,82+j*24,v,{a:'middle',s:12.5})}).join('')}).join('')),
phan:svg(150,c(170,20,'Phân của bé màu gì?',{a:'middle',b:1,s:14})
 +[['#e0a800','vàng'],['#7c8b2a','xanh'],['#8d5a2b','nâu'],['#efe6cf','kem'],['#f4f1ea','phấn']].map(function(d,i){var x=38+i*66;return "<circle cx='"+x+"' cy='66' r='26' fill='"+d[0]+"' stroke='#8d8d8d'/>"+c(x,110,d[1],{a:'middle',s:12.5})}).join('')
 +"<path d='M12 118 H198' stroke='#2e7d32' stroke-width='4'/><path d='M210 118 H328' stroke='#c62828' stroke-width='4'/>"+c(105,140,'mật vẫn xuống ruột',{a:'middle',b:1,s:12})+c(269,140,'đi khám ngay',{a:'middle',b:1,s:12}))
};
})();
