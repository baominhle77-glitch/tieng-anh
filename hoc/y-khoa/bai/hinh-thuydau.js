/* Hình tự vẽ cho yka15 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_THUYDAU={
bachang:svg(150,c(170,20,'Ba chặng của một nốt',{a:'middle',b:1,s:14})
 +"<circle cx='58' cy='66' r='14' fill='#ef5350'/><circle cx='170' cy='66' r='24' fill='#ef9a9a'/><circle cx='170' cy='64' r='17' fill='#e1f5fe' stroke='#4fc3f7' stroke-width='2'/><circle cx='282' cy='66' r='20' fill='#ffccbc'/><path d='M268 62 L278 52 L294 56 L298 70 L286 80 L270 76 Z' fill='#6d4c41'/><path d='M84 66 H136 M204 66 H252' stroke='#777' stroke-width='3'/>"
 +c(58,112,'1. Chấm đỏ',{a:'middle',b:1,s:13})+c(170,112,'2. Bọng nước',{a:'middle',b:1,s:13})+c(282,112,'3. Vảy khô',{a:'middle',b:1,s:13})+c(170,138,'cả ba có mặt trên người cùng lúc',{a:'middle',s:12.5})),
lichlay:svg(150,c(170,20,'Những ngày bé lây cho người khác',{a:'middle',b:1,s:14})
 +"<rect x='20' y='50' width='86' height='34' fill='#ffcc80'/><rect x='106' y='50' width='160' height='34' fill='#ef5350'/><rect x='266' y='50' width='56' height='34' fill='#a5d6a7'/>"
 +c(63,72,'2 ngày',{a:'middle',b:1,s:13})+c(186,72,'chừng 5 ngày',{a:'middle',b:1,s:13,f:'#fff'})+c(294,72,'hết',{a:'middle',b:1,s:13})
 +c(63,104,'chưa ai biết',{a:'middle',s:12.5})+c(186,104,'còn bọng nước',{a:'middle',s:12.5})+c(292,104,'đủ vảy',{a:'middle',s:12.5})+c(106,134,'↑ nốt đầu tiên',{a:'middle',b:1,s:12.5})),
canhcua:svg(160,c(170,20,'Nốt gãi rách là một cánh cửa mở',{a:'middle',b:1,s:14})
 +"<rect x='10' y='76' width='130' height='22' fill='#ffcc80'/><rect x='186' y='76' width='144' height='22' fill='#ffcc80'/><rect x='10' y='98' width='320' height='32' fill='#ffab91'/><ellipse cx='163' cy='112' rx='70' ry='16' fill='#e53935' opacity='.75'/>"
 +[[150,46],[168,58],[182,42],[158,84],[172,96]].map(function(p){return "<circle cx='"+p[0]+"' cy='"+p[1]+"' r='6' fill='#7b1fa2'/>"}).join('')
 +c(200,50,'vi khuẩn',{s:12.5,b:1})+c(16,92,'da lành',{s:12.5})+c(170,150,'đỏ lan, nóng, đau: đi khám ngay',{a:'middle',b:1,s:12.5})),
bienchung:svg(180,c(170,20,'Trong 100 người nằm viện vì thuỷ đậu',{a:'middle',b:1,s:13.5})
 +[['Có biến chứng',46,'#90a4ae'],['Nhiễm khuẩn da',35,'#ef5350'],['Viêm phổi',13,'#42a5f5'],['Nhiễm khuẩn máu',8,'#7b1fa2']].map(function(d,i){var y=34+i*32;return c(8,y+17,d[0],{s:12.5})+"<rect x='122' y='"+y+"' width='"+(d[1]*3.8)+"' height='24' rx='4' fill='"+d[2]+"'/>"+c(128+d[1]*3.8,y+17,String(d[1]),{b:1,s:13})}).join('')
 +c(170,174,'329 người, TP.HCM. Một người có thể bị vài thứ.',{a:'middle',s:12})),
haimui:svg(160,c(170,20,'Trong 1.000 trẻ, mỗi năm có mấy trẻ mắc?',{a:'middle',b:1,s:13.5})
 +[['Chưa tiêm',20.79,'khoảng 21','#ef5350'],['Một mũi',2.28,'hơn 2','#ffa726'],['Hai mũi',0.34,'chưa tới 1','#66bb6a']].map(function(d,i){var y=36+i*36;return c(8,y+18,d[0],{s:13})+"<rect x='84' y='"+y+"' width='"+Math.max(3,d[1]*8)+"' height='26' rx='4' fill='"+d[3]+"'/>"+c(92+Math.max(3,d[1]*8),y+18,d[2],{b:1,s:13})}).join('')
 +c(170,154,'theo dõi 551.980 trẻ ở Bắc Kinh',{a:'middle',s:12}))
};
})();
