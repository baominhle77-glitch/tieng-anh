/* Hình tự vẽ cho yka8 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_HEN={
ong:svg(186,c(170,20,'Ba thứ cùng làm ống hẹp',{a:'middle',b:1,s:14})
 +[[62,34,28,0,'Người khoẻ','rộng'],[170,34,20,0,'Hen, lúc êm','lót còn dày'],[278,30,7,1,'Lên cơn','siết, phồng, nhớt']].map(function(d){return "<circle cx='"+d[0]+"' cy='84' r='"+(d[1]+(d[3]?8:4))+"' fill='#8d6e63'/><circle cx='"+d[0]+"' cy='84' r='"+d[1]+"' fill='#ef9a9a'/><circle cx='"+d[0]+"' cy='84' r='"+d[2]+"' fill='#e3f2fd' stroke='#1565c0'/>"+(d[3]?"<circle cx='"+(d[0]+4)+"' cy='87' r='3.5' fill='#fdd835'/>":'')+c(d[0],146,d[4],{a:'middle',b:1})+c(d[0],163,d[5],{a:'middle',s:11.5})}).join('')
 +c(170,181,'Nâu: cơ. Hồng: lớp lót. Vàng: nhớt.',{a:'middle',s:11})),
hai:svg(196,c(170,20,'Hai loại thuốc, hai việc',{a:'middle',b:1,s:14})
 +[['Cắt cơn','Nhả cơ trong vài phút','Dùng khi khó thở','Không chữa viêm','#e3f2fd','#1565c0'],['Kiểm soát','Làm dịu viêm qua nhiều ngày','Dùng đều cả lúc khoẻ','Không cứu được cơn gấp*','#fff3e0','#ef6c00']].map(function(d,i){var x=8+i*166;return "<rect x='"+x+"' y='34' width='158' height='116' rx='10' fill='"+d[4]+"' stroke='"+d[5]+"'/>"+c(x+79,58,d[0],{a:'middle',b:1,s:14})+c(x+79,84,d[1],{a:'middle',s:11})+c(x+79,106,d[2],{a:'middle',s:11})+c(x+79,130,d[3],{a:'middle',s:11,b:1})}).join('')
 +c(170,170,'* Có loại ống trộn cả hai thuốc, dùng được cả',{a:'middle',s:11})+c(170,185,'hai lúc; bác sĩ sẽ nói nếu con dùng loại này',{a:'middle',s:11})),
cao:svg(178,c(170,20,'Chiều cao lúc khoảng 25 tuổi',{a:'middle',b:1,s:14})
 +"<rect x='80' y='42' width='54' height='104' fill='#90caf9'/><rect x='206' y='43' width='54' height='103' fill='#ffb74d'/><path d='M40 146 H300' stroke='#555'/><path d='M134 42 H206' stroke='#b3261e' stroke-dasharray='4 3'/>"
 +c(170,36,'lệch trung bình 1,2 cm',{a:'middle',s:11.5,b:1})+c(107,164,'thuốc giả',{a:'middle',s:11.5})+c(233,164,'corticoid hít',{a:'middle',s:11.5})),
vn:svg(190,c(170,20,'Trẻ hen trong hai khảo sát ở Việt Nam',{a:'middle',b:1,s:13})
 +c(82,44,'Chưa kiểm soát',{a:'middle',b:1,s:12})+o(100,10,22,52,12,function(i){return i<40?'#ef6c00':'#e0e0e0'})
 +c(258,44,'Xịt sai cách',{a:'middle',b:1,s:12})+o(100,10,198,52,12,function(i){return i<45?'#b3261e':'#e0e0e0'})
 +c(82,186,'40 trên 100',{a:'middle',s:12})+c(258,186,'45 trên 100',{a:'middle',s:12})),
con:svg(216,c(170,20,'Con lên cơn: ba bước',{a:'middle',b:1,s:14})
 +[['1. Ngồi thẳng, giữ con bình tĩnh','Không bắt nằm, không cạo gió','#e8f5e9','#2e7d32'],['2. Thuốc cắt cơn qua buồng đệm','Theo đúng tờ dặn riêng của con','#fff3e0','#ef6c00'],['3. Không đỡ, xấu đi, không có thuốc','Gọi 115 ngay, không tự chở nếu con lả','#ffebee','#b3261e']].map(function(d,i){var y=32+i*60;return "<rect x='14' y='"+y+"' width='312' height='50' rx='8' fill='"+d[2]+"' stroke='"+d[3]+"'/>"+c(26,y+21,d[0],{b:1,s:12.5})+c(26,y+39,d[1],{s:11.5})}).join('')),
xit:svg(176,c(170,20,'Ống xịt, buồng đệm, miệng',{a:'middle',b:1,s:14})
 +"<rect x='26' y='52' width='22' height='40' rx='4' fill='#1565c0'/><path d='M22 86 H62 V106 H22 z' fill='#90caf9'/><rect x='64' y='74' width='150' height='44' rx='20' fill='#e3f2fd' stroke='#1565c0'/><path d='M214 88 H236 V104 H214 z' fill='#1565c0'/><circle cx='272' cy='92' r='34' fill='#ffcc80'/><circle cx='264' cy='82' r='3' fill='#333'/>"
 +[[96,90],[116,100],[136,88],[156,102],[178,92],[194,102]].map(function(p){return "<circle cx='"+p[0]+"' cy='"+p[1]+"' r='3' fill='#78909c'/>"}).join('')
 +c(37,140,'ấn 1 nhát',{a:'middle',s:11.5})+c(140,140,'sương nằm chờ',{a:'middle',s:11.5})+c(272,144,'hít chậm, nín 10',{a:'middle',s:11.5})+c(170,166,'Ngậm kín: hở là thuốc bay ra ngoài',{a:'middle',b:1,s:12}))
};
})();
