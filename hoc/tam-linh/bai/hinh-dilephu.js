/* Hình tự vẽ cho tlc0804 */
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
window.HINH_DILEPHU={
mam:tang('Mâm nào, ban nào',[['Lễ chay: hoa, quả, oản','ban Phật, ban Mẫu'],['Lễ mặn: gà, giò, xôi','ban Công Đồng'],['Đồ sống: trứng, gạo','ban Ngũ Hổ'],['Gương, lược, đồ chơi','ban Cô, ban Cậu']],'không có mâm mặn cũng được'),
sontrang:svg(150,dau('Cỗ Sơn trang: 1 + 2 + 12 = 15')+r(146,32,48,26,'#ef9a9a')+c(170,49,'chúa',{a:'middle',b:1})+r(90,64,60,24,'#ffe0b2')+c(120,80,'hầu',{a:'middle'})+r(190,64,60,24,'#ffe0b2')+c(220,80,'hầu',{a:'middle'})+[0,1,2,3,4,5,6,7,8,9,10,11].map(function(i){return "<circle cx='"+(27+i*26)+"' cy='108' r='11' fill='#c8e6c9'/>"+c(27+i*26,112,i+1,{a:'middle',s:11})}).join('')+c(170,140,'mười hai cô, mỗi cô một phần nhỏ',{a:'middle',s:12})),
so:di('Tám phần của một lá sớ',['Mở đầu: phục dĩ','Địa chỉ người dâng','Lý do dâng, tên đền','Tên người dâng, tuổi','Lời ca ngợi','Thưa các vị nào','Điều xin','Ngày tháng, ký'],'bỏ chữ Hán đi thì là một lá đơn'),
thutu:di('Một lối đi dễ nhớ',['Đứng sân, nhìn một vòng','Đặt lễ lên các ban','Thắp hương ở lư chung','Thưa ở ban chính, rồi các ban bên','Ngồi yên chờ tàn hương'],'đền có nếp riêng thì theo nếp đền'),
hale:di('Hạ lễ: đi ngược lại',['Vái ba vái ở từng ban','Hạ sớ, mang đi hoá','Hạ lễ từ ban ngoài vào ban trong','Gương, lược để lại','Chia lộc'],'hoá đúng lò, đúng nơi'),
amduong:o('Cách dân gian chia bệnh',2,[['Bệnh dương','bác sĩ tìm và chữa'],['Bệnh âm','thầy đoán, làm lễ']],'đây là cách gọi, không phải kết quả khám'),
tien:tang('Hỏi giá cả chặng đường',[['Lễ mở phủ','lần đầu'],['Khăn áo','mua dần theo từng vị'],['Lễ tạ','sau lễ đầu'],['Lễ hầu','năm nào cũng có']],'đừng hỏi mỗi tấm vé đầu tiên'),
banhip:di('Ba nhịp của lời doạ',['Nêu mối nguy không kiểm được','Giục làm ngay, đóng tiền ngay','Xong lễ lại thấy mối nguy mới'],'nghe đủ ba nhịp thì đứng dậy'),
luat:tang('Mức xử theo nguồn tháng 6/2026',[['Đốt mã sai chỗ','cảnh cáo'],['Tham gia ở lễ hội','3 đến 5 triệu đồng'],['Tổ chức mê tín','20 đến 30 triệu đồng'],['Tái phạm, Điều 320','tù tới 3 năm'],['Thu từ 200 triệu','tù 3 đến 10 năm']])
};})();
