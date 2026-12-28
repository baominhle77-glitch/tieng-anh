/* Hình tự vẽ cho tlb49 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function hop(x,y,w,h,n,ds,v){ds=[].concat(ds);var H=ds.length*15;return "<rect x='"+x+"' y='"+y+"' width='"+w+"' height='"+h+"' rx='7' fill='"+n+"'"+(v?" stroke='"+v+"' stroke-width='1.5'":"")+"/>"+ds.map(function(d,i){return c(x+w/2,y+h/2-H/2+12+i*15,d,{a:'middle',b:i==0?1:0,s:i==0?12:11})}).join('');}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,k,x,y,w,m){var r="";for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%k)*w)+"' y='"+(y+Math.floor(i/k)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+m(i)+"'/>";}return r;}
function thanh(y,t,v,max,mau,nh){return c(12,y+11,t,{s:11})+"<rect x='130' y='"+y+"' width='"+(150*v/max)+"' height='14' rx='3' fill='"+mau+"'/>"+c(136+150*v/max,y+11,nh||v,{s:11,b:1});}
function T(s){return c(170,20,s,{a:'middle',b:1,s:14});}
function gach(x1,y1,x2,y2,m,w){return "<line x1='"+x1+"' y1='"+y1+"' x2='"+x2+"' y2='"+y2+"' stroke='"+(m||'#888')+"' stroke-width='"+(w||1.5)+"'/>";}
window.HINH_NHANDIEN={

dientim:svg(130,T('Điện của người lớn cỡ nào')+"<path d='M20 74 L70 74 L80 66 L90 74 L100 74 L108 40 L116 98 L124 74 L160 74 L172 62 L184 74 L230 74' fill='none' stroke='#c62828' stroke-width='2.5'/>"+c(240,64,'điện tim trên da')+c(240,82,'cỡ 1 milivôn',{b:1,s:11})+c(170,120,'Pin tiểu: 1,5 vôn, gấp hơn nghìn lần',{a:'middle',s:11})),
luanxa:svg(170,T('Bảy luân xa trong sách')+"<ellipse cx='110' cy='50' rx='15' ry='18' fill='#ffe0b2'/><path d='M84 72 Q110 60 136 72 L142 152 L78 152 Z' fill='#ffe0b2'/>"+['#8e24aa','#3949ab','#039be5','#43a047','#fdd835','#fb8c00','#e53935'].map(function(m,i){return "<circle cx='110' cy='"+[34,50,68,86,104,124,144][i]+"' r='6' fill='"+m+"'/>"}).join('')+c(168,70,'học vị trí')+c(168,92,'được thầy “mở”')+c(168,114,'rồi truyền bằng tay')+c(168,140,'chưa đo được',{b:1})),
dang:svg(150,T('Lương Minh Đáng')+[['1942','sinh ở Việt Nam'],['1985','sang Mỹ'],['1989','mở lớp đầu tiên'],['2007','mất']].map(function(d,i){return hop(30,30+i*29,70,24,'#ffcc80',[d[0]])+c(112,46+i*29,d[1])}).join('')),
giapha:svg(130,T('Thầy của thầy')+[['Dasira Narada I','1846 tới 1924','?'],['Dasira Narada II','','?'],['Lương Minh Đáng','đời thứ ba','có thật']].map(function(d,i){return hop(20,30+i*32,170,27,i==2?'#c8e6c9':'#eeeeee',[d[0]])+c(200,47+i*32,(d[1]?d[1]+'  ':'')+d[2],{b:i<2,s:11})}).join('')),
cap:svg(120,T('Năm 1998, theo số của phong trào')+thanh(38,'Cấp 5',30000,30000,'#ce93d8','30.000')+thanh(66,'Cấp 6',10000,30000,'#9575cd','10.000')+c(170,108,'cả chương trình có 20 cấp',{a:'middle',s:11})),
geneva:svg(120,T('Tháng 1 năm 1999')+hop(12,36,150,48,'#bbdefb',['Geneva','hơn 6.000 học viên'])+hop(178,36,150,48,'#ffcdd2',['Bỉ','thầy bị giữ 65 ngày'])+c(170,108,'Hai căn phòng, cách nhau mấy trăm cây số',{a:'middle',s:11})),
toa:svg(130,T('Đường tới bản án')+[['1999','bị bắt, tại ngoại'],['12/2005','ra toà ở Brussels'],['2006','bị kết án']].map(function(d,i){return hop(30,32+i*31,84,25,i==2?'#ef9a9a':'#fff59d',[d[0]])+c(126,49+i*31,d[1])}).join('')),
dongnai:svg(110,T('Đồng Nai, 2005')+hop(16,36,308,30,'#fff59d',['“Em có khả năng nhưng mỗi tội chưa có bằng.”'])+c(170,90,'Kết quả: một biên bản vi phạm',{a:'middle',b:1})),
anten:svg(120,T('Hóc Môn, 2008')+gach(40,96,150,40,'#616161',5)+gach(40,96,60,86,'#424242',9)+c(170,52,'đoạn ăng ten ti vi')+c(170,72,'bệnh nhân đưa 10.000 đồng')+c(170,96,'thanh tra yêu cầu dừng',{b:1})),
kirlian:svg(130,T('Ai cũng có hào quang')+"<circle cx='90' cy='70' r='34' fill='#ede7f6'/><circle cx='90' cy='70' r='22' fill='#bcaaa4'/><circle cx='250' cy='70' r='34' fill='#ede7f6'/><circle cx='250' cy='70' r='22' fill='#ffd54f'/>"+c(90,74,'tay',{a:'middle',b:1})+c(250,74,'xu',{a:'middle',b:1})+c(170,122,'Quầng sáng: không khí bị điện làm phát sáng',{a:'middle',s:11})),
dongxu:svg(110,T('Cách thử rẻ nhất')+hop(10,38,96,42,'#fff59d',['Đồng xu'])+c(116,63,'→',{a:'middle'})+hop(126,38,90,42,'#e1bee7',['truyền','hoặc không'])+c(226,63,'→',{a:'middle'})+hop(236,38,96,42,'#c8e6c9',['bịt mắt','rồi đoán'])),
taynong:svg(110,T('Tay ấm thì da biết')+hop(14,36,150,46,'#ffccbc',['Lòng bàn tay','ba mươi mấy độ'])+c(170,62,'→',{a:'middle'})+hop(178,36,150,46,'#fff59d',['Da của bạn','thấy ấm ngay'])),
lanranh:svg(150,T('Lằn ranh')+cot(28,'#e8f5e9','#2e7d32','Được',['tĩnh tâm, bóp vai, chúc nhau khoẻ'])+cot(84,'#ffebee','#c62828','Rời đi',['bảo bỏ thuốc, thu tiền theo cấp, giữ bí mật'])),
b1:svg(120,T('Ngửa và sấp')+hop(14,36,150,48,'#e1bee7',['Ngửa','truyền một phút'])+hop(176,36,150,48,'#eeeeee',['Sấp','đọc bảng cửu chương'])+c(170,108,'người nhận không biết là mặt nào',{a:'middle',s:11})),
b2:svg(100,T('Đếm số đúng trong 20')+hop(20,36,140,40,'#90caf9',['quanh 10','đoán mò'])+hop(180,36,140,40,'#ffb74d',['từ 15','mời người thứ ba']))
};})();
