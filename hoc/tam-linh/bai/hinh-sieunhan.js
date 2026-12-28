/* Hình tự vẽ cho tlm25 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function hop(x,y,w,h,n,ds,v){ds=[].concat(ds);var H=ds.length*15;return "<rect x='"+x+"' y='"+y+"' width='"+w+"' height='"+h+"' rx='7' fill='"+n+"'"+(v?" stroke='"+v+"' stroke-width='1.5'":"")+"/>"+ds.map(function(d,i){return c(x+w/2,y+h/2-H/2+12+i*15,d,{a:'middle',b:i==0?1:0,s:i==0?12:11})}).join('');}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,k,x,y,w,m){var r="";for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%k)*w)+"' y='"+(y+Math.floor(i/k)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+m(i)+"'/>";}return r;}
function thanh(y,t,v,max,mau,nh){return c(12,y+11,t,{s:11})+"<rect x='130' y='"+y+"' width='"+(150*v/max)+"' height='14' rx='3' fill='"+mau+"'/>"+c(136+150*v/max,y+11,nh||v,{s:11,b:1});}
function T(s){return c(170,20,s,{a:'middle',b:1,s:14});}
function gach(x1,y1,x2,y2,m,w){return "<line x1='"+x1+"' y1='"+y1+"' x2='"+x2+"' y2='"+y2+"' stroke='"+(m||'#888')+"' stroke-width='"+(w||1.5)+"'/>";}
window.HINH_SIEUNHAN={

tengoi:svg(130,T('Một người, ba tên')+hop(110,34,120,30,'#fff59d',['Cùng một ý'])+gach(140,64,60,82)+gach(170,64,170,82)+gach(200,64,280,82)+hop(8,82,104,30,'#e1bee7',['nhân điện'])+hop(118,82,104,30,'#bbdefb',['trường sinh học'])+hop(228,82,104,30,'#c8e6c9',['nl. sinh học'])),
hoc:svg(120,T('Thời gian học')+thanh(38,'Bác sĩ',6,6.4,'#90caf9','6 năm')+thanh(66,'Lớp khai mở',0.05,6.4,'#ef9a9a','vài ngày')+c(170,106,'cấp 5.1: chữa từ xa',{a:'middle',s:11})),
dinh:svg(130,T('Dính được những gì?')+[['sắt','#cfd8dc'],['gỗ','#d7a86e'],['kính','#b3e5fc'],['nhựa','#f8bbd0']].map(function(d,i){return hop(14+i*80,38,72,34,d[1],[d[0]])}).join('')+c(170,96,'Nam châm chỉ hút món đầu tiên',{a:'middle',b:1})+c(170,116,'vậy không phải từ tính',{a:'middle',s:11})),
phan:svg(110,T('Phép thử phấn rôm')+hop(10,38,96,42,'#ffe0b2',['Da trần','dính'])+c(116,63,'→',{a:'middle'})+hop(126,38,90,42,'#fafafa',['Rắc phấn'],'#999')+c(226,63,'→',{a:'middle'})+hop(236,38,96,42,'#ffcdd2',['Da phấn','rớt'])),
conlac:svg(150,T('Con lắc nghe ai?')+"<circle cx='90' cy='40' r='9' fill='#ffcc80'/>"+gach(90,48,70,108,'#616161',2)+gach(90,48,110,108,'#bdbdbd',2)+"<circle cx='70' cy='112' r='8' fill='#8e24aa'/><circle cx='110' cy='112' r='8' fill='#ce93d8'/>"+c(150,58,'bạn nghĩ “quay”')+c(150,78,'cơ tay nhúc nhích rất nhỏ')+c(150,98,'sợi dây phóng to lên')+c(150,122,'bạn không biết tay mình làm',{b:1,s:11})),
moc:svg(120,T('Bỏ bàn tay ra')+hop(14,38,150,46,'#c8e6c9',['Cầm tay','quay theo ý'])+hop(176,38,150,46,'#ffcdd2',['Treo lên móc','đứng im'])+c(170,108,'cái móc không có mong muốn',{a:'middle',s:11})),
than:svg(130,T('Cùng nóng, khác cách truyền')+hop(14,36,150,50,'#ffccbc',['Than gỗ','truyền nóng chậm'])+hop(176,36,150,50,'#cfd8dc',['Khay sắt','truyền nóng nhanh'])+c(170,110,'chân chạm rất ngắn, máu mang nhiệt đi',{a:'middle',s:11})),
bong:svg(140,T('Khi nào thì bỏng')+['đứng lâu','chạy, chân lún','than ướt','lẫn kim loại'].map(function(d,i){return hop(14+(i%2)*160,34+Math.floor(i/2)*42,152,34,'#ffcdd2',[d])}).join('')+c(170,132,'không có mục “thiếu niềm tin”',{a:'middle',s:11})),
cunhay:svg(130,T('Cú nhảy sau tiếng vỗ tay')+hop(10,60,120,46,'#c8e6c9',['Thìa dính','đúng, thấy tận mắt'])+hop(210,60,120,46,'#ffcdd2',['Chữa tiểu đường','chưa ai chứng minh'])+"<path d='M80 56 Q170 8 262 56' fill='none' stroke='#c62828' stroke-width='2.5' stroke-dasharray='6 4'/>"+c(170,88,'“nên”',{a:'middle',b:1})),
hongbang:svg(110,T('Một buổi học năm 2011')+thanh(36,'Trị giá',1800,1800,'#b0bec5','1,8 triệu')+thanh(62,'Học viên đóng',180,1800,'#a5d6a7','180.000')+c(170,100,'một tổ chức tài trợ 90 phần trăm',{a:'middle',s:11})),
phuc:svg(120,T('Khoảng trống giữa hai đầu')+hop(10,38,100,46,'#e3f2fd',['Tiệm nail','tiệm giặt'])+c(170,66,'? ? ?',{a:'middle',b:1,s:18})+hop(230,38,100,46,'#ffcdd2',['Chữa','ung thư'])+c(170,108,'Bằng cấp: không đưa ra được',{a:'middle',s:11})),
locmau:svg(120,T('Lời hứa chạm đúng chỗ đau')+hop(14,36,150,50,'#bbdefb',['Sự thật','lọc máu 3 lần một tuần'])+hop(176,36,150,50,'#ffcdd2',['Lời hứa','khỏi thận, có con'])+c(170,110,'Người tin không dại. Người hứa có lỗi.',{a:'middle',s:11})),
olai:svg(120,T('Vì sao ở lại')+['có người gọi tên','có việc để làm','thấy mình có ích'].map(function(d,i){return hop(50,32+i*28,240,23,'#c8e6c9',[d])}).join('')),
noichuyen:svg(150,T('Ba câu hỏi, sau khi cười chung')+['Có ai bệnh nặng trong lớp?','Có dặn bỏ thuốc không?','Có thu thêm tiền không?'].map(function(d,i){return hop(40,34+i*36,260,29,i==1?'#ffcdd2':'#e3f2fd',[(i+1)+'. '+d])}).join('')),
b1:svg(100,T('Ghi vào bảng')+hop(20,36,140,40,'#ffe0b2',['Da trần','dính ... giây'])+hop(180,36,140,40,'#fafafa',['Có phấn','dính ... giây'],'#999')),
b2:svg(130,T('Nhẫn treo trên móc')+"<rect x='120' y='30' width='100' height='8' fill='#8d6e63'/>"+gach(170,38,170,92,'#616161',2)+"<circle cx='170' cy='101' r='9' fill='none' stroke='#fbc02d' stroke-width='4'/>"+c(196,76,'nghĩ mạnh vào,')+c(196,94,'nó vẫn nghỉ'))
};})();
