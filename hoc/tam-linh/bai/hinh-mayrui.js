/* Hình tự vẽ cho tla58 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function hop(x,y,w,h,n,ds,v){ds=[].concat(ds);var H=ds.length*15;return "<rect x='"+x+"' y='"+y+"' width='"+w+"' height='"+h+"' rx='7' fill='"+n+"'"+(v?" stroke='"+v+"' stroke-width='1.5'":"")+"/>"+ds.map(function(d,i){return c(x+w/2,y+h/2-H/2+12+i*15,d,{a:'middle',b:i==0?1:0,s:i==0?12:11})}).join('');}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,k,x,y,w,m){var r="";for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%k)*w)+"' y='"+(y+Math.floor(i/k)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+m(i)+"'/>";}return r;}
function thanh(y,t,v,max,mau,nh){return c(12,y+11,t,{s:11})+"<rect x='130' y='"+y+"' width='"+(150*v/max)+"' height='14' rx='3' fill='"+mau+"'/>"+c(136+150*v/max,y+11,nh||v,{s:11,b:1});}
function T(s){return c(170,20,s,{a:'middle',b:1,s:14});}
function gach(x1,y1,x2,y2,m,w){return "<line x1='"+x1+"' y1='"+y1+"' x2='"+x2+"' y2='"+y2+"' stroke='"+(m||'#888')+"' stroke-width='"+(w||1.5)+"'/>";}
window.HINH_MAYRUI={

khuon:svg(130,T('Khuôn chung ba bước')+['Kho lời sẵn','May rủi chọn','Mình ghép'].map(function(d,i){return hop(8+i*112,38,98,40,['#bbdefb','#fff59d','#c8e6c9'][i],d)+(i<2?c(113+i*112,62,'→',{a:'middle'}):'')}).join('')+c(170,104,'Xăm, Kiều, Kinh Dịch, Tarot',{a:'middle',b:1})+c(170,121,'đều chạy trên khuôn này',{a:'middle',s:11})),
xuong:svg(120,T('Năm khúc xương, bốn mặt')+[1,3,4,6,4].map(function(d,i){return "<rect x='"+(24+i*62)+"' y='40' width='44' height='34' rx='12' fill='#fff3e0' stroke='#8d6e63' stroke-width='2'/>"+c(46+i*62,63,String(d),{a:'middle',b:1})}).join('')+c(170,102,'Mặt mang số 1, 3, 4, 6. Dò bảng 56 lời.',{a:'middle'})),
sach:svg(120,T('Sách bói Sortes Sanctorum')+cot(32,'#e3f2fd','#1565c0','Bản đầu: 216 lời',['Gieo một con, ba lần, kể thứ tự'])+cot(76,'#fff3e0','#e65100','Bản sau: 56 lời',['Gieo ba con một lúc'])),
virgil:svg(120,T('Claudius II hỏi còn mấy năm')+thanh(40,'Sách bảo',3,4,'#ffcc80','3 năm')+thanh(64,'Thực tế',2,4,'#90a4ae','2 năm')+c(170,108,'Trượt, mà giai thoại vẫn được kể',{a:'middle',b:1})),
demo:svg(140,T('Số cách ra trong 216')+thanh(36,'1, 1, 1',1,8,'#ef9a9a','1 cách')+thanh(60,'1, 1, 2',3,8,'#ffcc80','3 cách')+thanh(84,'1, 2, 3',6,8,'#a5d6a7','6 cách')+c(170,128,'Cùng là một ô trên bảng, dễ khác nhau',{a:'middle',s:11})),
athens:svg(140,T('Athens chia việc')+cot(32,'#e8f5e9','#2e7d32','Rút thăm',['Hội đồng 500 người, toà 501 người','Cần công bằng'])+cot(92,'#e3f2fd','#1565c0','Bầu',['Tướng quân: cần tài'])),
khinao:svg(150,cot(8,'#e8f5e9','#2e7d32','Nên gieo',['Hai bên ngang nhau, sai cũng nhẹ','Đang bí, cần một cú đẩy'])+cot(80,'#ffebee','#c62828','Đừng gieo',['Đáp án tìm được: bệnh, tiền, luật','Người khác gánh hậu quả'])),
bangsau:svg(140,T('Sáu lối, lối nào cũng chịu làm')+['Nặn bột','Dạo hồ','Gọi bà','Chơi bài','Kể chuyện','Nấu chè'].map(function(d,i){return hop(10+(i%3)*109,34+Math.floor(i/3)*50,102,42,i==2?'#ffe082':'#f1f8e9',(i+1)+'. '+d)}).join('')),
nhacbung:svg(130,T('Nghe cái bụng lúc số hiện ra')+hop(20,36,140,40,'#ffcdd2','Thấy tiếc')+hop(180,36,140,40,'#c8e6c9','Thấy ổn')+c(90,100,'làm lối mình mong',{a:'middle'})+c(250,100,'làm lối vừa ra',{a:'middle'}))
};})();
