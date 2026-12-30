/* Hình tự vẽ cho tlc1104 */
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
window.HINH_VIABA={
tuongai:tang('Tượng Bà là ai? Ba ý kiến',[['L. Malleret','thần Ấn Độ cổ'],['Sơn Nam','tượng Phật của người Khmer'],['Trần Văn Dũng','tượng nam, đầu làm sau']],'chưa ngã ngũ'),
tamba:di('Đêm tắm Bà, 23 rạng 24 tháng tư',['23 giờ: dâng hương, trà, rượu','0 giờ: kéo màn đỏ','Chín phụ nữ lau tượng bằng nước hoa','Mặc áo mới, đội mão, đeo trang sức','Gần 1 giờ: mở màn, dân vào lễ']),
bagoc:o('Ba chuyện về gốc cá Ông',3,[['Quan Âm','xé áo thả biển'],['Nguyễn Ánh','thuyền gặp bão'],['Pô Riyak','thần sóng Chăm']],'hai chuyện đầu là truyền thuyết'),
tangca:di('Để tang cá Ông',['Người thấy trước đứng ra lo','Làm lễ, chôn ở nghĩa địa cá','Cúng 49 ngày, 100 ngày','Giỗ một năm, ba năm','Bốc cốt, rước xương vào lăng'],'như lo cho người trong nhà'),
nghinhong:di('Một ngày Nghinh Ông Cần Giờ',['Sáng: cúng tổ tiên và vong ngoài biển','10 giờ: ghe rời bến','11 giờ: khấn ở Đèn Trắng, chờ cá phun nước','Về bến, rước vào lăng','Tế lễ, hát bội']),
quanam:o('Ba ngày ở Ngũ Hành Sơn',2,[['Phần lễ','khai kinh, rước tượng'],['Phần hội','tuồng, bài chòi'],['Ngày 19','chính hội'],['Từ 1991','làm lớn, ba ngày']],'tháng hai âm lịch'),
sosanh:tang('Ba lễ, một dáng',[['Bà Chúa Xứ','tắm tượng, thay áo'],['Cá Ông','rửa xương, rước về lăng'],['Quán Thế Âm','rước tượng, thả đèn']],'đều có rước, có chăm, có ơn'),
bonhoi:o('Bốn câu hỏi cho một lễ hội',2,[['Rước ai?',''],['Ai làm phần kín?',''],['Cảm ơn điều gì?',''],['Tiền đi đâu?','']])
};})();
