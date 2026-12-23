/* Hình tự vẽ cho ykb18 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_UTDIEUTRI={
lop:svg(214,c(170,20,'Chữ T: ăn sâu tới lớp nào?',{a:'middle',b:1,s:14})
 +[['Lớp lót','#f4b6a6',30],['Lớp đệm','#fbe3dc',30],['Lớp cơ','#d98f7d',36],['Vỏ ngoài','#f6d9a8',26]].map(function(d,i){var y=[34,64,94,130][i];return "<rect x='74' y='"+y+"' width='252' height='"+d[2]+"' fill='"+d[1]+"' stroke='#fff'/>"+c(6,y+19,d[0],{s:11})}).join('')
 +[['T1a',20],['T1b',48],['T2',76],['T3',98],['T4',136]].map(function(d,i){var x=100+i*50;return "<path d='M"+(x-13)+" 34 h26 l-7 "+d[1]+" h-12 z' fill='#6a1b9a'/>"+c(x,188,d[0],{a:'middle',b:1})}).join('')+c(170,207,'Càng sang phải càng sâu. Bề rộng không tính.',{a:'middle',s:11})),
song:svg(182,c(170,20,'Trong 100 người, còn sống sau 5 năm (Mỹ)',{a:'middle',b:1,s:13})
 +[['Còn tại dạ dày',75,'#2e7d32'],['Lan hạch, vùng cạnh',35,'#ef6c00'],['Đã đi xa',7,'#b3261e'],['Gộp tất cả',36,'#607d8b']].map(function(d,i){var y=36+i*35;return c(12,y+11,d[0])+"<rect x='12' y='"+(y+15)+"' width='270' height='12' fill='#eee'/><rect x='12' y='"+(y+15)+"' width='"+(d[1]*2.7)+"' height='12' fill='"+d[2]+"'/>"+c(292,y+26,d[1],{b:1,s:14})}).join('')),
them:svg(196,c(170,20,'Thêm hoá trị trước và sau mổ: sau 5 năm',{a:'middle',b:1,s:13})
 +o(100,10,24,50,13,function(i){return i<23?'#2e7d32':'#ddd'})+o(100,10,186,50,13,function(i){return i<23?'#2e7d32':i<36?'#ffb300':'#ddd'})
 +c(88,44,'Chỉ mổ: 23 người',{a:'middle',b:1})+c(250,44,'Mổ và thuốc: 36 người',{a:'middle',b:1})),
duong:svg(226,c(170,20,'Con đường thường gặp',{a:'middle',b:1,s:14})
 +[['Chỉ ở lớp mặt, khó có hạch','Lột qua ống soi, giữ dạ dày','#e8f5e9','#2e7d32'],['Sâu hơn hoặc có hạch, chưa đi xa','Thuốc, mổ kèm vét hạch, rồi thuốc','#fff3e0','#ef6c00'],['Đã đi xa','Đo dấu, thuốc toàn thân, chăm giảm nhẹ','#ffebee','#b3261e']].map(function(d,i){var y=34+i*62;return "<rect x='14' y='"+y+"' width='312' height='52' rx='8' fill='"+d[2]+"' stroke='"+d[3]+"'/>"+c(26,y+21,d[0],{b:1})+c(26,y+41,d[1])}).join(''))
};
})();
