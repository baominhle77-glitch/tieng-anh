/* Hình tự vẽ cho tlc1001 */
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
window.HINH_TGMOI={
chugoi:tang('Ba chữ, ba thái độ',[['Hiện tượng tôn giáo mới','cố giữ trung tính','#dcedc8'],['Đạo lạ','có ý ngờ','#fff59d'],['Tà đạo','đã kết tội','#ffcdd2']]),
dem:thanh('Số nhóm Ban Tôn giáo ghi nhận',[['Thập niên 1980',10,'10'],['1997',32,'32'],['2001',40,'40'],['2013',50,'hơn 50'],['4/2021',85,'85']],'số cộng dồn, không phải số đang hoạt động'),
trung:thanh('Một nhóm, nhiều tên',[['Số tên ghi ở 28 tỉnh',159,'159'],['Gộp tên trùng',43,'43 nhóm']],'khảo sát của Mặt trận Tổ quốc, 2020'),
goc:thanh('Mượn từ đâu?',[['Đạo Phật, tín ngưỡng dân gian',60,'hơn 60%'],['Du nhập từ nước ngoài',10,'trên 10%'],['Đạo Chúa',9,'gần 10%']],'theo một bài tổng hợp năm 2022'),
vung:o('Ở đâu nhiều?',2,[['Bắc Bộ','gần ba phần tư'],['Nơi khác','hơn một phần tư']],'miền núi và Tây Nguyên có dòng gốc Tin Lành'),
thoigian:thanh('Nhóm mới ra đời theo thời gian',[['1980 tới 1989',12,'12'],['1990 tới 2000',54,'54'],['2000 tới 2020',15,'15']],'đỉnh nằm ở thập niên 1990'),
truyenke:di('Câu chuyện mở đầu hay gặp',['Ốm nặng, chữa nhiều nơi','Mơ, hoặc nghe tiếng lạ','Tự thấy khỏi','Chữa cho người quen','Người quen kéo người quen'],'giống chuyện người có căn đồng'),
khoang:o('Bốn dòng cùng chảy',2,[['Đời sống đổi nhanh','giàu nghèo xa nhau'],['Nơi thờ cũ','bị thấy chạy theo tiền'],['Luật','còn chỗ hở'],['Tin đi nhanh','mạng, xe cộ']]),
tan:di('Vì sao nhiều nhóm tan',['Giáo lý mỏng, chắp vá','Trông vào một người','Không có nơi thờ chung','Không ai kế tục']),
duocmat:o('Trong cùng một nhóm',2,[['Có thể được','chỗ dựa tinh thần'],['Có thể mất','bỏ thuốc, tốn tiền'],['Có thể được','lễ gọn, đỡ tốn'],['Có thể mất','nhà ly tán']]),
batang:tang('Đề xuất ba loại, ba cách ứng xử',[['Lành, hợp nếp','giúp đi tới có giấy','#dcedc8'],['Còn lộn xộn','làm trong nhà, cam kết','#fff59d'],['Gây hại','khuyên giải, xử lý','#ffcdd2']],'theo Chu Văn Tuấn, 2024')
};})();
