/* Hình tự vẽ cho tlc4119 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_MUNDA={
noi:svg(160,c(170,20,'Cùng một ngữ hệ, ba nơi ở',{a:'middle',b:1,s:14})
 +"<path d='M66 84 H150 M190 84 H262' stroke='#8d6e63' stroke-width='3' stroke-dasharray='6 4'/><circle cx='48' cy='84' r='30' fill='#ffcc80'/><circle cx='170' cy='70' r='30' fill='#c5e1a5'/><circle cx='288' cy='92' r='30' fill='#b3e5fc'/>"
 +c(48,88,'Munda',{a:'middle',b:1,s:13})+c(170,74,'Khasi',{a:'middle',b:1,s:13})+c(288,90,'Khmer,',{a:'middle',b:1,s:12})+c(288,105,'Việt',{a:'middle',b:1,s:12})+c(58,136,'miền đông trung Ấn',{a:'middle',s:11})+c(176,122,'Đông Bắc Ấn',{a:'middle',s:11})+c(284,142,'Đông Nam Á',{a:'middle',s:11})),
tang:svg(186,c(170,20,'Nhớ, thờ và dỗ',{a:'middle',b:1,s:14})
 +"<circle cx='170' cy='52' r='20' fill='#ffd54f'/><rect x='14' y='84' width='148' height='44' rx='9' fill='#c8e6c9'/><rect x='178' y='84' width='148' height='44' rx='9' fill='#ffe0b2'/><rect x='60' y='140' width='220' height='34' rx='9' fill='#cfd8dc'/>"
 +c(254,50,'Sing Bonga: nhớ',{a:'middle',b:1,s:12})+c(254,65,'trước mỗi bữa ăn',{a:'middle',s:11})+c(88,103,'Thần làng: thờ',{a:'middle',b:1,s:12})+c(88,119,'ở rừng, thầy pahan',{a:'middle',s:11})+c(252,103,'Ông bà: thờ',{a:'middle',b:1,s:12})+c(252,119,'ở góc nhà, chủ nhà',{a:'middle',s:11})+c(170,161,'Hồn chết oan: chỉ dỗ cho yên',{a:'middle',s:12})),
lo:svg(166,c(170,20,'Truyện cậu bé ghẻ trong bốn bước',{a:'middle',b:1,s:14})
 +[['Lò cháy suốt','suối cạn, cỏ chết'],['Chim báo tin','bị bôi than, đuổi về'],['Cậu bé ghẻ','xin làm người ở'],['Vào lò ba ngày','bước ra sáng rực']].map((d,i)=>"<rect x='"+(8+(i%2)*164)+"' y='"+(34+Math.floor(i/2)*62)+"' width='158' height='52' rx='9' fill='"+['#ffccbc','#e1f5fe','#d7ccc8','#fff59d'][i]+"'/>"+c(87+(i%2)*164,56+Math.floor(i/2)*62,(i+1)+'. '+d[0],{a:'middle',b:1,s:12})+c(87+(i%2)*164,74+Math.floor(i/2)*62,d[1],{a:'middle',s:12})).join('')),
leu:svg(160,c(170,20,'Từ lều tạm về nhà thật',{a:'middle',b:1,s:14})
 +"<path d='M34 112 L66 58 L98 112Z' fill='#ffe082' stroke='#f57f17' stroke-width='2'/><path d='M66 58 q-12 -16 0 -30 q14 14 0 30Z' fill='#ff7043'/><path d='M112 96 H214' stroke='#546e7a' stroke-width='3' stroke-dasharray='7 5'/><path d='M206 88 l12 8 l-12 8Z' fill='#546e7a'/><path d='M232 82 L276 52 L320 82Z' fill='#a1887f'/><rect x='242' y='82' width='68' height='34' fill='#d7ccc8'/><rect x='268' y='92' width='16' height='24' fill='#5d4037'/>"
 +c(66,132,'lều rơm ở ranh làng',{a:'middle',s:11})+c(162,84,'gọi tên 3 lần',{a:'middle',s:12})+c(276,132,'nhà, có cơm chờ',{a:'middle',s:11})+c(170,154,'“Về đi, nhà anh cháy rồi!”',{a:'middle',b:1,s:12})),
tro:svg(150,c(170,20,'Nền nhà chờ dấu chân',{a:'middle',b:1,s:14})
 +"<rect x='14' y='36' width='312' height='76' rx='10' fill='#eceff1'/><g fill='#90a4ae'><ellipse cx='70' cy='84' rx='7' ry='12'/><ellipse cx='96' cy='66' rx='7' ry='12'/><ellipse cx='122' cy='84' rx='7' ry='12'/></g><g fill='#a5d6a7' stroke='#388e3c'><circle cx='210' cy='76' r='15'/><circle cx='248' cy='76' r='15'/><circle cx='286' cy='76' r='15'/></g>"
 +c(210,80,'cơm',{a:'middle',s:11})+c(248,80,'rau',{a:'middle',s:11})+c(286,80,'gà',{a:'middle',s:11})+c(96,106,'tro rắc trên nền',{a:'middle',s:11})+c(170,136,'Có dấu: bóng đã về. Chưa có: làm lại lễ.',{a:'middle',s:12})),
da:svg(156,c(170,20,'Phiến đá của dòng họ',{a:'middle',b:1,s:14})
 +"<path d='M40 70 L286 62 L304 82 L30 88Z' fill='#90a4ae' stroke='#546e7a' stroke-width='2'/><g fill='#d32f2f'><circle cx='120' cy='76' r='5'/><circle cx='160' cy='75' r='5'/><circle cx='200' cy='74' r='5'/></g><rect x='48' y='88' width='16' height='14' fill='#607d8b'/><rect x='272' y='84' width='16' height='18' fill='#607d8b'/><path d='M14 102 H326' stroke='#7cb342' stroke-width='5'/><path d='M152 114 q-8 24 18 24 q26 0 18 -24Z' fill='#bf6b3f'/>"
 +c(170,54,'chấm đỏ: ba, năm hoặc bảy',{a:'middle',s:12})+c(252,130,'hũ xương',{a:'middle',s:12})+c(76,130,'đá kê bốn góc',{a:'middle',s:12})),
vo:svg(150,c(170,20,'Vò nước để qua đêm trong rừng',{a:'middle',b:1,s:14})
 +"<path d='M66 52 h48 l-6 12 q26 32 0 50 h-36 q-26 -18 0 -50Z' fill='#d7a86e'/><path d='M62 52 h56 v8 h-56Z' fill='#4fc3f7'/><path d='M226 52 h48 l-6 12 q26 32 0 50 h-36 q-26 -18 0 -50Z' fill='#d7a86e'/><path d='M232 94 h36 v18 h-36Z' fill='#4fc3f7'/>"
 +c(90,134,'tràn: mong mưa nhiều',{a:'middle',s:12})+c(250,134,'vơi: lo ít mưa',{a:'middle',s:12})),
dem:svg(166,c(170,20,'Số người ghi đạo Sarna',{a:'middle',b:1,s:14})
 +[['1961',428687,'0,43 triệu'],['1981',1391178,'1,39 triệu'],['2001',4075246,'4,08 triệu'],['2011',4957467,'4,96 triệu']].map((d,i)=>"<rect x='60' y='"+(34+i*28)+"' width='"+Math.round(d[1]/4957467*190)+"' height='20' rx='4' fill='#81c784'/>"+c(50,49+i*28,d[0],{a:'end',s:12})+c(66+Math.round(d[1]/4957467*190),49+i*28,d[2],{b:1,s:12})).join('')
 +c(170,160,'Tăng vì sinh đẻ, và vì nhiều người chịu viết tên',{a:'middle',s:12}))
};
})();
