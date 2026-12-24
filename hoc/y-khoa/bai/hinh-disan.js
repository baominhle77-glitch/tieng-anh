/* Hình tự vẽ cho ykb26 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_DISAN={
tham:svg(120,c(170,20,'Niêm mạc như thảm cỏ',{a:'middle',b:1,s:14})
 +[[10,'khoẻ',[0,1,2,3,4,5,6],'#43a047'],[122,'teo',[0,3,6],'#9ccc65'],[234,'dị sản',[0,3,6],'#43a047']].map(function(d,i){var s="<rect x='"+d[0]+"' y='82' width='96' height='12' fill='#a1887f'/>";d[2].forEach(function(j){s+="<rect x='"+(d[0]+5+j*13)+"' y='44' width='8' height='38' rx='4' fill='"+d[3]+"'/>"});if(i===2)[1,2,4,5].forEach(function(j){s+="<rect x='"+(d[0]+5+j*13)+"' y='56' width='8' height='26' rx='4' fill='#ab47bc'/>"});return s+c(d[0]+48,112,d[1],{a:'middle',b:1,s:13.5})}).join('')),
thang:svg(140,c(8,20,'Năm bậc, đa số dừng lại giữa chừng',{b:1,s:14})
 +[['viêm','#c8e6c9'],['teo','#fff59d'],['dị sản','#ffcc80'],['loạn sản','#ef9a9a'],['ung thư','#e57373']].map(function(d,i){var x=6+i*66,h=28+i*16;return "<rect x='"+x+"' y='"+(132-h)+"' width='64' height='"+h+"' fill='"+d[1]+"'/>"+c(x+32,126,d[0],{a:'middle',b:1,s:12.5})}).join('')),
cot:svg(160,c(170,20,'Bị ung thư dạ dày trong 20 năm, trên 1.000 người',{a:'middle',b:1,s:12.5})
 +[['bình thường',4,'#a5d6a7'],['viêm',12,'#fff176'],['teo',20,'#ffcc80'],['dị sản',26,'#ffab91'],['loạn sản',53,'#e57373']].map(function(d,i){var y=30+i*25;return c(8,y+15,d[0],{s:13,b:1})+"<rect x='96' y='"+y+"' width='"+(d[1]*3.8)+"' height='19' rx='4' fill='"+d[2]+"'/>"+c(102+d[1]*3.8,y+15,String(d[1]),{b:1,s:13})}).join('')),
viet:svg(120,c(170,20,'100 bệnh nhân Việt Nam được soi',{a:'middle',b:1,s:14})
 +"<rect x='10' y='36' width='202' height='38' fill='#c8e6c9'/><rect x='212' y='36' width='61' height='38' fill='#ffe082'/><rect x='273' y='36' width='58' height='38' fill='#ef9a9a'/>"
 +c(111,60,'63 không có',{a:'middle',b:1,s:13})+c(242,60,'19',{a:'middle',b:1,s:13.5})+c(302,60,'18',{a:'middle',b:1,s:13.5})+c(238,92,'nhẹ hơn',{a:'middle',s:12.5})+c(303,92,'nguy cao',{a:'middle',s:12.5})+c(270,111,'có dị sản: 37',{a:'middle',b:1,s:12.5})),
vung:svg(140,"<path d='M70 14 Q66 40 84 52 Q112 14 150 34 Q186 60 160 98 Q132 128 84 118 Q60 112 40 124' fill='#ffe0b2' stroke='#8d6e63' stroke-width='3'/><path d='M96 92 Q122 92 146 110 Q118 124 84 118 Q62 112 44 122 Q62 96 96 92 Z' fill='#ffab91'/>"
 +c(126,66,'thân vị',{a:'middle',b:1,s:13})+c(100,111,'hang vị',{a:'middle',b:1,s:12.5})+c(196,44,'chỉ hang vị:',{b:1,s:13})+c(196,61,'khu trú',{s:13})+c(196,90,'cả hai vùng:',{b:1,s:13})+c(196,107,'lan rộng, phải canh',{s:12.5})),
lo:svg(120,c(170,20,'Hai vùng, hai lọ riêng',{a:'middle',b:1,s:14})
 +[[50,'hang vị','#ffab91'],[200,'thân vị','#ffe0b2']].map(function(d){return "<rect x='"+(d[0]+18)+"' y='30' width='54' height='10' rx='3' fill='#78909c'/><rect x='"+d[0]+"' y='40' width='90' height='54' rx='10' fill='#eceff1' stroke='#90a4ae'/><circle cx='"+(d[0]+30)+"' cy='66' r='8' fill='"+d[2]+"' stroke='#8d6e63'/><circle cx='"+(d[0]+60)+"' cy='72' r='8' fill='"+d[2]+"' stroke='#8d6e63'/>"+c(d[0]+45,112,d[1]+': 2 mẫu',{a:'middle',b:1,s:13})}).join('')),
re:svg(150,c(170,20,'Phiếu ghi dị sản ruột',{a:'middle',b:1,s:14})
 +"<path d='M170 26 L86 44 M170 26 L254 44' stroke='#777' stroke-width='2.5'/><rect x='6' y='44' width='160' height='98' rx='10' fill='#ffcdd2'/><rect x='174' y='44' width='160' height='98' rx='10' fill='#c8e6c9'/>"
 +c(86,64,'lan cả hai vùng,',{a:'middle',s:12.5})+c(86,81,'hoặc bậc III, IV',{a:'middle',s:12.5})+c(86,108,'soi kỹ',{a:'middle',b:1,s:14})+c(86,128,'3 năm một lần',{a:'middle',b:1,s:14})
 +c(254,64,'nhẹ, chỉ hang vị,',{a:'middle',s:12.5})+c(254,81,'không yếu tố kèm',{a:'middle',s:12.5})+c(254,108,'thường không cần',{a:'middle',b:1,s:13.5})+c(254,128,'soi định kỳ',{a:'middle',b:1,s:13.5}))
};
})();
