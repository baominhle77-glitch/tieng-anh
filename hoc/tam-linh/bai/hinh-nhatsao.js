/* Hình tự vẽ cho tla49 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function hop(x,y,w,h,n,ds,v){ds=[].concat(ds);var H=ds.length*15;return "<rect x='"+x+"' y='"+y+"' width='"+w+"' height='"+h+"' rx='7' fill='"+n+"'"+(v?" stroke='"+v+"' stroke-width='1.5'":"")+"/>"+ds.map(function(d,i){return c(x+w/2,y+h/2-H/2+12+i*15,d,{a:'middle',b:i==0?1:0,s:i==0?12:11})}).join('');}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,k,x,y,w,m){var r="";for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%k)*w)+"' y='"+(y+Math.floor(i/k)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+m(i)+"'/>";}return r;}
function thanh(y,t,v,max,mau,nh){return c(12,y+11,t,{s:11})+"<rect x='130' y='"+y+"' width='"+(150*v/max)+"' height='14' rx='3' fill='"+mau+"'/>"+c(136+150*v/max,y+11,nh||v,{s:11,b:1});}
function T(s){return c(170,20,s,{a:'middle',b:1,s:14});}
function gach(x1,y1,x2,y2,m,w){return "<line x1='"+x1+"' y1='"+y1+"' x2='"+x2+"' y2='"+y2+"' stroke='"+(m||'#888')+"' stroke-width='"+(w||1.5)+"'/>";}
window.HINH_NHATSAO={

tulucdia:svg(110,T('Đi cùng đạo Phật')+hop(8,38,98,42,'#ffcdd2',['Trung Hoa','âm dương'])+c(116,62,'→',{a:'middle'})+hop(126,38,88,42,'#fff59d',['Bách Tế','nhà sư'])+c(224,62,'→',{a:'middle'})+hop(234,38,98,42,'#bbdefb',['Nhật Bản','thế kỷ 5, 6'])),
chucquan:svg(130,T('Việc của ty âm dương, năm 701')+['Giữ lịch','Xem sao','Chọn đất','Xem điềm'].map(function(d,i){return hop(20+(i%2)*154,34+Math.floor(i/2)*42,146,36,['#c8e6c9','#bbdefb','#ffe0b2','#e1bee7'][i],[d])}).join('')),
seimei:svg(120,T('Abe no Seimei, 921 tới 1005')+hop(14,38,146,46,'#c8e6c9',['Đời thật','quan coi thiên văn'])+hop(180,38,146,46,'#e1bee7',['Trong truyện','sai khiến thức thần'])+c(170,106,'Đền dựng trên nền nhà cũ',{a:'middle',b:1})),
tranhhuong:svg(130,T('Về nhà bằng đường vòng')+hop(14,80,80,34,'#eceff1',['Triều đình'])+hop(246,80,80,34,'#ffcdd2',['Nhà mình'])+hop(130,30,80,34,'#c8e6c9',['Ngủ nhờ'])+gach(54,80,130,50,'#2e7d32',2)+gach(210,50,286,80,'#2e7d32',2)+c(170,102,'hướng dữ',{a:'middle',f:'#c62828',b:1})),
lenxuong:svg(120,T('Một nghề, bốn vai')+[['701','công chức'],['Trung cổ','thầy dạo'],['1870','bị cấm'],['1954','lập lại']].map(function(d,i){return hop(6+i*83,40,78,44,['#c8e6c9','#fff59d','#ef9a9a','#bbdefb'][i],d)}).join('')),
chinsao:svg(140,T('Bảng Lạc Thư')+[4,9,2,3,5,7,8,1,6].map(function(d,i){return hop(100+(i%3)*48,32+Math.floor(i/3)*32,45,29,{1:'#bbdefb',2:'#d7ccc8',5:'#d7ccc8',8:'#d7ccc8',3:'#c8e6c9',4:'#c8e6c9',6:'#eceff1',7:'#eceff1',9:'#ffcdd2'}[d],[d+''])}).join('')+c(50,82,'cộng hàng nào',{a:'middle',s:11})+c(50,98,'cũng ra 15',{a:'middle',s:11,b:1})),
tinhsao:svg(110,T('Sinh năm 1987')+hop(8,38,96,40,'#e3f2fd',['1+9+8+7','= 25'])+c(114,62,'→',{a:'middle'})+hop(124,38,76,40,'#fff59d',['2+5','= 7'])+c(210,62,'→',{a:'middle'})+hop(220,38,112,40,'#c8e6c9',['11 − 7 = 4','hành Mộc'])+c(170,102,'Trước 4/2 thì lấy năm trước',{a:'middle',s:11})),
docso:svg(120,T('Chín số, năm hành')+[['1','Thuỷ','#bbdefb'],['2 5 8','Thổ','#d7ccc8'],['3 4','Mộc','#c8e6c9'],['6 7','Kim','#eceff1'],['9','Hoả','#ffcdd2']].map(function(d,i){return hop(6+i*66,42,63,46,d[2],[d[0],d[1]])}).join('')),
sauten:svg(150,T('Sáu nhãn ngày')+[['Senshō','sáng tốt'],['Tomobiki','kiêng tang'],['Senbu','chiều tốt'],['Butsumetsu','xấu nhất'],['Taian','tốt nhất'],['Shakkō','chỉ giữa trưa']].map(function(d,i){return hop(8+(i%3)*110,34+Math.floor(i/3)*54,104,46,['#fff59d','#e1bee7','#fff59d','#b0bec5','#c8e6c9','#ffccbc'][i],d)}).join('')),
ramthang8:svg(120,T('Rằm tháng Tám')+"<circle cx='80' cy='70' r='30' fill='#ffe082'/>"+hop(140,44,186,50,'#b0bec5',['Butsumetsu, năm nào cũng vậy','nhãn tính cứng từ âm lịch'])),
tuoihan:svg(120,T('Tuổi hạn, tính tuổi mụ')+c(16,56,'Nam',{b:1})+[25,42,61].map(function(d,i){return hop(70+i*86,38,78,28,d==42?'#ef9a9a':'#eceff1',[d+''])}).join('')+c(16,94,'Nữ',{b:1})+[19,33,37].map(function(d,i){return hop(70+i*86,76,78,28,d==33?'#ef9a9a':'#eceff1',[d+''])}).join('')),
kyoto:svg(150,T('Ra viện ở Kyoto, 1992 tới 1995')+c(12,42,'Số người mỗi ngày',{b:1})+thanh(48,'Taian',25.8,45,'#81c784','25,8')+thanh(68,'Butsumetsu',19.3,45,'#b0bec5','19,3')+c(12,104,'Số ngày nằm viện',{b:1})+thanh(110,'Taian',43.1,45,'#81c784','43,1')+thanh(130,'Butsumetsu',33.3,45,'#b0bec5','33,3')),
motlop:svg(130,T('Ba mươi đứa, một ngôi sao')+o(30,10,90,34,16,function(i){return ['#ef9a9a','#90caf9','#a5d6a7','#ffe082','#ce93d8'][(i*7+Math.floor(i/3))%5]})+c(170,104,'Cùng năm sinh nên cùng một số',{a:'middle',b:1})),
phepcong:svg(90,T('Công thức')+hop(40,34,260,40,'#fff59d',['11 − (tổng chữ số còn một chữ)','ra 10 thì ghi 1'])),
uptay:svg(100,T('Úp giấy, đoán lời tả của ai')+[0,1,2,3,4].map(function(i){return hop(10+i*65,40,58,36,'#eceff1',['?'])}).join(''))
};})();
