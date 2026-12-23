/* Hình tự vẽ cho yka6 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_VIEMTAI={
ong:svg(206,c(170,20,'Cái ống thoát dịch của tai giữa',{a:'middle',b:1,s:14})
 +[[8,'Trẻ nhỏ','ngắn, nằm ngang: dễ ứ',150,102],[176,'Người lớn','dài, dốc xuống: dễ thoát',318,142]].map(function(d,i){var x=d[0];return "<circle cx='"+(x+40)+"' cy='88' r='25' fill='"+(i?'#e3f2fd':'#ffe0b2')+"' stroke='#555'/>"+(i?'':"<path d='M"+(x+16)+" 94 A25 25 0 0 0 "+(x+64)+" 94 z' fill='#ffb300'/>")+"<path d='M"+(x+16)+" 66 V110' stroke='#b3261e' stroke-width='3'/><path d='M"+(x+63)+" 96 L"+d[3]+" "+d[4]+"' stroke='"+(i?'#1565c0':'#ef6c00')+"' stroke-width='"+(i?9:6)+"' fill='none'/>"+c(x+76,48,d[1],{a:'middle',b:1})+c(x+76,176,d[2],{a:'middle',s:11})}).join('')
 +c(170,198,'Vạch đỏ: màng nhĩ. Vòng tròn: tai giữa. Vệt dài: vòi nhĩ.',{a:'middle',s:10.5})),
can:svg(206,c(170,20,'Kháng sinh cho viêm tai nhẹ: được và mất',{a:'middle',b:1,s:13})
 +c(12,48,'20 em uống: 1 em hết đau nhờ thuốc (ngày 2–3)',{s:11.5})+o(20,20,12,56,15,function(i){return i<1?'#2e7d32':'#ddd'})
 +c(12,106,'14 em uống: 1 em nôn, tiêu chảy hoặc ban vì thuốc',{s:11.5})+o(14,14,12,114,15,function(i){return i<1?'#b3261e':'#ddd'})
 +c(170,162,'Sau 24 giờ: 60 trên 100 em đã đỡ,',{a:'middle',b:1})+c(170,180,'uống hay không uống đều như nhau',{a:'middle'})),
duong:svg(218,c(170,20,'Khi nào chờ, khi nào không',{a:'middle',b:1,s:14})
 +[['Sưng sau tai, lơ mơ, cứng cổ, co giật','Đi ngay','#ffebee','#b3261e'],['Dưới 2 tuổi viêm hai tai; chảy mủ; mệt','Khám trong ngày, thường cần kháng sinh','#fff3e0','#ef6c00'],['Lớn hơn, một tai, vẫn chơi','Giảm đau, canh 2–3 ngày, không khá thì khám','#e8f5e9','#2e7d32']].map(function(d,i){var y=34+i*60;return "<rect x='10' y='"+y+"' width='320' height='50' rx='8' fill='"+d[2]+"' stroke='"+d[3]+"'/>"+c(20,y+20,d[0],{b:1,s:12})+c(20,y+39,d[1],{s:12})}).join('')),
dich:svg(170,c(170,20,'Hết đau rồi, dịch cạn dần',{a:'middle',b:1,s:14})
 +[['Tuần 1',24,'đau'],['Tuần 3',15,'nghe đục'],['Tuần 6',4,'gần cạn'],['3 tháng',0,'còn thì đi đo']].map(function(d,i){var x=48+i*82;return "<circle cx='"+x+"' cy='76' r='26' fill='#fff' stroke='#555'/>"+(d[1]?"<rect x='"+(x-19)+"' y='"+(94-d[1])+"' width='38' height='"+d[1]+"' rx='5' fill='#ffb300'/>":'')+c(x,122,d[0],{a:'middle',b:1})+c(x,140,d[2],{a:'middle',s:11})}).join('')+c(170,162,'Hình minh hoạ; mỗi trẻ nhanh chậm khác nhau',{a:'middle',s:10.5})),
thu:svg(170,c(170,20,'Thử tai: đứng sau, nói thầm',{a:'middle',b:1,s:14})
 +"<circle cx='60' cy='90' r='15' fill='#ffcc80'/><circle cx='170' cy='90' r='12' fill='#ffab91'/><circle cx='280' cy='62' r='15' fill='#90caf9'/><circle cx='280' cy='118' r='15' fill='#fff' stroke='#1565c0' stroke-dasharray='4 3'/><path d='M262 66 L190 84 M262 114 L190 97' stroke='#1565c0' stroke-dasharray='5 4'/>"
 +c(60,124,'người chơi',{a:'middle',s:11})+c(60,138,'trước mặt',{a:'middle',s:11})+c(170,124,'con',{a:'middle',b:1})+c(280,40,'bạn: lần 1',{a:'middle',s:11})+c(280,150,'bạn: lần 2',{a:'middle',s:11}))
};
})();
