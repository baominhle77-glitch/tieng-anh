/* Hình tự vẽ cho tlm45 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function hop(x,y,w,h,n,ds,v){ds=[].concat(ds);var H=ds.length*15;return "<rect x='"+x+"' y='"+y+"' width='"+w+"' height='"+h+"' rx='7' fill='"+n+"'"+(v?" stroke='"+v+"' stroke-width='1.5'":"")+"/>"+ds.map(function(d,i){return c(x+w/2,y+h/2-H/2+12+i*15,d,{a:'middle',b:i==0?1:0,s:i==0?12:11})}).join('');}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,k,x,y,w,m){var r="";for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%k)*w)+"' y='"+(y+Math.floor(i/k)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+m(i)+"'/>";}return r;}
function thanh(y,t,v,max,mau,nh){return c(12,y+11,t,{s:11})+"<rect x='130' y='"+y+"' width='"+(150*v/max)+"' height='14' rx='3' fill='"+mau+"'/>"+c(136+150*v/max,y+11,nh||v,{s:11,b:1});}
function T(s){return c(170,20,s,{a:'middle',b:1,s:14});}
function gach(x1,y1,x2,y2,m,w){return "<line x1='"+x1+"' y1='"+y1+"' x2='"+x2+"' y2='"+y2+"' stroke='"+(m||'#888')+"' stroke-width='"+(w||1.5)+"'/>";}
window.HINH_SPAGYRIC={

paracelsus:svg(110,T('Giả kim theo Paracelsus')+hop(12,36,150,46,'#ffcdd2',['Để làm vàng?','không phải mục đích'])+hop(178,36,150,46,'#c8e6c9',['Để làm thuốc','tách phần dùng được'])),
dongxu:svg(120,T('Chữ spagyria từ đâu')+cot(28,'#fff8e1','#f9a825','Cách hiểu quen',['Hy Lạp: tách ra và gom lại'])+"<circle cx='40' cy='98' r='14' fill='#bdbdbd' stroke='#616161' stroke-width='2'/>"+c(64,102,'Kahn, Newman 2025: theo tên đồng xu',{b:1})),
bapphan:svg(130,T('Ba phần của cây')+[['Thuỷ ngân','tinh thần','cồn','#e3f2fd'],['Lưu huỳnh','linh hồn','tinh dầu','#fff59d'],['Muối','thân xác','tro','#d7ccc8']].map(function(d,i){return hop(8+i*110,36,104,66,d[3],[d[0],d[1],'= '+d[2]])}).join('')+c(170,122,'Tên gọi, không phải chất thật',{a:'middle',s:11})),
bonbuoc:svg(130,T('Bốn việc')+['Ủ','Chưng','Đốt','Gộp'].map(function(d,i){return hop(10+i*82,38,70,40,['#c8e6c9','#bbdefb','#ffccbc','#e1bee7'][i],[(i+1)+'. '+d])+(i<3?c(86+i*82,63,'›',{a:'middle',b:1}):'')}).join('')+c(170,102,'ra cồn · lấy phần thơm · lấy tro · trộn lại',{a:'middle',s:11})),
trongchai:svg(150,T('Trong chai có gì')+"<path d='M130 32 L160 32 L160 50 Q184 58 184 76 L184 136 L106 136 L106 76 Q106 58 130 50 Z' fill='#fff8e1' stroke='#6d4c41' stroke-width='2'/><rect x='108' y='86' width='74' height='48' fill='#a5d6a7'/>"+c(200,70,'cồn, nước')+c(200,94,'chất từ cây')+c(200,118,'muối khoáng từ tro',{b:1})),
duocdien:svg(130,T('Dược điển trả lời câu nào?')+hop(14,36,150,50,'#c8e6c9',['Pha thế nào?','có: men, nhiệt độ'])+hop(176,36,150,50,'#ffcdd2',['Có khỏi bệnh?','không trả lời'])+c(170,108,'Mục cồn mẹ spagyric theo Zimpel, bản 2000',{a:'middle',s:11})),
albertus:svg(110,T('Lớp học ở Salt Lake City')+[['1911','sinh ở Dresden'],['1960','lập hội, in sổ tay'],['1984','mất, trường ngưng']].map(function(d,i){return hop(8+i*110,38,104,46,'#ffe0b2',[d[0],d[1]])}).join('')),
fulcanelli:svg(120,T('Ai đã gặp Fulcanelli?')+hop(110,34,120,34,'#eeeeee',['Fulcanelli ?'],'#999')+gach(140,68,90,82)+gach(200,68,250,82)+hop(20,82,130,30,'#ffe0b2',['Học trò kể'])+hop(190,82,130,30,'#ffe0b2',['Bergier kể'])),
avato:svg(130,T('Hai chai cồn móng quỷ, 2019')+hop(14,36,150,46,'#e1bee7',['Spagyric','harpagoside'])+hop(176,36,150,46,'#c8e6c9',['Cồn thường','harpagoside'])+c(170,104,'chống oxy hoá: rất giống nhau',{a:'middle',b:1})),
doichung:svg(120,T('Thiếu một nhóm để so')+hop(20,36,140,44,'#c8e6c9',['Uống spagyric','thấy đỡ'])+hop(180,36,140,44,'#fafafa',['Không uống','? ? ?'],'#c62828')+c(170,104,'Thiếu bên phải thì chưa biết',{a:'middle',s:12})),
tausend:svg(130,T('Tiền đi đâu?')+hop(8,36,100,46,'#fff59d',['Lời hứa','làm ra vàng'])+c(116,62,'→',{a:'middle'})+hop(124,36,96,46,'#ffcc80',['~500.000 $','vốn góp'])+c(228,62,'→',{a:'middle'})+hop(236,36,96,46,'#ffcdd2',['4 năm tù','dân mất tiền'])+c(170,108,'Đức, thập niên 1920 và 1930',{a:'middle',s:11})),
tiffereau:svg(110,T('Cùng một câu, hai thời')+hop(14,36,150,46,'#fff59d',['Thập niên 1850','giả thuyết'])+hop(176,36,150,46,'#ffcdd2',['Hôm nay','lời chào hàng'])),
loimoi:svg(140,T('Khung lời mời quen thuộc')+['“Bí quyết không tiết lộ được.”','“Mẫu hết rồi.”','“Góp hôm nay rẻ hơn mai.”'].map(function(d,i){return hop(30,32+i*34,280,27,'#ffe0b2',[d])}).join('')),
cern:svg(110,T('Đổi chì thành vàng: được, mà lỗ')+c(170,56,'86 tỷ hạt nhân = 29 picogam',{a:'middle',b:1,s:14})+c(170,84,'số tiền điện thì đừng hỏi',{a:'middle',s:12})),
b1:svg(120,T('Nắp ly là cái bình chưng nhỏ')+"<rect x='130' y='52' width='80' height='56' rx='6' fill='#c8e6c9' stroke='#558b2f' stroke-width='2'/><rect x='122' y='42' width='96' height='9' rx='4' fill='#8d6e63'/>"+c(222,38,'giọt đọng: thơm',{s:11})+c(20,86,'nước trà: phần tan',{s:11})),
b2:svg(100,T('Hai nửa ly')+hop(30,34,130,40,'#c8e6c9',['Không muối'])+hop(180,34,130,40,'#d7ccc8',['Có vài hạt muối'])+c(170,92,'Ghi cái lưỡi thấy, không ghi cái nhãn nói',{a:'middle',s:11}))
};})();
