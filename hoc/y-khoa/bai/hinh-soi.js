/* Hình tự vẽ cho yka12 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_SOI={
haigio:svg(158,c(170,20,'Hai bé chưa từng gặp nhau',{a:'middle',b:1,s:14})
 +[['8 giờ','bé bệnh về','#ffcdd2'],['8 đến 10 giờ','vi-rút còn trong phòng','#ffe0b2'],['9 giờ','bé khác vào','#bbdefb']].map(function(d,i){var y=34+i*40;return "<rect x='12' y='"+y+"' width='316' height='33' rx='9' fill='"+d[2]+"'/>"+c(24,y+22,d[0],{b:1,s:13})+c(142,y+22,d[1],{s:13})}).join('')),
lichban:svg(172,c(170,20,'Lịch của sởi',{a:'middle',b:1,s:14})
 +"<rect x='12' y='62' width='130' height='30' fill='#ffe0b2'/><rect x='142' y='62' width='60' height='30' fill='#ef9a9a'/><rect x='202' y='62' width='126' height='30' fill='#f8bbd0'/><path d='M62 46 H262' stroke='#c62828' stroke-width='4'/><path d='M62 40 V52 M262 40 V52' stroke='#c62828' stroke-width='3'/>"
 +c(270,50,'lây',{b:1,s:12.5})+c(77,82,'như cảm',{a:'middle',b:1,s:12.5})+c(172,82,'ban lan',{a:'middle',b:1,s:12.5})+c(265,82,'ban nhạt dần',{a:'middle',b:1,s:12.5})
 +c(12,116,'ban: mặt, sau tai, ngực, rồi tới chân',{s:13})+c(12,138,'lây từ 4 ngày trước ban',{s:13})+c(12,160,'tới 4 ngày sau ban',{s:13})),
nhitw:svg(176,c(170,20,'100 trẻ sởi nằm viện tuyến cuối',{a:'middle',b:1,s:13.5})
 +o(100,20,20,34,15,function(i){return i<68?'#e53935':'#ffcc80'})+c(170,134,'đỏ: 68 bé viêm phế quản phổi',{a:'middle',b:1,s:13})+c(170,156,'canh hơi thở mỗi ngày',{a:'middle',s:12.5})),
soxe:svg(164,c(170,20,'Cuốn sổ ghi mặt mầm bệnh',{a:'middle',b:1,s:14})
 +[['Trước sởi',10,'#66bb6a'],['Sau sởi, bé mất nhiều nhất',3,'#ef6c00']].map(function(d,i){var y=46+i*58,s='';for(var j=0;j<10;j++)s+="<rect x='"+(14+j*31)+"' y='"+(y+8)+"' width='25' height='28' rx='3' fill='"+(j<d[1]?d[2]:'#fff')+"' stroke='#9e9e9e' stroke-dasharray='"+(j<d[1]?'0':'3 3')+"'/>";return c(14,y,d[0],{b:1,s:13})+s}).join('')+c(170,158,'mỗi ô là một phần mười kháng thể',{a:'middle',s:12})),
khoangho:svg(160,c(170,20,'Khoảng hở của em bé',{a:'middle',b:1,s:14})
 +"<path d='M16 40 C70 46 90 92 140 104 L16 104 Z' fill='#f8bbd0'/><path d='M214 104 L232 52 H326 V104 Z' fill='#a5d6a7'/><rect x='140' y='44' width='74' height='60' fill='#fff' stroke='#c62828' stroke-dasharray='5 4'/><path d='M14 104 H328' stroke='#777' stroke-width='2'/>"
 +c(50,92,'của mẹ',{a:'middle',s:12.5,b:1})+c(177,79,'hở',{a:'middle',b:1,s:15})+c(280,84,'vắc-xin',{a:'middle',b:1,s:12.5})+c(16,122,'mới sinh',{s:12})+c(214,122,'9 tháng',{a:'middle',s:12})+c(170,148,'lúc hở, người quanh bé che cho bé',{a:'middle',s:12.5}))
};
})();
