/* Hình tự vẽ cho yka9 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_SXH={
chang:svg(212,c(170,20,'Hai đồng hồ lệch nhau',{a:'middle',b:1,s:14})
 +"<rect x='136' y='32' width='86' height='122' fill='#ffebee'/><path d='M24 144 C34 54 60 50 110 56 C138 60 146 118 170 138 L322 142' fill='none' stroke='#ef6c00' stroke-width='4'/><path d='M24 148 C110 148 128 140 150 96 C170 52 190 58 208 110 C218 138 240 146 322 148' fill='none' stroke='#1565c0' stroke-width='4' stroke-dasharray='8 4'/><path d='M20 154 H328' stroke='#555'/>"
 +c(70,46,'sốt',{a:'middle',b:1,f:'#bf5000'})+c(196,48,'rò mạch',{a:'middle',b:1,f:'#1565c0'})+[['ngày 1',36],['ngày 3',124],['ngày 6',226],['ngày 8',306]].map(function(d){return c(d[1],172,d[0],{a:'middle',s:11})}).join('')
 +c(170,196,'Vùng hồng: sốt vừa hạ, phải canh kỹ nhất',{a:'middle',b:1,s:12})),
ro:svg(190,c(170,20,'Em bé 20 kg: rò một hộp sữa là nhiều',{a:'middle',b:1,s:13})
 +"<rect x='40' y='40' width='80' height='110' rx='8' fill='#fff' stroke='#b3261e' stroke-width='2'/><rect x='41' y='92' width='78' height='57' fill='#c62828'/><rect x='41' y='42' width='78' height='50' fill='#ffe082'/><rect x='220' y='40' width='80' height='110' rx='8' fill='#fff' stroke='#b3261e' stroke-width='2'/><rect x='221' y='92' width='78' height='57' fill='#c62828'/><rect x='221' y='56' width='78' height='36' fill='#ffe082'/><path d='M126 76 H212' stroke='#555' stroke-width='2'/>"
 +c(168,68,'rò 200 ml',{a:'middle',b:1})+c(80,170,'nước ~800 ml',{a:'middle',s:11.5})+c(260,170,'còn ~600 ml',{a:'middle',s:11.5})+c(170,186,'Vàng: nước huyết tương. Đỏ: tế bào máu.',{a:'middle',s:11})),
dau:svg(170,c(170,20,'Trong 100 trẻ có dấu cảnh báo (miền Bắc)',{a:'middle',b:1,s:13})
 +[['Đau bụng',64,'#ef6c00'],['Nôn liên tục',32,'#fb8c00'],['Chảy máu niêm mạc',25,'#b3261e']].map(function(d,i){var y=38+i*40;return c(12,y+10,d[0],{s:12})+"<rect x='12' y='"+(y+15)+"' width='"+(d[1]*4)+"' height='15' rx='4' fill='"+d[2]+"'/>"+c(20+d[1]*4,y+27,''+d[1],{b:1})}).join('')+c(170,164,'Một em có thể có nhiều dấu cùng lúc',{a:'middle',s:11})),
khoa:svg(186,c(170,20,'Kháng thể cũ gặp loại virus khác',{a:'middle',b:1,s:14})
 +[['Rất nhiều','khoá kín, được bảo vệ','#e8f5e9','#2e7d32'],['Lưng chừng','bám mà không khoá: dễ nặng nhất','#ffebee','#b3261e'],['Chưa có','như người gặp lần đầu','#e3f2fd','#1565c0']].map(function(d,i){var y=34+i*46;return "<rect x='14' y='"+y+"' width='312' height='38' rx='8' fill='"+d[2]+"' stroke='"+d[3]+"'/>"+c(26,y+24,d[0],{b:1})+c(120,y+24,d[1],{s:12})}).join('')+c(170,182,'Mức kháng thể trong máu quyết định',{a:'middle',s:11})),
canh:svg(180,c(170,20,'Hai con số phải đọc chung',{a:'middle',b:1,s:14})
 +"<path d='M30 60 L150 124' stroke='#b3261e' stroke-width='5'/><path d='M190 124 L310 60' stroke='#1565c0' stroke-width='5'/>"
 +c(90,48,'Tiểu cầu tụt',{a:'middle',b:1,f:'#b3261e'})+c(250,48,'Hematocrit tăng',{a:'middle',b:1,f:'#1565c0'})+c(90,144,'mảnh vá ít đi',{a:'middle',s:11.5})+c(250,144,'máu cô lại',{a:'middle',s:11.5})+c(170,170,'Cùng lúc: nghĩ tới mạch đang rò',{a:'middle',b:1,s:12.5})),
bang:svg(182,c(170,20,'Lịch canh',{a:'middle',b:1,s:14})
 +[1,2,3,4,5,6,7].map(function(n,i){var d=n>=3&&n<=6;return "<rect x='"+(10+i*46)+"' y='36' width='42' height='50' rx='7' fill='"+(d?'#ffcdd2':'#eceff1')+"' stroke='"+(d?'#b3261e':'#999')+"'/>"+c(31+i*46,58,'ngày',{a:'middle',s:10.5})+c(31+i*46,77,''+n,{a:'middle',b:1,s:15})}).join('')
 +[['Mỗi 4 giờ','nhiệt độ, uống, tiểu'],['Hỏi','bụng, nôn, chảy máu'],['Sờ','bàn tay, bàn chân, móng tay']].map(function(d,i){return c(16,110+i*22,d[0]+':',{b:1})+c(100,110+i*22,d[1],{s:12})}).join('')+c(170,176,'Hết sốt: canh thêm 48 giờ',{a:'middle',b:1,s:12,f:'#b3261e'}))
};
})();
