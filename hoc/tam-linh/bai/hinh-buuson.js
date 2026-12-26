/* Hình tự vẽ cho tlc0701 */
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
window.HINH_BUUSON={
moc:di('Đời ông và đời đạo',['1807: ông ra đời','1849: chữa bệnh, mở đạo','1856: ông mất','1867–1873: khởi nghĩa Bảy Thưa','2007: Nhà nước công nhận đạo']),
chua:o('Tiêu chảy nặng: xưa và nay',2,[['Năm 1849','nước lã, giấy vàng'],['Bây giờ','oresol đúng gói'],['Khi ấy','chưa ai biết vi khuẩn'],['Lả người','gọi 115']]),
hocphat:o('Bốn chữ gốc của đạo',2,[['Học Phật','bớt tham, giận, mê'],['Tu nhân','sửa mình cho tử tế']],'không cần cạo đầu, vào chùa'),
bonon:o('Bốn ơn phải đền',2,[['Cha mẹ','và tổ tiên'],['Đất nước','nơi mình sống'],['Tam Bảo','Phật, lời dạy, người tu'],['Đồng bào','và nhân loại']]),
vaido:svg(170,dau('Bàn thờ một tấm vải đỏ')+r(100,34,140,74,'#e53935')+r(70,118,200,16,'#a1887f')+r(110,104,16,14,'#fff59d')+r(214,104,16,14,'#c8e6c9')+c(170,76,'Trần điều',{a:'middle',b:1,s:14,f:'#fff'})+c(170,158,'không tượng, cuốn lại mang đi được',{a:'middle',s:12})),
trai:di('Đạo lan ra bằng ruộng',['Chọn mười hai đệ tử lớn','Mỗi người coi một trại khai hoang','Cùng đắp bờ, cấy lúa ban ngày','Cùng học đạo ban đêm']),
baythua:tang('Từ trại ruộng tới nghĩa quân',[['1867','Pháp chiếm nốt miền Tây'],['Bảy Thưa','Trần Văn Thành dựng căn cứ'],['1873','căn cứ vỡ'],['Sau đó','giữ đạo lặng lẽ']]),
cungle:tang('Lịch cúng ở Thới Sơn, âm lịch',[['Ngày 14 và 29','từ 3 giờ sáng'],['Ở nhà','nhiều người giữ bốn thời'],['12 tháng Tám','giỗ Phật Thầy']]),
demnguoi:thanh('Hai cách đếm tín đồ',[['Số liệu 2009',15000,'khoảng 15.000'],['Người tự khai 2019',2975,'2.975']],'cách hỏi khác thì số khác',21000),
nhanh:thanh('Người theo, tổng điều tra 2019',[['Bửu Sơn Kỳ Hương',2975,'2.975'],['Tứ Ân Hiếu Nghĩa',30416,'30.416'],['Phật giáo Hoà Hảo',983079,'983.079']],'cùng một dòng',1450000)
};})();
