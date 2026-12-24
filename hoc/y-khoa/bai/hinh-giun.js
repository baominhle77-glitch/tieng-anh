/* Hình tự vẽ cho yka21 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_GIUN={
loivao:svg(176,c(170,20,'Ba con giun, ba cửa vào',{a:'middle',b:1,s:14})
 +[['Giun kim','tay, móng tay','rửa tay, cắt móng','#fff9c4'],['Giun đũa','rau, đất, tay bẩn','rửa rau, nấu chín','#dcedc8'],['Giun móc','da bàn chân trần','đi dép','#ffccbc']].map((d,i)=>"<rect x='8' y='"+(32+i*47)+"' width='324' height='41' rx='9' fill='"+d[3]+"'/>"+c(18,57+i*47,d[0],{b:1,s:13})+c(96,57+i*47,d[1],{s:12})+c(324,57+i*47,'chặn: '+d[2],{s:12,a:'end'})).join('')),
vongkim:svg(190,c(170,20,'Vòng lây của giun kim',{a:'middle',b:1,s:14})
 +"<circle cx='170' cy='108' r='56' fill='none' stroke='#90a4ae' stroke-width='3' stroke-dasharray='7 5'/>"
 +[[170,46,'Đêm: đẻ trứng'],[270,104,'Gãi, trứng dính móng'],[170,172,'Tay lên miệng'],[70,104,'1–2 tháng thành giun']].map(d=>"<rect x='"+(d[0]-68)+"' y='"+(d[1]-15)+"' width='136' height='25' rx='8' fill='#fff9c4' stroke='#fbc02d'/>"+c(d[0],d[1]+2,d[2],{a:'middle',s:12})).join('')),
vietnam:svg(130,c(170,20,'Trẻ có giun, trên 100 em',{a:'middle',b:1,s:14})
 +c(8,56,'Mèo Vạc, mọi giun',{s:12})+"<rect x='130' y='40' width='152' height='24' rx='4' fill='#ef9a9a'/>"+c(290,57,'76',{b:1})
 +c(8,94,'Đắk Lắk, giun móc',{s:12})+"<rect x='130' y='78' width='28' height='24' rx='4' fill='#ffcc80'/>"+c(166,95,'14',{b:1})+c(170,122,'Hai nơi thử bằng hai cách khác nhau',{a:'middle',s:12})),
bang:svg(146,c(170,20,'Dán băng dính buổi sáng',{a:'middle',b:1,s:14})
 +[['1','Vừa ngủ dậy','chưa rửa'],['2','Áp băng trong','vào nếp da'],['3','Dán lên kính','đem đi soi']].map((d,i)=>"<rect x='"+(8+i*110)+"' y='34' width='104' height='78' rx='9' fill='#e3f2fd'/>"+c(60+i*110,56,d[0],{a:'middle',b:1,s:16})+c(60+i*110,78,d[1],{a:'middle',s:12})+c(60+i*110,98,d[2],{a:'middle',s:12})).join('')+c(170,134,'Làm ba buổi sáng liền',{a:'middle',b:1,s:12})),
bui:svg(150,c(170,20,'Búi giun nút ruột non',{a:'middle',b:1,s:14})
 +"<path d='M10 52 C70 40 110 40 140 54 M10 104 C70 116 110 116 140 102' stroke='#fb8c00' stroke-width='4' fill='none'/><path d='M200 66 H330 M200 90 H330' stroke='#fb8c00' stroke-width='4'/><path d='M140 54 Q170 60 200 66 M140 102 Q170 96 200 90' stroke='#fb8c00' stroke-width='4' fill='none'/><g stroke='#c2185b' stroke-width='4' fill='none'><path d='M120 66 q24 34 60 8'/><path d='M118 90 q30 -34 62 -4'/><path d='M126 78 q28 20 58 0'/><path d='M130 98 q20 -40 48 -24'/></g>"
 +c(60,82,'ruột căng',{a:'middle',s:12})+c(266,82,'ruột xẹp',{a:'middle',s:12})+c(170,140,'Đau quặn, nôn, chướng: đi viện',{a:'middle',b:1,s:12,f:'#c62828'})),
hailieu:svg(150,c(170,20,'Hai liều, cách 14 ngày',{a:'middle',b:1,s:14})
 +"<path d='M30 74 H310' stroke='#78909c' stroke-width='3'/><circle cx='50' cy='74' r='15' fill='#66bb6a'/><circle cx='270' cy='74' r='15' fill='#66bb6a'/><g fill='#ffb300'><circle cx='110' cy='74' r='6'/><circle cx='150' cy='74' r='6'/><circle cx='190' cy='74' r='6'/></g>"
 +c(50,46,'ngày 1',{a:'middle',b:1,s:12})+c(270,46,'ngày 15',{a:'middle',b:1,s:12})+c(50,112,'giết giun',{a:'middle',s:12})+c(150,112,'trứng sót nở ra',{a:'middle',s:12})+c(270,112,'giết lứa mới',{a:'middle',s:12})+c(170,140,'Cả nhà cùng ngày',{a:'middle',b:1,s:12})),
taobon:svg(124,c(170,20,'114 trẻ giun kim khó dứt',{a:'middle',b:1,s:14})
 +"<rect x='14' y='38' width='300' height='34' fill='#d7ccc8'/><rect x='314' y='38' width='12' height='34' fill='#a5d6a7'/>"
 +c(164,60,'96 trên 100 em có táo bón',{a:'middle',b:1,s:13})+c(170,100,'Trị cả táo lẫn giun: chỉ khoảng 3 trên 100 thất bại',{a:'middle',s:12})),
xaphong:svg(170,c(170,20,'Nhiễm lại, trên 100 học sinh',{a:'middle',b:1,s:14})
 +[['Không xà phòng',29,'#ef9a9a'],['Có xà phòng',14,'#a5d6a7'],['Không cắt móng',26,'#ef9a9a'],['Cắt móng mỗi tuần',17,'#a5d6a7']].map((d,i)=>c(8,51+i*31,d[0],{s:12})+"<rect x='140' y='"+(35+i*31)+"' width='"+(d[1]*5.5)+"' height='22' rx='4' fill='"+d[2]+"'/>"+c(147+d[1]*5.5,51+i*31,d[1],{b:1,s:13})).join(''))
};
})();
