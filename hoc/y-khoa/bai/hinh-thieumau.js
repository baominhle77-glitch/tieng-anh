/* Hình tự vẽ cho yka18 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_THIEUMAU={
xe:svg(130,c(170,20,'Xưởng làm xe chở oxy',{a:'middle',b:1,s:14})
 +[[8,'đủ sắt',5,17,'#e53935'],[176,'thiếu sắt',3,10,'#ef9a9a']].map(function(d){var s="<rect x='"+d[0]+"' y='30' width='156' height='92' rx='10' fill='#fafafa' stroke='#bdbdbd'/>"+c(d[0]+78,50,d[1],{a:'middle',b:1,s:13.5});for(var i=0;i<d[2];i++){s+="<circle cx='"+(d[0]+28+(i%3)*50)+"' cy='"+(72+Math.floor(i/3)*32)+"' r='"+(d[3]-3)+"' fill='"+d[4]+"'/>"}return s}).join('')),
kho:svg(150,c(170,18,'Kho sắt vơi, nhu cầu lên',{a:'middle',b:1,s:14})
 +"<path d='M40 26 V120 H325' fill='none' stroke='#777' stroke-width='2'/><path d='M40 40 Q130 46 175 82 T320 114' fill='none' stroke='#e53935' stroke-width='4'/><path d='M40 108 Q140 100 180 78 T320 38' fill='none' stroke='#1e88e5' stroke-width='4'/><path d='M178 28 V120' stroke='#999' stroke-dasharray='4 4'/>"
 +c(54,62,'kho mang từ mẹ',{s:12.5,b:1,f:'#c62828'})+c(214,40,'bé cần',{s:12.5,b:1,f:'#1565c0'})+c(178,138,'khoảng 6 tháng',{a:'middle',s:12.5,b:1})),
sua:svg(130,c(170,20,'Bụng bé có hạn',{a:'middle',b:1,s:14})
 +[[20,78,'nhiều sữa'],[190,28,'sữa vừa đủ']].map(function(d){return "<rect x='"+d[0]+"' y='30' width='130' height='78' rx='12' fill='#ffcc80'/><rect x='"+d[0]+"' y='"+(108-d[1])+"' width='130' height='"+d[1]+"' rx='12' fill='#ffffff' stroke='#90a4ae'/>"+c(d[0]+65,102,'sữa',{a:'middle',s:13,b:1})+(d[1]<40?c(d[0]+65,58,'thịt, trứng, rau',{a:'middle',s:13,b:1}):'')+c(d[0]+65,125,d[2],{a:'middle',b:1,s:13})}).join('')),
ro:svg(120,c(170,20,'Sắt đi đâu mất?',{a:'middle',b:1,s:14})
 +[['ăn vào ít','#fff59d'],['hút kém','#ffcc80'],['rò máu','#ef9a9a'],['lớn nhanh','#a5d6a7']].map(function(d,i){var x=8+(i%2)*166,y=32+Math.floor(i/2)*44;return "<rect x='"+x+"' y='"+y+"' width='158' height='36' rx='8' fill='"+d[1]+"'/>"+c(x+79,y+23,d[0],{a:'middle',b:1,s:13.5})}).join('')),
phieu:svg(130,c(170,20,'Ba câu hỏi trên tờ xét nghiệm',{a:'middle',b:1,s:14})
 +[['1','Huyết sắc tố','thiếu máu không?','#ef9a9a'],['2','Cỡ hồng cầu','to hay nhỏ?','#ffcc80'],['3','Ferritin','kho còn sắt không?','#90caf9']].map(function(d,i){var y=30+i*32;return "<rect x='8' y='"+y+"' width='324' height='27' rx='7' fill='"+d[3]+"'/>"+c(18,y+18,d[0]+'. '+d[1],{b:1,s:13})+c(178,y+18,d[2],{s:13})}).join('')),
chia:svg(130,c(170,20,'Cỡ hồng cầu chia số hồng cầu',{a:'middle',b:1,s:14})
 +"<rect x='20' y='56' width='150' height='24' fill='#ce93d8'/><rect x='170' y='56' width='150' height='24' fill='#ef9a9a'/><path d='M170 46 V90' stroke='#333' stroke-width='3'/>"
 +c(170,40,'13',{a:'middle',b:1,s:14})+c(95,73,'dưới 13',{a:'middle',b:1,s:13})+c(245,73,'trên 13',{a:'middle',b:1,s:13})+c(95,104,'nghĩ tan máu',{a:'middle',s:13})+c(95,120,'di truyền',{a:'middle',s:13})+c(245,104,'nghĩ thiếu sắt',{a:'middle',s:13})),
lai:svg(120,c(170,20,'Thử lại sau một tháng',{a:'middle',b:1,s:14})
 +"<rect x='8' y='34' width='156' height='72' rx='10' fill='#c8e6c9'/><rect x='176' y='34' width='156' height='72' rx='10' fill='#ffcdd2'/>"
 +c(86,58,'tăng hơn 1',{a:'middle',b:1,s:13.5})+c(86,80,'đúng thiếu sắt,',{a:'middle',s:12.5})+c(86,97,'uống tiếp đầy kho',{a:'middle',s:12.5})+c(254,58,'không tăng',{a:'middle',b:1,s:13.5})+c(254,80,'tìm chỗ rò,',{a:'middle',s:12.5})+c(254,97,'tìm bệnh khác',{a:'middle',s:12.5}))
};
})();
