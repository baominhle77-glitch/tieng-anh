/* Hình tự vẽ cho ykc20 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_TUITHUA={
tui:svg(150,c(170,20,'Lớp lót lồi ra qua kẽ của lớp cơ',{a:'middle',b:1,s:13})
 +"<rect x='10' y='60' width='120' height='18' fill='#e57373'/><rect x='160' y='60' width='170' height='18' fill='#e57373'/><path d='M10 82 H128 Q134 82 134 60 Q112 34 145 32 Q178 34 156 60 Q156 82 162 82 H330' fill='none' stroke='#f8bbd0' stroke-width='8'/><path d='M120 50 Q124 26 146 24 Q170 26 172 52' fill='none' stroke='#c62828' stroke-width='3'/>"
 +c(196,46,'túi, vách mỏng',{s:12})+c(12,54,'lớp cơ',{s:12})+c(170,108,'lòng ruột',{a:'middle',s:12})+c(170,136,'Vạch đỏ: mạch máu vắt qua miệng túi',{a:'middle',s:12})),
ben:svg(150,c(170,20,'Viêm túi thừa ở bên phải, trên 100 ca',{a:'middle',b:1,s:13})
 +[['Huế',80],['Bệnh viện E',78],['Việt Đức',78],['Đại học Y Dược',72]].map((d,i)=>c(8,50+i*26,d[0],{s:12})+"<rect x='116' y='"+(35+i*26)+"' width='"+(d[1]*2.3)+"' height='19' rx='5' fill='#ffb74d'/>"+c(122+d[1]*2.3,50+i*26,''+d[1],{b:1,s:12})).join('')),
tram:svg(150,c(170,20,'100 người có túi, sau 11 năm',{a:'middle',b:1,s:13})
 +Array.from({length:100},(_,i)=>"<circle cx='"+(36+(i%20)*14)+"' cy='"+(42+Math.floor(i/20)*17)+"' r='5' fill='"+(i<4?'#e53935':'#a5d6a7')+"'/>").join('')
 +c(170,140,'Đỏ: 4 người từng bị viêm. Xanh: 96 người không.',{a:'middle',s:12})),
bung:svg(170,c(170,20,'Bốn góc bụng',{a:'middle',b:1,s:13})
 +"<rect x='90' y='30' width='160' height='130' rx='34' fill='#ffe0b2'/><path d='M170 30 V160 M90 95 H250' stroke='#8d6e63' stroke-width='2' stroke-dasharray='5 4'/><circle cx='170' cy='95' r='4' fill='#5d4037'/><circle cx='128' cy='128' r='13' fill='#ef5350' opacity='.75'/><circle cx='214' cy='130' r='11' fill='#ffa726' opacity='.75'/>"
 +c(4,120,'ruột thừa,',{s:11})+c(4,134,'túi thừa phải',{s:11})+c(256,120,'túi thừa trái,',{s:11})+c(256,134,'sigma',{s:11})+c(98,48,'phải',{s:11})+c(212,48,'trái',{s:11})),
nangnhe:svg(140,c(170,20,'Từ nhẹ tới nặng',{a:'middle',b:1,s:13})
 +[['Viêm tại túi','nghỉ ruột','#c8e6c9'],['Có ổ mủ','thuốc, hút mủ','#ffe082'],['Thủng cả bụng','mổ gấp','#ef9a9a']].map((d,i)=>"<rect x='"+(6+i*112)+"' y='"+(62-i*14)+"' width='104' height='"+(66+i*14)+"' rx='9' fill='"+d[2]+"'/>"+c(58+i*112,90,d[0],{a:'middle',b:1,s:12})+c(58+i*112,112,d[1],{a:'middle',s:12})).join('')),
haingaH:svg(140,c(170,20,'Hai ngả của túi thừa',{a:'middle',b:1,s:13})
 +"<rect x='6' y='32' width='160' height='98' rx='10' fill='#ffccbc'/><rect x='174' y='32' width='160' height='98' rx='10' fill='#ffcdd2'/>"
 +c(86,52,'Viêm',{a:'middle',b:1,s:13})+c(18,74,'đau một chỗ',{s:12})+c(18,94,'có thể sốt',{s:12})+c(18,114,'ít khi ra máu',{s:12})
 +c(254,52,'Chảy máu',{a:'middle',b:1,s:13})+c(186,74,'thường không đau',{s:12})+c(186,94,'máu đỏ, có khi nhiều',{s:12})+c(186,114,'tới viện ngay',{s:12})),
hat:svg(130,c(170,20,'Nguy cơ viêm khi ăn từ hai lần mỗi tuần',{a:'middle',b:1,s:12})
 +[['Hiếm khi ăn',100,'#cfd8dc'],['Các loại hạt',80,'#aed581'],['Bỏng ngô',72,'#fff176']].map((d,i)=>c(8,52+i*30,d[0],{s:12})+"<rect x='92' y='"+(37+i*30)+"' width='"+(d[1]*2.1)+"' height='20' rx='5' fill='"+d[2]+"'/>"+c(98+d[1]*2.1,52+i*30,''+d[1],{b:1,s:12})).join('')),
nam:svg(150,c(170,20,'Năm nếp, bớt một nửa nguy cơ',{a:'middle',b:1,s:13})
 +['Không hút thuốc','Cân nặng vừa','Vận động đều','Đủ chất xơ','Ít thịt đỏ'].map((d,i)=>"<rect x='40' y='"+(30+i*23)+"' width='260' height='19' rx='9' fill='"+['#b2dfdb','#c5e1a5','#ffe082','#ffcc80','#f8bbd0'][i]+"'/>"+c(170,44+i*23,d,{a:'middle',s:12})).join(''))
};
})();
