/* Hình tự vẽ cho yka13 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_LONGRUOT={
ong:svg(166,c(170,20,'Ruột chui vào ruột',{a:'middle',b:1,s:14})
 +"<rect x='110' y='44' width='216' height='56' rx='12' fill='#ffccbc' stroke='#d84315' stroke-width='2'/><rect x='14' y='57' width='206' height='30' rx='9' fill='#ff8a65' stroke='#d84315' stroke-width='2'/><path d='M226 72 H296 M284 64 L298 72 L284 80' stroke='#5d4037' stroke-width='3' fill='none'/>"
 +c(60,77,'khúc trong',{a:'middle',b:1,s:12.5})+c(256,58,'khúc ngoài',{a:'middle',b:1,s:12.5})+c(170,126,'càng co bóp, càng bị kéo sâu',{a:'middle',s:13})+c(170,148,'mạch máu bị kẹp ở giữa',{a:'middle',s:13})),
song:svg(166,c(170,20,'Đau như sóng',{a:'middle',b:1,s:14})
 +"<path d='M14 112 C30 112 34 62 52 62 C70 62 74 112 88 112 H140 C156 112 160 50 180 50 C200 50 204 112 218 112 H262 C278 112 284 38 304 38 C318 38 322 60 328 80' fill='none' stroke='#c62828' stroke-width='4'/><path d='M14 116 H328' stroke='#777' stroke-width='2'/>"
 +c(114,104,'chơi',{a:'middle',b:1,s:13})+c(240,104,'chơi',{a:'middle',b:1,s:13})+c(170,138,'cơn sau thường mạnh hơn cơn trước',{a:'middle',s:13})+c(170,158,'chỗ kẹt vẫn còn trong lúc bé chơi',{a:'middle',s:13})),
boba:svg(156,c(170,20,'Đủ cả đau, nôn, phân máu?',{a:'middle',b:1,s:14})
 +o(20,10,28,36,28,function(i){return i<5?'#e53935':'#cfd8dc'})+c(170,116,'đỏ: có đủ ba, chưa tới một phần tư',{a:'middle',b:1,s:13})+c(170,140,'đừng đợi đủ ba',{a:'middle',s:13})),
bomhoi:svg(162,c(170,20,'Bơm hơi tháo lồng',{a:'middle',b:1,s:14})
 +[['1','Truyền dịch cho bé khoẻ lại','#bbdefb'],['2','Bơm hơi, ruột lùi ra','#c8e6c9'],['3','Theo dõi, ăn lại, về nhà','#fff9c4']].map(function(d,i){var y=34+i*41;return "<rect x='12' y='"+y+"' width='316' height='34' rx='9' fill='"+d[2]+"'/><circle cx='34' cy='"+(y+17)+"' r='12' fill='#fff'/>"+c(34,y+22,d[0],{a:'middle',b:1,s:14})+c(58,y+22,d[1],{s:13.5})}).join('')),
bonnuoc:svg(190,c(170,20,'Trong 100 bé, mấy bé phải mổ',{a:'middle',b:1,s:14})
 +[['Bangladesh',100,'#e53935'],['Pakistan',88,'#ef6c00'],['Nepal',61,'#ffa726'],['Việt Nam',1,'#43a047']].map(function(d,i){var y=36+i*38;return c(12,y+18,d[0],{b:1,s:13})+"<rect x='104' y='"+y+"' width='"+Math.max(3,d[1]*1.9)+"' height='26' rx='4' fill='"+d[2]+"'/>"+c(112+Math.max(3,d[1]*1.9),y+18,String(d[1]),{b:1,s:13})}).join(''))
};
})();
