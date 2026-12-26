/* Hình tự vẽ cho tla45 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function hop(x,y,w,h,n,ds,v){ds=[].concat(ds);var H=ds.length*15;return "<rect x='"+x+"' y='"+y+"' width='"+w+"' height='"+h+"' rx='7' fill='"+n+"'"+(v?" stroke='"+v+"' stroke-width='1.5'":"")+"/>"+ds.map(function(d,i){return c(x+w/2,y+h/2-H/2+12+i*15,d,{a:'middle',b:i==0?1:0,s:i==0?12:11})}).join('');}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,k,x,y,w,m){var r="";for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%k)*w)+"' y='"+(y+Math.floor(i/k)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+m(i)+"'/>";}return r;}
function thanh(y,t,v,max,mau,nh){return c(12,y+11,t,{s:11})+"<rect x='130' y='"+y+"' width='"+(150*v/max)+"' height='14' rx='3' fill='"+mau+"'/>"+c(136+150*v/max,y+11,nh||v,{s:11,b:1});}
function T(s){return c(170,20,s,{a:'middle',b:1,s:14});}
function gach(x1,y1,x2,y2,m,w){return "<line x1='"+x1+"' y1='"+y1+"' x2='"+x2+"' y2='"+y2+"' stroke='"+(m||'#888')+"' stroke-width='"+(w||1.5)+"'/>";}
window.HINH_ANKIEM={

bonbuoc4:svg(120,T('Đọc lá số Ấn, bốn bước')+[['Cung mọc','thân thể'],['Mặt Trăng','lòng dạ'],['Vận','năm nào'],['Nhà','câu hỏi']].map(function(d,i){return hop(6+i*83,38,78,46,['#ffccbc','#eceff1','#e1bee7','#c8e6c9'][i],d)}).join('')+c(170,108,'Bước ba dám nói năm, nên kiểm được',{a:'middle',b:1})),
dethi:svg(120,T('Đề thi: 200 lá số')+hop(14,36,146,46,'#c8e6c9',['100 em','thầy cô chấm học giỏi'])+hop(180,36,146,46,'#ffe0b2',['100 em','chậm trí tuệ'])+c(170,106,'Khác nhau rõ, dễ nhất cho thầy',{a:'middle',b:1})),
chema:svg(130,T('Đáp án nằm ở đâu')+hop(120,32,100,34,'#fff59d',['Người giữ mã'])+hop(14,82,130,34,'#eceff1',['Nhóm thử: không biết'])+hop(196,82,130,34,'#eceff1',['Thầy: không biết'])+gach(150,66,90,82)+gach(190,66,250,82)),
aithi:svg(130,T('Từ tò mò tới nộp bài')+[[150,'gọi điện hỏi'],[51,'xin đề'],[27,'nộp bài']].map(function(d,i){return thanh(36+i*28,d[1],d[0],160,['#cfd8dc','#ffcc80','#81c784'][i],d[0])}).join('')),
diem:svg(140,T('Trúng mấy trên 40')+thanh(36,'Đúng hết',40,42,'#c8e6c9','40')+thanh(60,'Người cao nhất',24,42,'#ffcc80','24')+thanh(84,'Đồng xu',20,42,'#b0bec5','20')+thanh(108,'Trung bình 27 thầy',17.25,42,'#ef9a9a','17,25')),
saumuoi:svg(120,T('Quy tắc “đúng 60%”')+thanh(38,'Lời giới thiệu',60,80,'#cfd8dc','60%')+thanh(64,'Thử: trai hay gái',47,80,'#ef9a9a','47%')+thanh(90,'Thử: trí tuệ',50,80,'#ef9a9a','50%')),
baucu:svg(140,T('Đoán và thật')+[['1971','Gandhi thua','thắng lớn'],['1980','Gandhi hỏng','thắng lớn'],['1982','chiến tranh','không có']].map(function(r,i){return r.map(function(d,j){return "<rect x='"+([10,74,204][j])+"' y='"+(32+i*34)+"' width='"+([58,124,126][j])+"' height='30' rx='5' fill='"+['#eceff1','#ffcdd2','#c8e6c9'][j]+"'/>"+c([39,136,267][j],51+i*34,d,{a:'middle',b:j==0})}).join('')}).join('')),
langbien:svg(110,T('Gujarat, năm 2000')+hop(6,36,76,42,'#e1bee7',['Lời đoán','sóng lớn'])+c(90,60,'→',{a:'middle'})+hop(98,36,68,42,'#ffe0b2',['Cả làng','bỏ chạy'])+c(174,60,'→',{a:'middle'})+hop(182,36,68,42,'#bbdefb',['Biển','lặng'])+c(258,60,'→',{a:'middle'})+hop(266,36,68,42,'#ffcdd2',['Trộm','vào nhà'])+c(170,100,'Hại đến từ nỗi sợ',{a:'middle',b:1})),
tho39:svg(120,T('Thổ vào Bạch Dương')+[['1909','vua đi thăm'],['1939','Anh tuyên chiến'],['1968','nữ hoàng đi thăm']].map(function(d,i){return hop(8+i*110,38,104,46,i==1?'#ffcdd2':'#eceff1',d)}).join('')+c(170,108,'Kể một lần, quên hai lần',{a:'middle',b:1})),
laco:svg(120,T('Lá cọ “nghìn năm”')+[['Ngày 1','xin ngày sinh'],['Vài ngày','“đi tìm lá”'],['Ngày hẹn','lá đúng bạn']].map(function(d,i){return hop(8+i*110,38,104,44,['#fff59d','#d7ccc8','#ffe0b2'][i],d)+(i<2?c(115+i*110,64,'→',{a:'middle'}):'')}).join('')+c(170,106,'Đủ thông tin, đủ thời gian để viết',{a:'middle',b:1})),
phongbi:svg(110,T('Mã ngoài, tên trong')+[1,2,3,4,5].map(function(i){return "<rect x='"+(18+(i-1)*62)+"' y='38' width='54' height='36' fill='#fffde7' stroke='#8d6e63'/>"+gach(18+(i-1)*62,38,45+(i-1)*62,56,'#8d6e63',1)+gach(72+(i-1)*62,38,45+(i-1)*62,56,'#8d6e63',1)+c(45+(i-1)*62,70,'số '+i,{a:'middle',s:11,b:1})}).join('')+c(170,98,'Đáp án do người thứ ba giữ',{a:'middle'})),
doxu:svg(100,T('Chấm cả hai bên, 20 câu')+thanh(38,'Người xem',10,20,'#ffcc80','10')+thanh(64,'Đồng xu',11,20,'#b0bec5','11'))
};})();
