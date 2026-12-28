/* Hình tự vẽ cho tlb48 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function hop(x,y,w,h,n,ds,v){ds=[].concat(ds);var H=ds.length*15;return "<rect x='"+x+"' y='"+y+"' width='"+w+"' height='"+h+"' rx='7' fill='"+n+"'"+(v?" stroke='"+v+"' stroke-width='1.5'":"")+"/>"+ds.map(function(d,i){return c(x+w/2,y+h/2-H/2+12+i*15,d,{a:'middle',b:i==0?1:0,s:i==0?12:11})}).join('');}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,k,x,y,w,m){var r="";for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%k)*w)+"' y='"+(y+Math.floor(i/k)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+m(i)+"'/>";}return r;}
function thanh(y,t,v,max,mau,nh){return c(12,y+11,t,{s:11})+"<rect x='130' y='"+y+"' width='"+(150*v/max)+"' height='14' rx='3' fill='"+mau+"'/>"+c(136+150*v/max,y+11,nh||v,{s:11,b:1});}
function T(s){return c(170,20,s,{a:'middle',b:1,s:14});}
function gach(x1,y1,x2,y2,m,w){return "<line x1='"+x1+"' y1='"+y1+"' x2='"+x2+"' y2='"+y2+"' stroke='"+(m||'#888')+"' stroke-width='"+(w||1.5)+"'/>";}
window.HINH_PHALE={

loihua:svg(130,T('Người bán không bao giờ sai')+[['Chưa đỡ','“cần thêm đá”'],['Đỡ rồi','“nhờ đá”'],['Đá nứt','“nó gánh thay chị”']].map(function(d,i){return hop(20,32+i*31,110,25,'#f8bbd0',[d[0]])+c(140,49+i*31,'→  '+d[1])}).join('')),
dongho:svg(130,T('Rung và không rung')+hop(12,36,150,54,'#c8e6c9',['Trong đồng hồ','có pin, có mạch: rung'])+hop(178,36,150,54,'#eeeeee',['Trên bàn bạn','không cắm đâu: nằm'])+c(170,114,'Cùng một loại tinh thể',{a:'middle',s:11})),
tim:svg(110,T('Amethyst = “không say”')+"<path d='M70 40 L96 58 L86 88 L54 88 L44 58 Z' fill='#9575cd'/>"+c(120,60,'màu tím: lẫn sắt, mangan')+c(120,82,'chống say: truyền thuyết',{b:1})),
pliny:svg(120,T('Rome, thế kỷ 1')+hop(12,36,150,48,'#f8bbd0',['Pháp sư','“đeo đá này khỏi say”'])+hop(178,36,150,48,'#bbdefb',['Pliny','“lời dối của pháp sư”'])+c(170,108,'Bán và ngờ, cùng tuổi nhau',{a:'middle',s:11})),
lan1:svg(140,T('80 người, 5 phút, năm 1999')+hop(12,34,150,40,'#e1bee7',['Thạch anh','có cảm giác'])+hop(178,34,150,40,'#e3f2fd',['Thuỷ tinh','có cảm giác'])+c(170,96,'hai bên ngang nhau',{a:'middle',b:1})+c(170,120,'đọc trước danh sách thì thấy nhiều hơn',{a:'middle',s:11})),
lan2:svg(120,T('Làm lại năm 2001, mù đôi')+hop(12,34,316,30,'#c8e6c9',['Lặp lại được: thật, giả như nhau'])+hop(12,74,316,30,'#fff59d',['Không lặp lại được: việc đọc trước danh sách'])),
gyi:svg(120,T('Cảm giác đi theo ai?')+[[60,86,'tin ít'],[170,64,'tin vừa'],[280,40,'tin nhiều']].map(function(p){return "<circle cx='"+p[0]+"' cy='"+p[1]+"' r='8' fill='#8e24aa'/>"+c(p[0],112,p[2],{a:'middle',s:11})}).join('')+gach(60,86,280,40,'#ce93d8',2)+c(20,40,'râm ran',{s:11})),
giaduoc:svg(120,T('Giả dược giúp được gì')+hop(12,34,150,60,'#c8e6c9',['Có thể giúp','đau, lo, mệt','buồn nôn'])+hop(178,34,150,60,'#ffcdd2',['Không giúp','khối u, gãy xương','nhiễm trùng'])),
madagascar:svg(130,T('Đường đi của một ký đá')+hop(10,36,146,46,'#d7ccc8',['Người đào','23 xu Mỹ'])+c(170,62,'→',{a:'middle'})+hop(184,36,146,46,'#fff59d',['Cửa hàng','giá gấp rất nhiều lần'])+c(170,108,'23 xu mua được một chén gạo ở chợ làng',{a:'middle',s:11})),
giavn:svg(130,T('Một cửa hàng ở quận 10, 2015')+[['Viên nhỏ nhất','khoảng 150.000 đồng'],['Khối mã não hồng','trên 1 tỷ đồng'],['Bộ bảy thanh','hơn 2 tỷ đồng']].map(function(d,i){return hop(12,32+i*31,136,25,'#ffe0b2',[d[0]])+c(160,49+i*31,d[1],{b:i==2})}).join('')),
quocoai:svg(110,T('Quốc Oai, 2007')+hop(12,36,150,46,'#ffcc80',['Vòng đá trắng','1.260.000 đồng'])+hop(178,36,150,46,'#ff8a65',['Vòng đá “titan”','2.800.000 đồng'])+c(170,102,'“Đau chỗ nào đeo vào đấy”',{a:'middle',b:1})),
nuoc:svg(130,T('Đá trong ly nước')+"<path d='M60 36 L130 36 L122 112 L68 112 Z' fill='#e3f2fd' stroke='#1565c0' stroke-width='2'/><path d='M80 92 L98 80 L114 94 L104 108 L84 108 Z' fill='#5c6bc0'/>"+gach(50,34,140,114,'#c62828',4)+c(160,56,'có loại nhả đồng, chì,')+c(160,74,'thạch tín vào nước')+c(160,98,'để trên bàn, đừng uống',{b:1})),
nhac:svg(110,T('Giao cho đá một việc')+hop(10,38,96,42,'#e1bee7',['Sờ thấy đá'])+c(116,63,'→',{a:'middle'})+hop(126,38,90,42,'#c8e6c9',['thở 3 hơi'])+c(226,63,'→',{a:'middle'})+hop(236,38,96,42,'#fff59d',['gọi cho mẹ'])),
b1:svg(120,T('Hai chiếc tất giống nhau')+[90,230].map(function(x,i){return "<path d='M"+(x-18)+" 34 L"+(x+14)+" 34 L"+(x+14)+" 74 Q"+(x+44)+" 80 "+(x+40)+" 100 L"+(x-6)+" 100 Q"+(x-18)+" 98 "+(x-18)+" 84 Z' fill='#b0bec5'/>"+c(x+4,70,'?',{a:'middle',b:1,s:16})}).join('')),
b2:svg(110,T('Đúng mấy lần trong 6?')+[0,1,2,3,4,5,6].map(function(n){return hop(12+n*46,38,40,34,n==3?'#90caf9':n==6?'#ffb74d':'#eeeeee',[n+''])}).join('')+c(170,92,'3 là đoán mò, 6 thì thử lại lần nữa',{a:'middle',s:11}))
};})();
