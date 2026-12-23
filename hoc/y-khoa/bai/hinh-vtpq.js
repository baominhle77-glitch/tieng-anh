/* Hình tự vẽ cho yka7 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_VTPQ={
ong:svg(196,c(170,20,'Cùng sưng 1 lớp, ống nhỏ mất nhiều hơn',{a:'middle',b:1,s:13})
 +[[90,46,34,'Ống người lớn','còn rộng'],[250,24,12,'Ống của bé','chỉ còn một nửa']].map(function(d){return "<circle cx='"+d[0]+"' cy='92' r='"+d[1]+"' fill='#ef9a9a' stroke='#b3261e'/><circle cx='"+d[0]+"' cy='92' r='"+d[2]+"' fill='#e3f2fd' stroke='#1565c0'/>"+c(d[0],160,d[3],{a:'middle',b:1})+c(d[0],178,d[4],{a:'middle',s:11.5})}).join('')
 +c(250,60,'',{})),
doc:svg(190,c(170,20,'Con dốc của bệnh theo ngày',{a:'middle',b:1,s:14})
 +"<rect x='98' y='34' width='66' height='110' fill='#ffebee'/><path d='M20 138 C60 132 84 116 104 78 C118 48 144 46 160 70 C184 108 230 124 324 134' fill='none' stroke='#b3261e' stroke-width='4'/><path d='M16 144 H328' stroke='#555'/>"
 +c(131,48,'nặng nhất',{a:'middle',s:11.5,b:1})+c(36,162,'ngày 1',{a:'middle',s:11})+c(100,162,'ngày 3',{a:'middle',s:11})+c(162,162,'ngày 5',{a:'middle',s:11})+c(300,162,'tuần 3',{a:'middle',s:11})+c(256,112,'ho còn dai',{a:'middle',s:11.5})+c(170,182,'Khám ngày 2 thấy nhẹ: dốc còn ở phía trước',{a:'middle',s:11.5})),
bu:svg(170,c(170,20,'Vòng luẩn quẩn của bé khó thở',{a:'middle',b:1,s:14})
 +[['Ống hẹp','thở nhanh',62],['Không kịp nuốt','bú ít',170],['Thiếu nước, mệt','thở càng yếu',278]].map(function(d,i){return "<rect x='"+(d[2]-48)+"' y='46' width='96' height='54' rx='9' fill='"+['#ffebee','#fff3e0','#ede7f6'][i]+"' stroke='#777'/>"+c(d[2],68,d[0],{a:'middle',b:1,s:11.5})+c(d[2],88,d[1],{a:'middle',s:11.5})}).join('')
 +"<path d='M111 73 H121 M219 73 H229' stroke='#555' stroke-width='3'/><path d='M278 102 V126 H62 V104' fill='none' stroke='#b3261e' stroke-width='2.5' stroke-dasharray='6 4'/>"+c(170,146,'Cữ bú nhỏ mà dày cắt vòng này ở giữa',{a:'middle',b:1,s:12})),
thuoc:svg(212,c(170,20,'Đã thử gì, được gì',{a:'middle',b:1,s:14})
 +[['Thuốc giãn phế quản','không ngắn ngày nằm viện','#ffebee'],['Kháng sinh','không, trừ khi có vi khuẩn chồng lên','#ffebee'],['Vỗ rung ngực','không khuyên làm','#ffebee'],['Khí dung nước muối mặn','có thể bớt 10 giờ, bằng chứng yếu','#fff3e0'],['Oxy, sữa khi con thiếu','có, đây là phần cứu con','#e8f5e9']].map(function(d,i){var y=32+i*35;return "<rect x='8' y='"+y+"' width='324' height='31' rx='6' fill='"+d[2]+"'/>"+c(16,y+13,d[0],{b:1,s:11.5})+c(16,y+26,d[1],{s:11})}).join('')),
tiem:svg(196,c(170,20,'Trong 1.000 bé, mấy em nhập viện vì RSV?',{a:'middle',b:1,s:13})
 +c(12,48,'Không tiêm: 15 em',{b:1})+o(15,15,12,56,15,function(){return '#b3261e'})
 +c(12,104,'Có tiêm kháng thể: 3 em',{b:1})+o(15,15,12,112,15,function(i){return i<3?'#b3261e':'#c8e6c9'})
 +c(170,160,'Mỗi ô là 1 em. Còn lại 985 em không nhập viện',{a:'middle',s:11.5})+c(170,177,'vì RSV dù có tiêm hay không',{a:'middle',s:11.5})),
dem:svg(176,c(170,20,'Nhịp thở mỗi phút, đếm lúc ngủ yên',{a:'middle',b:1,s:13.5})
 +[['Dưới 60','theo dõi, ghi tiếp','#e8f5e9','#2e7d32'],['Trên 60','khám ngay','#fff3e0','#ef6c00'],['Trên 70','cấp cứu, 115','#ffebee','#b3261e']].map(function(d,i){var y=34+i*44;return "<rect x='20' y='"+y+"' width='300' height='36' rx='8' fill='"+d[2]+"' stroke='"+d[3]+"'/>"+c(34,y+23,d[0],{b:1,s:14})+c(150,y+23,d[1],{s:13})}).join(''))
};
})();
