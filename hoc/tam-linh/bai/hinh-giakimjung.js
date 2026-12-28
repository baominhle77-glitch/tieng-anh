/* Hình tự vẽ cho tlb77 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function hop(x,y,w,h,n,ds,v){ds=[].concat(ds);var H=ds.length*15;return "<rect x='"+x+"' y='"+y+"' width='"+w+"' height='"+h+"' rx='7' fill='"+n+"'"+(v?" stroke='"+v+"' stroke-width='1.5'":"")+"/>"+ds.map(function(d,i){return c(x+w/2,y+h/2-H/2+12+i*15,d,{a:'middle',b:i==0?1:0,s:i==0?12:11})}).join('');}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,k,x,y,w,m){var r="";for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%k)*w)+"' y='"+(y+Math.floor(i/k)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+m(i)+"'/>";}return r;}
function thanh(y,t,v,max,mau,nh){return c(12,y+11,t,{s:11})+"<rect x='130' y='"+y+"' width='"+(150*v/max)+"' height='14' rx='3' fill='"+mau+"'/>"+c(136+150*v/max,y+11,nh||v,{s:11,b:1});}
function T(s){return c(170,20,s,{a:'middle',b:1,s:14});}
function gach(x1,y1,x2,y2,m,w){return "<line x1='"+x1+"' y1='"+y1+"' x2='"+x2+"' y2='"+y2+"' stroke='"+(m||'#888')+"' stroke-width='"+(w||1.5)+"'/>";}
window.HINH_GIAKIMJUNG={

laudai:svg(120,T('Một bức tranh, một lá thư')+hop(12,36,140,48,'#fff59d',['Tranh lâu đài vàng','“sao Trung Hoa thế?”'])+c(170,64,'→',{a:'middle'})+hop(188,36,140,48,'#ffccbc',['Thư của Wilhelm','Bí mật Đoá hoa vàng'])+c(170,106,'Năm 1928',{a:'middle',b:1})),
tudien:svg(120,T('Từ điển riêng của Jung')+[0,1,2,3,4].map(function(i){return "<rect x='"+(60+i*44)+"' y='"+(40-i%2*4)+"' width='36' height='"+(52+i%2*4)+"' rx='3' fill='"+['#a1887f','#90a4ae','#a5d6a7','#ffcc80','#ce93d8'][i]+"'/>"}).join('')+c(170,112,'mấy nghìn cụm từ, hơn mười năm',{a:'middle',s:12})),
phongchieu:svg(140,T('Phóng chiếu')+"<circle cx='60' cy='70' r='26' fill='#ffe0b2'/>"+c(60,75,'ta',{a:'middle',b:1})+gach(88,60,206,46,'#e65100')+gach(88,80,206,96,'#e65100')+"<rect x='206' y='36' width='116' height='68' rx='8' fill='#37474f'/>"+c(264,66,'chỗ tối',{a:'middle',f:'#fff'})+c(264,86,'hình của ta',{a:'middle',f:'#ffcc80',b:1})+c(170,128,'Không biết là gì thì thấy lòng mình',{a:'middle',s:11})),
vang:svg(120,T('“Vàng của ta” là gì?')+hop(12,36,150,48,'#e1bee7',['Jung đọc','điều quý trong tâm'])+hop(178,36,150,48,'#ffe0b2',['Thợ có thể nghĩ','một chất trong lò'])+c(170,106,'Cùng một câu Latin',{a:'middle',s:11})),
bonmau:svg(120,T('Bốn màu, rồi còn ba')+[['Đen','#424242','#fff'],['Trắng','#fafafa','#222'],['Vàng','#fff176','#222'],['Đỏ','#e57373','#222']].map(function(d,i){return "<rect x='"+(14+i*80)+"' y='36' width='72' height='40' rx='7' fill='"+d[1]+"' stroke='#999'/>"+c(50+i*80,61,d[0],{a:'middle',b:1,f:d[2]})}).join('')+c(210,96,'mất dần từ tk 15, 16',{a:'middle',s:11})),
den:svg(130,T('Màu đen: chặng hay bệnh?')+cot(28,'#eeeeee','#424242','Một chặng buồn',['còn ăn ngủ, còn nói được với ai'])+cot(78,'#ffebee','#c62828','Cần đi khám',['kéo dài, mất ngủ, không thiết sống'])),
trangdo:svg(130,T('Từ hiểu tới nói')+[['Đen','cãi nhau','#bdbdbd'],['Trắng','thấy phần mình','#fafafa'],['Đỏ','nói ra lời','#ef9a9a']].map(function(d,i){return hop(10+i*110,38,100,50,d[2],[d[0],d[1]],'#999')}).join('')+c(170,112,'Nhiều người dừng ở màu trắng',{a:'middle',s:11})),
vuahau:svg(130,T('Đám cưới trong lò')+"<circle cx='90' cy='68' r='28' fill='#ffd54f'/><circle cx='250' cy='68' r='28' fill='#cfd8dc'/>"+c(90,72,'vua',{a:'middle',b:1})+c(250,72,'hậu',{a:'middle',b:1})+c(170,72,'+',{a:'middle',b:1,s:18})+c(170,116,'Jung: hai phần của một người. Thợ: hai chất.',{a:'middle',s:11})),
giacmo:svg(110,T('Loạt giấc mơ trong sách')+thanh(36,'Cả bộ',900,1000,'#b39ddb','hơn 1.000')+thanh(62,'Được chọn',400,1000,'#ffcc80','khoảng 400')+c(170,102,'của một người trẻ giỏi khoa học',{a:'middle',s:11})),
hitchcock:svg(110,T('Năm 1857')+hop(20,34,300,54,'#ffe0b2',['“Con người là đối tượng của giả kim.”','Tướng Ethan Allen Hitchcock'])),
dongho:svg(150,T('Ý này có bà con')+[['1857','Hitchcock'],['thế kỷ 19','Atwood'],['1917','Silberer, bản tiếng Anh'],['1944','Jung, Tâm lý học và Giả kim']].map(function(d,i){return hop(12,30+i*29,86,24,'#d1c4e9',[d[0]])+c(108,46+i*29,d[1])}).join('')),
phe:svg(140,T('Một câu, hai cách nghe')+hop(40,32,260,28,'#fff59d',['Sách: “Nhốt rồng trong hang kín.”'])+hop(12,74,150,46,'#e1bee7',['Jung nghe','giữ bản năng lại'])+hop(178,74,150,46,'#c8e6c9',['Thợ nghe','đậy nắp bình'])),
duonggiua:svg(110,T('Đi giữa')+gach(40,60,300,60,'#888',2)+c(52,48,'chỉ là hoá học',{a:'middle',s:11})+c(286,48,'chỉ là tâm hồn',{a:'middle',s:11})+"<circle cx='170' cy='60' r='9' fill='#43a047'/>"+c(170,88,'tuỳ sách, tuỳ người, tuỳ thời',{a:'middle',b:1})),
hainhan:svg(110,T('Dùng vào việc gì')+hop(14,36,150,48,'#ffcdd2',['Làm sử giả kim','không đáng tin'])+hop(176,36,150,48,'#c8e6c9',['Làm hình ảnh','sáng tạo, có ích'])),
vietnam:svg(120,T('Khi nào thì tắt bếp')+hop(14,34,312,30,'#c8e6c9',['Buồn vì lớn lên: ở lại, có người bên cạnh'])+hop(14,74,312,30,'#ffcdd2',['Đau vì bị đánh, bị chửi: bước ra'])),
b1:svg(120,T('Tờ giấy gấp ba')+[['ĐEN','chuyện nặng','#e0e0e0'],['TRẮNG','phần của tôi','#ffffff'],['ĐỎ','việc tuần này','#ffcdd2']].map(function(d,i){return hop(14+i*106,34,100,66,d[2],[d[0],d[1]],'#999')}).join('')),
b2:svg(110,T('Gạch chân chỗ đoán')+c(30,54,'“Nó không gọi ba tháng.”')+c(230,54,'sự việc',{b:1,f:'#2e7d32'})+c(30,82,'“Nó coi thường mình.”')+gach(30,88,164,88,'#c62828',2)+c(230,82,'đoán',{b:1,f:'#c62828'}))
};})();
