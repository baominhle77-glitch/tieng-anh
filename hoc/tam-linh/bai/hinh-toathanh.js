/* Hình tự vẽ cho tlc0602 */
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
window.HINH_TOATHANH={
kichthuoc:thanh('Đền Thánh, đo bằng mét',[['Dài',97.5,'97,5 m'],['Cao',28.5,'28,5 m'],['Rộng',22,'22 m']],'dài gần bằng một sân bóng đá',130),
namxay:di('Hai bộ năm, ghép lại',['1931 hoặc 1933: khởi công','1941: dừng','Sau 1946: làm tiếp','1947: xong phần chính','1955: lễ khánh thành'],'mỗi nguồn ghi một mốc khác nhau'),
badai:tang('Đi từ cửa vào trong',[['Hiệp Thiên Đài','nhận lời, giữ luật'],['Cửu Trùng Đài','điều hành việc đạo'],['Bát Quái Đài','nơi thờ, tám cạnh']],'người nghe, người làm, Đấng được thờ'),
tamthanh:tang('Ba người trong tranh',[['Victor Hugo','nhà văn Pháp, cầm bút lông'],['Tôn Trung Sơn','người Hoa, cầm nghiên mực'],['Nguyễn Bỉnh Khiêm','người Việt, cầm bút']],'ba vị ký giao ước thay loài người'),
chincap:svg(170,dau('Nền chín cấp, cao dần')+[0,1,2,3,4,5,6,7,8].map(function(i){return r(14+i*35,132-i*10,34,10+i*10,M[i%8])+c(31+i*35,126-i*10,i+1,{a:'middle',b:1,s:12});}).join('')+c(14,162,'cửa vào',{s:12})+c(326,162,'bàn thờ',{a:'end',s:12})),
mat:svg(190,dau('Con mắt trên quả cầu')+"<circle cx='170' cy='98' r='62' fill='#bbdefb' stroke='#5c6bc0' stroke-width='2'/><path d='M128 98 Q170 62 212 98 Q170 134 128 98 Z' fill='#fff' stroke='#3e2723' stroke-width='2'/><circle cx='170' cy='98' r='15' fill='#5d4037'/><circle cx='170' cy='98' r='6' fill='#111'/><path d='M124 82 Q168 44 214 78' fill='none' stroke='#3e2723' stroke-width='4'/>"+[[126,56],[214,54],[120,136],[222,132],[170,146],[108,98]].map(function(p){return "<circle cx='"+p[0]+"' cy='"+p[1]+"' r='2.5' fill='#f9a825'/>"}).join('')+c(170,180,'mắt trái, giữa trời sao',{a:'middle',s:12})),
tangthan:tang('Các bậc thầy cùng một nhà',[['Cao nhất','Đức Phật'],['Cùng bàn thờ','Lão Tử, Khổng Tử'],['Có chỗ riêng','Chúa Giêsu'],['Cũng được nhận','Môsê, Muhammad']]),
bamau:o('Màu áo chức sắc nam',3,[['Vàng','nhánh Phật','#fff176'],['Xanh','nhánh Lão','#80deea'],['Đỏ','nhánh Nho','#ef9a9a']],'tín đồ thường mặc áo dài trắng'),
haiso:o('Hai con số hay gặp',2,[['12','số của Đấng Chí Tôn'],['9','đường đi lên'],['1,2 mét','cạnh tấm phủ quan'],['81 ngày','chín tuần, mỗi tuần 9 ngày']])
};})();
