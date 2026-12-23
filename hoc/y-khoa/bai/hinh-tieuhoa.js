(function(){
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-family='sans-serif' font-size='"+(o.s||12)+"' fill='"+(o.f||'#222')+"' text-anchor='"+(o.a||'start')+"'"+(o.b?" font-weight='bold'":'')+">"+s+"</text>"}
function r(x,y,w,h,f,k,q){return "<rect x='"+x+"' y='"+y+"' width='"+w+"' height='"+h+"' rx='"+(q==null?8:q)+"' fill='"+f+"' stroke='"+(k||'none')+"'/>"}
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg' role='img'>"+r(0,0,340,h,'#fffaf0',null,0)+b+"</svg>"}
function p(d,k,w,f){return "<path d='"+d+"' fill='"+(f||'none')+"' stroke='"+k+"' stroke-width='"+w+"' stroke-linecap='round' stroke-linejoin='round'/>"}
function chi(x,y,x2,y2){return "<line x1='"+x+"' y1='"+y+"' x2='"+x2+"' y2='"+y2+"' stroke='#777'/>"}
function mt(x,y,x2,y2){return "<line x1='"+x+"' y1='"+y+"' x2='"+x2+"' y2='"+y2+"' stroke='#666' stroke-width='2'/><path d='M"+(x2-5)+" "+(y2-7)+"L"+(x2+5)+" "+(y2-7)+"L"+x2+" "+y2+"z' fill='#666'/>"}
window.HINH_TIEUHOA={
duong:svg(420,c(170,22,'Đường đi của thức ăn (sơ đồ, không đúng tỉ lệ)',{a:'middle',b:1,s:13})
 +"<ellipse cx='165' cy='50' rx='22' ry='11' fill='#e88' />"+p('M165 60L165 140','#d9776b',10)
 +p('M92 132Q120 112 160 128L150 168Q112 184 88 164z','#8d4b36',1,'#b5654a')
 +p('M165 138Q216 122 214 164Q210 202 160 194Q148 192 146 182','#c0504d',2,'#f2a59c')
 +p('M120 170q-8 14 4 20q9 -4 6 -20','#4b7d3a',1,'#7fb069')
 +p('M150 208L206 212','#c79a2b',10)
 +p('M146 184Q118 198 126 222Q134 234 150 230','#5b8fb9',9)
 +p('M150 230q36 -2 36 12t-42 12t0 20t44 10t-6 20t-44 8','#efb27b',9)
 +p('M108 330L108 236Q108 224 122 224','#a86b8a',13)+p('M122 224L228 232L228 330Q226 346 200 348Q176 350 174 372L174 392','#a86b8a',13)
 +p('M108 332q2 14 12 18','#a86b8a',5)
 +chi(188,50,238,50)+c(242,54,'Miệng')+chi(170,95,238,95)+c(242,99,'Thực quản')+chi(212,160,238,150)+c(242,154,'Dạ dày')+chi(208,212,238,200)+c(242,204,'Tuỵ')+chi(184,262,240,268)+c(244,272,'Ruột non')+chi(233,312,244,316)+c(248,320,'Đại tràng')+chi(180,384,240,384)+c(244,380,'Trực tràng',{s:11.5})+c(244,396,'hậu môn',{s:11.5})
 +chi(92,146,62,140)+c(8,144,'Gan',{})+chi(122,184,64,186)+c(8,190,'Túi mật')+chi(118,206,64,222)+c(8,226,'Tá tràng (xanh)')+chi(112,346,68,360)+c(8,364,'Ruột thừa')),
dich:svg(258,c(170,22,'Ai tiết gì, cắt được chất nào',{a:'middle',b:1,s:14})
 +[['Tuyến nước bọt','tinh bột','#e88'],['Dạ dày: acid, men','chất đạm','#f2a59c'],['Tuỵ: dịch tuỵ','bột, đạm, mỡ','#e9c46a'],['Gan: mật','giúp tiêu mỡ','#b5d99c'],['Ruột non: men ruột','bột đường, đạm','#efb27b'],['Vi khuẩn đại tràng','phần còn lại','#d3b0c4']].map(function(x,i){var y=34+i*36;return r(10,y,166,28,x[2])+c(18,y+19,x[0])+c(184,y+19,'→')+c(206,y+19,x[1],{b:1})}).join(''))
,
hanh:svg(246,c(170,22,'Một bữa ăn đi qua ống mất bao lâu',{a:'middle',b:1,s:13})
 +c(170,40,'Trung vị ở 37 người khoẻ (giờ)',{a:'middle',s:11.5})
 +c(12,76,'Dạ dày',{b:1})+r(120,62,13.75,20,'#e58f7b',null,3)+c(140,77,'2,5 giờ',{b:1})
 +c(12,116,'Ruột non (ước)',{b:1})+r(120,102,29.7,20,'#efb27b',null,3)+c(156,117,'5,4 giờ',{b:1})
 +c(12,156,'Đại tràng',{b:1})+r(120,142,114.4,20,'#a86b8a',null,3)+c(240,157,'20,8 giờ',{b:1})
 +c(12,196,'Cả ống',{b:1})+r(120,182,157.85,20,'#7fb069',null,3)+c(284,197,'28,7',{b:1})
 +c(12,228,'Số dạ dày và đại tràng đo bằng viên nang đo; ruột non là phép trừ, chỉ là ước.',{s:10.5,f:'#555'})),
nuoc:svg(236,c(170,22,'Nước đi vào ruột rồi đi đâu',{a:'middle',b:1,s:13})
 +r(10,36,150,56,'#dff0f7','#2b7a9b')+c(85,58,'Dịch vào ruột',{a:'middle',b:1})+c(85,77,'nước uống, nước bọt, mật, tuỵ',{a:'middle',s:11})
 +mt(160,64,186,64)
 +r(186,36,144,56,'#dff0f7','#2b7a9b')+c(258,58,'Ruột non',{a:'middle',b:1})+c(258,77,'hút phần lớn về máu',{a:'middle',s:11})
 +mt(258,92,258,120)
 +r(186,124,144,56,'#fff3d6','#a86400')+c(258,146,'Đại tràng',{a:'middle',b:1})+c(258,165,'hút nước, làm thành phân',{a:'middle',s:11})
 +mt(186,152,160,152)
 +r(10,124,150,56,'#fdecea','#b3261e')+c(85,146,'Phần không hút kịp',{a:'middle',b:1,f:'#b3261e'})+c(85,165,'ra theo phân lỏng',{a:'middle',s:11})
 +c(170,208,'Bình thường: phần lớn nước được hút lại.',{a:'middle',s:11.5})
 +c(170,224,'Tiêu chảy: tiết vượt khả năng hút, nước ra theo phân.',{a:'middle',s:11.5})),
thua:svg(236,c(170,22,'Đau ruột thừa thường đi theo đường nào',{a:'middle',b:1,s:13})
 +r(60,40,220,160,'#f6e7d8','#8d6e63',24)
 +c(170,62,'Hình minh hoạ, không đúng tỉ lệ',{a:'middle',s:10.5,f:'#555'})
 +"<circle cx='170' cy='110' r='6' fill='#2b7a9b'/>"+c(182,106,'1. Quanh rốn',{b:1})+c(182,122,'đau âm ỉ, mơ hồ',{s:11})
 +mt(170,110,236,166)
 +"<circle cx='242' cy='172' r='6' fill='#b3261e'/>"+c(110,190,'2. Hố chậu phải',{b:1,f:'#b3261e'})+c(110,206,'đau khu trú hơn (điểm McBurney)',{s:11,f:'#b3261e'})
 +c(170,226,'Đây là học để nhận hình, không phải tự chẩn đoán.',{a:'middle',s:10.5,f:'#555'})),
};
})();
