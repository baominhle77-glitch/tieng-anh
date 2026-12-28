/* Hình tự vẽ cho tlc0903 */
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
window.HINH_TRABATON={
motnha:o('Ba điều một của Baha\'i',3,[['Một','Thượng Đế'],['Một gốc','cho mọi đạo'],['Một nhà','cho loài người']]),
bahaiso:thanh('Baha\'i ở Việt Nam qua các năm',[['Năm 1970',95,'95 nghìn'],['Đầu năm 1975',205,'205 nghìn'],['Cuối năm 2021',7,'7 nghìn']],'số trong tài liệu Ban Tôn giáo Chính phủ'),
kieng:o('Bốn thứ người Mặc Môn tránh',4,[['Rượu',''],['Thuốc lá',''],['Cà phê',''],['Trà','']],'theo bộ luật giữ sức khoẻ của đạo'),
thubay:svg(118,dau('Tuần của người Phục lâm')+['Hai','Ba','Tư','Năm','Sáu','Bảy','CN'].map(function(t,i){return r(8+i*47,36,43,44,i==5?'#a5d6a7':'#eceff1')+c(29+i*47,62,t,{a:'middle',b:i==5})}).join('')+c(170,104,'thứ Bảy: nghỉ và thờ phượng',{a:'middle',s:12})),
babac:tang('Ba bậc giấy tờ',[['3. Công nhận tổ chức','sau ít nhất 5 năm','#a5d6a7'],['2. Đăng ký hoạt động','tỉnh hoặc Bộ cấp','#fff59d'],['1. Sinh hoạt tập trung','xã cấp','#ffe0b2']],'theo luật số 07/2026'),
tra:di('Tra trong mười phút',['Chép tên đầy đủ, địa chỉ','Tìm trên trang nhà nước, báo lớn','Hỏi giấy của chính nhóm này','Gọi xã hoặc giáo hội có tên ấy'],'viết kết luận kèm ngày')
};})();
