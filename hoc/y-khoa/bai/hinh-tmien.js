/* Hình tự vẽ cho ykb27 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_TMIEN={
dat:svg(150,c(170,20,'B12 cần người dắt mới qua cửa ruột',{a:'middle',b:1,s:14})
 +"<rect x='6' y='32' width='328' height='48' rx='8' fill='#e8f5e9'/><rect x='6' y='88' width='328' height='48' rx='8' fill='#ffebee'/>"
 +"<circle cx='96' cy='56' r='13' fill='#e53935'/><circle cx='124' cy='56' r='13' fill='#1e88e5'/><path d='M146 56 H214' stroke='#2e7d32' stroke-width='4'/><path d='M214 48 L228 56 L214 64Z' fill='#2e7d32'/>"
 +"<circle cx='110' cy='112' r='13' fill='#e53935'/><path d='M132 112 H214' stroke='#c62828' stroke-width='3' stroke-dasharray='6 5'/><rect x='218' y='96' width='6' height='32' fill='#c62828'/>"
 +c(42,60,'khoẻ',{a:'middle',b:1,s:13})+c(42,116,'bệnh',{a:'middle',b:1,s:13})+c(282,60,'vào máu',{a:'middle',b:1,s:13})+c(282,116,'trôi ra ngoài',{a:'middle',b:1,s:13})+c(170,148,'đỏ: B12, xanh: yếu tố nội',{a:'middle',s:12})),
day:svg(150,c(170,20,'Một chỗ hỏng, nhiều nơi kêu',{a:'middle',b:1,s:14})
 +"<path d='M42 52 q30 -16 40 12 q8 36 -26 44 q-30 4 -34 -14 q26 2 26 -20 q0 -12 -6 -22Z' fill='#ef9a9a' stroke='#c62828' stroke-width='2'/>"
 +[['thiếu máu: mệt, nhợt',34,'#ffcdd2'],['thần kinh: tê chân, quên',72,'#bbdefb'],['miệng: lưỡi đỏ rát',110,'#ffe0b2']].map(function(d){return "<path d='M92 78 L138 "+(d[1]+15)+"' stroke='#78909c' stroke-width='2.5'/><rect x='140' y='"+d[1]+"' width='192' height='30' rx='7' fill='"+d[2]+"'/>"+c(236,d[1]+20,d[0],{a:'middle',b:1,s:13})}).join('')
 +c(52,132,'dạ dày êm',{a:'middle',b:1,s:13})),
vung:svg(150,c(170,20,'Teo ở đâu nói lên thủ phạm',{a:'middle',b:1,s:14})
 +[[14,'#ef5350','#a5d6a7','tự miễn'],[184,'#a5d6a7','#ef5350','HP, lúc đầu']].map(function(d){var x=d[0];return "<rect x='"+(x+10)+"' y='34' width='66' height='56' rx='20' fill='"+d[1]+"'/><rect x='"+(x+30)+"' y='84' width='66' height='30' rx='13' fill='"+d[2]+"'/>"+c(x+104,60,'thân',{a:'middle',s:13})+c(x+116,104,'hang',{a:'middle',s:13})+c(x+60,136,d[3],{a:'middle',b:1,s:14})}).join('')),
moc:svg(110,c(170,20,'Tê chân: đồng hồ sáu tháng',{a:'middle',b:1,s:14})
 +"<rect x='14' y='38' width='190' height='26' rx='6' fill='#81c784'/><rect x='204' y='38' width='122' height='26' rx='6' fill='#ef9a9a'/><path d='M204 32 V74' stroke='#333' stroke-width='3'/>"
 +c(109,56,'chữa: dễ hồi hơn',{a:'middle',b:1,s:13})+c(265,56,'có thể ở lại',{a:'middle',b:1,s:13})+c(14,88,'bắt đầu tê',{s:12.5})+c(204,88,'6 tháng',{a:'middle',b:1,s:12.5})),
nghin:svg(130,c(170,20,'Ví dụ: trong 200 người',{a:'middle',b:1,s:14})
 +o(200,25,8,32,6,function(i){return i<1?'#e53935':'#cfd8dc'})+o(200,25,182,32,6,function(i){return i<2?'#e53935':'#cfd8dc'})
 +c(82,100,'không bệnh: 1 người',{a:'middle',b:1,s:13})+c(256,100,'có bệnh: 2 người',{a:'middle',b:1,s:13})+c(170,122,'gấp đôi, mà vẫn là số nhỏ',{a:'middle',s:13}))
};
})();
