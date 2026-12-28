/* Hình tự vẽ cho tlm44 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function hop(x,y,w,h,n,ds,v){ds=[].concat(ds);var H=ds.length*15;return "<rect x='"+x+"' y='"+y+"' width='"+w+"' height='"+h+"' rx='7' fill='"+n+"'"+(v?" stroke='"+v+"' stroke-width='1.5'":"")+"/>"+ds.map(function(d,i){return c(x+w/2,y+h/2-H/2+12+i*15,d,{a:'middle',b:i==0?1:0,s:i==0?12:11})}).join('');}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,k,x,y,w,m){var r="";for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%k)*w)+"' y='"+(y+Math.floor(i/k)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+m(i)+"'/>";}return r;}
function thanh(y,t,v,max,mau,nh){return c(12,y+11,t,{s:11})+"<rect x='130' y='"+y+"' width='"+(150*v/max)+"' height='14' rx='3' fill='"+mau+"'/>"+c(136+150*v/max,y+11,nh||v,{s:11,b:1});}
function T(s){return c(170,20,s,{a:'middle',b:1,s:14});}
function gach(x1,y1,x2,y2,m,w){return "<line x1='"+x1+"' y1='"+y1+"' x2='"+x2+"' y2='"+y2+"' stroke='"+(m||'#888')+"' stroke-width='"+(w||1.5)+"'/>";}
window.HINH_RASASHASTRA={

chura:svg(130,T('Một chữ rasa')+[['nước cốt','#c8e6c9'],['vị','#ffe0b2'],['cảm xúc','#e1bee7'],['thuỷ ngân','#cfd8dc']].map(function(d,i){return hop(10+i*82,44,76,42,d[1],[d[0]])}).join('')+c(170,112,'Nghe câu nào, đoán nghĩa theo câu ấy',{a:'middle',s:11})),
dongthoigian:svg(130,T('Sách theo thời gian')+[['Đầu tk 9','sách thuốc có nội dung giả kim'],['Tk 10','Rasahridayatantra, 18 cách xử lý'],['Tk 13, 14','Rasaratnasamuccaya']].map(function(d,i){return hop(10,32+i*31,84,25,'#ffcc80',[d[0]])+c(102,49+i*31,d[1])}).join('')),
lytuong:svg(110,T('Vì sao cần sống lâu')+hop(8,38,98,42,'#cfd8dc',['Thuỷ ngân'])+c(114,63,'→',{a:'middle'})+hop(122,38,98,42,'#fff59d',['Thân bền'])+c(228,63,'→',{a:'middle'})+hop(236,38,96,42,'#c8e6c9',['Đủ giờ','để tu'])),
marco:svg(110,T('Marco Polo kể')+hop(14,36,150,48,'#ffe0b2',['Hai lần mỗi tháng','lưu huỳnh, thuỷ ngân'])+hop(176,36,150,48,'#ffcdd2',['Sống 150, 200 năm?','lời kể, không kiểm'])),
biruni:svg(120,T('Biruni, khoảng 1017 tới 1030')+cot(32,'#fff3e0','#e65100','Ông viết',['Lòng tham vàng của vua chúa ngu dốt','“không có giới hạn”'])),
vyadi:svg(150,T('Một chữ, hai cách hiểu')+hop(90,30,160,28,'#fff59d',['raktamala'])+gach(140,58,90,76)+gach(200,58,250,76)+hop(14,76,150,40,'#ffcdd2',['Ông hiểu','quả màu đỏ'])+hop(176,76,150,40,'#c8e6c9',['Sách muốn nói','dầu và máu'])+c(170,138,'Truyện cổ, không phải công thức',{a:'middle',s:11})),
phonglab:svg(180,T('Sơ đồ phòng thí nghiệm trong sách')+"<rect x='70' y='40' width='200' height='116' fill='#efebe9' stroke='#6d4c41' stroke-width='2'/>"+c(170,54,'bắc',{a:'middle',s:10})+c(238,102,'tượng thờ',{a:'middle',s:11,b:1})+c(238,144,'lò',{a:'middle',s:11,b:1})+c(106,144,'dụng cụ',{a:'middle',s:11,b:1})+c(98,102,'rửa',{a:'middle',s:11,b:1})+c(104,68,'phơi',{a:'middle',s:11,b:1})+c(170,172,'đông bên phải, bốn phía có cửa',{a:'middle',s:11})),
ngatchet:svg(120,T('Lời thợ tả thuỷ ngân')+[['Sống','chạy, bóng, nặng','#cfd8dc'],['Ngất','đổi màu, bớt chạy','#fff59d'],['Chết','thành bột','#bcaaa4']].map(function(d,i){return hop(8+i*110,38,104,48,d[2],[d[0],d[1]])}).join('')+c(170,108,'Nung lên có thể “sống lại”',{a:'middle',s:11})),
bhasma:svg(130,T('Vòng làm bhasma')+['Nghiền','Nắn bánh','Trét kín','Nung'].map(function(d,i){return hop(8+i*83,38,76,34,'#ffccbc',[d])+(i<3?c(87+i*83,60,'›',{a:'middle',b:1}):'')}).join('')+"<path d='M294 76 Q294 104 170 104 Q46 104 46 78' fill='none' stroke='#e65100' stroke-width='2'/>"+c(170,122,'làm lại nhiều lần cho tới khi mịn',{a:'middle',s:11})),
phepthu:svg(150,T('Phép thử nói được gì')+cot(28,'#e8f5e9','#2e7d32','Nói được',['lọt vân tay, nổi trên nước: hạt mịn'])+cot(84,'#ffebee','#c62828','Không nói được',['vào người có độc hay không'])),
saper:svg(130,T('Thuốc có kim loại nặng (%)')+thanh(34,'Cả 193 gói',20.7,45,'#90caf9','20,7')+thanh(60,'Rasa shastra',40.6,45,'#e57373','40,6')+thanh(86,'Loại khác',17.1,45,'#a5d6a7','17,1')+c(170,120,'Saper và cộng sự, 2008',{a:'middle',s:11})),
haiphantram:svg(120,T('Khoảng 2 phần trăm là thuỷ ngân')+o(50,25,45,34,10,function(i){return i==0?'#c62828':'#e0e0e0'})+c(170,76,'1 ô đỏ trong 50 ô',{a:'middle'})+c(170,100,'mức ở giữa, nhóm rasa shastra có kim loại',{a:'middle',s:11})),
cainhau:svg(150,T('Hai bên nói gì')+cot(28,'#fff3e0','#ef6c00','Bên bênh',['Ngộ độc vì làm sai cách cổ truyền'])+cot(84,'#e3f2fd','#1565c0','Bên lo ngại',['Tẩy sạch thì vẫn là thuỷ ngân'])),
dongop:svg(110,T('Phần đáng tự hào')+['Lấy kẽm từ quặng','Xem màu lửa','Nồi chưng'].map(function(d,i){return hop(6+i*111,38,106,40,'#c8e6c9',[d])}).join('')),
b1:svg(120,T('Chữ cần tô')+['bhasma','rasa','parad','sindoor'].map(function(d,i){return hop(10+i*82,38,76,34,'#ffee58',[d])}).join('')+c(170,98,'thấy là hỏi số chì, số thuỷ ngân',{a:'middle',s:12})),
b2:svg(110,T('Tờ ghi mang đi khám')+hop(50,32,240,62,'#fff',['Tên thuốc, nơi mua','mỗi ngày ... viên','từ ngày ... tới ngày ...'],'#1565c0'))
};})();
