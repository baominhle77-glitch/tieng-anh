/* Hình tự vẽ cho tla30 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function hop(x,y,w,h,n,ds,v){ds=[].concat(ds);var H=ds.length*15;return "<rect x='"+x+"' y='"+y+"' width='"+w+"' height='"+h+"' rx='7' fill='"+n+"'"+(v?" stroke='"+v+"' stroke-width='1.5'":"")+"/>"+ds.map(function(d,i){return c(x+w/2,y+h/2-H/2+12+i*15,d,{a:'middle',b:i==0?1:0,s:i==0?12:11})}).join('');}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,k,x,y,w,m){var r="";for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%k)*w)+"' y='"+(y+Math.floor(i/k)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+m(i)+"'/>";}return r;}
function thanh(y,t,v,max,mau,nh){return c(12,y+11,t,{s:11})+"<rect x='130' y='"+y+"' width='"+(150*v/max)+"' height='14' rx='3' fill='"+mau+"'/>"+c(136+150*v/max,y+11,nh||v,{s:11,b:1});}
function T(s){return c(170,20,s,{a:'middle',b:1,s:14});}
function gach(x1,y1,x2,y2,m,w){return "<line x1='"+x1+"' y1='"+y1+"' x2='"+x2+"' y2='"+y2+"' stroke='"+(m||'#888')+"' stroke-width='"+(w||1.5)+"'/>";}
window.HINH_THANSOGOC={

tuong:svg(120,T('Tường dài bằng con số của tên')+hop(20,40,300,30,'#d7ccc8',['hơn 16.000 cubit'])+[0,1,2,3,4,5,6,7,8,9].map(function(i){return "<rect x='"+(20+i*31)+"' y='30' width='18' height='11' fill='#a1887f'/>"}).join('')+c(170,100,'Khorsabad, vua Sargon II, thế kỷ 8 TCN',{a:'middle',s:11})),
chulaso:svg(130,T('Chữ Hy Lạp kiêm luôn số')+[['α','1'],['β','2'],['γ','3'],['ι','10'],['κ','20'],['ρ','100']].map(function(d,i){return hop(8+i*55,38,50,46,i<3?'#c8e6c9':i<5?'#fff59d':'#ffccbc',[d[0],d[1]])}).join('')+c(170,112,'đơn vị, rồi chục, rồi trăm',{a:'middle'})),
pompeii:svg(110,T('Viết trên vách Pompeii')+hop(30,36,280,52,'#ffe0b2',['Tôi yêu người có con số 545','khoảng năm 79'],'#e65100')),
so666:svg(120,T('Con số của một người')+hop(14,38,146,48,'#ffcdd2',['666','đa số bản chép'])+hop(180,38,146,48,'#fff59d',['616','bản chép cổ nhất'])+c(170,108,'Đa số học giả: ám chỉ Nero',{a:'middle',b:1})),
khoang800:svg(120,T('Tiểu sử viết trễ 800 năm')+gach(20,62,320,62,'#888',3)+hop(8,40,96,44,'#c8e6c9',['Ông sống','570 đến 490 TCN'])+hop(236,40,96,44,'#ffcdd2',['Tiểu sử dài','thế kỷ 3'])+c(170,56,'không có sách',{a:'middle',s:11})+c(170,78,'của ông',{a:'middle',s:11})),
noitieng:svg(130,T('Nổi tiếng lúc sinh thời vì')+['Linh hồn đầu thai','Nghi lễ','Phép lạ, đùi vàng','Lối sống kỷ luật'].map(function(d,i){return hop(14+(i%2)*160,34+Math.floor(i/2)*42,152,36,['#e1bee7','#bbdefb','#fff59d','#c8e6c9'][i],[d])}).join('')),
sachgia:svg(110,T('Một chữ ký, nhiều cuốn sách')+[0,1,2,3,4].map(function(i){return hop(12+i*65,38,56,50,'#ffe0b2',['Sách','ký: Py.'])}).join('')),
ca153:svg(120,T('Mẻ lưới 153 con cá')+hop(14,38,146,46,'#bbdefb',['50 × 3 + 3','= 153'])+hop(180,38,146,46,'#c8e6c9',['1 + 2 + ... + 17','= 153'])+c(170,108,'Phép cộng đúng. Nghĩa thì tự đặt.',{a:'middle',b:1})),
tuoichu:svg(120,T('Tuổi của hai cái tên')+gach(20,56,320,56,'#888',3)+hop(20,36,120,42,'#fff59d',['arithmancy','thập niên 1570'])+hop(200,36,120,42,'#c8e6c9',['numerology','khoảng 1911'])+c(170,104,'Trò cũ, tên mới',{a:'middle'})),
balliett:svg(130,T('Sách bà Balliett, 1908')+[1,2,3,4,5,6,7,8,9].map(function(d,i){return hop(8+i*36,36,33,26,'#fff59d',[d+''])+c(24+i*36,82,'abcdefghi'[i],{a:'middle'})+c(24+i*36,100,'jklmnopqr'[i],{a:'middle'})+(i<8?c(24+i*36,118,'stuvwxyz'[i],{a:'middle'}):'')}).join('')),
bangchu:svg(130,T('Hai bảng chữ khác nhau')+hop(10,36,154,60,'#bbdefb',['Hy Lạp cổ','1 đến 900','không có J, W'])+hop(176,36,154,60,'#ffccbc',['Bảng hôm nay','1 đến 9','có J, U, W'])+c(170,118,'Bảng sau không thể là của bảng trước',{a:'middle',s:11})),
truockhisinh:svg(120,T('Xong việc trước khi ra đời')+gach(20,62,320,62,'#888',3)+hop(20,40,130,42,'#ffcdd2',['600 TCN','sách nói: đã xong'])+hop(190,40,130,42,'#c8e6c9',['570 TCN','ông mới sinh'])+c(170,106,'lệch khoảng 30 năm',{a:'middle',b:1})),
xem666:svg(110,T('Đổi cách tính tới khi ra')+['Anh','Đức','Latin','Hy Lạp','666!'].map(function(d,i){return hop(8+i*66,42,60,36,i==4?'#ffcdd2':'#eceff1',[d])}).join('')),
thienthan:svg(120,T('Số thiên thần')+hop(14,38,146,46,'#e1bee7',['Doreen Virtue','viết sách, nổi tiếng'])+hop(180,38,146,46,'#ffcdd2',['2017','bà bỏ hết, ân hận'])+c(170,108,'người viết ra cũng đã bỏ',{a:'middle',b:1})),
nguyenvong:svg(120,T('Trước khi điền nguyện vọng')+['Điểm thi','Học phí','Điều con thích'].map(function(d,i){return hop(10+i*110,42,102,40,'#c8e6c9',[d])}).join('')+c(170,106,'Con số chỉ là cớ mở chuyện',{a:'middle',s:11})),
gach:svg(90,T('Gạch chân tên và năm')+hop(20,34,300,40,'#fff59d',['AI nói? NĂM nào? BẰNG CHỮ gì?'])),
duongtg:svg(110,T('Đặt mốc lên đường thời gian')+gach(20,60,320,60,'#888',3)+[['570 TCN','sinh'],['1570s','bói số'],['1908','bảng chữ']].map(function(d,i){return hop(14+i*108,42,96,40,['#c8e6c9','#fff59d','#ffccbc'][i],d)}).join(''))
};})();
