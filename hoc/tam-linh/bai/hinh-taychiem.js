/* Hình tự vẽ cho tla34 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function hop(x,y,w,h,n,ds,v){ds=[].concat(ds);var H=ds.length*15;return "<rect x='"+x+"' y='"+y+"' width='"+w+"' height='"+h+"' rx='7' fill='"+n+"'"+(v?" stroke='"+v+"' stroke-width='1.5'":"")+"/>"+ds.map(function(d,i){return c(x+w/2,y+h/2-H/2+12+i*15,d,{a:'middle',b:i==0?1:0,s:i==0?12:11})}).join('');}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,k,x,y,w,m){var r="";for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%k)*w)+"' y='"+(y+Math.floor(i/k)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+m(i)+"'/>";}return r;}
function thanh(y,t,v,max,mau,nh){return c(12,y+11,t,{s:11})+"<rect x='130' y='"+y+"' width='"+(150*v/max)+"' height='14' rx='3' fill='"+mau+"'/>"+c(136+150*v/max,y+11,nh||v,{s:11,b:1});}
function T(s){return c(170,20,s,{a:'middle',b:1,s:14});}
function gach(x1,y1,x2,y2,m,w){return "<line x1='"+x1+"' y1='"+y1+"' x2='"+x2+"' y2='"+y2+"' stroke='"+(m||'#888')+"' stroke-width='"+(w||1.5)+"'/>";}
window.HINH_TAYCHIEM={

sodiem:svg(130,T('Sổ điềm trời của Babylon')+o(70,14,30,34,20,function(i){return '#d7ccc8'})+c(170,124,'70 tấm đất sét, chừng 7.000 điềm',{a:'middle',b:1})),
vuadan:svg(140,T('Sao nói chuyện của ai')+hop(10,36,150,44,'#ffe0b2',['Thế kỷ 16 TCN','việc nước, nhà vua'])+c(170,62,'→',{a:'middle',b:1})+hop(180,36,150,44,'#c8e6c9',['Từ thế kỷ 6 TCN','dần tới từng người'])+c(170,104,'Muốn có lá số riêng',{a:'middle'})+c(170,122,'phải tính được hành tinh ở đâu',{a:'middle'})),
noilau:svg(150,T('Nồi lẩu Alexandria')+hop(8,34,100,44,'#ffe0b2',['Babylon','12 cung'])+hop(120,34,100,44,'#fff59d',['Ai Cập','36 cung nhỏ'])+hop(232,34,100,44,'#bbdefb',['Hy Lạp','4 nguyên tố'])+gach(58,80,150,106)+gach(170,80,170,106)+gach(282,80,190,106)+hop(90,106,160,34,'#c8e6c9','Lá số cá nhân')),
duongdi:svg(120,T('Đường đi của cuốn sách sao')+['Babylon','Alexandria','Baghdad','Châu Âu'].map(function(d,i){return hop(6+i*84,42,74,34,['#ffe0b2','#fff59d','#c8e6c9','#bbdefb'][i],d)+(i<3?c(84+i*84,64,'→',{a:'middle'}):'')}).join('')+c(170,104,'Mỗi nơi thêm một ít',{a:'middle',b:1})),
hainen:svg(150,T('Hai bức tranh về trời')+[52,40,28].map(function(r,i){return "<circle cx='85' cy='86' r='"+r+"' fill='none' stroke='#8d6e63' stroke-width='1.5'/>"}).join('')+"<circle cx='85' cy='86' r='9' fill='#1565c0'/>"+c(85,148,'Tầng cao, tầng thấp',{a:'middle',s:11})+[[210,60],[250,110],[290,70],[320,120],[235,85]].map(function(p,i){return "<circle cx='"+p[0]+"' cy='"+p[1]+"' r='"+(i==4?5:7)+"' fill='"+(i==4?'#1565c0':'#90a4ae')+"'/>"}).join('')+c(260,148,'Viên bi giữa muôn viên bi',{a:'middle',s:11})),
lech:svg(130,T('Ngày 1/4/2026, Mặt Trời ở đâu')+cot(32,'#fff3e0','#e65100','Theo sách cung hoàng đạo',['Bạch Dương (tính theo mùa)'])+cot(80,'#e3f2fd','#1565c0','Theo chòm sao trên trời',['Song Ngư (lệch vì trục đất lắc)'])),
muoihai:svg(130,T('Mười hai mẩu cho cả nước')+o(12,12,20,36,25,function(i){return i==4?'#ffb74d':'#eceff1'})+c(170,86,'Mỗi mẩu lo một phần mười hai số dân',{a:'middle'})+c(170,108,'100 triệu : 12 = hơn 8 triệu người',{a:'middle',b:1})),
trungtruot:svg(140,cot(8,'#e8f5e9','#2e7d32','1930: máy bay Anh gặp nguy',['R101 rơi, có cột báo hằng tuần'])+cot(70,'#ffebee','#c62828','1939: châu Âu không phải chỗ lửa bùng',['Thế chiến nổ ra ở châu Âu','Cột báo vẫn chạy tới 1942'])),
bavieclanh:svg(130,T('Dùng sao cho lành')+hop(8,40,102,46,'#bbdefb',['Học sử','thiên văn lớn lên'])+hop(119,40,102,46,'#fff59d',['Nói về mình','mượn từ vựng'])+hop(230,40,102,46,'#c8e6c9',['Soi câu chữ','rộng hay hẹp'])+c(170,114,'Bệnh, tiền, cưới hỏi: đừng hỏi sao',{a:'middle',b:1})),
haimau:svg(120,T('Gạch hai màu')+c(20,48,'Bạn cần lắng nghe hơn.')+gach(20,54,190,54,'#1e88e5',3)+c(20,78,'Thứ năm bạn nhận lại 300 nghìn.')+gach(20,84,230,84,'#e53935',3)+c(20,110,'Xanh: ai cũng gật. Đỏ: có thể trượt.',{b:1,s:11})),
kepqua:svg(110,T('Đoán mò thì trúng cỡ nào')+o(12,12,20,36,25,function(i){return i==0?'#ff8a65':'#eceff1'})+c(170,92,'12 người chọn, chừng 1 người trúng',{a:'middle',b:1}))
};})();
