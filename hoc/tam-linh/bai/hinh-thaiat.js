/* Hình tự vẽ cho tla11 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function hop(x,y,w,h,n,ds,v){ds=[].concat(ds);var H=ds.length*15;return "<rect x='"+x+"' y='"+y+"' width='"+w+"' height='"+h+"' rx='7' fill='"+n+"'"+(v?" stroke='"+v+"' stroke-width='1.5'":"")+"/>"+ds.map(function(d,i){return c(x+w/2,y+h/2-H/2+12+i*15,d,{a:'middle',b:i==0?1:0,s:i==0?12:11})}).join('');}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function thanh(y,t,v,max,mau,nh){return c(12,y+11,t,{s:11})+"<rect x='130' y='"+y+"' width='"+(150*v/max)+"' height='14' rx='3' fill='"+mau+"'/>"+c(136+150*v/max,y+11,nh||v,{s:11,b:1});}
function T(s){return c(170,20,s,{a:'middle',b:1,s:14});}
function gach(x1,y1,x2,y2,m,w){return "<line x1='"+x1+"' y1='"+y1+"' x2='"+x2+"' y2='"+y2+"' stroke='"+(m||'#888')+"' stroke-width='"+(w||1.5)+"'/>";}
window.HINH_THAIAT={

bamon:svg(160,T('Tam thức: ba môn, ba việc')+cot(30,'#e3f2fd','#1565c0','Thái Ất',['Việc nước, trận mạc, thiên tai'])+hop(10,86,155,60,'#fff3e0',['Kỳ Môn Độn Giáp','Chọn giờ, chọn hướng'],'#e65100')+hop(175,86,155,60,'#e8f5e9',['Lục Nhâm','Hỏi từng việc'],'#2e7d32')),
vong:svg(180,T('Thần Thái Ất đi tám cung, mỗi cung 3 năm')+[[1,0,0],[2,1,0],[3,2,0],[4,2,1],[6,2,2],[7,1,2],[8,0,2],[9,0,1]].map(function(d,i){return hop(40+d[1]*90,32+d[2]*46,80,40,d[0]==3?'#ffcc80':'#bbdefb',['Cung '+d[0],'dư '+(i*3+1)+'–'+(i*3+3)])}).join('')+hop(130,78,80,40,'#eee',['Cung 5','thần không vào'])),
banboi:svg(180,T('Bàn bói trong mộ, khoảng năm 165 TCN')+"<rect x='105' y='34' width='130' height='130' rx='4' fill='#d7ccc8' stroke='#5d4037' stroke-width='2'/><circle cx='170' cy='99' r='46' fill='#5d4037'/>"+[[148,80],[160,76],[172,82],[182,92],[180,106],[194,112],[200,98]].map(function(p){return "<circle cx='"+p[0]+"' cy='"+p[1]+"' r='3' fill='#ffeb3b'/>"}).join('')+c(8,70,'Đĩa tròn: trời',{b:1,s:11})+c(8,86,'9,5 cm',{s:11})+c(8,102,'xoay được',{s:11})+c(244,134,'Đế vuông: đất',{b:1,s:11})+c(244,150,'13,5 cm',{s:11})),
bay2:svg(120,T('Ba vòng 24 năm thành 72 cục')+[1,2,3].map(function(v,i){return hop(14+i*106,36,100,36,['#bbdefb','#c8e6c9','#ffe0b2'][i],['Vòng '+v,'cục '+(i*24+1)+'–'+(i*24+24)])}).join('')+c(170,98,'Hết cục 72 quay lại cục 1',{a:'middle',b:1})),
tinhcuc:svg(130,T('Tính nhanh số cục (năm 1972–2043)')+hop(12,38,90,40,'#bbdefb',['2026','năm'])+c(116,64,'−',{a:'middle',s:14,b:1})+hop(130,38,80,40,'#eee',['1971','mốc'])+c(224,64,'=',{a:'middle',s:14,b:1})+hop(238,38,90,40,'#ffcc80',['55','cục'])+c(170,102,'Năm trước 1972: cộng thêm 72 rồi trừ',{a:'middle'})+c(170,120,'1954 + 72 = 2026, cũng cục 55',{a:'middle',b:1})),
cung3:svg(110,T('Cục 55: 55 chia 24 dư 7')+[['2026','năm đầu'],['2027','năm giữa'],['2028','năm cuối']].map(function(d,i){return hop(20+i*102,34,96,40,'#ffe0b2',d)}).join('')+c(170,98,'Cả ba năm thần ở cung ba',{a:'middle',b:1})),
chukhach:svg(120,hop(16,16,140,60,'#c8e6c9',['CHỦ','bên giữ đất'],'#2e7d32')+hop(184,16,140,60,'#ffcdd2',['KHÁCH','bên kéo tới'],'#c62828')+c(170,100,'So số của chủ với số của khách',{a:'middle',b:1})),
cung55:svg(150,T('Cùng cục 55')+cot(32,'#ffebee','#c62828','Năm 1882',['Quân Pháp chiếm thành Hà Nội'])+cot(88,'#e8f5e9','#2e7d32','Năm 1954',['Quân ta thắng ở Điện Biên Phủ']))
};})();
