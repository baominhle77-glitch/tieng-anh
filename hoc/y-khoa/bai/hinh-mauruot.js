/* Hình tự vẽ cho ykc12 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_MAURUOT={
duong:svg(170,c(170,20,'Đi càng xa, máu càng sẫm',{a:'middle',b:1,s:14})
 +[['Dạ dày','đen, dính','#212121'],['Ruột ở giữa','đỏ sẫm','#7f1d1d'],['Gần cửa ra','đỏ tươi','#e53935']].map(function(d,i){var x=58+i*112;return "<circle cx='"+x+"' cy='78' r='28' fill='"+d[2]+"'/>"+c(x,126,d[0],{a:'middle',b:1,s:13})+c(x,144,d[1],{a:'middle',s:12.5})+(i<2?"<path d='M"+(x+34)+" 78 H"+(x+74)+"' stroke='#777' stroke-width='3'/><path d='M"+(x+72)+" 71 L"+(x+82)+" 78 L"+(x+72)+" 85 Z' fill='#777'/>":"")}).join('')),
cho:svg(150,c(170,20,'Máu nằm ở đâu?',{a:'middle',b:1,s:14})
 +"<rect x='24' y='50' width='126' height='38' rx='19' fill='#8d6e63'/><path d='M44 52 Q80 44 128 54' stroke='#e53935' stroke-width='6' fill='none'/><rect x='190' y='50' width='126' height='38' rx='19' fill='#8d6e63'/><circle cx='216' cy='70' r='6' fill='#7f1d1d'/><circle cx='246' cy='62' r='6' fill='#7f1d1d'/><circle cx='270' cy='76' r='6' fill='#7f1d1d'/><circle cx='294' cy='66' r='6' fill='#7f1d1d'/>"
 +c(87,112,'dính bên ngoài',{a:'middle',b:1,s:13})+c(253,112,'lẫn bên trong',{a:'middle',b:1,s:13})+c(87,130,'gần cửa ra',{a:'middle',s:12.5})+c(253,130,'cao hơn, nên soi',{a:'middle',s:12.5})),
tui:svg(150,c(170,20,'Túi thừa: chỗ yếu lòi ra, mạch máu ở cạnh',{a:'middle',b:1,s:13})
 +"<path d='M10 96 H96 Q92 48 122 46 Q152 48 148 96 H330' fill='none' stroke='#d84315' stroke-width='8'/><path d='M80 62 Q92 34 122 32 Q156 34 164 66' fill='none' stroke='#c62828' stroke-width='4'/><circle cx='150' cy='58' r='4' fill='#c62828'/><circle cx='140' cy='76' r='5' fill='#e53935'/><circle cx='132' cy='96' r='5' fill='#e53935'/><circle cx='146' cy='114' r='5' fill='#e53935'/>"
 +c(178,62,'mạch vỡ, máu rơi vào ruột',{s:12.5})+c(250,120,'lòng ruột',{a:'middle',b:1,s:13})),
muoi:svg(140,c(170,20,'10 người trên 45 tuổi mới bị ra máu',{a:'middle',b:1,s:14})
 +[0,1,2,3,4,5,6,7,8,9].map(function(i){var x=26+i*32,m=i===9?'#e53935':'#90a4ae';return "<circle cx='"+x+"' cy='50' r='9' fill='"+m+"'/><rect x='"+(x-10)+"' y='61' width='20' height='30' rx='7' fill='"+m+"'/>"}).join('')
 +c(170,122,'1 người có u hoặc polyp',{a:'middle',b:1,s:13.5})),
nam:svg(130,c(170,20,'222 người nhập viện ở TP.HCM',{a:'middle',b:1,s:14})
 +"<rect x='10' y='42' width='66' height='38' fill='#ef9a9a'/><rect x='76' y='42' width='65' height='38' fill='#ffcc80'/><rect x='141' y='42' width='189' height='38' fill='#cfd8dc'/>"
 +c(43,66,'trĩ',{a:'middle',b:1,s:13})+c(108,66,'túi thừa',{a:'middle',b:1,s:12.5})+c(235,66,'nguyên nhân khác',{a:'middle',b:1,s:13})
 +c(43,100,'20,7%',{a:'middle',s:12.5})+c(108,100,'20,3%',{a:'middle',s:12.5})+c(235,100,'59%',{a:'middle',s:12.5})),
den:svg(170,c(170,20,'Đèn giao thông của máu trong phân',{a:'middle',b:1,s:14})
 +[['#e53935','Không ngừng, có cục, choáng','gọi 115'],['#fb8c00','Đen, đỏ sẫm, tiêu chảy ra máu','đi trong ngày'],['#fdd835','Tái lại, kéo dài 3 tuần, trẻ con','hẹn khám']].map(function(d,i){var y=54+i*42;return "<circle cx='24' cy='"+y+"' r='14' fill='"+d[0]+"'/>"+c(48,y-3,d[1],{s:12.5})+c(48,y+14,d[2],{b:1,s:13})}).join('')),
ngoi:svg(130,c(170,20,'Ba việc cho phân mềm, ít rách',{a:'middle',b:1,s:14})
 +[['nước, rau','#81d4fa','uống đủ'],['đi ngay','#a5d6a7','đừng nhịn'],['ngồi ngắn','#ffe082','bỏ điện thoại']].map(function(d,i){var x=10+i*110;return "<rect x='"+x+"' y='40' width='100' height='58' rx='10' fill='"+d[1]+"'/>"+c(x+50,66,d[0],{a:'middle',b:1,s:13})+c(x+50,86,d[2],{a:'middle',s:12.5})}).join(''))
};
})();
