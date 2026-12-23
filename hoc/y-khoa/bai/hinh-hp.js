(function(){
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-family='sans-serif' font-size='"+(o.s||12)+"' fill='"+(o.f||'#222')+"' text-anchor='"+(o.a||'start')+"'"+(o.b?" font-weight='bold'":'')+">"+s+"</text>"}
function r(x,y,w,h,f,k,q){return "<rect x='"+x+"' y='"+y+"' width='"+w+"' height='"+h+"' rx='"+(q==null?8:q)+"' fill='"+f+"' stroke='"+(k||'none')+"'/>"}
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg' role='img'>"+r(0,0,340,h,'#fffaf0')+b+"</svg>"}
function mt(x,y,x2,y2){return "<line x1='"+x+"' y1='"+y+"' x2='"+x2+"' y2='"+y2+"' stroke='#666' stroke-width='2'/><path d='M"+(x2-5)+" "+(y2-7)+"L"+(x2+5)+" "+(y2-7)+"L"+x2+" "+y2+"z' fill='#666'/>"}
function vk(x,y){return "<path d='M"+x+" "+y+"q5 -8 10 0t10 0t10 0' fill='none' stroke='#1b5e20' stroke-width='4' stroke-linecap='round'/>"}
window.HINH_HP={
song:svg(262,c(170,22,'Vi khuẩn trốn acid ra sao',{a:'middle',b:1,s:14})
 +r(10,34,320,66,'#ffd9a0',null,0)+c(20,54,'Lòng dạ dày: rất chua',{b:1})+c(20,72,'Phần lớn vi khuẩn khác chết ở đây')
 +r(10,100,320,74,'#dff0f7',null,0)+c(20,118,'Lớp nhầy',{b:1})
 +"<ellipse cx='172' cy='148' rx='38' ry='19' fill='#bfe3c4'/>"+vk(157,150)+c(222,145,'Tự trung hoà',{f:'#1b5e20'})+c(222,161,'vùng quanh mình',{f:'#1b5e20'})+vk(56,158)
 +[0,1,2,3,4,5,6,7].map(function(i){return "<rect x='"+(10+i*40)+"' y='174' width='40' height='42' fill='#f6b9b3' stroke='#c9736a'/><circle cx='"+(30+i*40)+"' cy='198' r='6' fill='#a94442'/>"}).join('')
 +c(170,236,'Tế bào lót dạ dày: vi khuẩn bám vào, gây viêm',{a:'middle',b:1})+c(170,253,'Tế bào miễn dịch kéo tới nhưng không chạm được vi khuẩn',{a:'middle',s:11.5})),
duong:svg(332,c(170,22,'Từ nhiễm vi khuẩn tới bệnh',{a:'middle',b:1,s:14})
 +r(70,34,200,34,'#dff0f7','#2b7a9b')+c(170,56,'Nhiễm, thường từ nhỏ',{a:'middle'})+mt(170,68,170,88)
 +r(40,90,260,34,'#fff3d6','#a86400')+c(170,112,'Viêm mạn: gần như mọi người nhiễm',{a:'middle'})
 +mt(90,124,90,150)+mt(250,124,250,150)
 +r(10,152,155,50,'#fde3d8','#b3522b')+c(87,173,'Loét dạ dày,',{a:'middle'})+c(87,190,'loét tá tràng',{a:'middle'})
 +r(175,152,155,50,'#fde3d8','#b3522b')+c(252,173,'Teo niêm mạc,',{a:'middle'})+c(252,190,'dị sản ruột',{a:'middle'})
 +mt(250,202,250,228)+r(175,230,155,34,'#fdecea','#b3261e')+c(252,252,'Ung thư dạ dày',{a:'middle',b:1,f:'#b3261e'})
 +mt(87,202,87,228)+r(10,230,155,34,'#fdecea','#b3261e')+c(87,252,'Chảy máu, thủng',{a:'middle',b:1,f:'#b3261e'})
 +c(170,288,'Phần lớn người nhiễm dừng ở bậc viêm mạn.',{a:'middle'})+c(170,306,'Mũi tên là có thể xảy ra, không phải chắc chắn.',{a:'middle'})+c(170,324,'Diệt vi khuẩn sớm có thể chặn đường đi xuống.',{a:'middle',f:'#2e7d32',b:1})),
khang:svg(216,c(170,22,'Vi khuẩn kháng thuốc ở Việt Nam',{a:'middle',b:1,s:14})
 +[['Metronidazole',70,'trên 70%'],['Levofloxacin*',35,'khoảng 35%'],['Clarithromycin',30,'trên 30%'],['Amoxicillin',20,'khoảng 20%']].map(function(x,i){var y=38+i*36;return c(12,y+17,x[0])+r(112,y,x[1]*2,24,'#e58f7b',null,4)+c(118+x[1]*2,y+17,x[2],{b:1})}).join('')
 +c(12,196,'* Nguồn ghi cho cả nhóm fluoroquinolone',{f:'#555',s:11.5})),
bac:svg(286,c(170,22,'Càng xuống dưới, nguy cơ càng cao',{a:'middle',b:1,s:14})+c(170,40,'Số người bị ung thư dạ dày trong 10 năm, trên 1.000 người',{a:'middle',s:11.5})
 +[['Teo niêm mạc',8,'8'],['Dị sản ruột',18,'18'],['Loạn sản nhẹ, vừa',39,'39'],['Loạn sản nặng',327,'327']].map(function(x,i){var y=54+i*50;return c(12,y+13,x[0],{b:1})+r(12,y+19,Math.max(4,x[1]*0.82),18,['#f3d08b','#efb27b','#e58f7b','#b3261e'][i],null,4)+c(18+Math.max(4,x[1]*0.82),y+33,x[2],{b:1})}).join('')
 +c(12,268,'Theo dõi khoảng 98.000 người ở Hà Lan',{f:'#555',s:11.5})),
nguoi:svg(330,c(170,22,'1.000 người thử hơi thở: ai đúng, ai sai',{a:'middle',b:1,s:14})
 +c(12,48,'A. Người lớn chưa từng điều trị',{b:1})
 +r(12,56,316,30,'#fff3d6','#a86400')+c(20,76,'Dương tính: 593 người',{b:1})
 +r(12,88,292,24,'#e58f7b',null,3)+c(20,105,'552 nhiễm thật')+r(306,88,22,24,'#bbb',null,3)+c(328,126,'41 báo nhầm',{a:'end'})
 +c(12,144,'→ Dương tính đáng tin: 93%',{b:1,f:'#2e7d32'})
 +"<line x1='12' y1='160' x2='328' y2='160' stroke='#ccc'/>"
 +c(12,184,'B. Vừa uống thuốc xong, 9/10 người đã sạch',{b:1})
 +r(12,192,316,30,'#fff3d6','#a86400')+c(20,212,'Dương tính: 184 người',{b:1})
 +r(12,224,161,24,'#e58f7b',null,3)+c(20,241,'94 còn nhiễm')+r(175,224,153,24,'#bbb',null,3)+c(183,241,'90 báo nhầm')
 +c(12,272,'→ Dương tính chỉ đáng tin: 51%',{b:1,f:'#b3261e'})
 +c(12,296,'Cùng một máy, cùng độ chính xác.',{s:11.5})+c(12,314,'Khác nhau ở chỗ trước khi thử có bao nhiêu người nhiễm.',{s:11.5})),
loet:svg(196,c(170,22,'Trong 100 người loét, bao nhiêu người loét lại',{a:'middle',b:1,s:13})
 +[['Tá tràng, không diệt HP',64],['Tá tràng, có diệt HP',13],['Dạ dày, không diệt HP',52],['Dạ dày, có diệt HP',16]].map(function(x,i){var y=36+i*37;return c(12,y+11,x[0])+r(12,y+15,x[1]*4,15,i%2?'#7fb069':'#e58f7b',null,3)+c(18+x[1]*4,y+27,String(x[1]),{b:1})}).join(''))
};
})();