/* Hình tự vẽ cho ykb19 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_CDH1={
keo:svg(186,c(170,20,'Nắm tay và buông tay',{a:'middle',b:1,s:14})
 +(function(){var s='';for(var r=0;r<3;r++)for(var i=0;i<5;i++)s+="<circle cx='"+(26+i*28)+"' cy='"+(56+r*28)+"' r='12' fill='#a5d6a7' stroke='#2e7d32'/>"+(i<4?"<path d='M"+(38+i*28)+" "+(56+r*28)+" h4' stroke='#2e7d32' stroke-width='4'/>":'');[[204,54],[236,70],[268,50],[300,78],[216,100],[252,112],[288,120],[318,108],[230,138]].forEach(function(p){s+="<circle cx='"+p[0]+"' cy='"+p[1]+"' r='11' fill='#ffcdd2' stroke='#b3261e'/><circle cx='"+(p[0]+6)+"' cy='"+p[1]+"' r='4' fill='#b3261e'/>"});return s})()
 +c(84,158,'Còn keo: thành hàng',{a:'middle',s:12})+c(262,170,'Mất keo: đi lẻ',{a:'middle',s:12})),
haiban:svg(170,c(170,20,'Phải hỏng cả hai bản',{a:'middle',b:1,s:14})
 +[['Người thường',1,1,'đủ keo'],['Mang gen',0,1,'vẫn đủ keo'],['Tế bào hỏng nốt',0,0,'hết keo']].map(function(d,i){var x=12+i*110;return c(x+48,46,d[0],{a:'middle',b:1,s:11.5})+[1,2].map(function(j){return "<rect x='"+(x+10+(j-1)*42)+"' y='58' width='32' height='60' rx='6' fill='"+(d[j]?'#a5d6a7':'#ef9a9a')+"' stroke='#555'/>"+c(x+26+(j-1)*42,94,d[j]?'tốt':'hỏng',{a:'middle',s:11})}).join('')+c(x+48,140,d[3],{a:'middle',s:12})}).join('')+c(170,162,'Một bản từ cha, một bản từ mẹ',{a:'middle',s:11})),
nguy:svg(196,c(170,20,'100 người mang gen, tới 80 tuổi',{a:'middle',b:1,s:14})
 +c(82,44,'Nam',{a:'middle',b:1})+o(100,10,22,54,12,function(i){return i<42?'#b3261e':'#c8e6c9'})+c(258,44,'Nữ',{a:'middle',b:1})+o(100,10,198,54,12,function(i){return i<33?'#b3261e':'#c8e6c9'})
 +c(82,188,'42 bị',{a:'middle',b:1})+c(258,188,'33 bị',{a:'middle',b:1})),
on:svg(158,c(170,20,'42 người soi trước mổ: không thấy gì',{a:'middle',b:1,s:13})
 +o(42,14,40,40,20,function(i){return i<39?'#b3261e':'#66bb6a'})+c(170,120,'Mổ ra: 39 người có ổ ung thư li ti',{a:'middle',b:1,s:12.5})+c(170,142,'chỉ 3 người thật sự không có',{a:'middle',s:12})),
duong:svg(214,c(170,20,'Hai con đường',{a:'middle',b:1,s:14})
 +[['Cắt phòng trước',['gần như dứt nguy cơ dạ dày','học ăn lại, 1–2 năm','B12 suốt đời','không quay lại được'],'#e3f2fd','#1565c0'],['Soi định kỳ',['giữ được dạ dày','6–12 tháng một lần','còn một phần nguy cơ','cần nơi rất chuyên'],'#fff3e0','#ef6c00']].map(function(d,i){var x=6+i*168;return "<rect x='"+x+"' y='34' width='160' height='132' rx='10' fill='"+d[2]+"' stroke='"+d[3]+"'/>"+c(x+80,56,d[0],{a:'middle',b:1})+d[1].map(function(t,j){return c(x+80,82+j*22,t,{a:'middle',s:11})}).join('')}).join('')+c(170,190,'Từ đường soi có thể đổi sang đường mổ,',{a:'middle',s:11.5})+c(170,206,'chiều ngược lại thì không',{a:'middle',s:11.5})),
cay:svg(190,c(170,20,'Cây gia đình mẫu (bên ngoại)',{a:'middle',b:1,s:13})
 +"<path d='M130 52 H190 M160 52 V84 M60 84 H260 M60 84 V96 M160 84 V96 M260 84 V96 M160 122 V146' stroke='#555' fill='none'/><rect x='106' y='40' width='24' height='24' fill='#fff' stroke='#333'/><circle cx='202' cy='52' r='13' fill='#b3261e'/><rect x='48' y='96' width='24' height='24' fill='#b3261e'/><circle cx='160' cy='109' r='13' fill='#fff' stroke='#333'/><circle cx='260' cy='109' r='13' fill='#ef6c00'/><circle cx='160' cy='158' r='12' fill='#fff' stroke='#1565c0' stroke-width='3'/>"
 +c(222,50,'bà, 47 tuổi,',{s:11})+c(222,64,'dạ dày',{s:11})+c(60,138,'cậu, 39, dạ dày',{a:'middle',s:11})+c(262,140,'dì, 51, vú',{a:'middle',s:11})+c(182,164,'chị Hạnh',{s:11.5,b:1})+c(118,113,'mẹ',{s:11}))
};
})();
