/* Hình tự vẽ cho tlc4122 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_KHARIA={
ba:svg(160,c(170,20,'Ba nhóm, ba cách sống',{a:'middle',b:1,s:14})
 +[['Núi','mật, củ rừng','cụm 4–10 nhà','#a5d6a7'],['Dhelki','ruộng, làng','có dòng họ','#ffe082'],['Dudh','ruộng, làng','đông nhất','#90caf9']].map((d,i)=>"<rect x='"+(6+i*112)+"' y='36' width='104' height='88' rx='10' fill='"+d[3]+"'/>"+c(58+i*112,60,d[0],{a:'middle',b:1,s:14})+c(58+i*112,84,d[1],{a:'middle',s:12})+c(58+i*112,106,d[2],{a:'middle',s:12})).join('')+c(170,148,'Không cưới lẫn nhau',{a:'middle',s:12})),
khac:svg(160,c(170,20,'Đường về nhà mẹ',{a:'middle',b:1,s:14})
 +"<path d='M36 128 Q110 96 170 122 T304 116' stroke='#d7ccc8' stroke-width='16' fill='none'/>"+[80,146,212].map(x=>"<rect x='"+x+"' y='58' width='16' height='54' fill='#6d4c41'/><circle cx='"+(x+8)+"' cy='46' r='22' fill='#66bb6a'/><path d='M"+(x+3)+" 84 L"+(x+13)+" 78 M"+(x+3)+" 92 L"+(x+13)+" 86' stroke='#fff59d' stroke-width='3'/>").join('')
 +"<path d='M14 104 L34 86 L54 104 V124 H14 Z' fill='#ffcc80'/><path d='M286 100 L306 82 L326 100 V120 H286 Z' fill='#ffab91'/>"+c(34,146,'nhà mẹ',{a:'middle',s:12})+c(304,146,'nhà chồng',{a:'middle',s:12})+c(170,150,'vết khắc trên thân cây',{a:'middle',s:12})),
tam:svg(150,c(170,20,'Tám phần của một người',{a:'middle',b:1,s:14})
 +[0,1,2,3,4,5,6,7].map(i=>"<rect x='"+(14+i*40)+"' y='42' width='34' height='44' rx='6' fill='"+(i===0?'#fff176':'#8d9c6b')+"'/>").join('')+c(31,108,'hồn',{a:'middle',b:1,s:12})+c(31,126,'của trời',{a:'middle',s:11})+c(191,108,'thân xác và bệnh tật',{a:'middle',b:1,s:12})+c(191,126,'của bà chúa đầm lầy',{a:'middle',s:11})),
bau:svg(150,c(170,20,'Ba quả bầu hạt giống',{a:'middle',b:1,s:14})
 +[['chín trước','kê','#ffd54f',58],['chín thứ hai','lúa rẫy','#dce775',170],['chín sau cùng','lúa nước','#aed581',282]].map(d=>"<circle cx='"+d[3]+"' cy='90' r='22' fill='"+d[2]+"'/><circle cx='"+d[3]+"' cy='62' r='12' fill='"+d[2]+"'/><path d='M"+d[3]+" 50 V38' stroke='#558b2f' stroke-width='4'/>"+c(d[3],128,d[1],{a:'middle',b:1,s:13})+c(d[3],145,d[0],{a:'middle',s:11})).join('')),
mat:svg(160,c(170,20,'Bốn bước lấy mật',{a:'middle',b:1,s:14})
 +[['1','Dâng nước','cho thần núi','#b3e5fc'],['2','Hun khói','người dưới giữ dây','#cfd8dc'],['3','Lấy tảng đầu','','#ffe082'],['4','Trả lại chút mật','rồi mới lấy tiếp','#ffcc80']].map((d,i)=>"<rect x='"+(6+(i%2)*168)+"' y='"+(34+Math.floor(i/2)*60)+"' width='160' height='52' rx='9' fill='"+d[3]+"'/>"+c(86+(i%2)*168,56+Math.floor(i/2)*60,d[0]+'. '+d[1],{a:'middle',b:1,s:13})+c(86+(i%2)*168,75+Math.floor(i/2)*60,d[2],{a:'middle',s:11})).join('')),
hai:svg(160,c(170,20,'Hồn đi, bóng ở lại',{a:'middle',b:1,s:14})
 +"<circle cx='170' cy='50' r='13' fill='#ffcc80'/><rect x='158' y='64' width='24' height='32' rx='8' fill='#ff8a65'/><path d='M150 84 L96 108' stroke='#5e35b1' stroke-width='4'/><path d='M190 84 L244 108' stroke='#455a64' stroke-width='4'/><rect x='14' y='104' width='140' height='46' rx='10' fill='#d1c4e9'/><rect x='186' y='104' width='140' height='46' rx='10' fill='#cfd8dc'/>"
 +c(84,124,'Jiom: hồn',{a:'middle',b:1,s:13})+c(84,142,'về với ông bà',{a:'middle',s:12})+c(256,124,'Longoe: bóng',{a:'middle',b:1,s:13})+c(256,142,'ở gian bếp',{a:'middle',s:12})),
den:svg(150,c(170,20,'Đợi ngọn lửa nghiêng về nhà',{a:'middle',b:1,s:14})
 +"<path d='M20 90 L52 62 L84 90 V120 H20 Z' fill='#ffcc80'/><ellipse cx='190' cy='112' rx='24' ry='9' fill='#8d6e63'/><path d='M190 106 Q160 92 158 70 Q184 78 198 104 Z' fill='#ffb300'/><path d='M146 82 H102 M112 74 L100 82 L112 90' stroke='#e65100' stroke-width='4' fill='none'/><ellipse cx='296' cy='116' rx='30' ry='12' fill='#a1887f'/>"
 +c(52,140,'nhà',{a:'middle',s:12})+c(190,140,'đèn đất',{a:'middle',s:12})+c(296,140,'mộ',{a:'middle',s:12}))
};
})();
