/* Hình tự vẽ cho tlc2303 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
var M=['#c8e6c9','#ffe0b2','#bbdefb','#e1bee7','#ffcdd2','#fff59d','#b2dfdb','#d7ccc8'];
function r(x,y,w,h,f,v){return "<rect x='"+x+"' y='"+y+"' width='"+w+"' height='"+h+"' rx='8' fill='"+f+"'"+(v?" stroke='"+v+"'":"")+"/>";}
function dau(t){return c(170,20,t,{a:'middle',b:1,s:14});}
/* o: ô chia cột [đậm, nhạt] */
function o(t,cot,ds,chan){var w=Math.floor((332-(cot-1)*6)/cot),n=Math.ceil(ds.length/cot),h=34+n*52+(chan?22:4);return svg(h,dau(t)+ds.map(function(d,i){var x=4+(i%cot)*(w+6),y=32+Math.floor(i/cot)*52;return r(x,y,w,46,d[2]||M[i%8])+c(x+w/2,y+(d[1]?19:28),d[0],{a:'middle',b:1,s:12.5})+(d[1]?c(x+w/2,y+36,d[1],{a:'middle',s:11.5}):'');}).join('')+(chan?c(170,h-7,chan,{a:'middle',s:12}):''));}
/* tang: các tầng xếp chồng */
function tang(t,ds,chan){var h=34+ds.length*42+(chan?22:4);return svg(h,dau(t)+ds.map(function(d,i){var y=32+i*42;return r(14,y,312,36,d[2]||M[i%8])+c(24,y+22,d[0],{b:1,s:12.5})+c(316,y+22,d[1],{a:'end',s:11.5});}).join('')+(chan?c(170,h-7,chan,{a:'middle',s:12}):''));}
/* cotn: thanh ngang [tên, số, chữ] */
function thanh(t,ds,chan,lon){var m=lon||Math.max.apply(null,ds.map(function(d){return d[1]})),h=34+ds.length*38+(chan?22:4);return svg(h,dau(t)+ds.map(function(d,i){var y=30+i*38,w=Math.max(4,d[1]/m*250);return c(8,y+11,d[0],{s:12})+r(8,y+15,w,17,d[3]||M[(i+2)%8])+c(14+w,y+28,d[2],{b:1,s:12});}).join('')+(chan?c(170,h-7,chan,{a:'middle',s:12}):''));}
/* di: đường đi có số */
function di(t,ds,chan){var h=36+ds.length*32+(chan?22:4);return svg(h,dau(t)+"<path d='M24 48 V"+(48+(ds.length-1)*32)+"' stroke='#90a4ae' stroke-width='3'/>"+ds.map(function(d,i){var y=48+i*32;return "<circle cx='24' cy='"+y+"' r='12' fill='"+M[i%8]+"' stroke='#607d8b'/>"+c(24,y+4,i+1,{a:'middle',b:1,s:12})+c(44,y+4,d,{s:12});}).join('')+(chan?c(170,h-7,chan,{a:'middle',s:12}):''));}
window.HINH_EDE={
bay:svg(190,dau('Đường đi của hồn, theo người Ê Đê')+[0,1,2,3,4,5,6].map(function(i){var x=26+i*42,y=70+(i%2)*26;return "<circle cx='"+x+"' cy='"+y+"' r='16' fill='"+M[i]+"' stroke='#607d8b'/>"+c(x,y+4,i+1,{a:'middle',b:1})}).join('')+"<path d='M312 60 q14 24 0 34 q-14 -10 0 -34' fill='#90caf9' stroke='#1976d2'/>"+c(312,112,'sương',{a:'middle',s:12})+c(170,146,'bảy lần đổi kiếp, rồi thành giọt sương',{a:'middle',s:12})+c(170,168,'lễ bỏ mả: thôi giữ chân hồn',{a:'middle',s:12})),
cot:tang('Lễ bỏ mả Ê Đê',[['Giữ mả','1 tới 7 năm, thường 3 năm'],['Lễ ba ngày','cột kut, klao, chiêng, múa'],['Thả gà trên mộ','để lại, không đem về'],['Đẩy cầu thang','đường về khép lại']]),
kagor:svg(210,dau('Nhà mồ có thuyền Kagor')+"<path d='M70 62 Q170 96 270 62 L250 88 Q170 108 90 88 Z' fill='#ffcc80' stroke='#8d6e63' stroke-width='2'/><path d='M270 62 l18 -14 l-4 18 z' fill='#ef9a9a' stroke='#8d6e63'/>"+c(170,54,'thuyền: chim, rồng, ngựa',{a:'middle',s:12})+"<path d='M50 130 L170 98 L290 130 Z' fill='#d7ccc8' stroke='#8d6e63'/>"+[70,108,146,184,222,260].map(function(x){return r(x,130,9,48,'#a1887f')}).join('')+c(170,200,'số cột luôn chẵn: 4 tới 32',{a:'middle',s:12})),
gio:di('Lễ bỏ mả Ra Glai theo giờ',['Ngày 1: cúng rạp, dặn hồn, cúng Kagor','1 tới 5 giờ sáng: rước mả','Ngày 2: mời ăn năm lần, khóc ba lần','Tối ngày 2: hai họ hát đối','Ngày 3: chia của, dứt đứt, tiễn nửa đường']),
nuoc:tang('Nước đi từ núi tới bát cơm',[['Đập nước','Yàng Bơmung','#bbdefb'],['Mương','thần mương nước','#b2dfdb'],['Ruộng','thần lúa','#c8e6c9'],['Bát cơm mới','mời Yàng ăn trước','#ffe0b2']],'thần đứng đúng chỗ người phải làm'),
amduong:o('Hỏi thần bằng gì?',3,[['Người Kinh','hai đồng tiền'],['Người Mông','hai mảnh sừng'],['Người Chu Ru','cánh, chân, đầu gà']],'cùng để hết phân vân'),
ba:o('Ba ô của một lễ tiễn',3,[['Đồ vật','thuyền, thang'],['Việc làm','đẩy thang'],['Câu nói','dứt đứt']],'đồ vật lấy từ cuộc sống nào?')
};})();
