/* Hình tự vẽ cho ykc5 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_CRC={
duongdai:svg(176,c(170,20,'Đường dài ở đầu, dốc ở cuối',{a:'middle',b:1,s:14})
 +"<path d='M16 128 L250 104 L320 40' fill='none' stroke='#8d6e63' stroke-width='5' stroke-linecap='round' stroke-linejoin='round'/><circle cx='16' cy='128' r='8' fill='#66bb6a'/><circle cx='250' cy='104' r='10' fill='#ef6c00'/><circle cx='320' cy='40' r='10' fill='#c62828'/>"
 +c(130,96,'khoảng 17 năm',{a:'middle',b:1})+c(272,66,'dưới 2 năm',{a:'end',b:1})+c(8,154,'u lành cỡ lớn',{s:12})+c(250,130,'ung thư',{a:'middle',s:12})+c(332,166,'chạy đi nơi khác: đỉnh dốc',{a:'end',s:12})),
muoinam:svg(178,c(170,20,'100 người mang loại đáng ngại, 55 tuổi',{a:'middle',b:1,s:13.5})
 +o(100,20,30,36,14,function(i){return i<25?'#ef5350':'#c8e6c9'})+c(170,132,'để yên 10 năm: khoảng 25 thành ung thư',{a:'middle',b:1,s:12.5})+c(170,154,'75 người thì không',{a:'middle',s:12.5})),
viet:svg(178,c(170,20,'100 người Việt không triệu chứng đi soi',{a:'middle',b:1,s:13.5})
 +o(100,20,30,36,14,function(i){return i<9?'#ef6c00':i<26?'#ffe082':'#e0e0e0'})+c(170,132,'9 người: polyp loại đáng ngại',{a:'middle',b:1,s:12.5})+c(170,154,'thêm 17 người: loại nhẹ hơn',{a:'middle',s:12.5})),
moi:svg(184,c(170,20,'Trên 1.000 người, sau 10 năm',{a:'middle',b:1,s:14})
 +[['Sống như thường',12,3,'#90a4ae',40],['Được mời đi soi',10,3,'#4db6ac',108]].map(function(d){return c(10,d[4]+6,d[0],{b:1,s:12.5})+"<rect x='10' y='"+(d[4]+14)+"' width='"+d[1]*16+"' height='16' fill='"+d[3]+"'/>"+c(18+d[1]*16,d[4]+27,d[1]+' ca ung thư',{s:12})+"<rect x='10' y='"+(d[4]+34)+"' width='"+d[2]*16+"' height='16' fill='#5d4037'/>"+c(66,d[4]+47,'khoảng '+d[2]+' người chết vì bệnh',{s:12})}).join('')),
chuong:svg(190,c(170,20,'64 người nghe chuông reo',{a:'middle',b:1,s:14})
 +o(64,16,46,34,15,function(i){return i<4?'#c62828':'#ffe082'})+c(170,126,'4 người có bệnh thật',{a:'middle',b:1})+c(170,148,'60 người báo nhầm',{a:'middle'})+c(170,172,'cả 64 đều cần soi để biết',{a:'middle',s:12.5})),
bahang:svg(204,c(170,20,'Ba câu, hỏi đúng thứ tự',{a:'middle',b:1,s:14})+cot(30,'#ffebee','#c62828','1. Có dấu hiệu?',['có: đi khám, không chờ lịch'])+cot(86,'#fff3e0','#ef6c00','2. Nhà có người bị?',['có: hỏi bác sĩ, có thể soi sớm hơn'])+cot(142,'#e8f5e9','#2e7d32','3. Đã 45 tuổi?',['rồi: chọn soi hoặc thử phân']))
};
})();
