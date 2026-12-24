/* Hình tự vẽ cho ykc10 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_RUOTTHUA={
tuibit:svg(158,c(170,20,'Ngõ cụt bị bít cửa',{a:'middle',b:1,s:14})
 +"<rect x='14' y='36' width='66' height='92' rx='22' fill='#ffcdd2' stroke='#c62828'/><path d='M80 72 H150' stroke='#ef9a9a' stroke-width='18' stroke-linecap='round'/><rect x='186' y='36' width='60' height='92' rx='22' fill='#ffcdd2' stroke='#c62828'/><path d='M250 80 H304' stroke='#e53935' stroke-width='36' stroke-linecap='round'/><circle cx='246' cy='80' r='10' fill='#6d4c41'/>"
 +c(82,148,'thông: yên',{a:'middle',b:1,s:13})+c(256,148,'bít: căng lên',{a:'middle',b:1,s:13})),
daudi:svg(182,c(170,20,'Cơn đau đi từ đâu tới đâu?',{a:'middle',b:1,s:14})
 +"<path d='M104 34 Q88 94 108 164 H232 Q252 94 236 34 Z' fill='#ffe0b2' stroke='#a1887f'/><circle cx='170' cy='88' r='4' fill='#6d4c41'/><circle cx='170' cy='88' r='22' fill='#ffb74d' opacity='.6'/><circle cx='134' cy='134' r='17' fill='#e53935' opacity='.8'/><path d='M158 102 L146 118' stroke='#333' stroke-width='3'/>"
 +c(262,84,'1. quanh rốn',{s:12.5,b:1})+c(6,126,'2. vài giờ sau',{s:12.5,b:1})+c(6,143,'dưới, bên phải',{s:12})+c(262,150,'(bên phải của',{s:11.5})+c(262,165,'người bệnh)',{s:11.5})),
duongdau:svg(172,c(170,20,'Đỡ đau bất ngờ không phải là khỏi',{a:'middle',b:1,s:13.5})
 +"<path d='M24 34 V136 H326' fill='none' stroke='#777' stroke-width='2'/><path d='M26 128 C90 118 130 80 178 48' fill='none' stroke='#ef6c00' stroke-width='4'/><path d='M178 48 L190 108 H222' fill='none' stroke='#43a047' stroke-width='4'/><path d='M222 108 C250 90 280 50 318 40' fill='none' stroke='#c62828' stroke-width='4'/>"
 +c(92,78,'căng dần',{a:'middle',s:12.5})+c(206,128,'nhẹ',{a:'middle',s:12.5,b:1})+c(282,98,'cả bụng',{a:'middle',s:12.5,b:1})+c(170,160,'vỡ ở chỗ đường rơi xuống',{a:'middle',s:12.5})),
motnam:svg(180,c(170,20,'100 người chọn kháng sinh, sau một năm',{a:'middle',b:1,s:13})
 +o(100,20,20,34,15,function(i){return i<34?'#ef6c00':'#43a047'})+c(170,134,'cam: 34 người vẫn phải mổ',{a:'middle',b:1,s:13})+c(170,156,'xanh: 66 người chưa phải mổ',{a:'middle',b:1,s:13})),
dongthap:svg(176,c(170,20,'100 người lớn mổ ruột thừa ở Đồng Tháp',{a:'middle',b:1,s:13})
 +o(100,20,20,34,15,function(i){return i<23?'#c62828':'#ffcc80'})+c(170,134,'đỏ: 23 người đã vỡ',{a:'middle',b:1,s:13})+c(170,156,'già, nam, nghèo thì nhiều hơn',{a:'middle',s:12.5}))
};
})();
