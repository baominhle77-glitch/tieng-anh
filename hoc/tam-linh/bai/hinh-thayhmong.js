/* Hình tự vẽ cho tlc4106 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_THAYHMONG={
muoihai:svg(160,c(170,20,'Mười hai phần hồn',{a:'middle',b:1,s:14})
 +[0,1,2,3,4,5,6,7,8,9,10,11].map(function(i){var x=30+(i%6)*56,y=54+Math.floor(i/6)*44;return i==8?"<circle cx='"+x+"' cy='"+y+"' r='15' fill='none' stroke='#c62828' stroke-width='2.5' stroke-dasharray='4 4'/>":"<circle cx='"+x+"' cy='"+y+"' r='15' fill='#ffcc80' stroke='#ef6c00'/>"}).join('')
 +c(170,146,'vòng đứt nét: một phần đi lạc, người sinh ốm',{a:'middle',s:12.5})),
buoile:svg(178,c(170,20,'Buổi lễ đi theo thứ tự nào?',{a:'middle',b:1,s:14})
 +[['1','Xem hương, tìm hồn','#e1f5fe'],['2','Xin thả, dắt hồn về','#fff9c4'],['3','Chờ xem có khá không','#ffe0b2'],['4','Khá rồi mới tạ','#c8e6c9']].map(function(d,i){var y=32+i*36;return "<rect x='14' y='"+y+"' width='312' height='30' rx='9' fill='"+d[2]+"'/><circle cx='34' cy='"+(y+15)+"' r='11' fill='#6d4c41'/><text x='34' y='"+(y+20)+"' text-anchor='middle' font-size='13' fill='#fff'>"+d[0]+"</text>"+c(58,y+20,d[1],{b:1,s:13})}).join('')),
chitrang:svg(150,c(170,20,'Mỗi sợi chỉ, một lời chúc',{a:'middle',b:1,s:14})
 +"<path d='M10 74 H214 Q236 62 262 64 L312 62 Q324 68 312 74 L276 78 L322 82 Q330 90 318 94 L276 92 L312 102 Q316 112 304 110 L256 108 Q232 112 214 106 H10 Z' fill='#e0ac7e' stroke='#a9713f'/>"
 +[0,1,2,3,4].map(function(i){return "<path d='M"+(120+i*17)+" 73 V107' stroke='#fff' stroke-width='6'/><path d='M"+(120+i*17)+" 73 l-5 -12' stroke='#bdbdbd' stroke-width='3'/>"}).join('')+c(170,138,'“con mau khoẻ”, “về đi nương với bác”',{a:'middle',s:12.5})),
muoilam:svg(166,c(170,20,'Hỏi 15 thầy cúng',{a:'middle',b:1,s:14})
 +[['Ung thư có phần do mất hồn',14,'#ef6c00'],['Sẵn lòng làm cùng bác sĩ',9,'#2e7d32'],['Đã từng làm cùng',3,'#1565c0']].map(function(d,i){var y=42+i*42,s='';for(var j=0;j<15;j++)s+="<rect x='"+(14+j*20)+"' y='"+(y+7)+"' width='16' height='16' rx='4' fill='"+(j<d[1]?d[2]:'#e0e0e0')+"'/>";return c(14,y,d[0]+': '+d[1],{b:1,s:12.5})+s}).join(''))
};
})();
