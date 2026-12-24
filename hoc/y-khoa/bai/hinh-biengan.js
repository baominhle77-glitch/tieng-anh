/* Hình tự vẽ cho yka22 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_BIENGAN={
bac:svg(158,c(170,20,'Kén ăn có bậc',{a:'middle',b:1,s:14})
 +[['Chặng thường','cân đều, vài món chê','#c8e6c9'],['Kéo dài','ít món, bữa nào cũng căng','#fff59d'],['Nặng','món rụng dần, cân đứng','#ffcc80'],['Rối loạn','hại sức khoẻ, cần chuyên gia','#ef9a9a']].map((d,i)=>"<rect x='"+(8+i*14)+"' y='"+(32+i*30)+"' width='"+(324-i*14)+"' height='25' rx='7' fill='"+d[2]+"'/>"+c(18+i*14,49+i*30,d[0],{b:1,s:12})+c(128+i*14,49+i*30,d[1],{s:12})).join('')),
duong:svg(170,c(170,20,'Nhìn hướng đi, đừng nhìn một chấm',{a:'middle',b:1,s:13})
 +"<path d='M20 130 Q150 70 320 44' stroke='#90a4ae' stroke-width='2' fill='none'/><path d='M20 146 Q150 104 320 84' stroke='#cfd8dc' stroke-width='2' fill='none'/>"
 +[[40,132],[90,113],[140,98],[190,87],[240,78],[290,72]].map(p=>"<circle cx='"+p[0]+"' cy='"+p[1]+"' r='4' fill='#43a047'/>").join('')
 +[[40,122],[90,100],[140,96],[190,96],[240,98],[290,102]].map(p=>"<circle cx='"+p[0]+"' cy='"+p[1]+"' r='4' fill='#e53935'/>").join('')
 +c(20,160,'Xanh: nhỏ mà đi đều, ổn.',{s:11})+c(180,160,'Đỏ: đi ngang, phải khám.',{s:11})),
vong:svg(150,c(170,20,'Vòng ép ăn',{a:'middle',b:1,s:14})
 +[[8,34,'Con ăn ít','#fff3e0'],[176,34,'Người lớn lo','#ffe0b2'],[176,92,'Ép, dỗ, chạy theo','#ffccbc'],[8,92,'Bữa cơm đáng sợ','#ffab91']].map(d=>"<rect x='"+d[0]+"' y='"+d[1]+"' width='156' height='40' rx='10' fill='"+d[3]+"'/>"+c(d[0]+78,d[1]+25,d[2],{a:'middle',b:1,s:12})).join('')
 +"<path d='M164 54 H176 M254 74 V92 M176 112 H164 M86 92 V74' stroke='#5d4037' stroke-width='3'/>"),
trung:svg(150,c(170,20,'Một quả trứng mỗi ngày: ba câu trả lời',{a:'middle',b:1,s:13})
 +[['Gộp 7 nghiên cứu','cao thêm khoảng nửa phân','#fff59d'],['Bangladesh','nặng hơn chút, không cao hơn','#fff9c4'],['Guatemala','không cao thêm','#eeeeee']].map((d,i)=>"<rect x='8' y='"+(32+i*37)+"' width='324' height='31' rx='8' fill='"+d[2]+"'/>"+c(18,52+i*37,d[0],{b:1,s:12})+c(142,52+i*37,d[1],{s:12})).join('')),
chi:svg(150,c(170,20,'Cái bẫy của thuốc cam',{a:'middle',b:1,s:14})
 +[[8,34,'Con biếng ăn'],[176,34,'Rà lưỡi thuốc cam'],[176,92,'Chì vào máu'],[8,92,'Biếng hơn, xanh hơn']].map((d,i)=>"<rect x='"+d[0]+"' y='"+d[1]+"' width='156' height='40' rx='10' fill='"+['#e0f2f1','#ffcc80','#ef9a9a','#bcaaa4'][i]+"'/>"+c(d[0]+78,d[1]+25,d[2],{a:'middle',b:1,s:12})).join('')
 +"<path d='M164 54 H176 M254 74 V92 M176 112 H164 M86 92 V74' stroke='#b71c1c' stroke-width='3'/>"),
ngay:svg(140,c(170,20,'Buổi chiều của bé Na',{a:'middle',b:1,s:14})
 +"<path d='M20 84 H320' stroke='#555' stroke-width='2'/><rect x='150' y='32' width='130' height='70' fill='#ffcdd2' opacity='0.6'/>"
 +[[70,'15g30','sữa'],[160,'16g30','bim bim'],[222,'17g15','chuối'],[290,'18g','cơm']].map((d,i)=>"<circle cx='"+d[0]+"' cy='84' r='6' fill='"+(i==3?'#43a047':'#e53935')+"'/>"+c(d[0],72,d[2],{a:'middle',b:1,s:12})+c(d[0],104,d[1],{a:'middle',s:11})).join('')+c(170,130,'Vùng đỏ: gần hai tiếng trước bữa',{a:'middle',s:12}))
};
})();
