/* Hình tự vẽ cho tlc2001 */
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
window.HINH_MONG={
nha:o('Năm chỗ có ma giữ trong nhà',2,[['Vách giữa','tổ tiên, xử ca'],['Cửa','vải đỏ, gà trống'],['Cột chính','chỗ tổ tiên trú'],['Bếp','lửa, con giống'],['Buồng','lợn gà sinh sôi']],'ma ở đây là người trông nhà'),
duong:di('Bài hát chỉ đường đi qua',['Trời đất sinh ra, vì sao có cái chết','Con vật dẫn đường','Qua các trạm gác, dừng dâng cơm','Gieo que hỏi: đã nhận chưa?','Về tới quê tổ, chờ sinh lại'],'có bản 36 đoạn, có bản 42 đoạn'),
bat:o('Đếm bát là biết họ',2,[['Cúng ma cửa','5, 7 hoặc 9 bát'],['Cúng ma bò','10, 13 hoặc 33 bát']],'mỗi dòng họ một lệ'),
neu:svg(150,dau('Cây nêu Gầu Tào')+"<path d='M20 122 Q170 70 320 122 Z' fill='#c8e6c9'/><path d='M170 94 V36' stroke='#6d4c41' stroke-width='5'/><path d='M170 24 L152 52 H188 Z' fill='#66bb6a'/><rect x='174' y='52' width='40' height='16' fill='#e53935'/><circle cx='300' cy='46' r='14' fill='#ffca28'/>"+c(236,64,'vải đỏ',{s:12})+c(286,78,'hướng Đông',{a:'middle',s:12})+c(66,60,'cây sa mu',{a:'middle',s:12})+c(66,76,'giữ nguyên ngọn',{a:'middle',s:12})+c(170,143,'theo lệ: ba năm liền, mỗi năm một cây',{a:'middle',s:12})),
tien:thanh('Riêng tiền bò, một đám tang ở Yên Minh',[['6 con, giá 20 triệu một con',120,'120 triệu'],['6 con, giá 30 triệu một con',180,'180 triệu'],['Nếu chỉ 1 con',30,'20 tới 30 triệu']],'chưa tính 32 con lợn',200),
vao:di('Năm điều khi bước vào nhà',['Có lá xanh cài cửa: hỏi vọng vào','Không ngồi lên ngưỡng cửa','Không quay lưng vào vách giữa','Không dựa cột chính','Không gác chân lên bếp'])
};})();
