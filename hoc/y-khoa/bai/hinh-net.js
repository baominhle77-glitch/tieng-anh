/* Hình tự vẽ cho ykb22 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_NET={
vong:svg(196,c(170,20,'Tiếng còi gọi axit',{a:'middle',b:1,s:14})
 +cot(34,'#e8f5e9','#2e7d32','Dạ dày lành',['thiếu axit: còi kêu','đủ axit: còi tắt, tế bào đưa tin nghỉ'])+cot(112,'#ffebee','#c62828','Dạ dày teo',['không còn thợ làm axit: còi kêu nhiều năm','tế bào đưa tin sinh thêm mãi'])),
baloai:svg(206,c(170,20,'Ba loại, ba mảnh đất',{a:'middle',b:1,s:14})
 +[['Loại 1','nền teo',[[-20,0],[0,8],[18,-4],[6,-12],[-10,14]],4,'#aed581'],['Loại 2','nền dày',[[-14,0],[12,8],[4,-10]],6,'#ffcc80'],['Loại 3','nền thường',[[0,0]],13,'#f8bbd0']].map(function(d,i){var x=58+i*112;return c(x,46,d[0],{a:'middle',b:1})+"<ellipse cx='"+x+"' cy='94' rx='44' ry='34' fill='"+d[4]+"' stroke='#616161'/>"+d[2].map(function(p){return "<circle cx='"+(x+p[0])+"' cy='"+(94+p[1])+"' r='"+d[3]+"' fill='#6a1b9a'/>"}).join('')+c(x,146,d[1],{a:'middle',s:12})+c(x,164,['gastrin cao','gastrin cao','gastrin thường'][i],{a:'middle',s:12})+c(x,186,['thường hiền','ở giữa','dễ lan'][i],{a:'middle',b:1,s:12.5})}).join('')),
tram:svg(178,c(170,20,'100 người viêm dạ dày tự miễn',{a:'middle',b:1,s:14})
 +o(100,20,30,36,14,function(i){return i<9?'#8e24aa':'#dcedc8'})+c(170,132,'khoảng 9 người có u khi được kiểm',{a:'middle',b:1})+c(170,154,'91 người còn lại thì chưa',{a:'middle',s:12.5})),
tuvong:svg(196,c(170,20,'Mất vì u, trong từng nhóm',{a:'middle',b:1,s:14})
 +[['Loại 1',0,'0 trên 152','#66bb6a'],['Loại 2',8,'1 trên 12','#ffb74d'],['Loại 3',26,'7 trên 27','#ef6c00'],['NEC',75,'9 trên 12','#c62828']].map(function(d,i){var y=38+i*38;return c(8,y+17,d[0],{s:12.5,b:1})+"<rect x='66' y='"+y+"' width='"+(d[1]*2.4+3)+"' height='24' rx='4' fill='"+d[3]+"'/>"+c(76+d[1]*2.4,y+17,d[2],{s:12.5})}).join('')),
ngan:svg(196,c(170,20,'Hai câu hỏi, ba ngăn',{a:'middle',b:1,s:14})
 +"<rect x='90' y='32' width='160' height='36' rx='10' fill='#e3f2fd' stroke='#1565c0'/>"+c(170,55,'Gastrin máu cao?',{a:'middle',b:1})+"<path d='M130 68 L96 92 M210 68 L272 128' stroke='#555' stroke-width='2'/>"+c(92,82,'có',{s:12})+c(254,98,'không',{s:12})
 +"<rect x='20' y='92' width='150' height='34' rx='10' fill='#e3f2fd' stroke='#1565c0'/>"+c(95,114,'Nền dạ dày teo?',{a:'middle',b:1,s:12.5})+"<path d='M64 126 L50 146 M126 126 L150 146' stroke='#555' stroke-width='2'/>"+c(32,140,'có',{s:12})+c(146,138,'không',{s:12})
 +[['Loại 1',50,'#c8e6c9',146],['Loại 2',156,'#ffe0b2',146],['Loại 3',280,'#ffcdd2',130]].map(function(d){return "<rect x='"+(d[1]-42)+"' y='"+d[3]+"' width='84' height='34' rx='10' fill='"+d[2]+"' stroke='#616161'/>"+c(d[1],d[3]+22,d[0],{a:'middle',b:1})}).join('')),
phieu:svg(190,"<rect x='30' y='10' width='280' height='170' rx='8' fill='#e8eaf6' stroke='#3949ab'/>"+c(170,34,'Năm ô cần điền',{a:'middle',b:1,s:14})
 +[['Tên','u hay ung thư biểu mô'],['Gastrin','cao, bình thường'],['Nền','teo, dày, bình thường'],['Độ G','1, 2, 3'],['Cỡ, số cục','… mm, … cục']].map(function(d,i){var y=60+i*25;return c(48,y,d[0]+':',{b:1,s:12.5})+c(134,y,d[1],{s:12.5})+"<path d='M46 "+(y+7)+" H294' stroke='#c5cae9'/>"}).join(''))
};
})();
