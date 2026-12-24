/* Hình tự vẽ cho tlc4108 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_VUALUA={
haivua:svg(182,c(170,20,'Cùng chữ vua, hai kiểu',{a:'middle',b:1,s:14})
 +cot(34,'#e3f2fd','#1565c0','Vua trong sách',['Có lính, có luật','Thu thuế','Truyền cho con'])
 +cot(108,'#fff3e0','#ef6c00','Pơtao',['Giữ vật thiêng, cầu mưa','Tự làm rẫy','Truyền trong họ Siu'])),
guom:svg(170,c(170,20,'Thanh gươm uống cạn nước',{a:'middle',b:1,s:14})
 +"<path d='M20 60 L230 48 L250 60 L230 72 Z' fill='#ff7043' stroke='#bf360c' stroke-width='2'/><rect x='250' y='50' width='12' height='20' fill='#5d4037'/><rect x='262' y='55' width='56' height='10' rx='4' fill='#8d6e63'/>"
 +['ché cạn','suối cạn','sông cạn'].map(function(t,i){var x=14+i*108;return "<rect x='"+x+"' y='92' width='98' height='32' rx='9' fill='#bbdefb' stroke='#1565c0'/>"+c(x+49,113,t,{a:'middle',b:1,s:13})}).join('')+c(170,152,'gươm vẫn đỏ, theo truyền thuyết',{a:'middle',s:13})),
ho:svg(186,c(170,20,'Vì sao con vua không nối ngôi',{a:'middle',b:1,s:14})
 +[[14,36,'Vua: họ Siu','#ffcc80'],[178,36,'Em gái: họ Siu','#ffcc80'],[14,108,'Con vua: họ mẹ','#e0e0e0'],[178,108,'Cháu: họ Siu','#ffcc80']].map(function(d){return "<rect x='"+d[0]+"' y='"+d[1]+"' width='148' height='36' rx='9' fill='"+d[3]+"' stroke='#777'/>"+c(d[0]+74,d[1]+23,d[2],{a:'middle',b:1,s:13})}).join('')
 +"<path d='M88 72 V106 M252 72 V106' stroke='#777' stroke-width='3'/>"+c(170,172,'gươm ở lại trong họ Siu',{a:'middle',s:13}))
};
})();
