/* Hình tự vẽ cho yka19 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_DIUNG={
coi:svg(130,"<circle cx='60' cy='66' r='26' fill='#90caf9'/><circle cx='52' cy='60' r='3'/><circle cx='68' cy='60' r='3'/><path d='M50 76 h20' stroke='#333' stroke-width='2'/><rect x='36' y='34' width='48' height='10' rx='4' fill='#1565c0'/><ellipse cx='170' cy='70' rx='18' ry='24' fill='#fff8e1' stroke='#bcaaa4'/><path d='M92 66 H144' stroke='#e53935' stroke-width='3' stroke-dasharray='6 4'/><path d='M236 40 l20 30 h-40 Z' fill='#ef5350'/>"
 +c(170,18,'Bảo vệ bắt nhầm khách',{a:'middle',b:1,s:14})+c(60,112,'miễn dịch',{a:'middle',b:1,s:13})+c(170,112,'quả trứng',{a:'middle',b:1,s:13})+c(262,62,'còi: ngứa,',{s:12.5})+c(262,78,'sưng, nôn',{s:12.5})),
mon:svg(130,c(170,18,'Món hay gây dị ứng',{a:'middle',b:1,s:14})
 +['trứng','sữa bò','lạc','đậu nành','lúa mì','hạt cây','tôm cua','cá'].map(function(d,i){var x=6+(i%4)*83,y=28+Math.floor(i/4)*46;return "<rect x='"+x+"' y='"+y+"' width='78' height='38' rx='9' fill='"+(i==6?'#ffab91':'#fff3e0')+"'/>"+c(x+39,y+24,d,{a:'middle',b:1,s:13})}).join('')+c(170,126,'ở người lớn Việt Nam: hải sản đứng đầu',{a:'middle',s:12.5})),
gio:svg(110,c(170,18,'Ăn xong bao lâu thì hiện?',{a:'middle',b:1,s:14})
 +"<rect x='10' y='40' width='150' height='26' rx='6' fill='#ef9a9a'/><rect x='166' y='40' width='164' height='26' rx='6' fill='#ffe0b2'/>"
 +c(85,58,'vài phút tới 2 giờ',{a:'middle',b:1,s:13})+c(248,58,'tới 3 ngày',{a:'middle',b:1,s:13})+c(85,86,'phần lớn',{a:'middle',s:13})+c(248,86,'kiểu chậm, như sữa bò',{a:'middle',s:12.5})),
muc:svg(140,c(170,18,'Nhìn vào đâu sau bữa ăn',{a:'middle',b:1,s:14})
 +[['vài nốt đỏ, vẫn chơi','ngừng món, khám','#fff9c4'],['mề đay lan, nôn','khám ngay hôm nay','#ffcc80'],['khó thở, lả, tím','gọi 115','#ef5350']].map(function(d,i){var y=28+i*37;return "<rect x='6' y='"+y+"' width='328' height='31' rx='8' fill='"+d[2]+"'/>"+c(16,y+21,d[0],{b:1,s:13})+c(326,y+21,d[1],{a:'end',b:1,s:13})}).join('')),
truoc:svg(120,c(170,18,'Trước khi tới viện, trên 100 phản ứng',{a:'middle',b:1,s:14})
 +[['adrenaline',38,'#81c784'],['kháng histamine',44,'#ffcc80']].map(function(d,i){var y=34+i*40;return c(8,y+19,d[0],{b:1,s:13})+"<rect x='124' y='"+y+"' width='"+(d[1]*3.8)+"' height='28' rx='5' fill='"+d[2]+"'/>"+c(130+d[1]*3.8,y+19,String(d[1]),{b:1,s:14})}).join('')),
lac:svg(140,c(170,18,'Dị ứng lạc lúc 5 tuổi, trên 100 bé',{a:'middle',b:1,s:14})
 +[['kiêng',14,20],['ăn đều',2,190]].map(function(d){var s='';for(var i=0;i<100;i++){s+="<circle cx='"+(d[2]+(i%20)*6.6)+"' cy='"+(36+Math.floor(i/20)*13)+"' r='2.9' fill='"+(i<d[1]?'#e53935':'#cfd8dc')+"'/>"}return s+c(d[2]+62,122,d[0]+': '+d[1],{a:'middle',b:1,s:14})}).join('')),
lich:svg(110,c(170,18,'Mỗi lần một món',{a:'middle',b:1,s:14})
 +[['sáng','nếm một chút'],['2 giờ','ở cạnh con'],['cả tuần','ăn đều món đó'],['tuần sau','món khác']].map(function(d,i){var x=6+i*83;return "<rect x='"+x+"' y='32' width='78' height='60' rx='9' fill='#e8f5e9'/>"+c(x+39,54,d[0],{a:'middle',b:1,s:13})+c(x+39,76,d[1],{a:'middle',s:11.5})}).join(''))
};
})();
