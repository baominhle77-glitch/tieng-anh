/* Hình tự vẽ cho tlc4120 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_SANTAL={
dao:svg(158,c(170,20,'100 người Santal ở năm bang, sổ năm 2011',{a:'middle',b:1,s:12})
 +[['Hindu',63,'#ffb74d'],['Sarna',23,'#a1887f'],['Sari Dharam',7,'#81c784'],['Theo Chúa',5,'#90caf9']].map((d,i)=>c(8,50+i*28,d[0],{s:12})+"<rect x='96' y='"+(35+i*28)+"' width='"+(d[1]*3.1)+"' height='20' rx='5' fill='"+d[2]+"'/>"+c(102+d[1]*3.1,50+i*28,''+d[1],{b:1,s:12})).join('')),
ngong:svg(170,c(170,20,'Con giun làm ra đất',{a:'middle',b:1,s:14})
 +"<rect x='0' y='118' width='340' height='50' fill='#90caf9'/><ellipse cx='170' cy='112' rx='92' ry='26' fill='#66bb6a'/><circle cx='272' cy='112' r='13' fill='#81c784'/><circle cx='276' cy='109' r='2' fill='#333'/><path d='M96 92 Q170 60 244 92 Z' fill='#8d6e63'/>"
 +"<path d='M60 150 Q80 120 74 96 Q72 80 96 84' stroke='#d81b60' stroke-width='7' fill='none' stroke-linecap='round'/><ellipse cx='158' cy='68' rx='8' ry='11' fill='#fffde7' stroke='#bdbdbd'/><ellipse cx='180' cy='68' rx='8' ry='11' fill='#fffde7' stroke='#bdbdbd'/>"
 +c(214,64,'hai trứng ngỗng',{s:11})+c(30,164,'giun nhả đất',{s:11})+c(170,118,'lưng rùa',{a:'middle',s:11})),
rung:svg(160,c(170,20,'Rừng thiêng: năm cây, năm hòn đá',{a:'middle',b:1,s:13})
 +[[50,'Bà chúa rừng'],[126,'Moreko'],[202,'Marang Buru']].map(d=>"<rect x='"+(d[0]-4)+"' y='66' width='8' height='40' fill='#8d6e63'/><circle cx='"+d[0]+"' cy='54' r='22' fill='#66bb6a'/><ellipse cx='"+d[0]+"' cy='110' rx='12' ry='6' fill='#90a4ae'/>"+c(d[0],130,d[1],{a:'middle',s:11})).join('')
 +"<rect x='268' y='60' width='7' height='30' fill='#8d6e63'/><circle cx='271' cy='48' r='17' fill='#81c784'/><ellipse cx='271' cy='93' rx='9' ry='5' fill='#90a4ae'/><rect x='306' y='92' width='7' height='28' fill='#6d4c41'/><circle cx='309' cy='80' r='17' fill='#fdd835'/><ellipse cx='309' cy='123' rx='9' ry='5' fill='#90a4ae'/>"
 +c(170,151,'Xanh: cây sal. Vàng: cây mahua. Ba cây sal thẳng hàng.',{a:'middle',s:11})),
trung:svg(150,c(170,20,'Quả trứng chọn con bò may mắn',{a:'middle',b:1,s:13})
 +"<circle cx='230' cy='96' r='38' fill='none' stroke='#8d6e63' stroke-width='3' stroke-dasharray='6 5'/><ellipse cx='230' cy='100' rx='9' ry='12' fill='#fffde7' stroke='#9e9e9e'/>"
 +"<rect x='60' y='62' width='78' height='38' rx='14' fill='#a1887f'/><circle cx='150' cy='66' r='16' fill='#8d6e63'/><path d='M142 52 Q138 40 146 36 M156 52 Q164 42 158 36' stroke='#fdd835' stroke-width='4' fill='none'/><path d='M74 98 V126 M92 98 V126 M112 98 V126 M128 98 V126' stroke='#6d4c41' stroke-width='6'/>"
 +c(100,144,'rửa chân, xoa dầu sừng',{a:'middle',s:11})+c(270,144,'giẫm hoặc ngửi',{a:'middle',s:11})),
noi:svg(160,c(170,20,'Nồi xương có lỗ thở',{a:'middle',b:1,s:14})
 +"<path d='M118 72 Q92 100 112 134 Q170 154 228 134 Q248 100 222 72 Z' fill='#bf7b52'/><rect x='112' y='60' width='116' height='14' rx='6' fill='#8d5a3a'/><circle cx='170' cy='66' r='5' fill='#212121'/><path d='M170 66 Q172 46 182 32' stroke='#7cb342' stroke-width='4' fill='none'/>"
 +"<rect x='140' y='100' width='20' height='8' rx='4' fill='#fff8e1'/><rect x='166' y='110' width='22' height='8' rx='4' fill='#fff8e1'/><ellipse cx='196' cy='100' rx='9' ry='6' fill='#fff8e1'/>"
 +c(190,44,'ngọn cỏ cho hồn ra vào',{s:11})+c(8,92,'ba mẩu xương',{s:11})+c(8,108,'rửa nghệ, sữa',{s:11})),
la:svg(150,c(170,20,'Bói lá: chia ô rồi chà dầu',{a:'middle',b:1,s:13})
 +"<path d='M20 84 Q90 30 160 84 Q90 138 20 84 Z' fill='#81c784'/><path d='M20 84 H160 M90 46 V122' stroke='#33691e' stroke-width='2'/>"+c(66,76,'bệnh',{a:'middle',s:11})+c(114,76,'bonga',{a:'middle',s:11})+c(66,102,'nhà',{a:'middle',s:11})+c(114,102,'phù thuỷ',{a:'middle',s:11})
 +"<circle cx='132' cy='92' r='7' fill='#5d4037' opacity='.6'/>"+c(180,62,'Vết bẩn đọng ở đâu',{s:12})+c(180,80,'tuỳ tay chà, tuỳ gân lá.',{s:12})+c(180,104,'Hỏi tới khi đủ ba thầy',{s:12})+c(180,122,'thì luôn sẽ đủ.',{b:1,s:12}))
};
})();
