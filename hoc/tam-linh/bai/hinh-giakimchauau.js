/* Hình tự vẽ cho tlb76 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function hop(x,y,w,h,n,ds,v){ds=[].concat(ds);var H=ds.length*15;return "<rect x='"+x+"' y='"+y+"' width='"+w+"' height='"+h+"' rx='7' fill='"+n+"'"+(v?" stroke='"+v+"' stroke-width='1.5'":"")+"/>"+ds.map(function(d,i){return c(x+w/2,y+h/2-H/2+12+i*15,d,{a:'middle',b:i==0?1:0,s:i==0?12:11})}).join('');}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,k,x,y,w,m){var r="";for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%k)*w)+"' y='"+(y+Math.floor(i/k)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+m(i)+"'/>";}return r;}
function thanh(y,t,v,max,mau,nh){return c(12,y+11,t,{s:11})+"<rect x='130' y='"+y+"' width='"+(150*v/max)+"' height='14' rx='3' fill='"+mau+"'/>"+c(136+150*v/max,y+11,nh||v,{s:11,b:1});}
function T(s){return c(170,20,s,{a:'middle',b:1,s:14});}
function gach(x1,y1,x2,y2,m,w){return "<line x1='"+x1+"' y1='"+y1+"' x2='"+x2+"' y2='"+y2+"' stroke='"+(m||'#888')+"' stroke-width='"+(w||1.5)+"'/>";}
window.HINH_GIAKIMCHAUAU={

duongdi:svg(110,T('Gói quà từ xa')+hop(10,38,96,44,'#c8e6c9',['Sách','Ả Rập'])+c(116,64,'→',{a:'middle'})+hop(126,38,90,44,'#fff59d',['Dịch','thế kỷ 12'])+c(226,64,'→',{a:'middle'})+hop(236,38,96,44,'#bbdefb',['Lò ở','châu Âu'])),
chuoi:svg(130,T('Họ nghĩ thế này')+hop(14,34,140,32,'#c5e1a5',['Chuối xanh'])+c(170,55,'→',{a:'middle'})+hop(186,34,140,32,'#fff176',['Chuối chín'])+hop(14,76,140,32,'#b0bec5',['Chì “còn xanh”'])+c(170,97,'→ ?',{a:'middle'})+hop(186,76,140,32,'#ffd54f',['Vàng “đã chín”'])+c(170,124,'Hòn đá triết gia là thứ để ủ',{a:'middle',s:11})),
luat:svg(120,T('Sắc lệnh năm 1317')+hop(12,36,150,50,'#ffcdd2',['Làm vàng giả','để trả nợ'])+c(170,64,'→',{a:'middle'})+hop(180,36,150,50,'#fff59d',['Nộp phạt','bằng vàng thật'])+c(170,108,'Phạt gian dối, chưa cấm mọi thí nghiệm',{a:'middle',s:11})),
matma:svg(130,T('Vì sao viết bí hiểm')+cot(30,'#ede7f6','#5e35b1','Ba lý do',['Giữ nghề, tránh rắc rối, và để cho sang'])+c(170,96,'Nhiều đoạn giải mã được,',{a:'middle',s:12})+c(170,114,'có đoạn làm lại được hôm nay',{a:'middle',s:12})),
helvetius:svg(150,T('Mẩu đá của Helvetius')+[['1. Khách khoe hộp ngà','#e3f2fd'],['2. Lén cạo mấy vụn: ra thuỷ tinh','#ffe0b2'],['3. Khách tặng một mẩu, rồi đi mất','#fff59d']].map(function(d,i){return hop(30,32+i*37,280,30,d[1],[d[0]])}).join('')),
brand:svg(120,T('Năm 1669')+hop(8,38,100,46,'#fff59d',['1.200 gallon','nước tiểu'])+c(118,64,'→',{a:'middle'})+hop(128,38,84,46,'#ffccbc',['Đun','cô đặc'])+c(222,64,'→',{a:'middle'})+"<circle cx='282' cy='61' r='28' fill='#b9f6ca' stroke='#00c853' stroke-width='2'/>"+c(282,65,'phốt pho',{a:'middle',s:11})+c(170,110,'Tìm vàng, gặp ánh sáng',{a:'middle',s:11})),
botger:svg(130,T('Bị nhốt vì khoe')+[['khoảng 1700','khoe bột tạo vàng'],['vài năm sau','chuyển sang làm đồ sứ'],['1709, 1710','có sứ trắng, mở xưởng Meissen']].map(function(d,i){return hop(10,30+i*32,96,26,'#ffcc80',[d[0]])+c(114,47+i*32,d[1])}).join('')),
nguyento:svg(120,T('Nguyên tố, theo Boyle')+hop(20,34,300,30,'#c8e6c9',['Vật đơn giản, không trộn lẫn'])+hop(20,72,300,30,'#e3f2fd',['“Có vật nào như thế không?”'])+c(170,116,'Ông viết cả hai câu, liền nhau',{a:'middle',s:11})),
newton:svg(140,T('Chồng giấy của Newton')+thanh(34,'Cả đời viết (chữ)',1000000,1000000,'#ce93d8','1 triệu')+thanh(62,'Đấu giá 1936',650000,1000000,'#90caf9','650.000')+c(170,108,'cộng 169 cuốn sách giả kim trên kệ',{a:'middle',b:1})),
songansach:svg(130,T('Sổ chi tiêu của Newton')+"<rect x='60' y='30' width='220' height='90' rx='4' fill='#fffde7' stroke='#bcaaa4'/>"+['bạc, antimon','dấm, chì trắng','hai cái lò','một bộ sách giả kim'].map(function(d,i){return c(80,50+i*20,'✓ '+d)}).join('')),
mucdich:svg(110,T('Newton tìm gì trong lò?')+hop(12,36,150,46,'#ffcdd2',['Giàu lên?','không thấy dấu hiệu'])+hop(178,36,150,46,'#c8e6c9',['Hiểu vật chất?','có lẽ vậy'])+c(170,102,'Nhận định của F. Sherwood Taylor',{a:'middle',s:11})),
donnha:svg(130,T('Một nghề dọn nhà')+hop(90,30,160,28,'#fff59d',['Chymistry (tới tk 17)'])+gach(140,58,90,78)+gach(200,58,250,78)+hop(14,78,150,38,'#bbdefb',['Hoá học','được kính trọng'])+hop(176,78,150,38,'#d7ccc8',['Giả kim','bị để lại'])),
proton:svg(110,T('Số proton là căn cước')+hop(20,34,110,44,'#b0bec5',['Chì','82'])+c(170,60,'bớt 3 →',{a:'middle',b:1})+hop(210,34,110,44,'#ffd54f',['Vàng','79'])+c(170,100,'Lửa lò không chạm tới được số này',{a:'middle',s:11})),
cern:svg(120,T('Vàng của CERN, 2015 tới 2018')+c(170,52,'86 tỷ hạt nhân vàng',{a:'middle',b:1,s:16})+c(170,76,'= 29 picogam',{a:'middle',b:1,s:16,f:'#e65100'})+c(170,100,'0,000 000 000 029 gam, tan trong tích tắc',{a:'middle',s:11})),
b1:svg(130,T('Bốn ô cần điền')+['Ai kể?','Ai làm?','Ai kiểm?','Ai làm lại?'].map(function(d,i){return hop(20+(i%2)*154,32+Math.floor(i/2)*46,146,38,'#e3f2fd',[d])}).join('')),
b2:svg(110,T('Chấm điểm')+[1,2,3,4].map(function(n){return hop(16+(n-1)*78,36,72,36,['#ffcdd2','#ffe0b2','#fff59d','#c8e6c9'][n-1],[n+' điểm'])}).join('')+c(52,92,'chuyện kể',{a:'middle',s:11})+c(286,92,'nghe tiếp',{a:'middle',s:11}))
};})();
