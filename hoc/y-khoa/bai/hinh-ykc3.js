/* Hình tự vẽ cho ykc3 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_YKC3={
can:svg(190,c(170,20,'Nhiều ngang nhau, nhẹ hơn hẳn',{a:'middle',b:1,s:14})
 +c(10,50,'Vi khuẩn')+"<rect x='92' y='36' width='228' height='20' rx='3' fill='#7cb342'/>"+c(206,51,'38 nghìn tỉ con',{a:'middle',f:'#fff',b:1})
 +c(10,82,'Tế bào mình')+"<rect x='92' y='68' width='180' height='20' rx='3' fill='#5c8fc9'/>"+c(182,83,'30 nghìn tỉ',{a:'middle',f:'#fff',b:1})
 +c(170,118,'Đem lên cân, trên người 70 kg:',{a:'middle'})+"<rect x='20' y='128' width='300' height='16' rx='3' fill='#5c8fc9'/><rect x='20' y='128' width='2' height='16' fill='#7cb342'/>"
 +c(20,164,'Vi khuẩn chỉ khoảng 0,2 kg: vạch xanh mỏng bên trái',{f:'#33691e'})+c(20,182,'vì mỗi con nhỏ hơn tế bào người rất nhiều.')),
doi:svg(196,c(170,20,'Thiếu rau qua nhiều đời (thí nghiệm ở chuột)',{a:'middle',b:1,s:13})
 +[['Đời 1',12],['Đời 2',9],['Đời 3',7],['Đời 4',5]].map(function(d,i){return c(16,52+i*26,d[0])+o(12,12,70,40+i*26,20,function(k){return k<d[1]?'#7cb342':'#eceff1'})}).join('')
 +c(16,160,'Ô xanh: loài còn lại. Hình vẽ để dễ hiểu, không phải số đếm.',{s:11,f:'#555'})+c(16,182,'Đời đầu cho ăn rau lại thì hồi; các đời sau thì không đủ.',{b:1})),
vuon:svg(214,c(170,20,'Khu vườn trước và sau kháng sinh',{a:'middle',b:1,s:14})
 +[['Trước','Kín chỗ, kẻ lạ khó chen',function(i){return i%13==5?'#ef6c00':'#7cb342'}],['Ngay sau','Trống, cỏ dại bùng lên',function(i){return i%5==1?'#ef6c00':(i%7==0?'#7cb342':'#eceff1')}],['1 tháng rưỡi','Gần như cũ, vắng vài loài',function(i){return i%13==5?'#ef6c00':(i%17==3?'#eceff1':'#7cb342')}]].map(function(d,i){return c(12,54+i*52,d[0],{b:1})+c(12,70+i*52,'')+o(40,20,96,38+i*52,11.5,d[2])+c(96,78+i*52,d[1],{s:11,f:'#555'})}).join('')
 +c(12,204,'Xanh: con hiền. Cam: con dễ gây bệnh. Trắng: chỗ trống.',{s:11})),
men:svg(200,c(170,20,'100 trẻ uống kháng sinh, bao nhiêu trẻ tiêu chảy',{a:'middle',b:1,s:13})
 +c(84,44,'Không kèm men',{a:'middle',b:1})+o(100,10,30,52,11,function(i){return i<19?'#b3261e':'#cfd8dc'})+c(84,180,'19 trẻ',{a:'middle',b:1,f:'#b3261e'})
 +c(254,44,'Có kèm men',{a:'middle',b:1})+o(100,10,200,52,11,function(i){return i<8?'#b3261e':'#cfd8dc'})+c(254,180,'8 trẻ',{a:'middle',b:1,f:'#b3261e'})),
hoi:svg(214,c(170,20,'Bốn câu trước khi trả tiền',{a:'middle',b:1,s:14})
 +[['1','Để làm việc gì?','Không nói được thành câu: khoan mua'],['2','Con gì?','Nhãn phải ghi tên loài'],['3','Bao nhiêu, tới ngày nào?','Còn sống mới có ích'],['4','Bao giờ xét lại?','Hai tuần không khá thì ngưng']].map(function(d,i){var y=36+i*44;return "<circle cx='26' cy='"+(y+16)+"' r='13' fill='#1b5e20'/>"+c(26,y+21,d[0],{a:'middle',f:'#fff',b:1})+c(50,y+13,d[1],{b:1,s:13})+c(50,y+30,d[2],{f:'#555'})}).join(''))
};
})();
