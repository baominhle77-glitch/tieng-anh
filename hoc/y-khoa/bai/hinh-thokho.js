(function(){
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-family='sans-serif' font-size='"+(o.s||12)+"' fill='"+(o.f||'#222')+"' text-anchor='"+(o.a||'start')+"'"+(o.b?" font-weight='bold'":'')+">"+s+"</text>"}
function r(x,y,w,h,f,k){return "<rect x='"+x+"' y='"+y+"' width='"+w+"' height='"+h+"' rx='8' fill='"+f+"' stroke='"+(k||'none')+"'/>"}
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg' role='img'>"+r(0,0,340,h,'#fffaf0')+b+"</svg>"}
function cot(y,f,k,t,a){return r(10,y,320,24+a.length*18,f,k)+c(20,y+17,t,{b:1,f:k,s:13})+a.map(function(s,i){return c(20,y+37+i*18,'• '+s)}).join('')}
window.HINH_THOKHO={
tui:svg(200,c(170,22,'Túi khí trong phổi',{a:'middle',b:1,s:14})
 +"<circle cx='88' cy='92' r='46' fill='#e3f2fd' stroke='#1565c0' stroke-width='3'/><circle cx='252' cy='92' r='46' fill='#e3f2fd' stroke='#b3261e' stroke-width='3'/><path d='M206 92 A46 46 0 0 0 298 92 Z' fill='#e6c27a'/>"
 +c(88,96,'không khí',{a:'middle'})+c(252,80,'không khí',{a:'middle'})+c(252,116,'dịch, mủ',{a:'middle'})
 +c(88,162,'Khoẻ',{a:'middle',b:1,f:'#1565c0'})+c(252,162,'Viêm',{a:'middle',b:1,f:'#b3261e'})+c(88,182,'oxy vào đủ',{a:'middle'})+c(252,182,'oxy vào ít, phải thở bù',{a:'middle'})),
dem:svg(214,c(170,22,'Đếm trọn một phút, lúc nằm yên',{a:'middle',b:1,s:14})
 +"<path d='M20 80 q15 -40 30 0 q15 -40 30 0 q15 -40 30 0 q15 -40 30 0 q15 -40 30 0' fill='none' stroke='#1565c0' stroke-width='3'/>"
 +c(35,98,'1',{a:'middle'})+c(65,98,'2',{a:'middle'})+c(95,98,'3',{a:'middle'})+c(125,98,'4',{a:'middle'})+c(155,98,'5',{a:'middle'})+c(186,70,'mỗi lần phồng lên')+c(186,88,'là một nhịp')
 +[['Dưới 2 tháng',60],['2–11 tháng',50],['1–5 tuổi',40]].map(function(x,i){var y=112+i*32;return c(14,y+17,x[0])+r(120,y,x[1]*3,24,'#f4b183')+c(128,y+17,'nhanh là từ '+x[1],{b:1})}).join('')),
thokho:svg(262,c(170,22,'Nhìn cách bé thở',{a:'middle',b:1,s:14})
 +cot(34,'#fff3d6','#a86400','ĐI KHÁM NGAY, KHỎI ĐẾM',['Cánh mũi phập phồng','Rên khẽ khi thở ra','Hõm cổ hoặc dưới sườn lõm vào khi hít'])
 +cot(134,'#fdecea','#b3261e','CẤP CỨU, HOẶC GỌI 115',['Môi, lưỡi tím hoặc xám','Thở hổn hển, không khóc ra hơi','Không bú, không uống được','Lừ đừ, khó gọi dậy']))
};
})();
