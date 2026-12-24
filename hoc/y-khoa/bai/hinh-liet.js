/* Hình tự vẽ cho ykb24 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_LIET={
coi:svg(170,c(170,20,'Dạ dày là cái cối biết bóp',{a:'middle',b:1,s:14})
 +"<path d='M90 34 V56 Q50 70 62 112 Q80 154 150 140 Q190 130 196 104 L222 104' fill='#ffccbc' stroke='#d84315' stroke-width='4'/><circle cx='100' cy='96' r='7' fill='#fbc02d'/><circle cx='122' cy='112' r='6' fill='#fbc02d'/><circle cx='92' cy='118' r='5' fill='#fbc02d'/><path d='M126 74 L112 88 M150 158 L146 144' stroke='#c62828' stroke-width='4'/><path d='M196 92 V118' stroke='#2e7d32' stroke-width='7'/>"
 +c(214,60,'chứa, nhào',{b:1,s:13})+c(214,78,'nghiền, đẩy',{b:1,s:13})+c(206,138,'cửa môn vị',{b:1,s:13})),
hatngo:svg(130,c(170,20,'Hạt ngô đi mất bao lâu?',{a:'middle',b:1,s:14})
 +c(8,58,'Bình thường',{s:12.5})+"<rect x='92' y='42' width='46' height='24' rx='4' fill='#66bb6a'/>"+c(146,59,'vài giờ',{b:1,s:13})
 +c(8,96,'Cô Hạnh',{s:12.5})+"<rect x='92' y='80' width='176' height='24' rx='4' fill='#ef5350'/>"+c(276,97,'19 giờ',{b:1,s:13})
 +c(170,124,'nôn ra vẫn nhận được hạt ngô',{a:'middle',s:12.5})),
muoinam:svg(150,c(170,20,'Sau 10 năm, 100 người có mấy người mắc?',{a:'middle',b:1,s:13.5})
 +[['Tiểu đường tuýp 1',5.2,'5,2','#ef5350'],['Tiểu đường tuýp 2',1,'1','#ffa726'],['Không tiểu đường',0.2,'0,2','#66bb6a']].map(function(d,i){var y=36+i*36;return c(8,y+17,d[0],{s:12.5})+"<rect x='128' y='"+y+"' width='"+Math.max(3,d[1]*32)+"' height='24' rx='4' fill='"+d[3]+"'/>"+c(136+Math.max(3,d[1]*32),y+17,d[2],{b:1,s:13})}).join('')),
vong:svg(180,c(170,20,'Vòng luẩn quẩn',{a:'middle',b:1,s:14})
 +"<rect x='98' y='34' width='144' height='34' rx='8' fill='#ffcdd2'/><rect x='202' y='112' width='132' height='34' rx='8' fill='#ffe0b2'/><rect x='6' y='112' width='132' height='34' rx='8' fill='#fff9c4'/><path d='M226 70 L258 108 M200 130 H144 M76 110 L112 72' stroke='#c62828' stroke-width='4'/><path d='M250 108 L264 112 L262 98 Z M150 124 L139 130 L150 137 Z M102 72 L116 68 L114 82 Z' fill='#c62828'/>"
 +c(170,56,'đường huyết cao',{a:'middle',b:1,s:13})+c(268,134,'dạ dày bóp yếu',{a:'middle',b:1,s:13})+c(72,134,'cơm xuống trễ',{a:'middle',b:1,s:13})+c(170,172,'cắt vòng: giữ đường ổn, ăn ít một',{a:'middle',s:12.5})),
bang:svg(160,c(170,20,'Tảng băng của bệnh',{a:'middle',b:1,s:14})
 +"<path d='M0 78 H340' stroke='#1e88e5' stroke-width='3'/><path d='M130 78 L160 42 L188 78 Z' fill='#e3f2fd' stroke='#90caf9' stroke-width='2'/><path d='M96 80 H224 L250 112 L190 148 L120 142 L76 112 Z' fill='#90caf9'/>"
 +c(200,58,'đã đo, chắc chắn',{b:1,s:12.5})+c(163,116,'có dấu, chưa ai đo',{a:'middle',b:1,s:12.5})),
congo:svg(150,c(170,20,'Sau 4 giờ, còn lại bao nhiêu phần trăm?',{a:'middle',b:1,s:13.5})
 +"<rect x='10' y='46' width='46' height='36' fill='#66bb6a'/><rect x='56' y='46' width='34' height='36' fill='#fff176'/><rect x='90' y='46' width='110' height='36' fill='#ffb74d'/><rect x='200' y='46' width='130' height='36' fill='#ef5350'/>"
 +c(56,102,'10',{a:'middle',b:1,s:13})+c(90,102,'15',{a:'middle',b:1,s:13})+c(200,102,'35',{a:'middle',b:1,s:13})
 +c(33,69,'ổn',{a:'middle',b:1,s:13})+c(73,69,'nhẹ',{a:'middle',b:1,s:12.5})+c(145,69,'vừa',{a:'middle',b:1,s:13})+c(265,69,'nặng',{a:'middle',b:1,s:13,f:'#fff'})+c(170,134,'cô Hạnh giả định còn 25: mức vừa',{a:'middle',s:12.5})),
bat:svg(150,c(170,20,'Đổi cái bát trước khi đổi thuốc',{a:'middle',b:1,s:14})
 +"<path d='M20 60 H120 Q114 104 70 104 Q26 104 20 60 Z' fill='#ef9a9a' stroke='#c62828' stroke-width='3'/>"
 +[0,1,2,3,4].map(function(i){var x=186+i%3*50+(i>2?25:0),y=i>2?88:50;return "<path d='M"+x+" "+y+" h36 q-2 20 -18 20 q-16 0 -18 -20 Z' fill='#a5d6a7' stroke='#2e7d32' stroke-width='2'/>"}).join('')
 +"<path d='M132 80 H166' stroke='#555' stroke-width='4'/><path d='M164 72 L178 80 L164 88 Z' fill='#555'/>"
 +c(70,130,'một bát to',{a:'middle',b:1,s:13})+c(252,130,'năm bát nhỏ, mềm',{a:'middle',b:1,s:13})),
mocua:svg(140,c(170,20,'Sau 6 tháng, 100 người thì mấy người đỡ nhiều?',{a:'middle',b:1,s:13})
 +c(8,60,'Mở cửa thật',{s:12.5})+"<rect x='92' y='42' width='177' height='28' rx='4' fill='#66bb6a'/>"+c(276,61,'71',{b:1,s:14})
 +c(8,104,'Làm giả',{s:12.5})+"<rect x='92' y='86' width='55' height='28' rx='4' fill='#b0bec5'/>"+c(154,105,'22',{b:1,s:14})
 +c(170,134,'41 người bệnh nặng',{a:'middle',s:12.5}))
};
})();
