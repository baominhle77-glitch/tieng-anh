/* Hình tự vẽ cho tlc4105 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_BABAYLAN={
haihon:svg(168,c(170,20,'Hai loại hồn',{a:'middle',b:1,s:14})
 +"<rect x='10' y='32' width='154' height='92' rx='12' fill='#dcedc8'/><path d='M30 112 L56 62 L82 112 Z M70 112 L98 50 L128 112 Z' fill='#7cb342'/><path d='M126 112 Q140 96 156 112' fill='none' stroke='#0288d1' stroke-width='4'/><rect x='176' y='32' width='154' height='92' rx='12' fill='#ffe0b2'/><circle cx='224' cy='66' r='12' fill='#fff'/><path d='M206 110 Q224 74 242 110 Z' fill='#fff'/><path d='M268 78 Q280 62 292 76 Q304 62 316 78' fill='none' stroke='#6d4c41' stroke-width='4'/>"
 +c(87,142,'giữ một nơi',{a:'middle',b:1,s:12.5})+c(87,160,'ruộng, rừng, biển',{a:'middle',s:12})+c(253,142,'đi lại, có tên',{a:'middle',b:1,s:12.5})+c(253,160,'ông bà, thần, chim',{a:'middle',s:12})),
haihontrong:svg(150,c(170,20,'Hồn đi chơi lúc nào?',{a:'middle',b:1,s:14})
 +[['ngủ','mơ, rồi về','#c5cae9'],['thức','lạc, thành bệnh','#ffcdd2']].map(function(d,i){var x=16+i*164;return "<rect x='"+x+"' y='32' width='146' height='70' rx='12' fill='"+d[2]+"'/><circle cx='"+(x+38)+"' cy='58' r='12' fill='#8d6e63'/><path d='M"+(x+18)+" 96 Q"+(x+38)+" 66 "+(x+58)+" 96 Z' fill='#8d6e63'/><path d='M"+(x+58)+" 58 H"+(x+98)+"' stroke='#555' stroke-width='2' stroke-dasharray='5 4'/><circle cx='"+(x+114)+"' cy='56' r='13' fill='#fff' stroke='#90a4ae'/>"+c(x+73,122,'lúc '+d[0],{a:'middle',b:1,s:13})+c(x+73,141,d[1],{a:'middle',s:12})}).join('')),
haibenh:svg(146,c(170,20,'Bệnh nào của ai?',{a:'middle',b:1,s:14})
 +cot(34,'#c8e6c9','#2e7d32','Bệnh thường',['đứt tay, sốt, ho: thuốc và bác sĩ'])
 +cot(90,'#e1bee7','#6a1b9a','Bệnh của hồn',['ngẩn ngơ, sợ, buồn: lễ, và cả bác sĩ'])),
doiten:svg(158,c(170,20,'Việc giữ nguyên, tên thì đổi',{a:'middle',b:1,s:14})
 +[['Trước','người thầy kính trọng','#c8e6c9'],['Bị đô hộ','“thầy của quỷ”','#ffcdd2'],['Nay','thầy lang, di sản','#bbdefb']].map(function(d,i){var y=32+i*36;return "<rect x='12' y='"+y+"' width='316' height='31' rx='8' fill='"+d[2]+"'/>"+c(24,y+20,d[0],{b:1,s:13})+c(140,y+20,d[1],{s:12.5})}).join('')+c(170,153,'việc: chữa bệnh, cúng, đỡ đẻ',{a:'middle',s:12})),
aomoi:svg(150,c(170,20,'Lễ cũ mặc áo mới',{a:'middle',b:1,s:14})
 +[['tượng ông bà','tượng thánh'],['lời khấn cũ','câu Latin'],['lá, nước suối','nước phép']].map(function(d,i){var y=34+i*37;return "<rect x='12' y='"+y+"' width='126' height='30' rx='8' fill='#d7ccc8'/><rect x='202' y='"+y+"' width='126' height='30' rx='8' fill='#fff9c4'/><path d='M146 "+(y+15)+" H190 M182 "+(y+8)+" L192 "+(y+15)+" L182 "+(y+22)+"' fill='none' stroke='#6d4c41' stroke-width='3'/>"+c(75,y+20,d[0],{a:'middle',s:12.5})+c(265,y+20,d[1],{a:'middle',s:12.5})}).join('')),
rung:svg(150,c(170,20,'Truyện ma giấu lời dặn',{a:'middle',b:1,s:14})
 +"<rect x='10' y='32' width='320' height='74' rx='12' fill='#a5d6a7'/><path d='M30 100 L52 44 L74 100 Z M250 100 L276 40 L302 100 Z' fill='#2e7d32'/><circle cx='165' cy='58' r='11' fill='#ffe0b2'/><path d='M144 100 Q165 60 186 100 Z' fill='#fff'/>"
 +c(170,126,'“người đẹp da trắng trong rừng”',{a:'middle',s:12.5})+c(170,144,'nghĩa là: coi chừng người có quyền',{a:'middle',b:1,s:12.5}))
};
})();
