/* Hình tự vẽ */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function m(x,y,s,o){return c(x,y,s,Object.assign({a:"middle"},o||{}));}
function d(s){return m(170,20,s,{b:1,s:14});}
function hop(x,y,w,h,f,v){return "<rect x='"+x+"' y='"+y+"' width='"+w+"' height='"+h+"' rx='8' fill='"+f+"'"+(v?" stroke='"+v+"' stroke-width='1.5'":"")+"/>";}
function mt(x1,y1,x2,y2,k){k=k||"#607d8b";var a=Math.atan2(y2-y1,x2-x1),p=function(t){return (x2-8*Math.cos(a+t)).toFixed(1)+" "+(y2-8*Math.sin(a+t)).toFixed(1)};return "<path d='M"+x1+" "+y1+" L"+x2+" "+y2+"' stroke='"+k+"' stroke-width='2' fill='none'/><path d='M"+x2+" "+y2+" L"+p(.5)+" L"+p(-.5)+" Z' fill='"+k+"'/>";}
function ng(x,y,k){return "<circle cx='"+x+"' cy='"+y+"' r='9' fill='"+k+"'/><path d='M"+(x-14)+" "+(y+32)+" Q"+x+" "+(y+4)+" "+(x+14)+" "+(y+32)+" Z' fill='"+k+"'/>";}
function cot(y,ds,k){return ds.map(function(r,i){var Y=y+i*34;return c(8,Y+15,r[0],{s:11.5})+"<rect x='"+k.x+"' y='"+Y+"' width='"+(r[1]*k.w).toFixed(1)+"' height='21' rx='4' fill='"+(r[3]||"#4db6ac")+"'/>"+c(k.x+5+r[1]*k.w,Y+15,r[2],{b:1,s:12});}).join('');}

window.HINH_THAYMONG={
do:svg(196,d("Đồ nghề, và nó thành gì trong chuyến đi")+[["Ghế gỗ dài","con ngựa bay"],["Khăn che mặt","che mắt, giấu mặt"],["Chuông ngón tay","mở đầu cơn nhập định"],["Chiêng","đuổi ma xấu"],["Cặp sừng chẻ đôi","gọi thần, hỏi đường"]].map(function(r,i){var y=34+i*31;return hop(8,y,136,25,"#e8f5e9")+m(76,y+17,r[0],{b:1})+mt(148,y+12,174,y+12)+hop(180,y,152,25,"#fff8e1")+m(256,y+17,r[1])}).join("")),
ngua:svg(170,d("Người ngồi ghế, hồn đi xa")+hop(8,34,156,122,"#eceff1")+m(86,52,"Mắt ta thấy",{b:1})+"<rect x='40' y='112' width='92' height='9' fill='#8d6e63'/><rect x='46' y='121' width='7' height='22' fill='#8d6e63'/><rect x='118' y='121' width='7' height='22' fill='#8d6e63'/>"+ng(86,79,"#37474f")+"<rect x='76' y='70' width='20' height='18' fill='#111'/>"+hop(176,34,156,122,"#e3f2fd")+m(254,52,"Lời thầy kể",{b:1})+"<path d='M184 140 L214 92 L236 140 L262 80 L290 140 L308 108 L326 140 Z' fill='#90a4ae'/>"+ng(228,72,"#6a1b9a")+m(254,152,"vượt núi tìm hồn lạc",{s:11.5})),
buoi:svg(214,d("Một buổi chữa, nhìn từ đầu tới cuối")+["1. Chọn thầy, hỏi ý thần","2. Buổi xem: hồn lạc ở đâu, vì sao","3. Buổi chữa: đi tìm, thương lượng","4. Hồn con vật đỡ cho hồn người","5. Buộc chỉ tay, cả nhà ăn chung","6. Hẹn vài ngày xem có đỡ không"].map(function(t,i){var y=32+i*29;return hop(20,y,300,24,i%2?"#fff3e0":"#e8f5e9")+m(170,y+16,t,{s:12.5,b:i==5})}).join("")),
hoi:svg(130,d("115 người Mông ở California trả lời")+cot(36,[["gặp bác sĩ gia đình",.49,"49%","#64b5f6"],["gặp thầy, thầy lá",.54,"54%","#ffb74d"]],{x:138,w:240})+m(170,122,"49 + 54 hơn 100: có người đi cả hai nơi",{s:12})),
chon:svg(196,d("Người ốm: việc nào làm trước?")+hop(40,32,260,30,"#ffcdd2","#c62828")+m(170,52,"Sốt cao, co giật, khó thở, lơ mơ, ngất?",{b:1,s:12})+mt(100,64,100,84)+mt(240,64,240,84)+c(56,80,"có",{b:1})+c(252,80,"không",{b:1})+hop(8,88,156,48,"#ef9a9a")+m(86,108,"Gọi 115, đi viện",{b:1})+m(86,126,"thắp hương sau cũng được",{s:11})+hop(176,88,156,48,"#c8e6c9")+m(254,108,"Đi khám rồi cúng",{b:1})+m(254,126,"thuốc vẫn uống đủ",{s:11.5})+hop(8,148,324,36,"#fff9c4")+m(170,170,"Lễ và thuốc đi cùng nhau, không thay nhau",{s:12.5,b:1}))
};})();
