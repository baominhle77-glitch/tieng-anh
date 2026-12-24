/* Hình tự vẽ cho ykb31 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_THUNGDD={
banga:svg(160,c(170,20,'Ổ loét đi ba ngả',{a:'middle',b:1,s:14})
 +"<rect x='115' y='30' width='110' height='30' rx='8' fill='#ffcc80'/>"+c(170,50,'Ổ loét sâu',{a:'middle',b:1,s:12})
 +"<path d='M130 60 L58 84 M170 60 V84 M210 60 L282 84' stroke='#8d6e63' stroke-width='3'/>"
 +[[6,'Trúng mạch máu','chảy máu','#ef9a9a'],[118,'Xuyên thành','thủng','#ff8a65'],[230,'Sẹo ở cửa','hẹp môn vị','#ce93d8']].map(d=>"<rect x='"+d[0]+"' y='84' width='104' height='58' rx='9' fill='"+d[3]+"'/>"+c(d[0]+52,106,d[1],{a:'middle',s:12})+c(d[0]+52,128,d[2],{a:'middle',b:1,s:13})).join('')),
chang:svg(170,c(170,20,'Đau giảm, nguy hiểm tăng',{a:'middle',b:1,s:14})
 +"<rect x='20' y='32' width='100' height='92' fill='#ffebee'/><rect x='120' y='32' width='100' height='92' fill='#fffde7'/><rect x='220' y='32' width='100' height='92' fill='#ffcdd2'/>"
 +"<path d='M22 44 Q90 40 130 86 T318 84' stroke='#1e88e5' stroke-width='3' fill='none'/><path d='M22 116 Q160 112 318 40' stroke='#c62828' stroke-width='3' fill='none'/>"
 +c(70,140,'bỏng axit',{a:'middle',s:11})+c(170,140,'dịu giả',{a:'middle',b:1,s:11})+c(270,140,'nhiễm trùng',{a:'middle',s:11})+c(20,160,'Xanh: cơn đau',{s:11})+c(180,160,'Đỏ: mức nguy hiểm',{s:11})),
gio:svg(158,c(170,20,'Cơ hội sống so với mổ ngay, tính gần đúng',{a:'middle',b:1,s:12})
 +[['0 giờ',100],['5 giờ',89],['10 giờ',78],['20 giờ',62]].map((d,i)=>c(8,50+i*28,d[0],{s:12})+"<rect x='66' y='"+(35+i*28)+"' width='"+(d[1]*2.2)+"' height='20' rx='5' fill='"+['#81c784','#dce775','#ffb74d','#e57373'][i]+"'/>"+c(72,50+i*28,'còn '+d[1]+' phần',{b:1,s:12})).join('')),
cua:svg(160,c(170,20,'Cửa thông và cửa hẹp',{a:'middle',b:1,s:14})
 +"<path d='M20 40 H110 Q150 44 150 74 Q150 100 116 104 V136 H96 V104 Q20 104 20 40' fill='#ffe0b2'/><path d='M190 34 H296 Q334 42 332 80 Q328 112 288 112 V136 H282 V112 Q190 116 190 34' fill='#ffcc80'/>"
 +"<circle cx='220' cy='90' r='5' fill='#8d6e63'/><circle cx='244' cy='98' r='5' fill='#fbc02d'/><circle cx='268' cy='96' r='5' fill='#8d6e63'/>"+c(84,72,'rỗng sau vài giờ',{a:'middle',s:11})+c(262,66,'cơm hôm qua còn',{a:'middle',b:1,s:11})+c(106,153,'cửa rộng',{a:'middle',s:11})+c(285,153,'cửa sẹo hẹp',{a:'middle',s:11})),
hp:svg(120,c(170,20,'Loét lại một năm sau khi khâu thủng',{a:'middle',b:1,s:13})
 +c(8,54,'Diệt HP',{s:12})+"<rect x='118' y='38' width='24' height='22' rx='5' fill='#81c784'/>"+c(150,54,'4,8 trong 100',{b:1,s:12})
 +c(8,90,'Chỉ giảm axit',{s:12})+"<rect x='118' y='74' width='190' height='22' rx='5' fill='#e57373'/>"+c(126,90,'38,1 trong 100',{b:1,s:12})),
luong:svg(150,c(170,20,'Ba làn',{a:'middle',b:1,s:14})
 +[['Đột ngột + bụng cứng','gọi 115, nhịn hẳn','#ef9a9a'],['Nôn cơm cũ, gầy đi','khám, soi trong tuần','#ffe082'],['Đau âm ỉ, bụng mềm','khám, thử HP','#c5e1a5']].map((d,i)=>"<rect x='8' y='"+(30+i*38)+"' width='324' height='32' rx='8' fill='"+d[2]+"'/>"+c(18,51+i*38,d[0],{b:1,s:12})+c(190,51+i*38,d[1],{s:12})).join(''))
};
})();
