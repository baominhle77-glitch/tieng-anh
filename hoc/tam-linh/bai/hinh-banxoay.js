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

window.HINH_BANXOAY={
go:svg(176,d("Bàn nói bằng tiếng gõ")+"<ellipse cx='84' cy='76' rx='62' ry='13' fill='#a1887f'/><path d='M84 88 V126 M84 126 L52 146 M84 126 L116 146 M84 126 L84 148' stroke='#6d4c41' stroke-width='6' fill='none'/>"+m(84,58,"tay đặt nhẹ quanh mép",{s:11.5})+hop(170,42,162,30,"#e3f2fd")+m(251,62,"1 gõ = A, 2 gõ = B",{b:1})+hop(170,80,162,30,"#fff8e1")+m(251,100,"mỗi chữ chừng 5 giây",{b:1})+hop(170,118,162,30,"#fce4ec")+m(251,138,"một đoạn: tới 2 giờ",{b:1})+m(170,168,"Kiên nhẫn đến thế là vì ai cũng đang chờ.",{s:12})),
nhieu:svg(176,d("Bốn người, mỗi người đẩy một chút")+"<circle cx='170' cy='92' r='38' fill='#a1887f'/>"+m(170,96,"bàn",{f:"#fff",b:1})+mt(90,60,130,72,"#1e88e5")+mt(90,126,130,112,"#1e88e5")+mt(250,60,212,72,"#e53935")+mt(290,92,214,92,"#1e88e5")+c(20,58,"đẩy nhẹ",{s:12})+c(20,130,"đẩy nhẹ",{s:12})+c(254,58,"giữ lại",{s:12})+c(262,112,"đẩy nhẹ",{s:12})+m(170,152,"Không ai đẩy mạnh, bàn vẫn quay.",{s:12.5,b:1})+m(170,169,"Ai cũng thấy: “không phải tôi”.",{s:12})),
philip:svg(196,d("Hồn Philip được làm ra thế nào")+["1. Cả nhóm viết tiểu sử, cố ý có chỗ sai","2. Ngồi im nhiều buổi: không có gì","3. Tắt bớt đèn, bày như buổi gọi hồn","4. Bàn rung, gõ, đáp đúng tiểu sử","5. Làm lại với Lilith, Humphrey: cũng gõ"].map(function(t,i){var y=32+i*32;return hop(14,y,312,26,["#e1bee7","#cfd8dc","#fff9c4","#ffe0b2","#c8e6c9"][i])+m(170,y+18,t,{s:12.5})}).join("")),
duong:svg(150,d("Từ chiếc bàn tới chiếc giỏ có mỏ")+[["Bàn xoay","gõ từng chữ"],["Giỏ có mỏ","hai người cầm"],["Chữ viết","thành câu văn"]].map(function(r,i){var x=8+i*112;return hop(x,42,100,56,["#d7ccc8","#ffe082","#c8e6c9"][i])+m(x+50,66,r[0],{b:1})+m(x+50,84,r[1],{s:11.5})+(i<2?mt(x+101,70,x+111,70):"")}).join("")+m(170,126,"Sài Gòn, từ tháng 7/1925",{s:12.5,b:1}))
};})();
