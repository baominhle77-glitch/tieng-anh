/* Hình tự vẽ cho tlc2203 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_CHAMBANI={
nen:svg(196,c(170,20,'Nhà cũ nhận khách quý',{a:'middle',b:1,s:14})
 +"<rect x='30' y='134' width='280' height='46' rx='6' fill='#efebe9' stroke='#6d4c41'/><rect x='54' y='84' width='232' height='46' rx='6' fill='#e3f2fd' stroke='#1565c0'/><path d='M44 80 L170 34 L296 80 Z' fill='#fff8e1' stroke='#ef6c00'/>"
 +c(170,154,'Nền có sẵn: ông bà, dòng mẹ',{a:'middle',b:1})+c(170,171,'tảo mộ, bàn tổ, giỏ thiêng',{a:'middle',s:11})+c(170,104,'Khách mang tới',{a:'middle',b:1})+c(170,121,'kinh, Po Awloah, tháng chay',{a:'middle',s:11})+c(170,70,'Bà Ni',{a:'middle',b:1,s:15,f:'#ef6c00'})),
banhom:svg(218,cot(10,'#fff3e0','#ef6c00','Ahiér',['thờ ở tháp, lễ lớn là Katê','nhiều vị, có vua, có Mẹ xứ sở'])+cot(80,'#e8f5e9','#2e7d32','Bàni (Awal)',['thánh đường làng, tháng Ramưwan','kinh Qur’an và mời ông bà về'])+cot(150,'#e3f2fd','#1565c0','Chăm Islam',['Hồi giáo Sunni','một Đấng, không cúng tổ tiên'])),
mo:svg(190,c(170,20,'Ba ngày đi mời ông bà',{a:'middle',b:1,s:14})
 +[['Ngày 1','nghĩa trang xa',34],['Ngày 2','gần hơn',136],['Ngày 3','sát làng',222]].map(function(d,i){var x=d[2];return "<circle cx='"+(x+8)+"' cy='76' r='8' fill='#b0bec5' stroke='#546e7a'/><circle cx='"+(x+30)+"' cy='76' r='8' fill='#b0bec5' stroke='#546e7a'/>"+c(x+19,50,d[0],{a:'middle',b:1})+c(x+19,106,d[1],{a:'middle',s:11})}).join('')
 +"<path d='M284 84 V66 L302 50 L320 66 V84 Z' fill='#ffe0b2' stroke='#ef6c00'/><path d='M36 132 H300 M292 126 L300 132 L292 138' stroke='#2e7d32' stroke-width='2' fill='none'/>"+c(302,106,'nhà',{a:'middle',s:11})+c(170,152,'cụ ở xa đi lâu hơn nên mời trước',{a:'middle',s:12})+c(170,174,'dưới mỗi hòn đá: một miếng trầu',{a:'middle',s:12,f:'#2e7d32'})),
banto:svg(188,c(170,20,'Chỗ cho ông bà ở lại một tháng',{a:'middle',b:1,s:14})
 +"<path d='M50 140 L84 60 H256 L290 140 Z' fill='#ffecb3' stroke='#ef6c00' stroke-width='2'/><rect x='104' y='68' width='52' height='20' rx='9' fill='#fff' stroke='#c2185b'/><rect x='184' y='68' width='52' height='20' rx='9' fill='#fff' stroke='#c2185b'/><ellipse cx='126' cy='116' rx='26' ry='11' fill='#a5d6a7' stroke='#2e7d32'/><rect x='196' y='102' width='28' height='24' rx='8' fill='#90caf9' stroke='#1565c0'/><path d='M224 108 q12 4 0 12' fill='none' stroke='#1565c0' stroke-width='2'/>"
 +c(170,54,'hai cái gối nằm',{a:'middle',s:11})+c(126,120,'trầu',{a:'middle',s:11})+c(210,119,'trà',{a:'middle',s:11})+c(170,160,'trải trên chiếu hoa, hết tháng thì cuốn',{a:'middle',s:12})),
thay:svg(198,cot(10,'#e3f2fd','#1565c0','Các thầy: giữ phần nặng',['đọc kinh ngày năm lần','giữ luật chay thay cả cộng đồng'])+cot(80,'#e8f5e9','#2e7d32','Dân thường: mỗi người một mức',['nhịn ban ngày, hoặc bỏ thịt','hoặc chỉ ăn dê, gà; không cắt tóc'])+c(170,166,'Một nhà góp một thầy, thầy giữ cho cả nhà',{a:'middle',b:1,s:12})+c(170,184,'nay nới ra: một thầy cho một nhóm nhà',{a:'middle',s:11})),
cua:svg(166,c(170,20,'Gạch thử từng việc',{a:'middle',b:1,s:14})
 +[['ăn chay','thiếu: vẫn còn lễ','#eceff1','#607d8b'],['làm bánh','thiếu: hơi buồn','#eceff1','#607d8b'],['mời ông bà','thiếu: không thành lễ','#ffe0b2','#ef6c00']].map(function(d,i){var y=34+i*42;return "<rect x='14' y='"+y+"' width='312' height='34' rx='8' fill='"+d[2]+"' stroke='"+d[3]+"'/>"+c(28,y+22,d[0],{b:1,s:13})+c(316,y+22,d[1],{a:'end',s:12})}).join(''))
};
})();
