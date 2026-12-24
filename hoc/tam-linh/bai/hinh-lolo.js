/* Hình tự vẽ cho tlc2102 */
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
window.HINH_LOLO={
trung:di('Quả trứng chọn huyệt',['Mang nhiều trứng tới chỗ định chôn','Khấn xin','Thả xuống','Vỡ: đất tốt, đào ở đó','Không vỡ: đất xấu, đi chỗ khác'],'không ai trong nhà phải thắng ai'),
tang:thanh('Để người mất trong nhà, người Hà Nhì',[['Ngày trước',10,'hơn 10 ngày'],['Ngày nay',3,'khoảng 3 ngày']],'rút ngắn, quả trứng vẫn còn'),
hinhnhan:svg(190,dau('Vách thờ của người Lô Lô Đen')+r(30,36,280,96,'#efebe9','#8d6e63')+[70,120,170,220,270].map(function(x){return "<circle cx='"+x+"' cy='64' r='11' fill='#d7a86e' stroke='#6d4c41'/><circle cx='"+(x-4)+"' cy='62' r='1.6' fill='#222'/><circle cx='"+(x+4)+"' cy='62' r='1.6' fill='#222'/><path d='M"+(x-8)+" 76 h16 l4 38 h-24 z' fill='#d7a86e' stroke='#6d4c41'/>"}).join('')+c(170,154,'mỗi hình khoảng 20 phân, một người đã mất',{a:'middle',s:12})+c(170,174,'thờ ba đời gần nhất',{a:'middle',s:12})),
trong:svg(190,dau('Cặp trống đồng')+[[95,'Trống cái','đánh trước, vang'],[245,'Trống đực','đánh sau, trầm']].map(function(t){var x=t[0];return "<path d='M"+(x-36)+" 56 L"+(x+36)+" 56 Q"+(x+18)+" 90 "+(x+40)+" 122 L"+(x-40)+" 122 Q"+(x-18)+" 90 "+(x-36)+" 56 Z' fill='#a5b99a' stroke='#546e4a' stroke-width='2'/><ellipse cx='"+x+"' cy='56' rx='36' ry='9' fill='#c5d6bb' stroke='#546e4a' stroke-width='2'/>"+c(x,142,t[1],{a:'middle',b:1})+c(x,158,t[2],{a:'middle',s:12})}).join('')+c(170,182,'hai chiếc luôn đi thành bộ',{a:'middle',s:12})),
phen:svg(190,dau('Phên mắt cáo ở lối vào bản')+[0,1,2,3,4,5].map(function(i){return "<path d='M"+(90+i*28)+" 40 l-40 90 M"+(90+i*28)+" 40 l40 90' stroke='#a1887f' stroke-width='5' fill='none'/>"}).join('')+c(170,156,'treo để xua ma xấu',{a:'middle',s:12})+c(170,176,'mỗi nhà còn treo một chiếc trước cửa',{a:'middle',s:12})),
cay:o('Cây ở cõi trên, người ở cõi này',2,[['Cây tươi','người khoẻ','#c8e6c9'],['Cây héo','người ốm','#ffe0b2'],['Sâu đục','đau lâu','#ffcdd2'],['Thầy cúng','xin lành','#bbdefb']],'cách kể bệnh của người Cống'),
hoi:o('Ba cách hỏi của thầy cúng Cống',3,[['Gạo','chẵn hay lẻ'],['Dây rọi','ngang hay dọc'],['Trứng','đập ra bát, đọc dấu']],'hỏi từng câu có hoặc không'),
xu:di('Hỏi đồng xu, nghe chính mình',['Viết hai lựa chọn','Tung, chưa mở tay','Nghe xem mình mong mặt nào','Mở ra: nhẹ hay tiếc?','Chọn, rồi viết một câu'],'chỉ dùng cho việc nhỏ')
};})();
