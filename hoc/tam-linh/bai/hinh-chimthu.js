/* Hình tự vẽ cho tla55 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function hop(x,y,w,h,n,ds,v){ds=[].concat(ds);var H=ds.length*15;return "<rect x='"+x+"' y='"+y+"' width='"+w+"' height='"+h+"' rx='7' fill='"+n+"'"+(v?" stroke='"+v+"' stroke-width='1.5'":"")+"/>"+ds.map(function(d,i){return c(x+w/2,y+h/2-H/2+12+i*15,d,{a:'middle',b:i==0?1:0,s:i==0?12:11})}).join('');}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,k,x,y,w,m){var r="";for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%k)*w)+"' y='"+(y+Math.floor(i/k)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+m(i)+"'/>";}return r;}
function thanh(y,t,v,max,mau,nh){return c(12,y+11,t,{s:11})+"<rect x='130' y='"+y+"' width='"+(150*v/max)+"' height='14' rx='3' fill='"+mau+"'/>"+c(136+150*v/max,y+11,nh||v,{s:11,b:1});}
function T(s){return c(170,20,s,{a:'middle',b:1,s:14});}
function gach(x1,y1,x2,y2,m,w){return "<line x1='"+x1+"' y1='"+y1+"' x2='"+x2+"' y2='"+y2+"' stroke='"+(m||'#888')+"' stroke-width='"+(w||1.5)+"'/>";}
window.HINH_CHIMTHU={

chimlon:svg(150,T('Một con chim, hai câu chuyện')+"<path d='M170 50 Q138 34 136 66 Q136 96 170 112 Q204 96 204 66 Q202 34 170 50 Z' fill='#fff8e1' stroke='#8d6e63' stroke-width='2.5'/><circle cx='156' cy='70' r='6' fill='#212121'/><circle cx='184' cy='70' r='6' fill='#212121'/><path d='M166 80 L174 80 L170 92 Z' fill='#f9a825'/>"+c(66,60,'Lời đồn',{a:'middle',b:1,f:'#b71c1c'})+c(66,78,'báo có người mất',{a:'middle',s:11})+c(274,60,'Sự thật',{a:'middle',b:1,f:'#1b5e20'})+c(274,78,'bắt chuột nuôi con',{a:'middle',s:11})+c(170,138,'Mặt trắng hình trái tim, kiếm ăn ban đêm',{a:'middle'})),
diem:svg(150,cot(8,'#e8f5e9','#2e7d32','Hay được coi là may',['Chó lạ, chim khách, cóc'])+cot(62,'#ffebee','#c62828','Hay bị coi là xui',['Quạ, cú, chuột, mèo đen','Đen, đi đêm, tiếng chói tai'])+c(170,143,'Chưa điềm nào có bằng chứng',{a:'middle',s:11})),
namloai:svg(130,T('Năm loại dấu của người La Mã')+[['Sấm chớp',''],['Chim trời',''],['Gà ăn thóc',''],['Thú 4 chân',''],['Dị thường','']].map(function(d,i){return hop(8+(i%3)*110+(i>2?55:0),34+Math.floor(i/3)*44,104,36,['#fff59d','#bbdefb','#ffe0b2','#d7ccc8','#e1bee7'][i],d[0])}).join('')),
drepana:svg(130,T('Drepana, năm 249 TCN')+cot(32,'#fff3e0','#e65100','Chuyện kể',['Gà chê thóc, tướng quăng gà, thua to'])+c(170,102,'Sử gia chính không hề nhắc tới đàn gà',{a:'middle',b:1})+c(170,121,'93 thuyền La Mã bị bắt là phần có ghi chép',{a:'middle',s:11})),
tinhchim:svg(170,T('Cùng một xóm, hai câu hỏi')+cot(30,'#ffebee','#c62828','Từ đám tang nhìn ngược về',['Bảy đêm trước có chim kêu không?','Có: khoảng 72%'])+cot(100,'#e8f5e9','#2e7d32','Từ tiếng chim nhìn tới',['Bảy ngày sau có đám tang không?','Có: khoảng 4%'])),
den:svg(120,T('Một lời giải thích đáng kiểm')+['Đèn đêm','Côn trùng','Chuột','Cú'].map(function(d,i){return hop(8+i*84,38,68,36,'#fff9c4',d)+(i<3?c(84+i*84,61,'→',{a:'middle'}):'')}).join('')+c(170,100,'Người nhà thức khuya nên nghe rõ hơn',{a:'middle',b:1})),
tienchan:svg(130,T('Trận mạnh có rung nhỏ đi trước')+thanh(36,'Trong 60 ngày',16,100,'#ffb74d','16%')+thanh(58,'Trong 1 ngày',7,100,'#ffa726','7%')+thanh(80,'Trong 1 giờ',3,100,'#fb8c00','3%')+c(170,118,'84% số trận không có gì trong 60 ngày',{a:'middle',b:1})),
khaosatcu:svg(110,T('1.606 người: cú có phải điềm xấu?')+thanh(36,'Đồng ý',33.3,60,'#ef9a9a','33,3%')+thanh(58,'Không đồng ý',50.6,60,'#a5d6a7','50,6%')+c(170,98,'Khảo sát ở miền trung Punjab, Pakistan',{a:'middle',s:11})),
bonon:svg(150,T('Bảng bốn ô')+hop(110,32,105,26,'#eceff1','Có chuyện')+hop(222,32,105,26,'#eceff1','Không chuyện')+hop(10,64,94,34,'#fff59d','Có điềm')+hop(10,104,94,34,'#fff59d','Không điềm')+hop(110,64,105,34,'#ffcdd2','hay nhớ')+hop(222,64,105,34,'#e3f2fd','hay quên')+hop(110,104,105,34,'#e3f2fd','hay quên')+hop(222,104,105,34,'#e3f2fd','hay quên'))
};})();
