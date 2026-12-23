(function(){
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-family='sans-serif' font-size='"+(o.s||12)+"' fill='"+(o.f||'#222')+"' text-anchor='"+(o.a||'start')+"'"+(o.b?" font-weight='bold'":'')+">"+s+"</text>"}
function r(x,y,w,h,f,k,q){return "<rect x='"+x+"' y='"+y+"' width='"+w+"' height='"+h+"' rx='"+(q==null?8:q)+"' fill='"+f+"' stroke='"+(k||'none')+"'/>"}
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg' role='img'>"+r(0,0,340,h,'#fffaf0')+b+"</svg>"}
function mt(x,y,x2,y2){return "<line x1='"+x+"' y1='"+y+"' x2='"+x2+"' y2='"+y2+"' stroke='#666' stroke-width='2'/><path d='M"+(x2-5)+" "+(y2-7)+"L"+(x2+5)+" "+(y2-7)+"L"+x2+" "+y2+"z' fill='#666'/>"}
function vk(x,y){return "<path d='M"+x+" "+y+"q5 -8 10 0t10 0t10 0' fill='none' stroke='#1b5e20' stroke-width='4' stroke-linecap='round'/>"}
window.HINH_UTDD={
lop:svg(300,c(170,22,'Thành dạ dày cắt ngang: u ăn sâu tới đâu',{a:'middle',b:1,s:14})
 +c(12,42,'Phía trong lòng dạ dày',{s:11.5,f:'#555'})
 +[['Niêm mạc','T1a','#f8c9b8',34],['Lớp dưới niêm mạc','T1b','#fbe3c0',38],['Lớp cơ','T2','#e59a8a',46],['Mô dưới lớp vỏ','T3','#f7e7a8',34],['Lớp vỏ ngoài','T4a','#c9d8ee',24]].reduce(function(o,x){o.s+=r(12,o.y,220,x[3],x[2],'#fff',0)+c(20,o.y+x[3]/2+4,x[0])+c(322,o.y+x[3]/2+5,x[1],{b:1,s:14,a:'end'});o.y+=x[3];return o},{y:50,s:''}).s
 +"<path d='M150 50 L212 50 L190 162 L172 162 Z' fill='#5d2a2a' opacity='.85'/>"+c(181,72,'u',{f:'#fff',a:'middle',b:1})
 +c(12,246,'Gan, tuỵ, lách ở sát bên ngoài')+c(322,246,'T4b',{b:1,s:14,a:'end'})
 +c(12,272,'U trong hình đã tới lớp cơ: T2.',{b:1})+c(12,290,'T1 gọi là ung thư sớm.',{f:'#2e7d32',b:1})),
song:svg(190,c(170,22,'So với người không bệnh, sau 5 năm còn sống',{a:'middle',b:1,s:13})
 +[['Còn nằm trong dạ dày',75,'#7fb069'],['Tới hạch hoặc tạng sát bên',35,'#efb27b'],['Đã di căn xa',7,'#b3261e']].map(function(x,i){var y=38+i*44;return c(12,y+12,x[0],{b:1})+r(12,y+18,280,16,'#eee',null,3)+r(12,y+18,x[1]*2.8,16,x[2],null,3)+c(300,y+31,x[1]+'%',{b:1})}).join('')
 +c(12,182,'Số của Mỹ, tính trên nhóm lớn, không đoán được một người',{s:11,f:'#555'})),
han:svg(214,c(170,22,'Hàn Quốc: khả năng mất vì ung thư dạ dày',{a:'middle',b:1,s:13})+c(170,39,'Người chưa từng soi tính là 100',{a:'middle',s:11.5})
 +[['Chưa từng kiểm tra',100,'#b3261e'],['Chỉ chụp X-quang',98,'#d98c7e'],['Nội soi 1 lần',60,'#efb27b'],['Nội soi 2 lần',32,'#a9c98a'],['Nội soi từ 3 lần',19,'#5f9e4a']].map(function(x,i){var y=52+i*31;return c(12,y+16,x[0])+r(140,y,x[1]*1.55,22,x[2],null,3)+c(145+x[1]*1.55,y+16,String(x[1]),{b:1})}).join('')),
som:svg(262,c(170,22,'Biết sớm hơn chưa chắc sống lâu hơn',{a:'middle',b:1,s:14})
 +c(12,46,'Người A: đợi có triệu chứng',{b:1})+"<line x1='12' y1='72' x2='300' y2='72' stroke='#888' stroke-width='3'/>"
 +"<circle cx='220' cy='72' r='6' fill='#a86400'/><circle cx='300' cy='72' r='6' fill='#222'/>"+c(214,60,'biết: 67 tuổi',{a:'middle',s:11.5})+c(328,60,'mất: 70',{a:'end',s:11.5})+c(12,94,'Sống sau khi biết: 3 năm')
 +c(12,126,'Người B: đi soi, nhưng chữa không thay đổi gì',{b:1})+"<line x1='12' y1='152' x2='300' y2='152' stroke='#888' stroke-width='3'/>"
 +"<circle cx='120' cy='152' r='6' fill='#a86400'/><circle cx='300' cy='152' r='6' fill='#222'/>"+c(120,140,'biết: 63 tuổi',{a:'middle',s:11.5})+c(328,140,'mất: 70',{a:'end',s:11.5})+c(12,174,'Sống sau khi biết: 7 năm')
 +r(12,190,316,60,'#fff3d6','#a86400')+c(22,212,'7 năm nghe hơn 3 năm, mà cả hai cùng mất ở tuổi 70.')+c(22,234,'Phải so số người mất, đừng so số năm từ lúc biết.',{b:1})),
hai:svg(236,c(170,22,'Hai kiểu mọc của ung thư tuyến dạ dày',{a:'middle',b:1,s:14})
 +r(12,36,150,110,'#fdeee6','#c98')+r(178,36,150,110,'#fdeee6','#c98')
 +"<path d='M12 118 H54 Q62 60 88 60 Q114 60 122 118 H162' fill='none' stroke='#a5574a' stroke-width='3'/>"
 +[[72,92],[90,82],[104,96],[84,106]].map(function(p){return "<circle cx='"+p[0]+"' cy='"+p[1]+"' r='8' fill='none' stroke='#5d2a2a' stroke-width='3'/>"}).join('')
 +"<path d='M178 70 H328' stroke='#a5574a' stroke-width='3'/>"
 +[[190,86],[206,104],[220,90],[236,120],[250,98],[266,112],[282,88],[298,106],[314,94],[228,134],[276,134],[200,128],[306,130]].map(function(p){return "<circle cx='"+p[0]+"' cy='"+p[1]+"' r='4' fill='#5d2a2a'/>"}).join('')
 +c(87,166,'Thể ruột',{a:'middle',b:1})+c(253,166,'Thể lan toả',{a:'middle',b:1})
 +c(87,184,'tế bào kết thành ống',{a:'middle',s:11.5})+c(87,200,'thành khối, dễ thấy hơn',{a:'middle',s:11.5})
 +c(253,184,'tế bào rời, len trong thành',{a:'middle',s:11.5})+c(253,200,'thành dày cứng, khó thấy',{a:'middle',s:11.5})+c(170,224,'Hình vẽ để hiểu, không phải ảnh kính hiển vi',{a:'middle',s:11,f:'#555'}))
};
})();