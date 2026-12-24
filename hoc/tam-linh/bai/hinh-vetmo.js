/* Hình tự vẽ cho tla56 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function hop(x,y,w,h,n,ds,v){ds=[].concat(ds);var H=ds.length*15;return "<rect x='"+x+"' y='"+y+"' width='"+w+"' height='"+h+"' rx='7' fill='"+n+"'"+(v?" stroke='"+v+"' stroke-width='1.5'":"")+"/>"+ds.map(function(d,i){return c(x+w/2,y+h/2-H/2+12+i*15,d,{a:'middle',b:i==0?1:0,s:i==0?12:11})}).join('');}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,k,x,y,w,m){var r="";for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%k)*w)+"' y='"+(y+Math.floor(i/k)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+m(i)+"'/>";}return r;}
function thanh(y,t,v,max,mau,nh){return c(12,y+11,t,{s:11})+"<rect x='130' y='"+y+"' width='"+(150*v/max)+"' height='14' rx='3' fill='"+mau+"'/>"+c(136+150*v/max,y+11,nh||v,{s:11,b:1});}
function T(s){return c(170,20,s,{a:'middle',b:1,s:14});}
function gach(x1,y1,x2,y2,m,w){return "<line x1='"+x1+"' y1='"+y1+"' x2='"+x2+"' y2='"+y2+"' stroke='"+(m||'#888')+"' stroke-width='"+(w||1.5)+"'/>";}
window.HINH_VETMO={

khuon:svg(130,T('Từ vệt mờ tới lời đoán')+['Vệt mờ','Thấy hình','Tra nghĩa'].map(function(d,i){return hop(8+i*112,38,98,40,['#cfd8dc','#ffe0b2','#e1bee7'][i],d)+(i<2?c(113+i*112,62,'→',{a:'middle'}):'')}).join('')+c(170,104,'May rủi chỉ làm ô đầu',{a:'middle',b:1})+c(170,121,'Hai ô sau là việc của người nhìn',{a:'middle',s:11})),
tan:svg(150,T('Hai nén nhang')+gach(90,120,90,70,'#6d4c41',4)+"<path d='M90 70 L90 60' stroke='#9e9e9e' stroke-width='5' fill='none'/><path d='M250 74 C250 44 286 44 284 62 C282 74 266 70 268 60' stroke='#9e9e9e' stroke-width='5' fill='none'/>"+gach(250,120,250,74,'#6d4c41',4)+c(90,142,'Tàn rụng: tăm mộc',{a:'middle'})+c(250,142,'Tàn cuốn: tăm ngâm axit',{a:'middle'})),
chi:svg(130,T('Đổ chì ở Phần Lan: đoán gì')+[['Sủi bọt','có tiền'],['Con thuyền','đi xa'],['Chìa khoá','lên chức'],['Vỡ vụn','xui']].map(function(d,i){return hop(8+(i%2)*166,34+Math.floor(i/2)*46,158,38,['#fff59d','#bbdefb','#c8e6c9','#ffcdd2'][i],d[0]+': '+d[1])}).join('')),
tach:svg(160,T('Tách trà nhìn từ trên xuống')+"<circle cx='110' cy='92' r='56' fill='#fff' stroke='#8d6e63' stroke-width='4'/><circle cx='110' cy='92' r='24' fill='#efebe9' stroke='#bcaaa4' stroke-width='2'/>"+gach(166,70,206,60,'#8d6e63',1)+gach(132,98,206,112,'#8d6e63',1)+c(212,56,'Gần miệng:',{b:1})+c(212,72,'chuyện sắp tới')+c(212,110,'Sát đáy:',{b:1})+c(212,126,'chuyện còn xa')),
caphe:svg(150,T('Tách cà phê: chia bốn góc')+hop(40,34,125,44,'#ffcdd2',['Trên, trái','tới, nghiêng xui'])+hop(175,34,125,44,'#c8e6c9',['Trên, phải','tới, nghiêng may'])+hop(40,86,125,44,'#ffebee',['Dưới, trái','đã qua, xui'])+hop(175,86,125,44,'#e8f5e9',['Dưới, phải','đã qua, may'])),
guong:svg(120,T('Mặt lạ trong gương')+['Đèn yếu','Mắt mỏi','Não đọc nhầm'].map(function(d,i){return hop(8+i*112,36,98,38,['#b0bec5','#ffe0b2','#e1bee7'][i],d)+(i<2?c(113+i*112,59,'→',{a:'middle'}):'')}).join('')+c(170,102,'Bật đèn lên, khuôn mặt trở lại là mình',{a:'middle',b:1})),
nao:svg(110,T('Vùng nhận mặt đáp lại sau bao lâu?')+thanh(36,'Mặt thật',130,220,'#90caf9','130')+thanh(60,'Vật giống mặt',165,220,'#ffcc80','165')+c(170,100,'Đơn vị: phần nghìn giây, đo năm 2009',{a:'middle',s:11})),
moi:svg(120,T('Càng gợi, càng kể ra nhiều')+thanh(36,'Mức 1',2,45,'#c5cae9','2 chữ')+thanh(58,'Mức 2',12,45,'#9fa8da','12 chữ')+thanh(80,'Mức 3',37,45,'#7986cb','37 chữ')+c(170,114,'Số chữ tôn giáo người xem kể',{a:'middle',s:11})),
hinhxau:svg(130,T('Thấy hình xấu thì hỏi')+hop(20,34,300,26,'#fff59d','1. Hai hôm nay mình lo gì?')+hop(20,66,300,26,'#ffe0b2','2. Mai làm được việc gì cho nỗi lo ấy?')+hop(20,98,300,26,'#c8e6c9','3. Rửa tách')),
lac:svg(120,T('Ba động tác với cái tách')+['Lắc 3 vòng','Úp 1 phút','Lật và nhìn'].map(function(d,i){return hop(8+i*112,38,98,40,['#e3f2fd','#fff3e0','#e8f5e9'][i],d)+(i<2?c(113+i*112,62,'→',{a:'middle'}):'')}).join('')+c(170,104,'Bã bám ở thành và đáy',{a:'middle'}))
};})();
