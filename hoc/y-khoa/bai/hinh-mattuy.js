/* Hình tự vẽ cho ykc8 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_MATTUY={
muoinam:svg(176,c(170,20,'100 người có sỏi im, sau 10 năm',{a:'middle',b:1,s:13.5})
 +o(100,20,20,34,15,function(i){return i<19?'#e53935':'#c8e6c9'})+c(170,132,'đỏ: 19 người có chuyện',{a:'middle',b:1,s:13})+c(170,154,'xanh: 81 người vẫn yên',{a:'middle',b:1,s:13})),
bacho:svg(196,c(170,18,'Ba chỗ sỏi có thể kẹt',{a:'middle',b:1,s:14})
 +"<path d='M20 40 Q90 20 170 36 Q150 76 70 78 Q22 74 20 40 Z' fill='#bc8f6f'/><ellipse cx='96' cy='102' rx='26' ry='30' fill='#aed581' stroke='#558b2f'/><path d='M118 86 Q140 84 158 92 M150 60 V150 Q152 164 176 168' fill='none' stroke='#7cb342' stroke-width='9'/><path d='M186 128 Q250 108 326 116 Q330 140 262 146 Q204 152 186 128 Z' fill='#ffcc80'/><path d='M310 128 Q230 128 192 150 L176 166' fill='none' stroke='#ef6c00' stroke-width='4'/>"
 +[[128,86,'1'],[151,124,'2'],[178,168,'3']].map(function(d){return "<circle cx='"+d[0]+"' cy='"+d[1]+"' r='11' fill='#b71c1c'/><text x='"+d[0]+"' y='"+(d[1]+5)+"' text-anchor='middle' font-size='13' font-weight='700' fill='#fff'>"+d[2]+"</text>"}).join('')
 +c(84,58,'gan',{a:'middle',s:12})+c(92,108,'túi mật',{a:'middle',s:11.5})+c(270,132,'tuỵ',{a:'middle',s:12})+c(182,64,'1: đau từng cơn',{s:12})+c(182,84,'2: vàng da, sốt',{s:12})+c(204,186,'3: viêm tuỵ',{s:12})),
bado:svg(140,c(170,20,'Ba dấu đi cùng nhau',{a:'middle',b:1,s:14})
 +[['Đau','bụng trên','#ffcdd2'],['Sốt','rét run','#ffe0b2'],['Vàng','mắt, da','#fff59d']].map(function(d,i){var x=60+i*110;return "<circle cx='"+x+"' cy='70' r='38' fill='"+d[2]+"'/>"+c(x,68,d[0],{a:'middle',b:1,s:14})+c(x,86,d[1],{a:'middle',s:11.5})}).join('')+c(170,130,'đủ ba: tới viện ngay',{a:'middle',b:1,s:13})),
khang:svg(136,c(170,20,'133 mẫu E. coli ở Hà Nội',{a:'middle',b:1,s:14})
 +"<rect x='20' y='40' width='300' height='34' rx='6' fill='#a5d6a7'/><rect x='20' y='40' width='174' height='34' rx='6' fill='#e53935'/>"
 +c(20,98,'đỏ: 77 mẫu kháng nhiều kháng sinh',{s:12.5})+c(20,120,'xanh: 56 mẫu còn lại',{s:12.5})),
baloi:svg(160,c(170,20,'Ba lối vào viêm tuỵ',{a:'middle',b:1,s:14})
 +[['Sỏi mật','#c5e1a5'],['Rượu','#ffcc80'],['Mỡ máu cao','#fff59d']].map(function(d,i){var y=34+i*40;return "<rect x='14' y='"+y+"' width='118' height='32' rx='8' fill='"+d[1]+"'/>"+c(73,y+21,d[0],{a:'middle',b:1,s:12.5})+"<path d='M136 "+(y+16)+" L214 90' stroke='#8d6e63' stroke-width='3'/>"}).join('')
 +"<circle cx='262' cy='90' r='44' fill='#ff8a65'/>"+c(262,87,'tuỵ',{a:'middle',b:1})+c(262,105,'bị viêm',{a:'middle',s:12})),
tailai:svg(178,c(170,20,'Trên 100 người, ai bị viêm tuỵ lại?',{a:'middle',b:1,s:13.5})
 +[['Sỏi, đã cắt túi',7,'#66bb6a'],['Do sỏi',12,'#ffb74d'],['Do rượu',29,'#e57373'],['Do mỡ máu',30,'#e53935']].map(function(d,i){var y=34+i*35;return c(12,y+18,d[0],{s:12.5})+"<rect x='122' y='"+y+"' width='"+(d[1]*5.6)+"' height='26' rx='5' fill='"+d[2]+"'/>"+c(130+d[1]*5.6,y+18,''+d[1],{b:1,s:13})}).join(''))
};
})();
