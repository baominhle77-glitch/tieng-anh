/* Hình tự vẽ cho tlc0801 */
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
window.HINH_DAOMAU={
coi:o('Bốn cõi, bốn màu',2,[['Trời','đỏ'],['Rừng núi','xanh'],['Nước','trắng'],['Đất','vàng']],'hồ sơ UNESCO nêu ba cõi đầu'),
cua:di('Ai đẩy cánh cửa?',['Cuối thập niên 1980: bắt đầu nghiên cứu','1992: hội thảo về Liễu Hạnh','Giữa thập niên 1990: xin tỉnh cho mở hội','1996: sách mang chữ đạo Mẫu'],'nghiên cứu đi trước, giấy phép theo sau'),
moc:di('Lễ Phủ Dầy qua các mốc',['1975: bị nêu tên phải bỏ','1995, 1996, 1997: làm thử','3/1998: được phép mở hội','12/2016: UNESCO ghi danh'],'41 năm từ cấm tới ghi danh'),
ten:tang('Tên hồ sơ đổi dần',[['2012','nghi lễ chầu văn'],['Đầu 2014','tín ngưỡng thờ Mẫu'],['3/2014','thờ Mẫu Tam phủ'],['8/2016','thêm chữ thực hành']],'người lo hồ sơ: thân bài giữ nguyên'),
danh:o('Tờ ghi danh nói gì?',2,[['Có nói','lễ, áo, nhạc, truyền nghề'],['Không nói','thánh có thật, cầu là được']],'quý một nếp sống'),
dem:thanh('Kiểm kê ở Nam Định, 2013–2014',[['Người hầu đồng',246,'246'],['Vai trò khác',239,'239']],'cộng lại là 485 người được ghi tên'),
sankhau:o('Trong đền và trên sân khấu',2,[['Trong đền','quay về bàn thờ'],['Trên sân khấu','quay ra khán giả'],['Trong đền','người dự được lộc'],['Trên sân khấu','người xem mua vé']]),
ao:thanh('Số bộ áo của một người hầu',[['Ngày trước',1,'một khăn đỏ, đồ nâu'],['Ở phố bây giờ',20,'15 đến 20 bộ'],['Người sắm đủ',36,'36 bộ']],'di sản không đòi phải có 36 bộ'),
luat:di('Luật nhìn lên đồng',['1975: cấm hẳn','1998: hội được mở, vẫn cấm chữa bệnh bằng phép','2010: phạt 1 đến 3 triệu đồng','2016: có luật tín ngưỡng, tôn giáo'],'cần dùng thì mở văn bản đang có hiệu lực'),
bachue:tang('Hai miền, hai lối',[['Bắc','Liễu Hạnh đứng đầu'],['Huế','Thiên Y A Na đứng đầu'],['Bắc','Mẫu chỉ thoáng về'],['Huế','có lễ nhiều người cùng hầu']])
};})();
