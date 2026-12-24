/* Hình tự vẽ cho tla14 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function hop(x,y,w,h,n,ds,v){ds=[].concat(ds);var H=ds.length*15;return "<rect x='"+x+"' y='"+y+"' width='"+w+"' height='"+h+"' rx='7' fill='"+n+"'"+(v?" stroke='"+v+"' stroke-width='1.5'":"")+"/>"+ds.map(function(d,i){return c(x+w/2,y+h/2-H/2+12+i*15,d,{a:'middle',b:i==0?1:0,s:i==0?12:11})}).join('');}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,k,x,y,w,m){var r="";for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%k)*w)+"' y='"+(y+Math.floor(i/k)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+m(i)+"'/>";}return r;}
function thanh(y,t,v,max,mau,nh){return c(12,y+11,t,{s:11})+"<rect x='130' y='"+y+"' width='"+(150*v/max)+"' height='14' rx='3' fill='"+mau+"'/>"+c(136+150*v/max,y+11,nh||v,{s:11,b:1});}
function T(s){return c(170,20,s,{a:'middle',b:1,s:14});}
function gach(x1,y1,x2,y2,m,w){return "<line x1='"+x1+"' y1='"+y1+"' x2='"+x2+"' y2='"+y2+"' stroke='"+(m||'#888')+"' stroke-width='"+(w||1.5)+"'/>";}
window.HINH_XINXAM={

cachxin:svg(120,T('Bốn bước xin xăm')+[['1','Khấn, nghĩ','một điều'],['2','Lắc ống,','rơi một thẻ'],['3','Gieo keo','hỏi lại'],['4','Tìm tờ xăm','cùng số']].map(function(d,i){return "<circle cx='"+(48+i*82)+"' cy='48' r='14' fill='#d84315'/>"+c(48+i*82,53,d[0],{a:'middle',b:1,f:'#fff'})+c(48+i*82,82,d[1],{a:'middle',s:11})+c(48+i*82,98,d[2],{a:'middle',s:11})}).join('')),
tyle:svg(130,T('Một bộ xăm Quan Âm, 100 lá')+o(100,25,20,34,12,function(i){return i<31?'#66bb6a':i<71?'#fff176':i<93?'#ef5350':'#b0bec5'})+c(20,104,'Xanh: 31 tốt',{s:11})+c(108,104,'Vàng: 40 vừa',{s:11})+c(204,104,'Đỏ: 22 xấu',{s:11})+c(170,122,'Xám: 7 lá nằm giữa hai bậc',{a:'middle',s:11})),
sensoji:svg(130,T('Rút 100 quẻ ở chùa Sensoji')+thanh(36,'Đại cát',14,40,'#2e7d32')+thanh(58,'Cát',37,40,'#66bb6a')+thanh(80,'Cát vừa vừa',23,40,'#fff176')+thanh(102,'Hung',26,40,'#ef5350')),
hongkong:svg(170,T('Xăm của Hồng Kông, 2003–2020')+[['03',2],['04',1],['05',1],['06',0],['07',1],['08',0],['09',2],['10',1],['11',1],['12',1],['13',2],['14',1],['15',1],['16',0],['17',1],['18',1],['19',1],['20',1]].map(function(d,i){return "<rect x='"+(12+(i%9)*35.5)+"' y='"+(32+Math.floor(i/9)*36)+"' width='32' height='30' rx='5' fill='"+['#66bb6a','#fff176','#ef5350'][d[1]]+"'/>"+c(28+(i%9)*35.5,51+Math.floor(i/9)*36,d[0],{a:'middle',b:1})}).join('')+c(170,124,'Xanh: tốt. Vàng: vừa. Đỏ: xấu',{a:'middle',s:11})+c(170,144,'2003 xấu, có SARS. 2008 tốt, có khủng hoảng',{a:'middle',b:1})+c(170,162,'2019 và 2020 đều là thẻ vừa',{a:'middle'})),
trung:svg(110,T('Các thẻ ra hai lần')+[['Thẻ 27','1992 và 2009'],['Thẻ 53','2005 và 2010'],['Thẻ 61','1995 và 2017']].map(function(d,i){return hop(8+i*110,34,104,42,'#e1bee7',d)}).join('')+c(170,100,'28 lần rút từ 100 thẻ: trùng là chuyện thường',{a:'middle',b:1})),
bangthu:svg(120,T('Bảng chấm điểm “đúng với tôi”')+c(20,52,'Lần 1: đúng số vừa rút',{b:1})+c(20,76,'Lần 2: câu của số khác',{b:1})+[0,1,2,3,4].map(function(i){return "<rect x='"+(200+i*26)+"' y='38' width='20' height='20' rx='3' fill='#e3f2fd' stroke='#1565c0'/><rect x='"+(200+i*26)+"' y='62' width='20' height='20' rx='3' fill='#fff3e0' stroke='#e65100'/>"}).join('')+c(170,108,'Hai lần gần bằng nhau: lời quá rộng',{a:'middle'}))
};})();
