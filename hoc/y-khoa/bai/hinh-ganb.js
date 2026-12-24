/* Hình tự vẽ cho ykc7 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_GANB={
bachang:svg(170,c(170,20,'Ba chặng, kéo dài vài chục năm',{a:'middle',b:1,s:14})
 +[['Viêm','đánh rồi mọc lại','#ffe0b2'],['Xơ gan','sẹo chặn máu','#d7a77a'],['Ung thư','thường trên gan sẹo','#ef9a9a']].map(function(d,i){var x=10+i*110;return "<path d='M"+(x+8)+" 96 Q"+(x+4)+" 44 "+(x+56)+" 44 Q"+(x+100)+" 46 "+(x+98)+" 72 Q"+(x+78)+" 74 "+(x+58)+" 92 Q"+(x+34)+" 110 "+(x+8)+" 96 Z' fill='"+d[2]+"' stroke='#6d4c41'/>"+(i?"<path d='M"+(x+20)+" 86 L"+(x+40)+" 58 M"+(x+36)+" 92 L"+(x+60)+" 54 M"+(x+56)+" 82 L"+(x+80)+" 56' stroke='#6d4c41' stroke-width='2'/>":"")+(i===2?"<circle cx='"+(x+50)+"' cy='72' r='10' fill='#b71c1c'/>":"")+c(x+52,128,d[0],{a:'middle',b:1,s:13})+c(x+52,146,d[1],{a:'middle',s:11.5})}).join('')+c(170,166,'chặn được ở cả ba chỗ',{a:'middle',s:12})),
tuoi:svg(156,c(170,20,'Nhiễm rồi, bao nhiêu người mang mãi?',{a:'middle',b:1,s:13.5})
 +[['Lúc mới sinh, còn nhỏ',95,'#e53935'],['Lúc đã lớn',5,'#43a047']].map(function(d,i){var y=34+i*56;return c(16,y+14,d[0],{b:1,s:12.5})+"<rect x='16' y='"+(y+20)+"' width='250' height='24' rx='6' fill='#eeeeee'/><rect x='16' y='"+(y+20)+"' width='"+(d[1]*2.5)+"' height='24' rx='6' fill='"+d[2]+"'/>"+c(274,y+38,(i?'dưới 5':'95'),{b:1,s:13})}).join('')),
lop:svg(156,c(170,20,'Một phòng 40 phụ huynh',{a:'middle',b:1,s:14})
 +o(40,10,34,38,27,function(i){return (i===3||i===17||i===22||i===36)?'#e53935':'#c8e6c9'})),
bacau:svg(178,c(170,20,'Ba câu hỏi, đúng thứ tự',{a:'middle',b:1,s:14})
 +[['1','Có vi rút không?','HBsAg','#ffcdd2'],['2','Đang hoạt động không?','lượng vi rút, men gan','#ffe0b2'],['3','Gan đã sẹo chưa?','độ cứng gan, siêu âm','#c5cae9']].map(function(d,i){var y=32+i*48;return "<rect x='12' y='"+y+"' width='316' height='42' rx='10' fill='"+d[3]+"'/><circle cx='36' cy='"+(y+21)+"' r='13' fill='#fff'/>"+c(36,y+26,d[0],{a:'middle',b:1})+c(60,y+18,d[1],{b:1,s:13})+c(60,y+35,d[2],{s:12})}).join('')),
mui:svg(170,c(170,20,'Miền Trung: trên 100 người, ai mang?',{a:'middle',b:1,s:13.5})
 +[['20–39 tuổi',8,18],['1–19 tuổi',2,188]].map(function(d){return Array.from({length:100},function(_,i){return "<rect x='"+(d[2]+(i%10)*13)+"' y='"+(34+Math.floor(i/10)*10)+"' width='11' height='8' rx='2' fill='"+(i<d[1]?'#e53935':'#c8e6c9')+"'/>"}).join('')+c(d[2]+65,152,d[0]+': '+d[1],{a:'middle',b:1,s:13})}).join('')),
nhanha:svg(170,c(170,20,'Tờ giấy gan nhà cô Thu',{a:'middle',b:1,s:14})
 +[['','Có?','Hoạt động?','Sẹo?'],['Mẹ, 63','trống','trống','trống'],['Cô Thu','có','trống','trống'],['Hai con','đã tiêm','–','–']].map(function(r,j){var y=32+j*33;return r.map(function(v,i){var x=[8,88,164,256][i],w=[78,74,90,76][i];return "<rect x='"+x+"' y='"+y+"' width='"+w+"' height='30' rx='4' fill='"+(j===0?'#eceff1':(v==='trống'?'#ffcdd2':'#f1f8e9'))+"'/>"+c(x+w/2,y+20,v,{a:'middle',s:12,b:(j===0||i===0)?1:0})}).join('')}).join(''))
};
})();
