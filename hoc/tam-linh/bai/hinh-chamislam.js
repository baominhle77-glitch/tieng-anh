/* Hình tự vẽ cho tlc2204 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_CHAMISLAM={
duong:svg(190,c(170,20,'Một dân tộc, hai con đường',{a:'middle',b:1,s:14})
 +"<rect x='110' y='32' width='120' height='30' rx='10' fill='#fff3e0' stroke='#ef6c00'/>"+c(170,52,'Champa',{a:'middle',b:1})+"<path d='M140 62 L84 90 M200 62 L256 90 M256 118 L256 138' stroke='#555' stroke-width='2'/>"
 +"<rect x='10' y='90' width='148' height='44' rx='10' fill='#e8f5e9' stroke='#2e7d32'/>"+c(84,108,'Ở lại Ninh, Bình Thuận',{a:'middle',s:12,b:1})+c(84,125,'đạo mới trộn tục cũ',{a:'middle',s:12})
 +"<rect x='182' y='90' width='148' height='28' rx='10' fill='#e3f2fd' stroke='#1565c0'/>"+c(256,109,'Sang Campuchia',{a:'middle',s:12,b:1})
 +"<rect x='182' y='138' width='148' height='44' rx='10' fill='#e3f2fd' stroke='#1565c0'/>"+c(256,156,'Về sông Hậu',{a:'middle',s:12,b:1})+c(256,173,'giữ đạo sát sách hơn',{a:'middle',s:12})),
namviec:svg(204,c(170,20,'Năm việc, năm thứ bỏ ra',{a:'middle',b:1,s:14})
 +[['Tuyên xưng','lời nói'],['Cầu nguyện','thời giờ'],['Tháng chay','cơn đói'],['Giúp người nghèo','tiền của'],['Đi Mecca','sức lực']].map(function(d,i){var y=32+i*34;return "<rect x='14' y='"+y+"' width='312' height='28' rx='8' fill='"+['#e3f2fd','#e8f5e9','#fff3e0','#fce4ec','#ede7f6'][i]+"' stroke='#90a4ae'/>"+c(28,y+19,(i+1)+'. '+d[0],{b:1,s:12.5})+c(314,y+19,d[1],{a:'end',s:12.5})}).join('')),
ngay:svg(196,c(170,20,'Mặt trời là đồng hồ',{a:'middle',b:1,s:14})
 +"<path d='M30 130 Q170 -20 310 130' fill='none' stroke='#ffb300' stroke-width='2' stroke-dasharray='5 5'/><path d='M10 130 H330' stroke='#795548' stroke-width='2'/>"
 +[[22,146,'4:30','trước sáng','#5c6bc0'],[178,56,'12:40','đứng bóng','#fbc02d'],[242,80,'15:40','xế chiều','#fb8c00'],[300,122,'18:20','lặn','#e53935'],[322,150,'20:00','tối hẳn','#283593']].map(function(d,i){return "<circle cx='"+d[0]+"' cy='"+d[1]+"' r='8' fill='"+d[4]+"'/>"}).join('')
 +c(8,172,'4:30 trước sáng',{s:11.5})+c(178,82,'12:40',{a:'middle',s:11.5})+c(236,104,'15:40',{a:'middle',s:11.5})+c(284,112,'18:20',{a:'end',s:11.5})+c(332,172,'20:00 tối hẳn',{a:'end',s:11.5})+c(170,190,'giờ ghi ở làng Vĩnh Hòa',{a:'middle',s:11.5})),
bonviec:svg(186,c(170,20,'Một ngôi nhà, bốn việc',{a:'middle',b:1,s:14})
 +"<path d='M120 104 Q170 44 220 104 Z' fill='#90caf9' stroke='#1565c0'/><rect x='110' y='104' width='120' height='40' fill='#ffffff' stroke='#1565c0'/><path d='M158 144 V122 Q170 108 182 122 V144 Z' fill='#bbdefb' stroke='#1565c0'/>"
 +c(8,70,'cầu nguyện',{b:1,s:12.5})+c(332,70,'lớp học tối',{a:'end',b:1,s:12.5})+c(8,130,'ngày lễ',{b:1,s:12.5})+c(332,130,'nơi an nghỉ',{a:'end',b:1,s:12.5})+c(170,172,'cả tỉnh có 13 ngôi, tính tới 2018',{a:'middle',s:12})),
trong:svg(160,c(170,20,'Có gì, không có gì',{a:'middle',b:1,s:14})+cot(32,'#e8f5e9','#2e7d32','Có',['thảm, tường trắng, bể nước ngoài sân','hướng tây, hàng người'])+cot(98,'#eceff1','#607d8b','Không có',['tượng, ảnh, lư hương, bàn ghế']))
};
})();
