(function(){
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-family='sans-serif' font-size='"+(o.s||12)+"' fill='"+(o.f||'#222')+"' text-anchor='"+(o.a||'start')+"'"+(o.b?" font-weight='bold'":'')+">"+s+"</text>"}
function r(x,y,w,h,f,k){return "<rect x='"+x+"' y='"+y+"' width='"+w+"' height='"+h+"' rx='8' fill='"+f+"' stroke='"+(k||'none')+"'/>"}
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg' role='img'>"+r(0,0,340,h,'#fffaf0')+b+"</svg>"}
function mt(x,y,x2,y2){return "<line x1='"+x+"' y1='"+y+"' x2='"+x2+"' y2='"+y2+"' stroke='#666' stroke-width='2'/><path d='M"+(x2-5)+" "+(y2-7)+"L"+(x2+5)+" "+(y2-7)+"L"+x2+" "+y2+"z' fill='#666'/>"}
function cot(y,f,k,t,a){return r(10,y,320,24+a.length*18,f,k)+c(20,y+17,t,{b:1,f:k,s:13})+a.map(function(s,i){return c(20,y+37+i*18,'• '+s)}).join('')}
function luoi(){var s='';for(var i=0;i<100;i++){var x=14+(i%10)*30,y=40+Math.floor(i/10)*26,f=i<7?'#b3261e':'#d9d4c7';s+="<rect x='"+x+"' y='"+y+"' width='24' height='22' rx='3' fill='"+f+"'/>";if(i===7)s+="<rect x='"+x+"' y='"+(y+17.6)+"' width='24' height='4.4' rx='1' fill='#b3261e'/>"}return s}
window.HINH_SOT={
den:svg(406,c(170,22,'Đèn giao thông của trẻ sốt (dưới 5 tuổi)',{a:'middle',b:1,s:14})
 +cot(34,'#e8f5e9','#2e7d32','XANH: chăm ở nhà, theo dõi',['Da hồng, mắt và môi bình thường','Tỉnh, cười, đáp lại người quen','Khóc to hoặc không khóc'])
 +cot(120,'#fff3d6','#a86400','VÀNG: cho bác sĩ khám trực tiếp',['Tái, không cười, chậm đáp lại','Bú kém, tiểu ít, miệng khô','Thở nhanh, cánh mũi phập phồng','3–6 tháng sốt từ 39°C; sốt từ 5 ngày','Rét run','Sưng hoặc không dùng một chi'])
 +cot(262,'#fdecea','#b3261e','ĐỎ: đi cấp cứu',['Dưới 3 tháng, sốt từ 38°C','Tím, xám; lay không tỉnh hoặc lịm lại','Khóc thét, yếu; thở rên; ngực rút lõm','Ban ấn kính không mất; cổ cứng','Thóp phồng; co giật kéo dài','Véo da lâu trở lại'])),
kinh:svg(214,c(170,22,'Ấn nhẹ lên ban: ban có nhạt đi không?',{a:'middle',b:1,s:14})
 +"<circle cx='88' cy='100' r='52' fill='#fde2cf' stroke='#7a7a7a' stroke-width='3'/><circle cx='252' cy='100' r='52' fill='#fde2cf' stroke='#7a7a7a' stroke-width='3'/>"
 +[[68,84],[98,76],[112,106],[80,118],[92,98]].map(function(p){return "<circle cx='"+p[0]+"' cy='"+p[1]+"' r='5' fill='none' stroke='#e9b99b' stroke-dasharray='2 2'/>"}).join('')
 +[[232,84],[262,76],[276,106],[244,118],[256,98]].map(function(p){return "<circle cx='"+p[0]+"' cy='"+p[1]+"' r='5' fill='#7b1fa2'/>"}).join('')
 +c(88,172,'Ấn vào, ban nhạt đi',{a:'middle',f:'#2e7d32',b:1})+c(88,190,'Chưa phải dấu đỏ',{a:'middle'})
 +c(252,172,'Ấn vào, ban còn nguyên',{a:'middle',f:'#b3261e',b:1})+c(252,190,'Đi cấp cứu ngay',{a:'middle'})),
nhip:svg(190,c(170,22,'Thở nhanh là bao nhiêu nhịp mỗi phút?',{a:'middle',b:1,s:14})
 +[['0–5 tháng',60],['6–12 tháng',50],['Trên 12 tháng',40]].map(function(x,i){var y=42+i*42;return c(14,y+19,x[0])+r(110,y,x[1]*3,28,'#f4b183')+c(120,y+19,'trên '+x[1],{b:1})}).join('')
 +c(170,180,'Đếm trọn 60 giây, lúc trẻ nằm yên',{a:'middle',f:'#555'})),
luoi:svg(390,c(170,22,'1.000 trẻ sốt đến cấp cứu',{a:'middle',b:1,s:14})+luoi()
 +c(14,318,'Mỗi ô = 10 trẻ.')
 +c(14,336,'Ô đỏ đầy: 7 ô = 70 trẻ. Ô đỏ nhạt (1/5 ô): 2 trẻ.',{s:11.5})
 +c(14,354,'Tổng đỏ: khoảng 72 trẻ có nhiễm khuẩn nặng.',{b:1,f:'#b3261e'})
 +c(14,372,'Xám: khoảng 928 trẻ thì không.',{s:11.5})),
dengue:svg(262,c(170,22,'Sốt xuất huyết: thứ tự các giai đoạn',{a:'middle',b:1,s:14})
 +r(10,36,320,44,'#dff0f7','#2b7a9b')+c(20,56,'1. Bị muỗi mang virus đốt.',{b:1})+c(20,72,'Triệu chứng thường xuất hiện sau 4–10 ngày.')
 +mt(170,80,170,92)
 +r(10,92,320,44,'#fff3d6','#a86400')+c(20,112,'2. Sốt cao, đau đầu, đau người.',{b:1})+c(20,128,'Sốt thường kéo dài 2–7 ngày.')
 +mt(170,136,170,148)
 +r(10,148,320,80,'#fdecea','#b3261e')+c(20,168,'3. Hết sốt, nhưng có thể có dấu nặng:',{b:1,f:'#b3261e'})+c(20,186,'đau bụng nhiều, nôn dai dẳng, chảy máu,')+c(20,202,'tay chân lạnh, mệt, bứt rứt, khát nhiều.')
 +c(170,248,'Hết sốt không có nghĩa là hết nguy cơ.',{a:'middle',b:1,f:'#2e7d32'}))
};
})();
