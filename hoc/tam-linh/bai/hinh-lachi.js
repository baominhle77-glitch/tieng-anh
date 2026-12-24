/* Hình tự vẽ cho tlc2103 */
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
window.HINH_LACHI={
cute:o('Mỗi bản một ngày Khu Cù Tê',3,[['Bản Díu','mồng 1/7'],['Bản Phùng','ngày 17/7'],['Bản Máy','mồng 1/8']],'lệch ngày thì sang thăm nhau được'),
connuoi:di('Vì sao có lễ Pang A',['Người ốm được thầy chữa','Khỏi, nhận thầy làm cha nuôi','Hoa ban nở, được mùa','Mang gà, rượu, xôi về dâng','Cúng, chia lễ vật, múa quanh cây'],'khỏi bệnh thì nhớ ơn'),
caypang:svg(230,dau('Cây giữa nhà trong lễ Pang A')+"<path d='M120 34 V196' stroke='#66bb6a' stroke-width='9'/><path d='M132 40 V196' stroke='#ab47bc' stroke-width='6'/>"+[[70,64],[178,74],[64,108],[184,118],[74,150],[176,158]].map(function(p,i){return "<path d='M126 "+(p[1]-14)+" L"+p[0]+" "+(p[1]-6)+"' stroke='#8d6e63' stroke-width='2'/><path d='M"+(p[0]-12)+" "+p[1]+" q12 -12 24 0 q-12 10 -24 0' fill='"+M[i]+"' stroke='#6d4c41'/>"}).join('')+c(214,60,'tre buộc với mía',{b:1})+c(214,80,'dựng từ sàn tới mái',{s:11.5})+c(214,112,'chim, hoa đan tre',{b:1})+c(214,132,'treo đầy quanh cây',{s:11.5})+c(170,218,'cây thay cho trâu đen, trâu trắng',{a:'middle',s:12})),
colaole:di('Lễ cúng Hoàng Vần Thùng',['Trước 10 ngày, trưởng bản báo các họ','Ngày Thìn: đi ba vòng trước miếu','Cúng lợn sống trên lá chuối','Làm sạch, nấu chín, cúng lại','Ăn chung ở miếu, chia phần mang về']),
dau:o('Người Pu Péo đếm hồn vía',2,[['8 hồn','hồn chính ở đỉnh đầu'],['9 vía','đi theo hồn'],['Dưới 13 tuổi','hồn còn yếu'],['Hoảng sợ','hồn bật ra, phải gọi']],'nên kiêng đánh vào đầu'),
qua:o('Hai cách hỏi, hai điều cần ngờ',2,[['Quả cân','rung ở tên nào?'],['Hạt ngô đỏ','tay thầy có rung?'],['Người ốm thở','vật treo tự rung','#ffe0b2'],['Thầy đã nghĩ trước','tay tự theo','#ffe0b2']],'đọc thêm phần Suy luận'),
du:di('Gọi đủ mặt cuối năm',['Viết tên từng người','Ghi điều làm họ sợ, mệt','Đọc to: về ăn cơm nhé','Gọi điện cho người ở xa','Ghi một điều mới biết'])
};})();
