/* Hình tự vẽ cho ykc19 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_XOGAN={
hai:svg(166,c(170,20,'Sẹo gan lấy đi hai thứ',{a:'middle',b:1,s:14})
 +"<rect x='110' y='34' width='120' height='34' rx='10' fill='#bcaaa4'/><path d='M150 68 L88 90 M190 68 L252 90' stroke='#6d4c41' stroke-width='3'/><rect x='8' y='90' width='156' height='66' rx='10' fill='#e3f2fd'/><rect x='176' y='90' width='156' height='66' rx='10' fill='#fff3e0'/>"
 +c(170,56,'Gan đầy sẹo',{a:'middle',b:1,s:13})+c(86,109,'Mất đường cho máu',{a:'middle',b:1,s:12})+c(86,127,'bụng nước, mạch phồng',{a:'middle',s:12})+c(86,145,'máu lọc không kịp',{a:'middle',s:12})+c(254,109,'Mất kho qua đêm',{a:'middle',b:1,s:12})+c(254,127,'cơ thể phá thịt',{a:'middle',s:12})+c(254,145,'tay chân teo',{a:'middle',s:12})),
nuoc:svg(160,c(170,20,'Vì sao nước đọng trong bụng',{a:'middle',b:1,s:14})
 +[['1','Gan cứng, máu dồn, nước rỉ ra','#e3f2fd'],['2','Ít albumin, mạch không giữ nổi nước','#e1f5fe'],['3','Thận giữ thêm muối và nước','#b3e5fc']].map((d,i)=>"<rect x='8' y='"+(32+i*40)+"' width='324' height='34' rx='9' fill='"+d[2]+"'/>"+c(26,54+i*40,d[0],{b:1,s:15,a:'middle'})+c(48,54+i*40,d[1],{s:13})).join('')),
beta:svg(146,c(170,20,'Mất bù hoặc chết, tính trên 100 người',{a:'middle',b:1,s:13})
 +"<rect x='110' y='38' width='162' height='28' rx='5' fill='#ef9a9a'/><rect x='110' y='78' width='96' height='28' rx='5' fill='#a5d6a7'/>"
 +c(102,57,'Giả dược',{a:'end',s:12})+c(280,57,'27',{b:1,s:14})+c(102,97,'Chẹn beta',{a:'end',s:12})+c(214,97,'16',{b:1,s:14})+c(170,132,'Người còn bù, áp lực mạch cửa đã cao',{a:'middle',s:12})),
dem:svg(170,c(170,20,'Kho đường qua một đêm',{a:'middle',b:1,s:14})
 +"<path d='M40 44 L300 118' stroke='#43a047' stroke-width='4' fill='none'/><path d='M40 84 L150 130 H300' stroke='#e53935' stroke-width='4' fill='none'/><path d='M40 36 V134 H312' stroke='#555' stroke-width='1.5' fill='none'/><rect x='150' y='136' width='150' height='6' fill='#ffab91'/>"
 +c(40,154,'18 giờ',{a:'middle',s:11})+c(150,154,'nửa đêm',{a:'middle',s:11})+c(300,154,'7 giờ',{a:'middle',s:11})+c(196,74,'gan khoẻ',{s:12,b:1})+c(56,120,'gan xơ',{s:12,b:1})+c(226,126,'phá thịt ra dùng',{a:'middle',s:11})+c(170,168,'Hình minh hoạ, không phải số đo',{a:'middle',s:11})),
do:svg(140,c(170,20,'Bốn số nói thật hơn cái cân',{a:'middle',b:1,s:14})
 +[['Vòng bụng','nước'],['Vòng tay','thịt'],['5 lần đứng ngồi','sức'],['Chữ viết','não']].map((d,i)=>"<rect x='"+(8+(i%2)*164)+"' y='"+(32+Math.floor(i/2)*52)+"' width='158' height='44' rx='9' fill='"+['#e1f5fe','#ffe0b2','#c8e6c9','#e1bee7'][i]+"'/>"+c(87+(i%2)*164,51+Math.floor(i/2)*52,d[0],{a:'middle',b:1,s:12})+c(87+(i%2)*164,68+Math.floor(i/2)*52,'cho biết về '+d[1],{a:'middle',s:12})).join(''))
};
})();
