/* Hình tự vẽ cho tla16 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function hop(x,y,w,h,n,ds,v){ds=[].concat(ds);var H=ds.length*15;return "<rect x='"+x+"' y='"+y+"' width='"+w+"' height='"+h+"' rx='7' fill='"+n+"'"+(v?" stroke='"+v+"' stroke-width='1.5'":"")+"/>"+ds.map(function(d,i){return c(x+w/2,y+h/2-H/2+12+i*15,d,{a:'middle',b:i==0?1:0,s:i==0?12:11})}).join('');}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,k,x,y,w,m){var r="";for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%k)*w)+"' y='"+(y+Math.floor(i/k)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+m(i)+"'/>";}return r;}
function thanh(y,t,v,max,mau,nh){return c(12,y+11,t,{s:11})+"<rect x='130' y='"+y+"' width='"+(150*v/max)+"' height='14' rx='3' fill='"+mau+"'/>"+c(136+150*v/max,y+11,nh||v,{s:11,b:1});}
function T(s){return c(170,20,s,{a:'middle',b:1,s:14});}
function gach(x1,y1,x2,y2,m,w){return "<line x1='"+x1+"' y1='"+y1+"' x2='"+x2+"' y2='"+y2+"' stroke='"+(m||'#888')+"' stroke-width='"+(w||1.5)+"'/>";}
window.HINH_BOIKIEU={

boikieu:svg(150,T('Lấy một quẻ Kiều')+"<rect x='30' y='32' width='130' height='104' fill='#fff8e1' stroke='#8d6e63'/><rect x='160' y='32' width='130' height='104' fill='#fff8e1' stroke='#8d6e63'/>"+[0,1,2,3,4,5].map(function(i){return gach(i%2?42:52,48+i*15,150,48+i*15,'#bcaaa4',2)+gach(i%2?172:182,48+i*15,280,48+i*15,(i>=2&&i<6)?'#d84315':'#bcaaa4',(i>=2&&i<6)?4:2)}).join('')+c(170,148,'Bốn dòng đỏ: từ câu sáu chữ tới câu tám chữ',{a:'middle',s:11})),
bacot:svg(130,T('Ngẫm một quẻ trong ba ô')+hop(8,34,104,70,'#fff9c4',['Hình ảnh','chữ nào làm','mình dừng lại?'])+hop(118,34,104,70,'#c8e6c9',['Giống','chuyện mình','ở chỗ nào?'])+hop(228,34,104,70,'#ffcdd2',['Khác','chuyện mình','ở chỗ nào?'])+c(170,124,'Rồi viết một việc nhỏ cho tuần này',{a:'middle',b:1})),
changa:svg(150,T('Người xem chân gà nhìn gì')+(function(){function ch(x,g){return gach(x,120,x,80,'#f9a825',7)+g.map(function(d){return gach(x,82,x+d[0],82+d[1],'#f9a825',5)}).join('')}return ch(90,[[-8,-34],[0,-38],[8,-34]])+ch(250,[[-34,-22],[0,-38],[34,-22]])})()+c(90,140,'Ngón chụm',{a:'middle',b:1})+c(250,140,'Ngón xoè',{a:'middle',b:1})),
xuongga:svg(120,T('Bói xương đùi gà ở Chiang Rai')+"<rect x='70' y='52' width='200' height='16' rx='8' fill='#efebe9' stroke='#8d6e63'/><circle cx='70' cy='60' r='13' fill='#efebe9' stroke='#8d6e63'/><circle cx='270' cy='60' r='13' fill='#efebe9' stroke='#8d6e63'/>"+gach(130,60,118,36,'#2e7d32',2.5)+gach(160,60,170,34,'#2e7d32',2.5)+gach(205,60,222,38,'#2e7d32',2.5)+c(170,96,'Que tre cắm vào lỗ nhỏ trên xương',{a:'middle'})+c(170,113,'Sách của người Lua ghi 160 kiểu',{a:'middle',b:1})),
scot:svg(162,T('Khách đầu năm ở hai nơi')+cot(32,'#ffebee','#c62828','Việt Nam',['Hợp tuổi, vui vẻ, nhà êm ấm','Lì xì, lời chúc, ở vài phút'])+cot(92,'#e3f2fd','#1565c0','Scotland, đảo Man',['Đàn ông cao, tóc đen','Than, muối, bánh, whisky, đồng xu']))
};})();
