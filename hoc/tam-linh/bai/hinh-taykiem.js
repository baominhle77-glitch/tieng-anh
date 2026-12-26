/* Hình tự vẽ cho tla38 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function hop(x,y,w,h,n,ds,v){ds=[].concat(ds);var H=ds.length*15;return "<rect x='"+x+"' y='"+y+"' width='"+w+"' height='"+h+"' rx='7' fill='"+n+"'"+(v?" stroke='"+v+"' stroke-width='1.5'":"")+"/>"+ds.map(function(d,i){return c(x+w/2,y+h/2-H/2+12+i*15,d,{a:'middle',b:i==0?1:0,s:i==0?12:11})}).join('');}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,k,x,y,w,m){var r="";for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%k)*w)+"' y='"+(y+Math.floor(i/k)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+m(i)+"'/>";}return r;}
function thanh(y,t,v,max,mau,nh){return c(12,y+11,t,{s:11})+"<rect x='130' y='"+y+"' width='"+(150*v/max)+"' height='14' rx='3' fill='"+mau+"'/>"+c(136+150*v/max,y+11,nh||v,{s:11,b:1});}
function T(s){return c(170,20,s,{a:'middle',b:1,s:14});}
function gach(x1,y1,x2,y2,m,w){return "<line x1='"+x1+"' y1='"+y1+"' x2='"+x2+"' y2='"+y2+"' stroke='"+(m||'#888')+"' stroke-width='"+(w||1.5)+"'/>";}
window.HINH_TAYKIEM={

baluat:svg(120,T('Ba luật của một cuộc thử')+hop(8,38,102,46,'#bbdefb',['Che mắt','không biết của ai'])+hop(119,38,102,46,'#fff59d',['So sánh','đoán mò mấy điểm'])+hop(230,38,102,46,'#c8e6c9',['Chốt luật','trước khi thử'])+c(170,108,'Như nếm phở che tên quán',{a:'middle'})),
carlson:svg(140,T('Carlson, tạp chí Nature, 1985')+hop(10,34,96,44,'#e1bee7',['28 người','trong nghề'])+c(116,60,'+',{a:'middle',b:1})+hop(126,34,96,44,'#fff59d',['hơn 100','lá số'])+c(232,60,'→',{a:'middle',b:1})+hop(242,34,90,44,'#ffcdd2',['ghép người','bằng may rủi'])+c(170,104,'Luật thi do chính họ duyệt',{a:'middle',b:1})+c(170,124,'Chắc tay hay ngờ ngợ cũng như nhau',{a:'middle',s:11})),
bonlam:svg(120,T('Ai đoán khá nhất')+cot(32,'#e8f5e9','#2e7d32','Khá hơn',['Chỉ nhìn tuổi; 45 người không xem lá số'])+cot(78,'#ffebee','#c62828','Kém hơn',[]).replace("height='26'","height='34'")+c(90,96,'45 nhà chiêm tinh có lá số')),
dongy:svg(100,T('Các nhà chiêm tinh đồng ý tới đâu')+"<rect x='30' y='42' width='280' height='16' rx='8' fill='#eceff1'/><rect x='30' y='42' width='28' height='16' rx='8' fill='#ef5350'/>"+c(30,78,'0: mỗi người một phách',{s:11})+c(310,78,'1: giống hệt',{a:'end',s:11})+c(66,54,'chừng 0,1',{s:11,b:1})),
songtroi:svg(120,T('Sinh cách nhau dưới 5 phút')+hop(20,38,130,40,'#fff59d',['Lá số','gần như một'])+hop(190,38,130,40,'#bbdefb',['Đời','mỗi đứa một khác'])+c(170,104,'2.011 nhóm, không giống nhau hơn',{a:'middle',b:1})),
covid:svg(120,T('2.545 người mắc Covid')+hop(14,36,146,44,'#eceff1',['Cung, con giáp','không khác nhau'])+hop(180,36,146,44,'#ffcc80',['Tuổi','mỗi tuổi thêm chừng 6%'])+c(170,106,'Đọc năm sinh, đừng đọc cung',{a:'middle',b:1})),
ontario:svg(150,T('10,67 triệu người Ontario')+['Lục 223 chẩn đoán, chọn 2 bệnh mỗi cung','Thử lại 24 mối: còn 2 cái “trúng”','Tính đúng số lần thử: còn 0'].map(function(d,i){return "<rect x='"+(12+i*20)+"' y='"+(32+i*38)+"' width='"+(316-i*40)+"' height='30' rx='6' fill='"+['#e3f2fd','#fff3e0','#ffcdd2'][i]+"'/>"+c(170,52+i*38,d,{a:'middle',s:11,b:1})}).join('')),
luoi:svg(120,T('24 mẻ lưới')+o(24,12,20,34,25,function(i){return i==7||i==18?'#ff8a65':'#cfd8dc'})+c(170,104,'Dính 2 mẻ nhờ may, dù hồ không có cá',{a:'middle',b:1})),
forer:svg(120,T('Cùng một tờ giấy')+thanh(40,'Điểm cả lớp chấm',4.2,5.4,'#ffb74d','4,2 / 5')+c(170,84,'Ai cũng tưởng viết riêng cho mình',{a:'middle'})+c(170,104,'Chép từ sách chiêm tinh',{a:'middle',b:1})),
tama:svg(120,T('Ai giống cung mình')+hop(14,36,146,44,'#ffe0b2',['Đã biết về cung','tả mình giống cung'])+hop(180,36,146,44,'#eceff1',['Chưa biết gì','không giống'])+c(170,106,'Đọc trước, rồi mình uốn theo chữ',{a:'middle',b:1})),
chot:svg(100,T('Viết ra trước khi thử')+"<rect x='40' y='34' width='260' height='54' rx='6' fill='#fffde7' stroke='#fbc02d'/>"+c(170,56,'“Mỗi người chọn đúng một đoạn.”',{a:'middle'})+c(170,76,'“Trúng là chọn đúng cung Mặt Trời.”',{a:'middle'})),
somo:svg(110,T('12 người, chọn mò trúng mấy')+o(12,12,20,36,25,function(i){return i==0?'#81c784':'#eceff1'})+c(170,90,'Trung bình 1. Có khi 0, có khi 2, 3.',{a:'middle',b:1}))
};})();
