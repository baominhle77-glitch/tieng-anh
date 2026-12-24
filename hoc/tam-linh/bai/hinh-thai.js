/* Hình tự vẽ cho tlc1803 */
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
window.HINH_THAI={
dem:thanh('Mỗi vùng đếm hồn một khác',[['Nghệ An',80,'80 hồn'],['Yên Châu, Sơn La',80,'80 hồn'],['Thanh Hoá',120,'120 hồn']],'hồn chủ ngồi ở xoáy tóc'),
chi:svg(140,dau('Sợi chỉ giữ hồn')+"<rect x='24' y='72' width='196' height='34' rx='6' fill='#ffe0b2'/><rect x='204' y='64' width='56' height='50' rx='14' fill='#ffe0b2'/><rect x='250' y='64' width='48' height='11' rx='5' fill='#ffe0b2'/><rect x='250' y='77' width='54' height='11' rx='5' fill='#ffe0b2'/><rect x='250' y='90' width='52' height='11' rx='5' fill='#ffe0b2'/><rect x='250' y='103' width='42' height='11' rx='5' fill='#ffe0b2'/><path d='M160 71 Q168 89 160 107 M167 71 Q175 89 167 107' stroke='#d32f2f' stroke-width='3' fill='none'/><circle cx='168' cy='78' r='4' fill='#d32f2f'/>"+c(120,52,'buộc lỏng, đút lọt một ngón tay',{a:'middle',s:12})+c(170,132,'gọi hồn về rồi mới buộc',{a:'middle',s:12})),
tho:di('Lễ làm vía lớn cho cha mẹ già',['Gửi áo ông bà về bên ngoại','Vài tháng sau đi rước hồn về','Gọi vía, buộc chỉ cổ tay','Chúc thọ, ăn uống, múa tới sáng'],'mỗi người chỉ một lần trong đời'),
tang:tang('Các tầng mường',[['Mường Then','Then Luông, Me Bảu','#bbdefb'],['Đẳm','tổ tiên theo dòng họ','#e1bee7'],['Mường Lùm','người sống','#c8e6c9'],['Dưới đất','người tí hon','#d7ccc8']],'có nơi chia khác một chút'),
ba:o('Một người mất, ba nơi về',3,[['Hồn ở đầu','bàn thờ nhà'],['Hồn tay chân','ruộng tổ tiên'],['Hồn bên sườn','giữ mộ']],'con cháu lo cả nhà, trời và mộ'),
di:di('Xên khớ: vài chặng chính trong 13',['Mời phi Một tới giúp','Qua vùng tổ tiên bên cha','Chân núi: cửa khẩu sang đất trời','Đồng hoang của hồn cô độc','Nhà Me Bảu, nơi giữ bát mệnh','Nhà Then Khớ: khoá tai ương','Tắm suối, nhập lại vào áo']),
chibuoc:di('Năm việc của buổi buộc chỉ',['Chọn dịp thật','Mời ngồi, đặt đĩa xôi','Buộc lỏng','Gọi tên, nói một việc cụ thể','Cùng ăn, vẫn theo lịch khám'])
};})();
