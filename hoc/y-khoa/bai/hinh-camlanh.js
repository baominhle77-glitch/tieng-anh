/* Hình tự vẽ cho yka5 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_CAMLANH={
doi:svg(196,c(170,20,'Một đợt cảm lạnh giống quả đồi',{a:'middle',b:1,s:14})
 +"<path d='M20 150 C70 145 80 56 112 54 C150 54 170 128 320 146 L320 150 z' fill='#bbdefb' stroke='#1565c0'/><path d='M112 54 V150' stroke='#b3261e' stroke-dasharray='4 3'/>"
 +c(118,50,'Ngày 3: mệt nhất',{b:1,f:'#b3261e'})+c(190,80,'hay mua thuốc ở đây,',{s:11})+c(190,95,'rồi hôm sau bệnh tự xuống',{s:11})
 +['1','3','5','7','10','14'].map(function(d,i){return c([30,112,160,205,258,312][i],167,d,{a:'middle',s:11})}).join('')+c(170,186,'Ngày của bệnh',{a:'middle',s:11})),
tuan:svg(190,c(170,20,'50 em đau họng, không ai uống kháng sinh',{a:'middle',b:1,s:13})
 +o(50,10,60,36,22,function(i){return i<41?'#2e7d32':'#ef6c00'})+c(170,166,'Sau một tuần: 41 em khỏi (xanh)',{a:'middle',b:1})+c(170,183,'9 em còn đau (cam)',{a:'middle'})),
can:svg(206,c(170,20,'Đếm phiếu: nghiêng về bên nào?',{a:'middle',b:1,s:14})
 +cot(34,'#ffebee','#b3261e','Nghiêng về liên cầu',['Sốt','Amidan có mủ, đỏ rực','Nặng nhanh trong 3 ngày','Không ho, không sổ mũi'])
 +cot(118,'#e3f2fd','#1565c0','Nghiêng về virus',['Ho, sổ mũi','Khàn tiếng','Cả nhà cùng cảm'])),
hai:svg(180,c(170,20,'Đường nào thì phải đi khám?',{a:'middle',b:1,s:14})
 +"<path d='M20 130 C50 125 55 60 78 58 C104 58 110 115 160 126' fill='none' stroke='#2e7d32' stroke-width='4'/><path d='M185 130 C205 125 208 72 224 70 C240 70 246 112 262 114 C280 114 290 60 322 48' fill='none' stroke='#b3261e' stroke-width='4'/>"
 +c(90,150,'Lên rồi xuống',{a:'middle',b:1})+c(90,167,'đường thường gặp',{a:'middle',s:11})+c(254,150,'Xuống rồi lên lại',{a:'middle',b:1,f:'#b3261e'})+c(254,167,'có chuyện mới, đi khám',{a:'middle',s:11})),
bang:svg(180,c(170,20,'Bảng theo dõi (ví dụ tự đặt)',{a:'middle',b:1,s:13})
 +[['Ngày','1','2','3','4','5'],['Thở','êm','êm','êm','êm','êm'],['Uống, tè','ít','ít','ít','khá','tốt'],['Chơi','có','ít','ít','có','có'],['Sốt','38','38,2','38,2','0','0'],['Hướng','lên','lên','lên','xuống','xuống']].map(function(r,i){var y=34+i*23;return "<rect x='10' y='"+y+"' width='320' height='23' fill='"+(i%2?'#fff':'#e8f0fe')+"' stroke='#bbb'/>"+r.map(function(v,j){return c(j?92+(j-1)*50:16,y+16,v,{b:!j||!i,s:12})}).join('')}).join(''))
};
})();
