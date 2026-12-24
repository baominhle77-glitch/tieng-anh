/* Hình tự vẽ cho ykb29 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_BATHUCAN={
cuc:svg(180,c(170,20,'Cửa ra hẹp giữ sợi dài ở lại',{a:'middle',b:1,s:14})
 +"<path d='M96 40 C60 60 56 128 110 146 C160 160 206 140 214 116 L250 116 L250 98 L206 98 C190 104 176 92 168 72 C160 50 130 30 96 40Z' fill='#ffe0b2' stroke='#fb8c00' stroke-width='3'/><circle cx='120' cy='104' r='27' fill='#8d6e63'/><path d='M98 96 q22 -20 44 2 M97 110 q24 16 46 -4 M108 82 q18 24 8 46' stroke='#d7ccc8' stroke-width='2' fill='none'/><g fill='#66bb6a'><circle cx='196' cy='112' r='4'/><circle cx='220' cy='107' r='4'/><circle cx='262' cy='107' r='4'/><circle cx='280' cy='112' r='4'/></g>"
 +c(262,86,'hạt nhỏ đi qua',{a:'middle',s:12})+c(60,172,'cục bã',{a:'middle',b:1,s:12})+c(230,140,'cửa ra (môn vị)',{s:12,a:'middle'})),
bonloai:svg(172,c(170,20,'Bốn loại khối trong dạ dày',{a:'middle',b:1,s:14})
 +[['Rau quả','hồng, măng, sơn tra','#dcedc8'],['Tóc','nhổ và nuốt tóc','#d7ccc8'],['Sữa đông','trẻ rất nhỏ','#fff9c4'],['Thuốc viên','viên dính vào nhau','#bbdefb']].map((d,i)=>"<rect x='"+(8+(i%2)*166)+"' y='"+(34+Math.floor(i/2)*66)+"' width='158' height='58' rx='9' fill='"+d[2]+"'/>"+c(87+(i%2)*166,58+Math.floor(i/2)*66,d[0],{a:'middle',b:1,s:14})+c(87+(i%2)*166,80+Math.floor(i/2)*66,d[1],{a:'middle',s:12})).join('')),
ximang:svg(160,c(170,20,'Chất chát hoá xi măng',{a:'middle',b:1,s:14})
 +"<g fill='#ff8a65'><circle cx='30' cy='58' r='6'/><circle cx='58' cy='78' r='6'/><circle cx='40' cy='98' r='6'/><circle cx='72' cy='54' r='6'/></g><path d='M96 76 h28' stroke='#555' stroke-width='3'/><path d='M150 56 h40 M146 76 h48 M150 96 h40' stroke='#66bb6a' stroke-width='5'/><path d='M216 76 h28' stroke='#555' stroke-width='3'/><rect x='258' y='46' width='66' height='60' rx='14' fill='#8d6e63'/><path d='M266 62 h50 M266 78 h50 M266 94 h50' stroke='#a5d6a7' stroke-width='3'/>"
 +c(50,126,'tanin',{a:'middle',s:13})+c(170,126,'xơ, có axit',{a:'middle',s:13})+c(291,126,'khối cứng',{a:'middle',b:1,s:13})+c(170,150,'Có cục đo được 98 phần trăm là tanin',{a:'middle',s:12})),
coixay:svg(150,c(170,20,'Ba chặng nghiền và đẩy',{a:'middle',b:1,s:14})
 +[['Răng','thiếu răng','#ffecb3'],['Dạ dày','đã cắt bớt','#ffccbc'],['Sức đẩy','tiểu đường, tuổi','#c5cae9']].map((d,i)=>"<rect x='"+(8+i*110)+"' y='36' width='104' height='70' rx='9' fill='"+d[2]+"'/>"+c(60+i*110,64,d[0],{a:'middle',b:1,s:14})+c(60+i*110,90,d[1],{a:'middle',s:12})).join('')+c(170,134,'Hỏng một chặng thì dè chừng, hai chặng thì kiêng',{a:'middle',s:12})),
mua:svg(176,c(170,20,'162 ca theo tháng',{a:'middle',b:1,s:14})
 +[28,22,34,7,0,0,0,0,1,16,32,22].map((v,i)=>"<rect x='"+(12+i*27)+"' y='"+(140-v*2.8)+"' width='20' height='"+(v*2.8)+"' fill='#ff8a65'/>"+c(22+i*27,156,i+1,{a:'middle',s:12})+c(22+i*27,136-v*2.8,v,{a:'middle',s:11})).join('')+c(170,172,'Tháng 5 tới tháng 8 không có ca nào',{a:'middle',s:12})),
loet:svg(130,c(170,20,'44 người có khối bã',{a:'middle',b:1,s:14})
 +"<rect x='14' y='40' width='255' height='36' fill='#ef9a9a'/><rect x='269' y='40' width='57' height='36' fill='#cfd8dc'/>"
 +c(141,63,'36 người có loét',{a:'middle',b:1,s:13})+c(297,63,'8',{a:'middle',b:1,s:13})+c(170,106,'Khối cứng tì và cọ vào thành dạ dày',{a:'middle',s:12})),
vitri:svg(170,c(170,20,'Khối nằm đâu, tắc hay không?',{a:'middle',b:1,s:14})
 +"<rect x='8' y='36' width='158' height='92' rx='10' fill='#e8f5e9'/><rect x='174' y='36' width='158' height='92' rx='10' fill='#ffebee'/>"
 +c(87,58,'Thân dạ dày',{a:'middle',b:1,s:13})+c(87,92,'0 / 101',{a:'middle',b:1,s:22})+c(87,118,'người bị tắc',{a:'middle',s:12})+c(253,58,'Cửa ra, ruột non',{a:'middle',b:1,s:13})+c(253,92,'36 / 61',{a:'middle',b:1,s:22,f:'#c62828'})+c(253,118,'người bị tắc',{a:'middle',s:12})+c(170,154,'Chỗ nằm quan trọng hơn kích thước',{a:'middle',s:12})),
cola:svg(176,c(170,20,'Khỏi nhờ cola, trên 100 người',{a:'middle',b:1,s:14})
 +[['160 ca chọn lọc',100,'#a5d6a7'],['Cục do hồng, Pakistan',55,'#ffe082'],['Gom 46 ca cũ',50,'#ffcc80'],['Riêng cục do hồng',23,'#ef9a9a']].map((d,i)=>c(8,50+i*32,d[0],{s:12})+"<rect x='150' y='"+(35+i*32)+"' width='"+(d[1]*1.5)+"' height='22' rx='4' fill='"+d[2]+"'/>"+c(156+d[1]*1.5,51+i*32,d[1],{b:1,s:13})).join('')+c(170,170,'Hai dòng cuối: chỉ dùng cola, không soi',{a:'middle',s:12})),
vo:svg(160,c(170,20,'Vỡ dở dang thì sao?',{a:'middle',b:1,s:14})
 +"<circle cx='60' cy='76' r='30' fill='#8d6e63'/><path d='M104 76 h26' stroke='#555' stroke-width='3'/><circle cx='154' cy='66' r='15' fill='#8d6e63'/><circle cx='178' cy='90' r='12' fill='#8d6e63'/><path d='M202 76 h22' stroke='#555' stroke-width='3'/><path d='M236 62 h88 M236 92 h88' stroke='#fb8c00' stroke-width='4'/><circle cx='280' cy='77' r='14' fill='#8d6e63'/>"
 +c(60,126,'chỉ thấy đầy',{a:'middle',s:12})+c(166,126,'hết đau, dễ mừng',{a:'middle',s:12})+c(280,126,'kẹt ở ruột: nguy',{a:'middle',b:1,s:12,f:'#c62828'})+c(170,150,'Phải soi hoặc chụp lại cho chắc',{a:'middle',s:12}))
};
})();
