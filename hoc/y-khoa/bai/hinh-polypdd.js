/* Hình tự vẽ cho ykb33 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_POLYPDD={
baloai:svg(150,c(170,20,'Ba loại hay gặp',{a:'middle',b:1,s:13})
 +"<path d='M8 100 H112 M122 100 H222 M232 100 H332' stroke='#8d6e63' stroke-width='6'/><circle cx='42' cy='88' r='9' fill='#ffccbc'/><circle cx='64' cy='90' r='7' fill='#ffccbc'/><circle cx='82' cy='89' r='8' fill='#ffccbc'/><path d='M160 100 V80 H184 V100 Z' fill='#ef9a9a'/><circle cx='172' cy='68' r='18' fill='#ef9a9a'/><path d='M252 98 Q282 72 314 98 Z' fill='#9575cd'/>"
 +c(60,56,'tuyến đáy vị',{a:'middle',b:1,s:12})+c(172,42,'tăng sản',{a:'middle',b:1,s:12})+c(282,56,'u tuyến',{a:'middle',b:1,s:12})
 +c(60,124,'nhỏ, nhẵn',{a:'middle',s:12})+c(172,124,'nền viêm',{a:'middle',s:12})+c(282,124,'đã đổi tính',{a:'middle',s:12})
 +c(60,142,'thường để yên',{a:'middle',s:11})+c(172,142,'diệt Hp trước',{a:'middle',s:11})+c(282,142,'cắt gọn',{a:'middle',s:11})),
uongbi:svg(130,c(170,20,'483 người có polyp ở Uông Bí, trên 100',{a:'middle',b:1,s:12})
 +[['Nữ',72,'#f8bbd0'],['Dùng thuốc prazol',67,'#ffe082'],['Có Hp',24,'#a5d6a7']].map((d,i)=>c(8,50+i*32,d[0],{s:12})+"<rect x='124' y='"+(34+i*32)+"' width='"+(d[1]*2.4)+"' height='22' rx='5' fill='"+d[2]+"'/>"+c(130+d[1]*2.4,50+i*32,''+d[1],{b:1,s:12})).join('')),
dangnghi:svg(150,c(170,20,'Dấu làm polyp hiền thành đáng nghi',{a:'middle',b:1,s:13})
 +[['Trên 1 cm','to'],['Đỏ, loét, méo','xấu mặt'],['Ở hang vị','lạc chỗ'],['Trên 20 cục','quá nhiều'],['Trước 40 tuổi','quá sớm']].map((d,i)=>{const x=6+(i%3)*112+(i>2?56:0),y=34+Math.floor(i/3)*56;return "<rect x='"+x+"' y='"+y+"' width='104' height='48' rx='8' fill='#ffccbc'/>"+c(x+52,y+20,d[0],{a:'middle',b:1,s:12})+c(x+52,y+38,d[1],{a:'middle',s:11})}).join('')),
hp:svg(150,c(170,20,'Mỗi chấm là một người, thử nghiệm 1998',{a:'middle',b:1,s:12})
 +[['Uống thuốc diệt Hp: 12 trong 17 hết polyp',17,12],['Chỉ chờ: 0 trong 18 hết polyp',18,0]].map((d,r)=>c(8,48+r*46,d[0],{s:12})+Array.from({length:d[1]},(_,i)=>"<circle cx='"+(16+i*18)+"' cy='"+(64+r*46)+"' r='7' fill='"+(i<d[2]?'#81c784':'#ef9a9a')+"'/>").join('')).join('')
 +c(170,140,'Xanh: hết polyp. Đỏ: còn polyp.',{a:'middle',s:12})),
co:svg(140,c(170,20,'Tế bào xấu trong polyp tăng sản đã cắt',{a:'middle',b:1,s:12})
 +"<circle cx='70' cy='64' r='12' fill='#ffcc80'/><circle cx='250' cy='64' r='28' fill='#ef9a9a'/>"
 +c(70,68,'',{})+c(70,108,'từ 1 cm trở xuống',{a:'middle',s:12})+c(250,108,'trên 1 cm',{a:'middle',s:12})+c(70,128,'2 trong 126 cục',{a:'middle',b:1,s:12})+c(250,128,'12 trong 143 cục',{a:'middle',b:1,s:12})),
loansan:svg(140,c(170,20,'U tuyến: ai thành ung thư trong 5 năm',{a:'middle',b:1,s:12})
 +[[3,'#ffe082',0,'Loạn sản nhẹ: 3'],[30,'#ef9a9a',178,'Loạn sản nặng: 30']].map(d=>Array.from({length:100},(_,i)=>"<circle cx='"+(12+d[2]+(i%10)*15)+"' cy='"+(36+Math.floor(i/10)*8.5)+"' r='3.6' fill='"+(i<d[0]?'#d32f2f':'#cfd8dc')+"'/>").join('')+c(80+d[2],134,d[3]+' trên 100',{a:'middle',b:1,s:12})).join('')),
lich:svg(160,c(170,20,'Khi nào soi lại',{a:'middle',b:1,s:13})
 +[['Tuyến đáy vị nhỏ, nhẵn','không cần','#c5e1a5'],['Tăng sản, đã diệt Hp','3 đến 6 tháng','#fff59d'],['Loạn sản nhẹ, cắt hết','1 năm','#ffe0b2'],['Loạn sản nặng, cắt hết','6 tháng','#ffcc80'],['Loạn sản nặng, còn sót','3 tháng','#ef9a9a']].map((d,i)=>"<rect x='6' y='"+(30+i*25)+"' width='328' height='22' rx='5' fill='"+d[2]+"'/>"+c(14,46+i*25,d[0],{s:12})+c(326,46+i*25,d[1],{a:'end',b:1,s:12})).join(''))
};
})();
