/* Hình tự vẽ cho tlc0805 */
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
window.HINH_KIEPBAC={
ten:di('Tên thánh dài dần',['1289: Hưng Đạo Đại Vương','1300: Thái sư, Thượng phụ, Nhân Vũ','Các triều sau: thêm mỹ tự','Sách in 1912: Cửu Thiên Vũ Đế'],'người xa dần, thánh lớn dần'),
guong:o('Cùng công trạng, hai cách kể',2,[['Trước thế kỷ 20','tấm gương trung nghĩa'],['Từ đầu thế kỷ 20','anh hùng dân tộc']],'theo nghiên cứu của Liam Kelley, 2015'),
lucdau:svg(190,dau('Kiếp Bạc nhìn ra sông Lục Đầu')+[[20,40],[110,34],[210,34],[320,44],[20,150],[320,150]].map(function(p){return "<path d='M"+p[0]+' '+p[1]+" Q"+((p[0]+170)/2+10)+' '+((p[1]+95)/2-6)+" 170 95' stroke='#64b5f6' stroke-width='9' fill='none' stroke-linecap='round'/>"}).join('')+"<circle cx='170' cy='95' r='17' fill='#64b5f6'/>"+r(128,122,84,28,'#ffcdd2','#e57373')+c(170,140,'đền Kiếp Bạc',{a:'middle',b:1,s:11})+c(170,180,'sáu khúc sông gặp nhau, hình vẽ phác',{a:'middle',s:12})),
kho:o('Đọc tên đất',2,[['Trần','nhà Trần'],['Thương','kho thóc']],'đền dựng năm 1783 trên đất kho'),
tuiluong:di('Đêm rằm ở Trần Thương',['Từ 21 giờ ngày 14 tháng Giêng: làm lễ','Bảy cô gái, chín chàng trai rước lương','Phát túi lương cho người dự'],'lễ có từ năm 2010'),
baden:tang('Ba ngôi đền ở Nam Định',[['Thiên Trường, 1695','mười bốn vua Trần'],['Cố Trạch, 1894','Trần Hưng Đạo'],['Trùng Hoa, 2000','đền mới']]),
nam1239:di('Đặt các năm lên một đường',['1239: tiệc ở Thiên Trường, theo truyện kể','1258: đánh quân Mông Cổ lần đầu','1285, 1288: hai lần sau','1822: ấn được khắc lại','1894: dựng đền Cố Trạch'],'tiệc đứng trước trận 19 năm'),
an:svg(176,dau('Đọc một lá ấn')+r(100,32,140,116,'#fff59d','#fbc02d')+r(116,44,108,58,'#ef5350')+c(170,68,'Trần miếu',{a:'middle',b:1,f:'#ffffff',s:13})+c(170,88,'tự điển',{a:'middle',b:1,f:'#ffffff',s:13})+c(170,124,'Tích phúc',{a:'middle',s:12})+c(170,140,'vô cương',{a:'middle',s:12})+c(8,76,'ấn của',{s:11})+c(8,90,'nơi nào',{s:11})+c(250,130,'lời chúc',{s:11})+c(170,168,'bốn chữ lớn, bốn chữ nhỏ',{a:'middle',s:12})),
chinla:thanh('Lá ấn: bao nhiêu là nhiều?',[['Đêm khai ấn, dâng lên bàn thờ',9,'9 lá'],['Cả mùa hội, ước thấp',100000,'10 vạn'],['Cả mùa hội, ước cao',150000,'15 vạn']],'ước tính nêu trên báo năm 2011'),
chame:o('Một năm, hai chuyến đi',2,[['Tháng Ba','giỗ Mẹ ở Phủ Dầy'],['Tháng Tám','giỗ Cha ở Kiếp Bạc']],'theo lịch âm')
};})();
