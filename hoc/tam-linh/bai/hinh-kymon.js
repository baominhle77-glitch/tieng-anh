/* Hình tự vẽ cho tla12 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function hop(x,y,w,h,n,ds,v){ds=[].concat(ds);var H=ds.length*15;return "<rect x='"+x+"' y='"+y+"' width='"+w+"' height='"+h+"' rx='7' fill='"+n+"'"+(v?" stroke='"+v+"' stroke-width='1.5'":"")+"/>"+ds.map(function(d,i){return c(x+w/2,y+h/2-H/2+12+i*15,d,{a:'middle',b:i==0?1:0,s:i==0?12:11})}).join('');}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function thanh(y,t,v,max,mau,nh){return c(12,y+11,t,{s:11})+"<rect x='130' y='"+y+"' width='"+(150*v/max)+"' height='14' rx='3' fill='"+mau+"'/>"+c(136+150*v/max,y+11,nh||v,{s:11,b:1});}
function T(s){return c(170,20,s,{a:'middle',b:1,s:14});}
function gach(x1,y1,x2,y2,m,w){return "<line x1='"+x1+"' y1='"+y1+"' x2='"+x2+"' y2='"+y2+"' stroke='"+(m||'#888')+"' stroke-width='"+(w||1.5)+"'/>";}
window.HINH_KYMON={

ten:svg(140,T('Kỳ – Môn – Độn Giáp')+hop(8,34,104,70,'#fff9c4',['KỲ','Ất, Bính, Đinh','ba can lạ'])+hop(118,34,104,70,'#bbdefb',['MÔN','tám cửa','tám hướng'])+hop(228,34,104,70,'#ffcdd2',['ĐỘN GIÁP','chữ Giáp','ẩn đi'])+c(170,126,'Trên bàn chỉ thấy chín can, không thấy Giáp',{a:'middle',s:11})),
dongtg:svg(170,T('Dấu vết có thể kiểm')+[['Đời Tấn','Cát Hồng kể có học độn giáp'],['Đời Tuỳ','Sử liệt kê hơn 50 cuốn'],['Khoảng 759','Lý Thuyên viết một quyển'],['1102–1106','Thành môn thi đời Tống'],['Từ 1980','Hồi sinh ở Trung Quốc']].map(function(d,i){return c(14,48+i*24,d[0],{b:1,f:'#6a1b9a'})+c(112,48+i*24,d[1])}).join('')),
lacthu:svg(190,T('Lạc thư: hàng nào cộng cũng 15')+[[4,9,2],[3,5,7],[8,1,6]].map(function(r,y){return r.map(function(n,x){return "<rect x='"+(95+x*50)+"' y='"+(32+y*46)+"' width='48' height='44' fill='"+(n==5?'#eee':'#ffe0b2')+"' stroke='#e65100'/>"+c(119+x*50,60+y*46,n,{a:'middle',b:1,s:14})}).join('')+c(262,60+y*46,'= 15',{b:1})}).join('')),
bonlop:svg(160,T('Bốn lớp trên mỗi ô')+[['Thần: tám vị','#e1bee7'],['Cửa: tám cửa','#bbdefb'],['Trời: chín sao','#fff59d'],['Đất: chín can, đứng yên','#d7ccc8']].map(function(d,i){return hop(50+i*12,32+i*30,216,26,d[1],d[0],'#777')}).join('')),
demcuc:svg(120,T('Đếm các thế bàn')+c(20,50,'24 tiết × 3 lượt × 60 giờ')+c(320,50,'4.320',{a:'end',b:1})+c(20,74,'18 cục × 60 giờ')+c(320,74,'1.080',{a:'end',b:1})+c(170,106,'Mỗi thế bàn lặp 4 lần một năm',{a:'middle',b:1,f:'#bf360c'})),
diaban:svg(190,T('Lớp đất: âm độn cục 4')+(function(){var m={4:'Mậu',3:'Kỷ',2:'Canh',1:'Tân',9:'Nhâm',8:'Quý',7:'Đinh',6:'Bính',5:'Ất'};return [[4,9,2],[3,5,7],[8,1,6]].map(function(r,y){return r.map(function(n,x){return "<rect x='"+(80+x*60)+"' y='"+(32+y*48)+"' width='58' height='46' fill='"+(n==4?'#ffcc80':'#efebe9')+"' stroke='#5d4037'/>"+c(86+x*60,45+y*48,n,{s:11,f:'#888'})+c(109+x*60,64+y*48,m[n],{a:'middle',b:1})}).join('')}).join('')})()),
tamcua:svg(130,T('Tám cửa')+[['Khai','mở',0],['Hưu','nghỉ',0],['Sinh','sống',0],['Đỗ','đóng kín',1],['Cảnh','cảnh đẹp',1],['Tử','chết',2],['Kinh','sợ',2],['Thương','bị thương',2]].map(function(d,i){return hop(8+(i%4)*82,32+Math.floor(i/4)*46,78,40,['#c8e6c9','#eee','#ffcdd2'][d[2]],[d[0],d[1]])}).join('')),
haiphai:svg(120,T('Cùng một giờ, hai lối tính')+hop(16,36,145,44,'#bbdefb',['Lối cũ','âm độn cục 8'])+hop(179,36,145,44,'#ffe0b2',['Lối của thầy dạy','âm độn cục 4'])+c(170,104,'Hai bàn khác nhau hoàn toàn',{a:'middle',b:1,f:'#b71c1c'})),
golf:svg(170,T('Tỷ lệ đưa bóng vào lỗ')+c(12,46,'Bản gốc 2010',{b:1})+thanh(54,'Bóng thường',48,100,'#b0bec5','48%')+thanh(74,'Bóng “may mắn”',65,100,'#66bb6a','65%')+c(12,116,'Làm lại, 235 người',{b:1})+c(12,136,'Chênh 2% ở lần một, 2,5% ở lần hai')+c(12,156,'Không phân biệt được với may rủi',{b:1,f:'#b71c1c'}))
};})();
