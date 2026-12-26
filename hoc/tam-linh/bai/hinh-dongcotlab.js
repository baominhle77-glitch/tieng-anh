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

window.HINH_DONGCOTLAB={
lop:svg(210,d("Bịt từng khe hở, một lớp một")+[["Đồng cốt không gặp gia đình","hết đọc nét mặt","#ffcdd2"],["Người hỏi không biết đáp án","hết gợi ý vô tình","#ffe0b2"],["Người chấm không biết bản nào","hết chấm nương tay","#fff9c4"],["Hẹn trước cách tính điểm","hết chọn số đẹp","#c8e6c9"]].map(function(r,i){var y=32+i*43;return hop(10,y,320,36,r[2])+c(20,y+16,r[0],{b:1,s:12.5})+c(20,y+31,"→ "+r[1],{s:12})}).join("")),
hai:svg(168,d("Phép chọn một trong hai")+hop(8,36,100,46,"#e1bee7")+m(58,56,"Bản nói về",{s:12})+m(58,72,"mẹ của Lan",{b:1})+hop(8,92,100,46,"#cfd8dc")+m(58,112,"Bản nói về",{s:12})+m(58,128,"người lạ",{b:1})+mt(112,60,146,80)+mt(112,114,146,96)+hop(150,62,82,50,"#bbdefb")+m(191,82,"Lan đọc",{b:1})+m(191,100,"cả hai",{s:12})+mt(236,87,258,87)+hop(262,62,70,50,"#fff9c4")+m(297,82,"chọn",{s:12})+m(297,100,"một bản",{b:1})+m(170,158,"Đoán bừa: 100 người như Lan đúng khoảng 50.",{s:12,b:1})),
muc:svg(150,d("Số gộp của 18 thí nghiệm")+cot(38,[["đoán bừa",.5,"50%","#90a4ae"],["số gộp",.68,"≈ 68%","#7e57c2"]],{x:86,w:290})+m(170,124,"cao hơn may rủi, nếu mọi thí nghiệm đều kín",{s:12,b:1})+m(170,142,"chữ “nếu” ấy là chỗ đang tranh luận",{s:12})),
chan:svg(176,d("Mẹo của Palladino dưới gầm bàn")+"<rect x='60' y='62' width='220' height='12' fill='#8d6e63'/><rect x='72' y='74' width='10' height='70' fill='#8d6e63'/><rect x='258' y='74' width='10' height='58' fill='#8d6e63'/>"+hop(236,132,56,16,"#37474f")+c(166,130,"bàn chân kê",{s:12,b:1})+mt(232,136,240,138)+"<path d='M262 40 v18' stroke='#e53935' stroke-width='4'/>"+m(262,36,"tay ấn xuống",{s:12,b:1})+mt(262,46,262,60,"#e53935")+m(170,168,"tay ấn, chân kê: kẹp chặt, nhấc cả bàn lên",{s:12})),
nao:svg(158,d("Não lúc viết theo “hồn”")+hop(8,34,156,86,"#ede7f6")+hop(176,34,156,86,"#e8f5e9")+m(86,54,"Viết bình thường",{b:1})+m(254,54,"Viết trong cơn",{b:1})+m(86,78,"vài vùng não: sáng",{s:12})+m(86,98,"bài viết: đơn giản hơn",{s:11.5})+m(254,78,"các vùng ấy: dịu đi",{s:12})+m(254,98,"bài viết: phức tạp hơn",{s:11.5})+m(170,142,"10 người Brazil; cần làm lại với nhiều người",{s:12,b:1}))
};})();
