/* Hình tự vẽ cho tlb5 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function m(x,y,s,o){return c(x,y,s,Object.assign({a:"middle"},o||{}));}
function d(s){return m(170,20,s,{b:1,s:14});}
function hop(x,y,w,h,f,v){return "<rect x='"+x+"' y='"+y+"' width='"+w+"' height='"+h+"' rx='8' fill='"+f+"'"+(v?" stroke='"+v+"' stroke-width='1.5'":"")+"/>";}
function mt(x1,y1,x2,y2,k){k=k||"#607d8b";var a=Math.atan2(y2-y1,x2-x1),p=function(t){return (x2-8*Math.cos(a+t)).toFixed(1)+" "+(y2-8*Math.sin(a+t)).toFixed(1)};return "<path d='M"+x1+" "+y1+" L"+x2+" "+y2+"' stroke='"+k+"' stroke-width='2' fill='none'/><path d='M"+x2+" "+y2+" L"+p(.5)+" L"+p(-.5)+" Z' fill='"+k+"'/>";}
function ng(x,y,k){return "<circle cx='"+x+"' cy='"+y+"' r='9' fill='"+k+"'/><path d='M"+(x-14)+" "+(y+32)+" Q"+x+" "+(y+4)+" "+(x+14)+" "+(y+32)+" Z' fill='"+k+"'/>";}
function cot(y,ds,k){return ds.map(function(r,i){var Y=y+i*34;return c(8,Y+15,r[0],{s:11.5})+"<rect x='"+k.x+"' y='"+Y+"' width='"+(r[1]*k.w).toFixed(1)+"' height='21' rx='4' fill='"+(r[3]||"#4db6ac")+"'/>"+c(k.x+5+r[1]*k.w,Y+15,r[2],{b:1,s:12});}).join('');}
window.HINH_CANDONG={
duong:svg(170,d("Con đường thường được kể")+[["Chuyện buồn, ốm, mơ lạ","#ffcdd2"],["Có người nói “có căn”","#fff9c4"],["Trình đồng, mở phủ","#ffe0b2"],["Mỗi năm hầu ít nhất một, hai lần","#c8e6c9"]].map(function(r,i){var y=32+i*34;return hop(50,y,240,25,r[1])+m(170,y+17,r[0],{b:1,s:12})+(i<3?mt(170,y+25,170,y+34):"")}).join("")),
dau:svg(150,d("Một dấu hiệu, nhiều nguyên nhân")+hop(8,60,96,40,"#ffe082","#f9a825")+m(56,84,"mất ngủ, sút cân",{s:11.5,b:1})+["tang, nợ, chia tay","tuyến giáp, thiếu máu","trầm cảm, lo âu","“có căn”, theo lời thầy"].map(function(t,i){var y=32+i*28;return mt(106,80,166,y+12)+hop(170,y,160,23,i<3?"#e3f2fd":"#f3e5f5")+m(250,y+16,t,{s:11.5})}).join("")),
xu:svg(130,d("Xin đài: ít nhất một lần hai đồng ngửa")+cot(38,[["1 lần tung",25,"25%","#90caf9"],["2 lần tung",43.75,"44%","#64b5f6"],["3 lần tung",57.8,"58%","#1e88e5"]],{x:80,w:3.6})),
tien:svg(176,d("Vài mức tiền được ghi lại")+[["500 nghìn","một đền ở quê, chừng năm 2009"],["8 triệu","thầy ở Hà Nội, cùng thời"],["30–40 triệu","một vấn hầu bình dân, 2013"],["vài chục – trăm triệu","gói trọn, theo báo 2019"]].map(function(r,i){var y=32+i*35;return hop(8,y,136,28,["#e8f5e9","#fff9c4","#ffe0b2","#ffcdd2"][i])+m(76,y+19,r[0],{b:1,s:12})+c(152,y+19,r[1],{s:11.5})}).join("")),
do:svg(150,d("Được gì, mất gì: đặt lên cân")+"<path d='M60 60 L280 60 M170 60 V120 M140 122 H200' stroke='#6d4c41' stroke-width='4'/>"+hop(14,70,130,64,"#c8e6c9")+hop(196,70,130,64,"#ffcdd2")+m(79,90,"có hội, có vai",{s:11.5})+m(79,107,"được là mình",{s:11.5})+m(79,124,"thấy đời có nghĩa",{s:11.5})+m(261,90,"tiền mỗi năm",{s:11.5})+m(261,107,"lỡ thuốc, lỡ khám",{s:11.5})+m(261,124,"lệ thuộc một thầy",{s:11.5})),
hoi:svg(178,d("Năm câu hỏi trước khi ra trình đồng")+["Đã khám bác sĩ về dấu hiệu này chưa?","Ai nói tôi có căn, người ấy có lợi gì?","Tổng tiền 5 năm là bao nhiêu?","Không làm thì thầy có dọa không?","Tôi muốn được gì, có cách khác không?"].map(function(t,i){var y=32+i*28;return "<circle cx='22' cy='"+(y+12)+"' r='10' fill='#6a1b9a'/>"+m(22,y+16,i+1,{b:1,f:"#fff"})+hop(40,y,290,23,"#f3e5f5")+c(50,y+16,t,{s:12})}).join(""))
};})();
