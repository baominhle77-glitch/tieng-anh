/* Hình tự vẽ cho ykc15 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_NGODOC={
trieu:svg(140,c(170,20,'Vụ Đồng Nai: trong 100 người bệnh',{a:'middle',b:1,s:14})
 +[['tiêu chảy',91,'#8d6e63'],['đau bụng',81,'#ffb74d'],['sốt',66,'#e57373'],['nôn',59,'#4db6ac']].map(function(d,i){var y=32+i*26;return c(8,y+15,d[0],{s:13,b:1})+"<rect x='86' y='"+y+"' width='"+(d[1]*2.2)+"' height='19' rx='4' fill='"+d[2]+"'/>"+c(92+d[1]*2.2,y+15,String(d[1]),{b:1,s:13})}).join('')),
thot:svg(140,c(170,20,'Một cái thớt, bẩn lại từ đầu',{a:'middle',b:1,s:14})
 +"<rect x='10' y='58' width='84' height='34' rx='10' fill='#ef9a9a'/><rect x='128' y='50' width='84' height='50' rx='6' fill='#d7b98e' stroke='#8d6e63' stroke-width='2'/><rect x='246' y='58' width='84' height='34' rx='10' fill='#a1887f'/>"
 +[142,160,178,196].map(function(x,i){return "<circle cx='"+x+"' cy='"+(66+(i%2)*16)+"' r='5' fill='#7cb342'/>"}).join('')+[262,284,306].map(function(x){return "<circle cx='"+x+"' cy='66' r='5' fill='#7cb342'/>"}).join('')
 +"<path d='M98 75 H120 M216 75 H238' stroke='#555' stroke-width='3'/><path d='M118 69 L127 75 L118 81Z M236 69 L245 75 L236 81Z' fill='#555'/>"
 +c(52,114,'thịt sống',{a:'middle',b:1,s:13})+c(170,118,'thớt chung',{a:'middle',b:1,s:13})+c(288,114,'thịt đã chín',{a:'middle',b:1,s:13})),
hai:svg(150,c(170,20,'Bao lâu sau khi ăn?',{a:'middle',b:1,s:14})
 +"<path d='M14 104 H328' stroke='#555' stroke-width='2'/><rect x='18' y='44' width='66' height='24' rx='6' fill='#ffb74d'/><rect x='84' y='74' width='236' height='24' rx='6' fill='#81c784'/>"
 +c(90,60,'độc tố có sẵn: nôn',{b:1,s:13})+c(202,91,'vi khuẩn sống: sốt, lỏng',{a:'middle',b:1,s:13})
 +[['0',16],['6 giờ',84],['12 giờ',140],['36 giờ',230],['vài ngày',304]].map(function(d){return "<path d='M"+d[1]+" 100 V108' stroke='#555' stroke-width='2'/>"+c(d[1],124,d[0],{a:'middle',s:12})}).join('')+c(170,144,'có lúc chồng lên nhau',{a:'middle',s:12})),
ham:svg(130,c(170,20,'Đun sôi lại: ai chết, ai còn?',{a:'middle',b:1,s:14})
 +"<rect x='10' y='34' width='154' height='62' rx='10' fill='#e3f2fd'/><rect x='176' y='34' width='154' height='62' rx='10' fill='#ffebee'/>"
 +[40,76,112,140].map(function(x){return "<ellipse cx='"+x+"' cy='64' rx='11' ry='7' fill='#b0bec5'/><path d='M"+(x-9)+" 56 L"+(x+9)+" 72' stroke='#c62828' stroke-width='3'/>"}).join('')
 +[200,222,244,266,288,310].map(function(x,i){return "<path d='M"+x+" "+(54+(i%2)*12)+" l7 12 h-14Z' fill='#8e24aa'/>"}).join('')
 +c(87,116,'vi khuẩn: chết',{a:'middle',b:1,s:13})+c(253,116,'độc tố: có loại còn',{a:'middle',b:1,s:13})),
liet:svg(150,c(170,20,'Độc gây liệt: đi từ trên xuống',{a:'middle',b:1,s:14})
 +"<circle cx='60' cy='50' r='16' fill='#ffcc80'/><rect x='42' y='68' width='36' height='42' rx='9' fill='#90a4ae'/><rect x='44' y='112' width='13' height='30' rx='5' fill='#90a4ae'/><rect x='63' y='112' width='13' height='30' rx='5' fill='#90a4ae'/><path d='M100 36 V132' stroke='#c62828' stroke-width='4'/><path d='M93 130 L100 142 L107 130Z' fill='#c62828'/>"
 +c(120,48,'1. mắt mờ, sụp mi',{b:1,s:13.5})+c(120,74,'2. khó nói, khó nuốt',{b:1,s:13.5})+c(120,100,'3. yếu cổ, yếu tay',{b:1,s:13.5})+c(120,126,'4. khó thở',{b:1,s:13.5,f:'#c62828'})),
doi:svg(140,c(170,20,'Giả sử nửa giờ gấp đôi một lần',{a:'middle',b:1,s:14})
 +[['12 giờ','1',6],['2 giờ','16',14],['4 giờ','256',28],['6 giờ','4.096',50],['8 giờ','65.536',78]].map(function(d,i){var x=16+i*64;return "<rect x='"+x+"' y='"+(116-d[2])+"' width='46' height='"+d[2]+"' rx='4' fill='"+['#c8e6c9','#fff59d','#ffcc80','#ff8a65','#e53935'][i]+"'/>"+c(x+23,110-d[2],d[1],{a:'middle',b:1,s:12.5})+c(x+23,132,d[0],{a:'middle',s:12})}).join(''))
};
})();
