/* Hình tự vẽ cho tla53 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function m(x,y,s,o){return c(x,y,s,Object.assign({a:"middle"},o||{}));}
function d(s){return m(170,20,s,{b:1,s:14});}
function hop(x,y,w,h,f,v){return "<rect x='"+x+"' y='"+y+"' width='"+w+"' height='"+h+"' rx='8' fill='"+f+"'"+(v?" stroke='"+v+"' stroke-width='1.5'":"")+"/>";}
function mt(x1,y1,x2,y2,k){k=k||"#607d8b";var a=Math.atan2(y2-y1,x2-x1),p=function(t){return (x2-8*Math.cos(a+t)).toFixed(1)+" "+(y2-8*Math.sin(a+t)).toFixed(1)};return "<path d='M"+x1+" "+y1+" L"+x2+" "+y2+"' stroke='"+k+"' stroke-width='2' fill='none'/><path d='M"+x2+" "+y2+" L"+p(.5)+" L"+p(-.5)+" Z' fill='"+k+"'/>";}
function ng(x,y,k){return "<circle cx='"+x+"' cy='"+y+"' r='9' fill='"+k+"'/><path d='M"+(x-14)+" "+(y+32)+" Q"+x+" "+(y+4)+" "+(x+14)+" "+(y+32)+" Z' fill='"+k+"'/>";}
function cot(y,ds,k){return ds.map(function(r,i){var Y=y+i*34;return c(8,Y+15,r[0],{s:11.5})+"<rect x='"+k.x+"' y='"+Y+"' width='"+(r[1]*k.w).toFixed(1)+"' height='21' rx='4' fill='"+(r[3]||"#4db6ac")+"'/>"+c(k.x+5+r[1]*k.w,Y+15,r[2],{b:1,s:12});}).join('');}
window.HINH_NHATKYMO={
giuong:svg(150,d("Đồ nghề: ba thứ trong tầm tay")+hop(10,84,190,40,"#90caf9","#1565c0")+hop(14,62,56,26,"#fff","#90a4ae")+m(110,108,"giường",{b:1})+hop(226,84,104,40,"#d7ccc8","#6d4c41")+m(278,108,"tủ đầu giường",{s:11.5})+hop(232,60,30,22,"#fff9c4","#f9a825")+"<path d='M270 82 L284 58' stroke='#c62828' stroke-width='4'/><circle cx='310' cy='66' r='10' fill='#ffe082' stroke='#f9a825'/>"+m(247,52,"sổ",{s:11.5})+m(282,50,"bút",{s:11.5})+m(312,50,"đèn",{s:11.5})+m(170,144,"điện thoại để xa",{s:12})),
trang:svg(190,d("Một trang nhật ký mơ")+hop(30,30,280,150,"#fffde7","#fbc02d")+["Ngày, giờ ngủ, giờ dậy","Tên giấc mơ: như tên phim","Kể: thì hiện tại, 5 câu","Cảm giác mạnh nhất","Gợi nhớ chuyện gì mấy hôm nay","Điểm rõ: 1 tới 5"].map(function(s,i){return "<path d='M44 "+(58+i*23)+" H296' stroke='#ffe082'/>"+c(46,53+i*23,(i+1)+". "+s,{s:12.5,b:i==1})}).join("")),
dem:svg(150,d("30 trang gom lại thành bốn ngăn (ví dụ)")+[["bị trễ, bị thi",11,"#ef9a9a"],["người nhà",9,"#a5d6a7"],["đi lạc",6,"#90caf9"],["khác",4,"#cfd8dc"]].map(function(r,i){var y=34+i*27;return c(8,y+15,r[0],{s:12})+hop(104,y,r[1]*19,20,r[2])+c(110+r[1]*19,y+15,r[1]+"",{b:1})}).join("")),
nam:svg(130,d("Năm lời hỏi, không lời phán")+["nghe hết","hỏi hình","hỏi cảm giác","nối đời thật","trả lại"].map(function(s,i){return hop(4+i*67,44,60,40,["#e3f2fd","#e8f5e9","#fff8e1","#fce4ec","#ede7f6"][i])+m(34+i*67,68,s,{s:10.5,b:1})}).join("")+m(170,114,"người mơ là người duy nhất được chốt nghĩa",{s:12})),
luc:svg(130,d("Tỉnh trong mơ: 100 đêm có tập")+(function(){var r="",i;for(i=0;i<100;i++){r+="<circle cx='"+(26+(i%25)*12)+"' cy='"+(44+Math.floor(i/25)*13)+"' r='4.5' fill='"+(i<16?"#7e57c2":"#d7ccc8")+"'/>"}return r})()+m(170,112,"khoảng 16 đêm thành, 84 đêm không",{b:1,s:12.5})),
co:svg(140,d("Ba mức đèn cho giấc mơ xấu")+hop(8,36,324,28,"#c8e6c9")+m(170,54,"thỉnh thoảng: ghi, thở, ngủ tiếp",{s:12})+hop(8,70,324,28,"#fff9c4")+m(170,88,"lặp lại, sợ đi ngủ: viết lại đoạn cuối",{s:12})+hop(8,104,324,28,"#ffcdd2")+m(170,122,"dính chuyện kinh hoàng, hại người: gặp bác sĩ",{s:12}))
};})();
