/* Hình tự vẽ cho ykc11 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_IBS={
chuong:svg(176,c(170,20,'Cùng một chút khói',{a:'middle',b:1,s:14})
 +[['Chuông thường','im','#c8e6c9'],['Chuông quá nhạy','hú lên','#ffcdd2']].map(function(d,i){var x=12+i*162;return "<rect x='"+x+"' y='34' width='154' height='92' rx='12' fill='"+d[2]+"'/><path d='M"+(x+53)+" 96 Q"+(x+57)+" 60 "+(x+77)+" 58 Q"+(x+97)+" 60 "+(x+101)+" 96 Z' fill='#fdd835' stroke='#8d6e63' stroke-width='2'/><circle cx='"+(x+77)+"' cy='101' r='5' fill='#8d6e63'/>"+(i?"<path d='M"+(x+36)+" 62 Q"+(x+26)+" 78 "+(x+36)+" 94 M"+(x+118)+" 62 Q"+(x+128)+" 78 "+(x+118)+" 94' fill='none' stroke='#c62828' stroke-width='4'/>":'')+c(x+77,50,d[0],{a:'middle',b:1,s:13})+c(x+77,120,d[1],{a:'middle',b:1,s:13})}).join('')
 +c(170,148,'hơi và phân bình thường là chút khói',{a:'middle',s:13})+c(170,168,'tiếng hú là thật, đám cháy thì không',{a:'middle',s:13})),
haichieu:svg(150,c(170,20,'Đường dây hai chiều',{a:'middle',b:1,s:14})
 +"<rect x='12' y='44' width='92' height='58' rx='28' fill='#e1bee7'/><rect x='236' y='44' width='92' height='58' rx='28' fill='#ffccbc'/><path d='M108 60 H228 M218 53 L230 60 L218 67' fill='none' stroke='#6a1b9a' stroke-width='3'/><path d='M232 88 H112 M122 81 L110 88 L122 95' fill='none' stroke='#d84315' stroke-width='3'/>"
 +c(58,78,'Não',{a:'middle',b:1,s:15})+c(282,78,'Ruột',{a:'middle',b:1,s:15})+c(170,52,'lo làm ruột co',{a:'middle',s:12.5})+c(170,108,'đau làm người lo',{a:'middle',s:12.5})+c(170,138,'chỉnh đầu nào cũng có ích',{a:'middle',s:13})),
fodmap:svg(176,c(170,20,'Ba nấc ăn thử',{a:'middle',b:1,s:14})
 +[['1','Bớt vài tuần','#ffe0b2'],['2','Ăn lại từng nhóm','#bbdefb'],['3','Chỉ bỏ món gây cơn','#c8e6c9']].map(function(d,i){var y=34+i*42,x=12+i*22;return "<rect x='"+x+"' y='"+y+"' width='"+(316-i*22)+"' height='35' rx='9' fill='"+d[2]+"'/>"+c(x+18,y+23,d[0],{b:1,s:15})+c(x+44,y+23,d[1],{b:1,s:13.5})}).join('')+c(170,172,'đừng dừng ở nấc 1',{a:'middle',s:13})),
gia:svg(166,c(170,20,'Điểm bớt khổ sau 6 tuần',{a:'middle',b:1,s:14})
 +[['Không uống viên',52,'#b0bec5'],['Viên giả, nói thật',91,'#7e57c2'],['Viên giả, không cho biết',100,'#42a5f5']].map(function(d,i){var y=36+i*42;return c(12,y+10,d[0],{b:1,s:13})+"<rect x='12' y='"+(y+15)+"' width='"+(d[1]*2.6)+"' height='18' rx='4' fill='"+d[2]+"'/>"+c(20+d[1]*2.6,y+29,String(d[1]),{b:1,s:13})}).join(''))
};
})();
