/* Hình tự vẽ cho tlb50 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function m(x,y,s,o){return c(x,y,s,Object.assign({a:"middle"},o||{}));}
function d(s){return m(170,20,s,{b:1,s:14});}
function hop(x,y,w,h,f,v){return "<rect x='"+x+"' y='"+y+"' width='"+w+"' height='"+h+"' rx='8' fill='"+f+"'"+(v?" stroke='"+v+"' stroke-width='1.5'":"")+"/>";}
function mt(x1,y1,x2,y2,k){k=k||"#607d8b";var a=Math.atan2(y2-y1,x2-x1),p=function(t){return (x2-8*Math.cos(a+t)).toFixed(1)+" "+(y2-8*Math.sin(a+t)).toFixed(1)};return "<path d='M"+x1+" "+y1+" L"+x2+" "+y2+"' stroke='"+k+"' stroke-width='2' fill='none'/><path d='M"+x2+" "+y2+" L"+p(.5)+" L"+p(-.5)+" Z' fill='"+k+"'/>";}
function ng(x,y,k){return "<circle cx='"+x+"' cy='"+y+"' r='9' fill='"+k+"'/><path d='M"+(x-14)+" "+(y+32)+" Q"+x+" "+(y+4)+" "+(x+14)+" "+(y+32)+" Z' fill='"+k+"'/>";}
function cot(y,ds,k){return ds.map(function(r,i){var Y=y+i*34;return c(8,Y+15,r[0],{s:11.5})+"<rect x='"+k.x+"' y='"+Y+"' width='"+(r[1]*k.w).toFixed(1)+"' height='21' rx='4' fill='"+(r[3]||"#4db6ac")+"'/>"+c(k.x+5+r[1]*k.w,Y+15,r[2],{b:1,s:12});}).join('');}
window.HINH_SHAMAN={
chu:svg(150,d("Một chữ đi vòng quanh thế giới")+[["Siberia","saman"],["Nga","trước 1676"],["Hà Lan","1692"],["Anh","1698"]].map(function(a,i){var x=6+i*84;return hop(x,46,72,48,["#c8e6c9","#bbdefb","#ffe0b2","#e1bee7"][i])+m(x+36,66,a[0],{s:12,b:1})+m(x+36,84,a[1],{s:11.5})+(i<3?mt(x+73,70,x+83,70):"")}).join("")+m(170,122,"rồi thành tên chung cho nghề ở khắp nơi",{s:12})),
ba:svg(170,d("Ba điều để nhận ra một shaman")+hop(8,38,324,34,"#e8f5e9","#2e7d32")+m(170,60,"1. Vào trạng thái khác thường",{b:1})+hop(8,80,324,34,"#e3f2fd","#1565c0")+m(170,102,"2. Nói là gặp được thần linh, hồn",{b:1})+hop(8,122,324,34,"#fff8e1","#f9a825")+m(170,144,"3. Làm việc ấy cho người khác nhờ",{b:1})),
di:svg(150,d("Hai chiều của cuộc gặp")+hop(8,38,156,88,"#e3f2fd")+hop(176,38,156,88,"#fce4ec")+m(86,58,"Người đi tới thần",{b:1})+m(254,58,"Thần tới người",{b:1})+mt(60,112,60,74)+c(76,90,"thầy Then",{s:12})+c(76,108,"cưỡi ngựa hồn",{s:12})+mt(226,74,226,112)+c(242,90,"thanh đồng",{s:12})+c(242,108,"thỉnh Thánh về",{s:12})+m(170,144,"nhiều nơi có cả hai",{s:11.5})),
dem:svg(130,d("47 xã hội, 43 nơi có người nghề này")+(function(){var r="",i;for(i=0;i<47;i++){r+="<circle cx='"+(26+(i%16)*19)+"' cy='"+(46+Math.floor(i/16)*20)+"' r='7' fill='"+(i<43?"#43a047":"#cfd8dc")+"'/>"}return r})()+m(170,118,"xanh: có người vào trạng thái khác để giúp",{s:12})),
so:svg(140,d("Thử ba cách giải thích")+[["Một gốc cổ chung","khó kiểm","#ffcdd2"],["Bộ não người giống nhau","có phần","#fff9c4"],["Nơi bấp bênh cần chỗ dựa","khớp nhiều","#c8e6c9"]].map(function(r,i){var y=34+i*34;return hop(8,y,206,27,"#eceff1")+c(16,y+18,r[0],{s:12})+hop(222,y,110,27,r[2])+m(277,y+18,r[1],{s:12,b:1})}).join("")),
nao:svg(150,d("Tiếng trống đều và bộ não")+"<path d='M14 74 h22 v-22 h6 v22 h22 v-22 h6 v22 h22 v-22 h6 v22 h22' stroke='#6a1b9a' stroke-width='3' fill='none'/>"+c(14,98,"khoảng 4 nhịp mỗi giây",{s:12})+mt(152,70,186,70)+hop(192,40,140,60,"#ede7f6")+m(262,64,"tai bớt nghe,",{s:12})+m(262,82,"óc quay vào trong",{s:12})+m(170,130,"cho biết: có thay đổi trong não",{s:12,b:1}))
};})();
