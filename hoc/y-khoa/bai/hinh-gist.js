/* Hình tự vẽ cho ykb21 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_GIST={
tuong:svg(180,c(170,20,'Lớp lót lành, u nằm trong thành',{a:'middle',b:1,s:14})
 +"<path d='M10 70 H110 q60 -52 120 0 H330 V84 H230 q-60 -50 -120 0 H10 z' fill='#f8bbd0' stroke='#c2185b'/><path d='M10 84 H110 q60 -50 120 0 H330 V140 H10 z' fill='#ffe0b2' stroke='#ef6c00'/><ellipse cx='170' cy='96' rx='44' ry='28' fill='#9575cd' stroke='#4527a0'/>"
 +c(170,101,'GIST',{a:'middle',b:1,s:13,f:'#fff'})+c(14,60,'lớp lót',{s:12})+c(14,128,'lớp cơ',{s:12})+c(170,164,'nhìn từ trong dạ dày chỉ thấy một gò trơn',{a:'middle',s:12})),
congtac:svg(180,c(170,20,'Ba trạng thái của công tắc',{a:'middle',b:1,s:14})
 +[['Lành','bật khi được gọi','#66bb6a',0],['Hỏng','tự bật mãi','#e57373',1],['Có thuốc','bị chèn, im','#64b5f6',2]].map(function(d,i){var x=58+i*112;return "<rect x='"+(x-34)+"' y='42' width='68' height='78' rx='12' fill='#fafafa' stroke='"+d[2]+"' stroke-width='3'/><circle cx='"+x+"' cy='80' r='17' fill='"+d[2]+"'/>"+(d[3]==1?"<path d='M"+(x-27)+" 62 l-9 -7 M"+(x+27)+" 62 l9 -7 M"+(x-28)+" 80 h-10 M"+(x+28)+" 80 h10' stroke='#c62828' stroke-width='3'/>":'')+(d[3]==2?"<rect x='"+(x-24)+"' y='74' width='48' height='12' rx='4' fill='#0d47a1'/>":'')+c(x,140,d[0],{a:'middle',b:1})+c(x,160,d[1],{a:'middle',s:11.5})}).join('')),
tihon:svg(178,c(170,20,'100 dạ dày được xắt lát tìm kỹ',{a:'middle',b:1,s:14})
 +o(100,20,30,36,14,function(i){return i<35?'#9575cd':'#eceff1'})+c(170,132,'35 cái có u li ti không ai biết',{a:'middle',b:1})+c(170,154,'gần như mọi mầm này nằm yên',{a:'middle',s:12.5})),
bondieu:svg(196,c(170,20,'Bốn điều quyết định độ dữ',{a:'middle',b:1,s:14})
 +[['Cỡ u','đã đi bao xa'],['Phân bào','đang chạy nhanh cỡ nào'],['Chỗ mọc','dạ dày hiền hơn ruột'],['Có vỡ không','bao thóc rách']].map(function(d,i){var x=6+(i%2)*168,y=36+Math.floor(i/2)*78;return "<rect x='"+x+"' y='"+y+"' width='160' height='68' rx='10' fill='#ede7f6' stroke='#5e35b1'/>"+c(x+80,y+28,d[0],{a:'middle',b:1,s:13.5})+c(x+80,y+50,d[1],{a:'middle',s:12})}).join('')),
cot:svg(190,c(170,20,'Bị lan xa, tính trên 100 người',{a:'middle',b:1,s:14})
 +[['Dưới 10 cm, chia ít',3,'#66bb6a','2 đến 3'],['Trên 10 cm, chia ít',11,'#ffb74d','11'],['Dưới 5 cm, chia nhiều',15,'#ffb74d','15'],['Trên 10 cm, chia nhiều',86,'#e57373','86']].map(function(d,i){var y=38+i*37;return c(8,y+16,d[0],{s:11.5})+"<rect x='146' y='"+y+"' width='"+(d[1]*1.7)+"' height='23' rx='4' fill='"+d[2]+"'/>"+c(152+d[1]*1.7,y+16,d[3],{s:12.5,b:1})}).join('')),
bacot:svg(178,c(170,20,'Còn sống sau 10 năm, trên 100 người',{a:'middle',b:1,s:13.5})
 +c(86,42,'Uống 1 năm: 65',{a:'middle',b:1,s:12.5})+c(254,42,'Uống 3 năm: 79',{a:'middle',b:1,s:12.5})+o(100,10,16,52,14,function(i){return i<65?'#66bb6a':'#e0e0e0'})+o(100,10,184,52,14,function(i){return i<79?'#66bb6a':'#e0e0e0'})),
ngung:svg(150,c(170,20,'U lớn lại sau bao nhiêu tháng?',{a:'middle',b:1,s:14})
 +c(10,54,'Ngừng thuốc',{s:12.5})+"<rect x='104' y='38' width='21' height='24' rx='4' fill='#e57373'/>"+c(132,55,'7 tháng',{b:1,s:12.5})+c(10,94,'Uống tiếp',{s:12.5})+"<rect x='104' y='78' width='172' height='24' rx='4' fill='#66bb6a'/>"+c(282,95,'67',{b:1,s:12.5})+c(170,132,'người có u đã lan, đã uống 3 năm và đang ổn',{a:'middle',s:12})),
phieu:svg(190,"<rect x='30' y='10' width='280' height='170' rx='8' fill='#f3e5f5' stroke='#8e24aa'/>"+c(170,34,'Năm dòng cần điền',{a:'middle',b:1,s:14})
 +[['Cỡ u','… cm'],['Phân bào','ít hay nhiều'],['Chỗ mọc','dạ dày, ruột'],['Vỡ, bờ cắt','có hay không'],['Gen','KIT, PDGFRA, chưa làm']].map(function(d,i){var y=60+i*25;return c(48,y,d[0]+':',{b:1,s:12.5})+c(130,y,d[1],{s:12.5})+"<path d='M46 "+(y+7)+" H294' stroke='#d1c4e9'/>"}).join(''))
};
})();
