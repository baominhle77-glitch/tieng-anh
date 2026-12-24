/* Hình tự vẽ cho tlc1901 */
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
window.HINH_MOMUONG={
tang:tang('Ba cõi của người Mường',[['Mường Trời','thần khổng lồ','#bbdefb'],['Mường Người','ta đang sống ở đây','#c8e6c9'],['Mường Ma','người chết, thân bé tí','#d7ccc8']],'cõi nào cũng có làng, có người cai quản'),
cay:o('Cây si đổ, cành nào ra đất ấy',3,[['Cành mập','đất màu mỡ'],['Cành gồ ghề','đồi núi'],['Cành nhỏ','đất hẹp']],'mắt cây si hoá thành đôi chim Ây'),
di1:di('Chuyến một: xuống Mường Ma',['Ăn chay, xông hương, tới cửa nghĩa địa','Ném còn với thanh niên Mường Ma','Chào ông lang, thăm mồ mả họ hàng','Ông mo đưa hồn về lại nhà'],'được chơi chung là được nhận'),
di2:di('Chuyến hai: lên Mường Trời',['Vào nhà mến khách, được đãi tiệc','Leo thang đồng','Qua cầu trơn mỡ, bị hỏi tội','Phiên toà, uống nước thần','Có cánh, bay được, thành tổ tiên']),
khot:o('Trong túi khót có gì?',2,[['Rìu đá, lưỡi đồng','mượn sức thần trên trời'],['Nanh hổ, nanh lợn','làm lính gác'],['Răng rái cá','giúp thầy lặn sông'],['Đá có vết lạ','cho sự bền chắc']],'khót nghĩa là sức mạnh'),
keo:svg(150,dau('Kéo si cho cha mẹ già')+"<path d='M120 120 Q130 80 160 52' stroke='#6d4c41' stroke-width='7' fill='none'/><circle cx='166' cy='46' r='20' fill='#81c784'/><path d='M170 60 L262 104' stroke='#8d6e63' stroke-width='3'/><circle cx='262' cy='92' r='9' fill='#ffcc80'/><circle cx='288' cy='92' r='9' fill='#ffcc80'/><circle cx='314' cy='92' r='9' fill='#ffcc80'/><path d='M262 101 V122 M288 101 V122 M314 101 V122' stroke='#5d4037' stroke-width='6'/>"+c(60,70,'cây nghiêng',{a:'middle',s:12})+c(60,86,'là người yếu',{a:'middle',s:12})+c(170,142,'con cháu cùng nắm một cành, kéo cho thẳng',{a:'middle',s:12})),
ngan:thanh('Bao nhiêu chương mo được hát?',[['Bản sách in năm 2010',46,'46 chương'],['Đám tang nay, có thêm tự chọn',8,'4 tới 8'],['Phần bắt buộc nay',4,'4']],'đám tang ngắn thì lời mo ngắn theo'),
tuoi:thanh('Tuổi của người làm mo, năm 2023',[['Dưới 60 tuổi',157,'157'],['60 tới 80 tuổi',222,'222'],['Trên 80 tuổi',39,'39']],'cộng 418 người có ghi tuổi'),
ghi:di('Ghi một chuyện của ông bà',['Xin phép','Nói rõ: ngày nào, ở đâu, ai kể','Hỏi mở, rồi im lặng nghe','Chép chữ lạ kèm nghĩa','Cất hai nơi, đặt tên rõ'])
};})();
