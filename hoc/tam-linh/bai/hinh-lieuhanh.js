/* Hình tự vẽ cho tlc0803 */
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
window.HINH_LIEUHANH={
balan:di('Ba lần xuống trần theo truyện',['Lần một: vợ Trần Lang, mất năm 21 tuổi','Lần hai: tên Liễu Hạnh, đi xa, làm thơ','Lần ba: cùng Quế, Hoè giữ Phố Cát'],'đây là lời kể, không phải sổ hộ tịch'),
songson:tang('Từ yêu thành thần',[['Dân chưa lập miếu','bà giáng hoạ'],['Pháp sư tới trừ','đều thua'],['Đánh nhau ba ngày','với Tiền Quan'],['Phật Bà cứu','bà theo Phật'],['Triều đình','phong công chúa']]),
moc:di('Giấy tờ theo thời gian',['1642: sắc, chỉ còn bản chép','1683: sắc gốc, còn ở Phủ Dầy','Khoảng 1750: bản chép tiếng Latinh','1752: bản chép chữ quốc ngữ','Thế kỷ 18: truyện của Đoàn Thị Điểm'],'cọc chắc nhất là 1683'),
giaosi:o('Hai bản của cùng một nhóm',2,[['Bản Latinh','bị kẻ ghen giết'],['Bản quốc ngữ','con Ngọc Hoàng'],['Bản Latinh','ném xuống sông'],['Bản quốc ngữ','mất năm 37 tuổi']],'kể khác nhau: phải ghi cả hai'),
que:tang('Nhiều nơi nhận là quê',[['Phủ Dầy','Nam Định, sinh năm 1557'],['Quảng Cung','Nam Định, kiếp Phạm Thị Nga'],['Tây Mỗ','Thanh Hoá, mất năm 33 tuổi']]),
phuday:o('Ba chỗ chính ở Phủ Dầy',3,[['Tiên Hương','phủ chính'],['Vân Cát','hồ bán nguyệt'],['Lăng Mẫu','mộ tám cạnh']],'cả vùng có hơn 20 đền, phủ, chùa'),
ruoc:di('Mẫu sang chùa xin kinh',['Kiệu rời phủ Tiên Hương','Đoàn rước dài gần một cây số','Vào cổng chùa Gôi, xin kinh','Rước kinh về phủ'],'mùng sáu tháng Ba âm lịch'),
keochu:svg(196,dau('Hơn một trăm người thành một chữ')+[[90,50,250,50],[170,50,170,150],[110,100,230,100],[80,150,260,150]].map(function(l,k){var s='',n=l[1]===l[3]?17:11;for(var i=0;i<n;i++){var x=l[0]+(l[2]-l[0])*i/(n-1),y=l[1]+(l[3]-l[1])*i/(n-1);s+="<circle cx='"+x.toFixed(1)+"' cy='"+y.toFixed(1)+"' r='4' fill='"+['#e57373','#64b5f6','#ffb74d','#81c784'][k]+"'/>"}return s}).join('')+c(170,186,'mỗi chấm là một phu cờ; đây là chữ Vương',{a:'middle',s:12})),
vaohue:o('Tam vị Vân Hương ở Phổ Hoá Cung',3,[['Quế Hoa','áo xanh','#a5d6a7'],['Liễu Hạnh','áo đỏ','#ef9a9a'],['Thuỵ Hoa','áo trắng','#eeeeee']],'lập năm 1925'),
tochuc:tang('Một tổ chức có hội trưởng',[['Tổng hội','lập năm 1953'],['Tỉnh hội','mỗi tỉnh một nơi'],['Chi hội','Thừa Thiên Huế có 48']],'ngoài Bắc, mỗi đền tự lo'),
haicot:tang('Lời kể bên trái, giấy tờ bên phải',[['Vỡ chén ngọc','để trống'],['Vua phong thần','sắc gốc năm 1683'],['Sinh năm 1557','chỉ có trong truyện']],'ô trống thì cứ để trống')
};})();
