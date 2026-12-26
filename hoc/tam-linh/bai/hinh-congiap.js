/* Hình tự vẽ cho tla46 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function hop(x,y,w,h,n,ds,v){ds=[].concat(ds);var H=ds.length*15;return "<rect x='"+x+"' y='"+y+"' width='"+w+"' height='"+h+"' rx='7' fill='"+n+"'"+(v?" stroke='"+v+"' stroke-width='1.5'":"")+"/>"+ds.map(function(d,i){return c(x+w/2,y+h/2-H/2+12+i*15,d,{a:'middle',b:i==0?1:0,s:i==0?12:11})}).join('');}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,k,x,y,w,m){var r="";for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%k)*w)+"' y='"+(y+Math.floor(i/k)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+m(i)+"'/>";}return r;}
function thanh(y,t,v,max,mau,nh){return c(12,y+11,t,{s:11})+"<rect x='130' y='"+y+"' width='"+(150*v/max)+"' height='14' rx='3' fill='"+mau+"'/>"+c(136+150*v/max,y+11,nh||v,{s:11,b:1});}
function T(s){return c(170,20,s,{a:'middle',b:1,s:14});}
function gach(x1,y1,x2,y2,m,w){return "<line x1='"+x1+"' y1='"+y1+"' x2='"+x2+"' y2='"+y2+"' stroke='"+(m||'#888')+"' stroke-width='"+(w||1.5)+"'/>";}
window.HINH_CONGIAP={

bonthu:svg(170,T('Bốn thú canh bốn hướng')+hop(120,30,100,34,'#cfd8dc',['Bắc: Rùa đen'])+hop(120,128,100,34,'#ffcdd2',['Nam: Chim đỏ'])+hop(8,79,104,34,'#eceff1',['Tây: Hổ trắng'],'#90a4ae')+hop(228,79,104,34,'#b2dfdb',['Đông: Rồng xanh'])+c(170,100,'Bạn',{a:'middle',b:1})),
ngutram:svg(120,T('28 trạm, mỗi thú 7 trạm')+o(28,14,30,40,20,function(i){return ['#80cbc4','#b0bec5','#e0e0e0','#ef9a9a'][Math.floor(i/7)]})+c(170,104,'Đông 7, Bắc 7, Tây 7, Nam 7',{a:'middle',b:1})),
haitam:svg(140,T('28 = 4 tuần')+[0,1,2,3].map(function(k){return o(7,7,100,34+k*22,22,function(i){return i==3?'#ffb74d':'#eceff1'})+c(20,49+k*22,'Tuần '+(k+1),{s:11})}).join('')+c(170,134,'Mỗi sao giữ mãi một thứ',{a:'middle',b:1})),
saomoc:svg(170,T('Đồng hồ 12 vạch')+"<circle cx='110' cy='100' r='60' fill='#fff8e1' stroke='#ffb300'/><circle cx='110' cy='100' r='8' fill='#ff9800'/><circle cx='162' cy='70' r='8' fill='#8d6e63'/><circle cx='58' cy='130' r='6' fill='#fff' stroke='#e53935' stroke-width='2'/>"+c(176,66,'Sao Mộc, gần 12 năm một vòng',{s:11})+c(180,134,'Thái Tuế, sao tưởng tượng',{s:11})+c(180,150,'ở phía đối diện',{s:11})),
sauchuc:svg(120,T('10 can và 12 chi cùng bước')+hop(14,38,146,42,'#c8e6c9',['10 can','Giáp tới Quý'])+hop(180,38,146,42,'#bbdefb',['12 chi','Tý tới Hợi'])+c(170,106,'Gặp lại đúng cặp sau 60 năm',{a:'middle',b:1})),
tinhgiap:svg(110,T('Sinh năm 1990')+hop(8,38,76,40,'#e3f2fd',['1990 − 4','= 1986'])+c(94,62,'→',{a:'middle'})+hop(104,38,84,40,'#fff59d',['chia 12','dư 6'])+c(198,62,'→',{a:'middle'})+hop(208,38,124,40,'#c8e6c9',['Ngọ','số cuối 0: Canh'])+c(170,102,'Canh Ngọ',{a:'middle',b:1})),
haimoc:svg(110,T('Hai phe, hai mốc')+gach(20,60,320,60,'#90a4ae',4)+hop(40,36,90,46,'#b2dfdb',['Lập xuân','khoảng 4/2'])+hop(200,36,100,46,'#ffcdd2',['Mùng một Tết','mỗi năm mỗi khác'])+c(170,102,'Sinh giữa hai mốc: hai câu trả lời',{a:'middle'})),
duasong:svg(120,T('Thứ tự về đích')+['Chuột','Trâu','Hổ','Mèo','Rồng','Rắn','Ngựa','Dê','Khỉ','Gà','Chó','Heo'].map(function(d,i){return hop(6+(i%6)*55,34+Math.floor(i/6)*38,52,32,i==4?'#ffe082':'#e8f5e9',[(i+1)+'. '+d])}).join('')),
meotho:svg(110,T('Sinh cùng giờ, năm 2023')+hop(14,38,146,44,'#ffcdd2',['Hà Nội','tuổi Mèo'])+hop(180,38,146,44,'#eceff1',['Bắc Kinh','tuổi Thỏ'])+c(170,102,'Tính nết theo bản nào?',{a:'middle',b:1})),
binhngo:svg(120,T('Nhật Bản, năm 1966')+thanh(38,'Theo đà',182,250,'#c8e6c9','1,82 triệu')+thanh(64,'Thật',136,250,'#ef9a9a','1,36 triệu')+c(170,106,'Hụt chừng 463.000 em bé',{a:'middle',b:1})),
namrong:svg(130,T('Năm Rồng, Hồng Kông')+"<path d='M20 50 L90 62 L110 40 L130 68 L220 84 L240 60 L260 90 L320 96' fill='none' stroke='#1565c0' stroke-width='3'/>"+c(110,34,'1988',{a:'middle',b:1})+c(240,54,'2000',{a:'middle',b:1})+c(170,122,'Vẽ minh hoạ dáng đường, không theo tỷ lệ',{a:'middle',s:11})),
lancet:svg(120,T('Một phát hiện, làm lại')+hop(14,36,146,50,'#fff59d',['1993','thấy mất sớm hơn'])+hop(180,36,146,50,'#cfd8dc',['2006','số liệu khác: không thấy'])+c(170,110,'Chưa đứng vững',{a:'middle',b:1})),
covid:svg(110,T('2.545 người bệnh Covid')+hop(14,36,146,44,'#eceff1',['Con giáp','không khác nhau'])+hop(180,36,146,44,'#ffe0b2',['Số tuổi','mỗi năm thêm 6%'])+c(170,102,'Hỏi “mấy tuổi”, đừng hỏi “tuổi gì”',{a:'middle',b:1})),
hopxung:svg(110,T('Cách so tuổi của nghề')+hop(14,36,146,44,'#c8e6c9',['Hợp','cách nhau 4 năm'])+hop(180,36,146,44,'#ffcdd2',['Xung','cách nhau 6 năm'])+c(170,102,'Đây là luật chơi, chưa phải bằng chứng',{a:'middle'})),
vong12:svg(210,T('Vòng 12 ô')+"<circle cx='170' cy='118' r='82' fill='#fafafa' stroke='#90a4ae'/>"+['Tý','Sửu','Dần','Mão','Thìn','Tỵ','Ngọ','Mùi','Thân','Dậu','Tuất','Hợi'].map(function(d,i){var a=i*Math.PI/6;return c(170+66*Math.sin(a),122-66*Math.cos(a),d,{a:'middle',b:i==0})}).join('')+c(170,122,'dư 0 ở đỉnh',{a:'middle',s:11})),
haimoc2:svg(100,T('Sinh tháng 1 dương lịch')+hop(14,36,146,40,'#e3f2fd',['Trước Tết','tính năm cũ'])+hop(180,36,146,40,'#ffe0b2',['Từ mùng một','tính năm mới']))
};})();
