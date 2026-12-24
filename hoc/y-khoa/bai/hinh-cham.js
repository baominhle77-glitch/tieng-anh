/* Hình tự vẽ cho yka20 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_CHAM={
tuong:svg(168,c(170,20,'Bức tường da',{a:'middle',b:1,s:14})
 +[[8,3,'#ffcc80','da khoẻ: vữa đầy'],[178,9,'#ffab91','da chàm: vữa hở']].map(function(d){var x=d[0],r='';
 for(var h=0;h<4;h++)for(var i=0;i<3;i++)r+="<rect x='"+(x+(h%2?14:0)+i*46)+"' y='"+(50+h*21)+"' width='"+(46-d[1])+"' height='"+(21-d[1]/1.6)+"' rx='3' fill='"+d[2]+"' stroke='#a1887f'/>";
 if(d[1]>5)for(var j=0;j<3;j++)r+="<path d='M"+(x+40+j*46)+" 46 l-4 -10 l8 0 z' fill='#c62828'/>"+"<circle cx='"+(x+18+j*46)+"' cy='40' r='4' fill='#42a5f5'/>";
 return r+c(x+74,156,d[3],{a:'middle',b:1})}).join('')),
vong:svg(172,c(170,20,'Vòng ngứa và gãi',{a:'middle',b:1,s:14})
 +[['Da khô, hở',120,30,'#ffe0b2'],['Thứ lạ lọt vào',226,78,'#ffcdd2'],['Ngứa',120,126,'#ffccbc'],['Gãi, da rách',14,78,'#f8bbd0']].map(function(d){return "<rect x='"+d[1]+"' y='"+d[2]+"' width='100' height='34' rx='9' fill='"+d[3]+"'/>"+c(d[1]+50,d[2]+22,d[0],{a:'middle',b:1})}).join('')
 +"<g stroke='#6d4c41' stroke-width='2' fill='none'><path d='M224 48 q36 4 44 26 l-5 -5 m5 5 l3 -7'/><path d='M270 116 q-8 24 -44 28 l6 -5 m-6 5 l7 3'/><path d='M116 144 q-40 -2 -50 -26 l0 7 m0 -7 l7 4'/><path d='M66 74 q8 -24 48 -27 l-6 -4 m6 4 l-6 5'/></g>"),
cho:svg(150,c(170,20,'Chỗ hay mọc theo tuổi',{a:'middle',b:1,s:14})
 +[['Dưới 2 tuổi','mặt, da đầu, tay, chân','#fff3e0'],['Trẻ lớn hơn','khuỷu tay, sau gối, cổ','#e3f2fd'],['Người lớn','có khi chỉ bàn tay, mí mắt','#f3e5f5']].map(function(d,i){var y=32+i*38;return "<rect x='8' y='"+y+"' width='324' height='32' rx='8' fill='"+d[2]+"'/>"+c(18,y+21,d[0],{b:1})+c(130,y+21,d[1],{b:1})}).join('')),
viet:svg(140,c(170,20,'160 trẻ ở Bệnh viện Da liễu Trung ương',{a:'middle',b:1,s:14})
 +[['có kháng thể',119,'#ffb74d'],['với thức ăn',88,'#aed581'],['với mạt bụi',64,'#90caf9']].map(function(d,i){var y=34+i*34;return c(8,y+17,d[0],{b:1})+"<rect x='108' y='"+y+"' width='"+(d[1]*1.4)+"' height='24' rx='5' fill='"+d[2]+"'/>"+c(114+d[1]*1.4,y+17,d[1]+' em',{b:1})}).join('')),
xot:svg(166,c(170,20,'Số trẻ thấy xót trong 100 trẻ',{a:'middle',b:1,s:14})
 +[['mỡ',9,'#81c784'],['kem',17,'#ffe082'],['gel',19,'#ffcc80'],['sữa dưỡng',20,'#ffab91']].map(function(d,i){var y=32+i*32;return c(8,y+17,d[0],{b:1})+"<rect x='96' y='"+y+"' width='"+(d[1]*10)+"' height='23' rx='5' fill='"+d[2]+"'/>"+c(102+d[1]*10,y+17,d[1],{b:1})}).join('')),
mong:svg(130,c(170,20,'Dùng corticoid: chỗ an toàn, chỗ hại',{a:'middle',b:1,s:14})
 +[['Đúng loại, theo đợt, có hẹn khám','#c8e6c9','✓'],['Loại mạnh bôi mặt kéo dài','#ffcdd2','✗'],['Lọ không rõ thành phần','#ffcdd2','✗']].map(function(d,i){var y=32+i*32;return "<rect x='8' y='"+y+"' width='324' height='26' rx='7' fill='"+d[1]+"'/>"+c(24,y+18,d[2],{a:'middle',b:1,s:15})+c(44,y+18,d[0],{b:1})}).join('')),
lo:svg(142,c(170,20,'24 lọ kem thảo mộc đem đi thử',{a:'middle',b:1,s:14})
 +Array.apply(null,{length:24}).map(function(_,i){var x=20+(i%12)*26,y=36+Math.floor(i/12)*36;return "<rect x='"+x+"' y='"+(y+5)+"' width='18' height='21' rx='4' fill='"+(i<20?'#e53935':'#66bb6a')+"'/>"+"<rect x='"+(x+3)+"' y='"+y+"' width='12' height='5' fill='#8d6e63'/>"}).join('')
 +c(20,128,'20 lọ có corticoid',{b:1,f:'#c62828'})+c(200,128,'4 lọ không thấy',{b:1,f:'#2e7d32'})),
kieng:svg(124,c(170,20,'Số người đỡ rõ trong 100 người',{a:'middle',b:1,s:14})
 +[['kiêng ăn',50,'#ffcc80'],['ăn bình thường',41,'#a5d6a7']].map(function(d,i){var y=34+i*34;return c(8,y+18,d[0],{b:1})+"<rect x='118' y='"+y+"' width='"+(d[1]*3.4)+"' height='25' rx='5' fill='"+d[2]+"'/>"+c(124+d[1]*3.4,y+18,d[1],{b:1})}).join('')+c(170,116,'chênh nhau 9 người',{a:'middle',b:1})),
lac:svg(130,c(170,20,'Dị ứng lạc lúc 5 tuổi, trên 100 trẻ',{a:'middle',b:1,s:14})
 +[['tránh lạc',13.7,'13,7','#ef9a9a'],['ăn lạc sớm',1.9,'1,9','#a5d6a7']].map(function(d,i){var y=36+i*36;return c(8,y+18,d[0],{b:1})+"<rect x='100' y='"+y+"' width='"+(d[1]*13)+"' height='25' rx='5' fill='"+d[3]+"'/>"+c(106+d[1]*13,y+18,d[2],{b:1})}).join('')+c(170,122,'trẻ nguy cơ cao, thử da trước khi ăn',{a:'middle',s:12}))
};
})();
