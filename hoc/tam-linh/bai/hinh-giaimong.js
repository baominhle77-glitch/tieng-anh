/* Hình tự vẽ cho tla50 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function m(x,y,s,o){return c(x,y,s,Object.assign({a:"middle"},o||{}));}
function d(s){return m(170,20,s,{b:1,s:14});}
function hop(x,y,w,h,f,v){return "<rect x='"+x+"' y='"+y+"' width='"+w+"' height='"+h+"' rx='8' fill='"+f+"'"+(v?" stroke='"+v+"' stroke-width='1.5'":"")+"/>";}
function mt(x1,y1,x2,y2,k){k=k||"#607d8b";var a=Math.atan2(y2-y1,x2-x1),p=function(t){return (x2-8*Math.cos(a+t)).toFixed(1)+" "+(y2-8*Math.sin(a+t)).toFixed(1)};return "<path d='M"+x1+" "+y1+" L"+x2+" "+y2+"' stroke='"+k+"' stroke-width='2' fill='none'/><path d='M"+x2+" "+y2+" L"+p(.5)+" L"+p(-.5)+" Z' fill='"+k+"'/>";}
function ng(x,y,k){return "<circle cx='"+x+"' cy='"+y+"' r='9' fill='"+k+"'/><path d='M"+(x-14)+" "+(y+32)+" Q"+x+" "+(y+4)+" "+(x+14)+" "+(y+32)+" Z' fill='"+k+"'/>";}
function cot(y,ds,k){return ds.map(function(r,i){var Y=y+i*34;return c(8,Y+15,r[0],{s:11.5})+"<rect x='"+k.x+"' y='"+Y+"' width='"+(r[1]*k.w).toFixed(1)+"' height='21' rx='4' fill='"+(r[3]||"#4db6ac")+"'/>"+c(k.x+5+r[1]*k.w,Y+15,r[2],{b:1,s:12});}).join('');}
window.HINH_GIAIMONG={
dong:svg(150,d("Bốn nghìn năm hỏi giấc mơ")+"<path d='M14 70 H326' stroke='#90a4ae' stroke-width='3'/>"+[[34,"−2100","Heni","mơ dữ"],[98,"−1220","sách mơ","Ai Cập"],[164,"100–200","sách","Hy Lạp"],[232,"1900","Freud",""],[298,"1950 về sau","đếm giấc mơ",""]].map(function(a){return "<circle cx='"+a[0]+"' cy='70' r='6' fill='#5e35b1'/>"+m(a[0],56,a[1],{s:11,b:1})+m(a[0],92,a[2],{s:11})+m(a[0],106,a[3],{s:11})}).join("")+m(170,136,"dấu trừ: trước Công nguyên",{s:11.5})),
ngu:svg(150,d("Đánh thức rồi hỏi: vừa mơ gì?")+hop(20,42,220,24,"#b39ddb")+c(28,59,"giấc mơ sống động, pha mắt đảo",{s:11.5})+c(250,59,"74–80%",{b:1})+hop(20,76,26,24,"#b39ddb")+c(54,93,"mơ sống động, pha khác",{s:11.5})+c(250,93,"7–9%",{b:1})+hop(20,110,150,24,"#d1c4e9")+c(28,127,"một ý nghĩ nào đó",{s:11.5})+c(180,127,"pha khác: 23–74%",{b:1})),
nho:svg(140,d("Nhớ chuyện khớp nhiều hơn chuyện trượt")+hop(30,40,209,28,"#81c784")+c(38,59,"cặp mơ khớp: nhớ 2,09",{b:1})+hop(30,80,86,28,"#ef9a9a")+c(124,99,"cặp mơ trượt: nhớ 0,86",{b:1})+m(170,130,"mỗi loại có 4 cặp như nhau",{s:12})),
hai:svg(160,d("Một con rắn, hai cách hỏi")+hop(8,36,156,104,"#ffebee","#c62828")+hop(176,36,156,104,"#e8f5e9","#2e7d32")+m(86,56,"Hỏi sổ",{b:1})+m(254,56,"Hỏi người",{b:1})+m(86,80,"rắn là điềm gì?",{s:12})+m(254,80,"rắn gợi bạn nhớ gì?",{s:12})+m(86,102,"ai cũng một đáp án",{s:12})+m(254,102,"mỗi người một chuyện",{s:12})+m(86,124,"sổ khác, đáp án khác",{s:12})+m(254,124,"kiểm được bằng đời thật",{s:12})),
viet:svg(140,d("Viết lại giấc mơ xấu")+[["viết ra","ban ngày"],["đổi một","đoạn"],["hình dung","bản mới"],["mỗi ngày","vài phút"]].map(function(a,i){var x=6+i*84;return hop(x,46,72,58,["#ffcdd2","#fff9c4","#c8e6c9","#bbdefb"][i])+m(x+36,72,a[0],{s:12,b:1})+m(x+36,90,a[1],{s:11.5})+(i<3?mt(x+73,75,x+83,75):"")}).join("")+m(170,128,"ác mộng do chấn thương nặng: làm cùng chuyên gia",{s:11})),
so:svg(130,d("Mơ ra số, đánh 100 lần")+hop(20,40,300,26,"#ffcdd2")+m(170,57,"bỏ ra 100 × 10.000 = 1.000.000",{b:1,s:12})+hop(20,76,210,26,"#c8e6c9")+m(125,93,"trung bình thu về 700.000",{b:1,s:12})+m(170,122,"giả sử trúng 1/100, trả 70 lần",{s:12}))
};})();
