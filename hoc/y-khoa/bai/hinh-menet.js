/* Hình tự vẽ cho ykb28 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_MENET={
daday:svg(170,c(170,20,'Nếp dạ dày: lành và Ménétrier',{a:'middle',b:1,s:14})
 +[[14,3,'#ffccbc','lành'],[182,9,'#ef9a9a','Ménétrier']].map(function(d){var x=d[0],r="<path d='M"+(x+40)+" 32 C"+(x+44)+" 52 "+(x+60)+" 46 "+(x+100)+" 44 C"+(x+150)+" 48 "+(x+146)+" 124 "+(x+92)+" 132 C"+(x+60)+" 136 "+(x+40)+" 128 "+(x+14)+" 134 L"+(x+12)+" 116 C"+(x+34)+" 112 "+(x+44)+" 108 "+(x+46)+" 92 C"+(x+44)+" 70 "+(x+26)+" 62 "+(x+24)+" 32Z' fill='"+d[2]+"' stroke='#8d6e63' stroke-width='1.5'/>";
 for(var i=0;i<4;i++){var y=60+i*17;r+="<path d='M"+(x+58)+" "+y+" q8 -"+d[1]+" 16 0 t16 0 t16 0 t16 0' fill='none' stroke='#b71c1c' stroke-width='"+(d[1]>5?6:1.5)+"' stroke-linecap='round'/>"}
 return r+c(x+80,154,d[3],{a:'middle',b:1})}).join('')),
tinhieu:svg(150,c(170,20,'Nút chuông bị kẹt',{a:'middle',b:1,s:14})
 +[['TGF-alpha','ngón tay bấm','#ffe082'],['EGFR','nút chuông','#ffcc80'],['Tế bào nhầy','mọc tràn lan','#ef9a9a']].map(function(d,i){var x=6+i*114;return "<rect x='"+x+"' y='40' width='100' height='58' rx='10' fill='"+d[2]+"'/>"+c(x+50,64,d[0],{a:'middle',b:1})+c(x+50,84,d[1],{a:'middle',s:12})+(i<2?c(x+107,74,'›',{a:'middle',b:1,s:20}):'')}).join('')
 +c(170,122,'Kết quả: nhiều nhầy, ít axit, đạm rỉ ra',{a:'middle',b:1})),
phu:svg(158,c(170,20,'Albumin giữ nước trong mạch',{a:'middle',b:1,s:14})
 +[[8,8,'đủ đạm: nước ở lại','#2e7d32'],[176,3,'thiếu đạm: nước ra','#c62828']].map(function(d){var x=d[0],r="<rect x='"+x+"' y='46' width='156' height='46' fill='#ffcdd2' stroke='#e57373'/>";
 for(var i=0;i<d[1];i++)r+="<circle cx='"+(x+16+(i%4)*41)+"' cy='"+(60+Math.floor(i/4)*20)+"' r='6' fill='#f9a825'/>";
 if(d[1]<5)for(var j=0;j<5;j++)r+="<path d='M"+(x+18+j*30)+" 96 l-5 13 a5 5 0 0 0 10 0z' fill='#42a5f5'/>";
 return r+c(x+78,132,d[2],{a:'middle',b:1,f:d[3],s:12.5})}).join('')+"<circle cx='104' cy='147' r='5' fill='#f9a825'/>"+c(114,151,'là một hạt albumin',{s:12})),
dau:svg(164,c(170,20,'16 trẻ mắc bệnh ở Trung Quốc',{a:'middle',b:1,s:14})
 +[['albumin thấp',14],['đau bụng',12],['phù',12],['nôn',10]].map(function(d,i){var y=34+i*28;return c(8,y+16,d[0],{b:1})+"<rect x='108' y='"+y+"' width='"+(d[1]*12)+"' height='21' rx='5' fill='#ffb74d'/>"+c(114+d[1]*12,y+16,d[1]+' em',{b:1})}).join('')),
ro:svg(168,c(170,20,'Phù chân: đạm mất ở đâu?',{a:'middle',b:1,s:14})
 +[['Nước tiểu nhiều đạm','rò ở thận','#bbdefb'],['Gan yếu','làm không đủ','#ffe0b2'],['Ăn quá ít lâu ngày','thiếu nguyên liệu','#dcedc8'],['Ba thứ trên đều ổn','tìm ở dạ dày, ruột','#ffcdd2']].map(function(d,i){var y=30+i*33;return "<rect x='8' y='"+y+"' width='324' height='28' rx='7' fill='"+d[2]+"'/>"+c(18,y+19,d[0],{b:1})+c(184,y+19,'› '+d[1],{b:1})}).join('')),
sau4:svg(160,c(170,20,'64 người có nếp dạ dày khổng lồ',{a:'middle',b:1,s:14})
 +Array.apply(null,{length:64}).map(function(_,i){return "<rect x='"+(18+(i%16)*19)+"' y='"+(32+Math.floor(i/16)*18)+"' width='15' height='14' rx='3' fill='"+(i<30?'#c62828':i<45?'#ef6c00':i<59?'#b0bec5':'#2e7d32')+"'/>"}).join('')
 +[['#c62828','30 ung thư xơ cứng',18,122],['#ef6c00','15 u lympho',190,122],['#78909c','14 tổn thương cấp',18,146],['#2e7d32','5 Ménétrier',190,146]].map(function(d){return c(d[2],d[3],d[1],{b:1,f:d[0]})}).join('')),
mau:svg(166,c(170,20,'Lớp lót cắt ngang',{a:'middle',b:1,s:14})
 +[[60,20,80,'lành: 1 với 4'],[210,82,18,'bệnh: đảo ngược']].map(function(d){var x=d[0];return "<rect x='"+x+"' y='32' width='70' height='"+d[1]+"' fill='#f8bbd0'/>"+"<rect x='"+x+"' y='"+(32+d[1])+"' width='70' height='"+d[2]+"' fill='#9fa8da'/>"+"<rect x='"+x+"' y='132' width='70' height='6' fill='#8d6e63'/>"+c(x+35,156,d[3],{a:'middle',b:1})}).join('')
 +c(170,60,'nhầy',{a:'middle',b:1,f:'#c2185b'})+c(170,108,'tuyến axit',{a:'middle',b:1,f:'#3949ab',s:12})),
muoinam:svg(158,c(170,20,'100 người lớn mắc bệnh, theo dõi 10 năm',{a:'middle',b:1,s:14})
 +Array.apply(null,{length:100}).map(function(_,i){return "<circle cx='"+(22+(i%20)*15.6)+"' cy='"+(40+Math.floor(i/20)*18)+"' r='6' fill='"+(i<9?'#d32f2f':'#a5d6a7')+"'/>"}).join('')
 +"<circle cx='22' cy='138' r='6' fill='#d32f2f'/>"+c(34,142,'9 người sinh ung thư dạ dày',{b:1}))
};
})();
