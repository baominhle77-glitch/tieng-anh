/* Hình tự vẽ cho yka23 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_VIEMHONG={
tile:svg(150,c(170,20,'Trong 100 trẻ đau họng, mấy bé có liên cầu',{a:'middle',b:1,s:12})
 +[['Nhiều nước',37,'#ef9a9a'],['Dưới 5 tuổi',24,'#ffcc80'],['Cần Thơ',13,'#a5d6a7'],['Trẻ khoẻ mang',12,'#b3e5fc']].map((d,i)=>c(8,48+i*28,d[0],{s:12})+"<rect x='110' y='"+(34+i*28)+"' width='"+(d[1]*5)+"' height='20' rx='5' fill='"+d[2]+"'/>"+c(116+d[1]*5,48+i*28,''+d[1],{b:1,s:12})).join('')),
diem:svg(164,c(170,20,'Mỗi dấu một điểm',{a:'middle',b:1,s:13})
 +[['Sốt trên 38 độ','+1'],['Không ho','+1'],['Hạch trước cổ đau','+1'],['Amidan sưng, mủ','+1'],['Tuổi 3 đến 14','+1'],['Từ 45 tuổi','−1']].map((d,i)=>{const x=6+(i%2)*166,y=32+Math.floor(i/2)*42;return "<rect x='"+x+"' y='"+y+"' width='160' height='36' rx='8' fill='"+(i==5?'#ffccbc':'#c8e6c9')+"'/>"+c(x+10,y+23,d[0],{s:12})+c(x+142,y+23,d[1],{a:'middle',b:1,s:13})}).join('')),
cantho:svg(150,c(170,20,'57 bé điểm cao ở Cần Thơ',{a:'middle',b:1,s:13})
 +Array.from({length:57},(_,i)=>"<circle cx='"+(16+(i%19)*17)+"' cy='"+(44+Math.floor(i/19)*22)+"' r='7' fill='"+(i<17?'#e57373':'#b0bec5')+"'/>").join('')
 +c(170,118,'Đỏ: 17 bé có liên cầu thật',{a:'middle',s:12})+c(170,138,'Xám: 40 bé điểm cao oan',{a:'middle',s:12})),
tuan:svg(140,c(170,20,'Không uống kháng sinh, sau một tuần',{a:'middle',b:1,s:13})
 +"<rect x='10' y='40' width='262' height='36' rx='6' fill='#a5d6a7'/><rect x='272' y='40' width='58' height='36' rx='6' fill='#ffcc80'/>"
 +c(141,63,'82 người hết triệu chứng',{a:'middle',b:1,s:12})+c(301,63,'18',{a:'middle',b:1,s:12})
 +c(170,102,'Phần thuốc giúp rõ nhất:',{a:'middle',s:12})+c(170,124,'bớt mưng mủ, bớt thấp tim',{a:'middle',b:1,s:12})),
nguy:svg(160,c(170,20,'Thấy một ô là đi ngay',{a:'middle',b:1,s:13})
 +[['Chảy dãi','không nuốt nổi'],['Khít hàm','há miệng khó'],['Thở rít','co kéo cổ ngực'],['Ngồi chồm','không chịu nằm'],['Giọng nghẹt','như ngậm hột thị'],['Lệch một bên','đau tăng nhanh']].map((d,i)=>{const x=6+(i%3)*112,y=34+Math.floor(i/3)*60;return "<rect x='"+x+"' y='"+y+"' width='104' height='52' rx='8' fill='#ffcdd2'/>"+c(x+52,y+22,d[0],{a:'middle',b:1,s:12})+c(x+52,y+40,d[1],{a:'middle',s:11})}).join('')),
dem:svg(150,c(170,20,'Chưa tới mốc thì theo dõi',{a:'middle',b:1,s:13})
 +[['7','đợt trong','1 năm'],['5','đợt mỗi năm','2 năm liền'],['3','đợt mỗi năm','3 năm liền']].map((d,i)=>{const x=6+i*112;return "<rect x='"+x+"' y='34' width='104' height='104' rx='10' fill='"+['#ffe082','#ffcc80','#ffab91'][i]+"'/>"+c(x+52,74,d[0],{a:'middle',b:1,s:14})+c(x+52,100,d[1],{a:'middle',s:12})+c(x+52,120,d[2],{a:'middle',s:12})}).join(''))
};
})();
