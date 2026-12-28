/* Hình tự vẽ cho tlm26 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function hop(x,y,w,h,n,ds,v){ds=[].concat(ds);var H=ds.length*15;return "<rect x='"+x+"' y='"+y+"' width='"+w+"' height='"+h+"' rx='7' fill='"+n+"'"+(v?" stroke='"+v+"' stroke-width='1.5'":"")+"/>"+ds.map(function(d,i){return c(x+w/2,y+h/2-H/2+12+i*15,d,{a:'middle',b:i==0?1:0,s:i==0?12:11})}).join('');}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,k,x,y,w,m){var r="";for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%k)*w)+"' y='"+(y+Math.floor(i/k)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+m(i)+"'/>";}return r;}
function thanh(y,t,v,max,mau,nh){return c(12,y+11,t,{s:11})+"<rect x='130' y='"+y+"' width='"+(150*v/max)+"' height='14' rx='3' fill='"+mau+"'/>"+c(136+150*v/max,y+11,nh||v,{s:11,b:1});}
function T(s){return c(170,20,s,{a:'middle',b:1,s:14});}
function gach(x1,y1,x2,y2,m,w){return "<line x1='"+x1+"' y1='"+y1+"' x2='"+x2+"' y2='"+y2+"' stroke='"+(m||'#888')+"' stroke-width='"+(w||1.5)+"'/>";}
window.HINH_TRAOLUU={

view:svg(120,T('Lượt xem trên TikTok, 2024')+thanh(38,'#chualanh',2,60,'#f48fb1','2 tỷ')+thanh(66,'#healing',58,60,'#ce93d8','58 tỷ')+c(170,106,'mỗi ngày gần 1.900 bài #chualanh mới',{a:'middle',s:11})),
gian:svg(150,T('Gian hàng nào cũng có chữ ấy')+['thiền','du lịch','nhạc','phim ảnh','podcast','đồ uống','khoá học','sách'].map(function(d,i){return hop(8+(i%4)*83,34+Math.floor(i/4)*42,76,34,['#f8bbd0','#c8e6c9','#fff59d','#bbdefb'][i%4],[d])}).join('')+c(170,136,'250.000 tới hàng chục triệu mỗi khoá',{a:'middle',s:11})),
ranh:svg(130,T('Cái ranh cần nhớ')+hop(12,34,150,60,'#c8e6c9',['Dễ chịu hơn','trà, nhạc, đi bộ','ai cũng làm được'])+hop(178,34,150,60,'#bbdefb',['Chữa bệnh','trầm cảm, sang chấn','cần người có phép'])+c(170,118,'Chữa lành không phải tên phép chữa bệnh',{a:'middle',s:11})),
canh:svg(120,T('Mười người đau')+[0,1,2,3,4,5,6,7,8,9].map(function(i){return "<circle cx='"+(35+i*30)+"' cy='58' r='12' fill='"+(i<3?'#81c784':'#e0e0e0')+"'/>"}).join('')+c(65,90,'được chăm đúng',{a:'middle',s:11})+c(215,90,'đứng ngoài đường',{a:'middle',s:11})+c(170,112,'làm tròn từ 29 phần trăm',{a:'middle',s:10})),
thehe:svg(120,T('Cùng nỗi đau, khác cái tên')+hop(12,34,150,54,'#d7ccc8',['Ngày trước','mất ngủ, đau bao tử'])+hop(178,34,150,54,'#f8bbd0',['Bây giờ','kiệt sức, cần chữa lành'])+c(170,110,'chưa đủ số để nói thế hệ nào yếu hơn',{a:'middle',s:11})),
vong:svg(150,T('Cái vòng')+hop(120,30,100,28,'#ffcdd2',['buồn'])+hop(228,68,100,28,'#fff59d',['vay, đi chơi'])+hop(120,108,100,28,'#ffcc80',['nợ, bị nhắc'])+hop(12,68,100,28,'#ffab91',['thêm buồn'])+gach(222,46,262,66)+gach(262,98,222,118)+gach(118,120,72,98)+gach(72,66,118,46)),
tien:svg(110,T('Tiền học một năm')+thanh(36,'Một khoá',10,100,'#ffcc80','5 tới 10 triệu')+thanh(62,'Chị Hằng, cả năm',85,100,'#ef9a9a','gần 100')+c(170,98,'đơn vị: triệu đồng',{a:'middle',s:11})),
kiep:svg(110,T('Thứ tự nên đi')+hop(14,36,150,46,'#c8e6c9',['Kiếp này','ngủ, ăn, an toàn'])+c(170,62,'→',{a:'middle'})+hop(178,36,150,46,'#eeeeee',['Kiếp trước','55 triệu, ba tháng'])),
tuky:svg(120,T('Với trẻ tự kỷ')+hop(12,34,150,54,'#ffcdd2',['Lời hứa “chữa khỏi”','15 triệu, học trên mạng'])+hop(178,34,150,54,'#c8e6c9',['Việc cần làm','can thiệp sớm, hiểu con'])+c(170,110,'Thời gian của con không mua lại được',{a:'middle',b:1})),
luat:svg(120,T('Ai được mở phòng trị liệu?')+hop(12,34,150,52,'#fff59d',['Tốt nghiệp tâm lý','làm có giám sát'])+hop(178,34,150,52,'#ffcdd2',['Tự phong','bị thanh tra dừng'])+c(170,108,'Giọng ấm không phải chứng chỉ',{a:'middle',s:11})),
mang:svg(120,T('Video sai về tăng động giảm chú ý')+thanh(38,'Người có nghề',3,60,'#81c784','3%')+thanh(66,'Người khác',55,60,'#e57373','55%')+c(170,106,'Hỏi trước: ai đang nói?',{a:'middle',b:1})),
nghe:svg(160,T('Ai làm được gì')+[['Bác sĩ tâm thần','chẩn đoán, kê thuốc'],['Nhà tâm lý lâm sàng','đánh giá, trò chuyện'],['Thầy thiền, yoga','dạy kỹ năng'],['Healer, coach','tự gọi, chưa gắn bằng']].map(function(d,i){return hop(10,30+i*31,144,26,['#90caf9','#bbdefb','#c8e6c9','#eeeeee'][i],[d[0]])+c(164,47+i*31,d[1])}).join('')),
re:svg(130,T('Món rẻ mà có ích')+['ngủ đủ','đi bộ','viết ra','có người nghe','thở chậm','hát dở'].map(function(d,i){return hop(12+(i%3)*108,34+Math.floor(i/3)*42,100,34,'#c8e6c9',[d])}).join('')),
nang:svg(130,T('Chữa tốt thì cần ít dần')+gach(40,96,310,96,'#999',1.5)+"<path d='M44 44 Q150 60 300 90' fill='none' stroke='#2e7d32' stroke-width='3'/><path d='M44 80 Q170 74 300 38' fill='none' stroke='#c62828' stroke-width='3'/>"+c(306,32,'cần thêm khoá nữa',{a:'end',s:11,f:'#c62828'})+c(46,38,'cần ít dần, sống được',{s:11,f:'#2e7d32'})+c(300,114,'thời gian',{a:'end',s:11})),
khikham:svg(150,T('Đi khám khi')+['buồn cả ngày, quá hai tuần','mất ngủ, không làm nổi việc','vui quá mức, mấy ngày không ngủ','nghĩ tới chết: đi ngay'].map(function(d,i){return hop(30,30+i*29,280,24,i==3?'#ef9a9a':'#e3f2fd',[d])}).join('')),
me:svg(110,T('“Con mệt chỗ nào?”')+['cần ngủ','cần bác sĩ','cần mẹ đi cùng'].map(function(d,i){return hop(10+i*110,42,102,38,['#c8e6c9','#bbdefb','#f8bbd0'][i],[d])}).join('')+c(170,100,'im đủ lâu để nghe câu thứ hai',{a:'middle',s:11})),
b1:svg(120,T('Người dạy là ai?')+['Học gì, ở đâu','Giấy phép nào','Ai giám sát'].map(function(d,i){return hop(20,32+i*28,170,23,'#e3f2fd',[d])+c(204,48+i*28,'..............')}).join('')),
b2:svg(110,T('Tính bằng ngày lương')+thanh(38,'Khoá học',20,22,'#ef9a9a','20 ngày')+thanh(66,'Một lần khám',1.2,22,'#81c784','... ngày')+c(170,102,'điền số của bạn, hình chỉ là ví dụ',{a:'middle',s:11}))
};})();
