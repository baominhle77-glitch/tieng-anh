/* Hình tự vẽ cho tlc4121 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_ORAON={
dan:svg(180,c(170,20,'Người Oraon ở năm bang (triệu người)',{a:'middle',b:1,s:13})
 +[['Jharkhand',1.72,'1,72','#81c784'],['Chhattisgarh',0.75,'0,75','#ffb74d'],['Tây Bengal',0.64,'0,64','#90caf9'],['Odisha',0.36,'0,36','#ce93d8'],['Bihar',0.14,'0,14','#a1887f']].map((d,i)=>c(8,50+i*27,d[0],{s:12})+"<rect x='96' y='"+(35+i*27)+"' width='"+(d[1]*115)+"' height='20' rx='5' fill='"+d[3]+"'/>"+c(102+d[1]*115,50+i*27,d[2],{b:1,s:12})).join('')),
trung:svg(150,c(170,20,'Trứng vỡ thì mắt dữ vỡ',{a:'middle',b:1,s:14})
 +"<path d='M84 136 V96 L58 44 M84 96 L110 44' stroke='#6d4c41' stroke-width='9' fill='none' stroke-linecap='round'/><ellipse cx='84' cy='64' rx='13' ry='17' fill='#fffde7' stroke='#9e9e9e' stroke-width='2'/><path d='M76 58 L84 66 L80 74 L90 80' stroke='#d32f2f' stroke-width='2' fill='none'/>"
 +"<path d='M196 66 Q234 36 272 66 Q234 96 196 66 Z' fill='#fff' stroke='#333' stroke-width='2'/><circle cx='234' cy='66' r='12' fill='#5d4037'/><path d='M204 36 L266 98' stroke='#d32f2f' stroke-width='4'/>"
 +c(116,132,'cành bhelwa chẻ đôi',{s:11})+c(234,114,'ánh nhìn ghen',{a:'middle',s:11})),
noi:svg(160,c(170,20,'Đưa thứ bắt mắt ra trước',{a:'middle',b:1,s:14})
 +"<rect x='20' y='128' width='190' height='14' fill='#a1887f'/>"+[34,56,78,140,162,184].map(x=>"<path d='M"+x+" 128 Q"+(x-6)+" 108 "+(x-4)+" 92 M"+x+" 128 Q"+(x+7)+" 110 "+(x+6)+" 94' stroke='#66bb6a' stroke-width='4' fill='none'/>").join('')
 +"<rect x='106' y='70' width='7' height='60' fill='#6d4c41'/><path d='M84 78 Q82 40 110 40 Q138 40 136 78 Z' fill='#424242'/><circle cx='98' cy='60' r='6' fill='#fff'/><circle cx='121' cy='60' r='6' fill='#fff'/><circle cx='110' cy='48' r='4' fill='#fff'/>"
 +c(222,58,'Nồi úp: che lúa',{s:11})+c(222,80,'Muội trán: che bé',{s:11})+c(222,102,'Con khỉ: che nhà',{s:11})),
gao:svg(150,c(170,20,'Ba hạt gạo chọn tên',{a:'middle',b:1,s:14})
 +"<ellipse cx='88' cy='78' rx='62' ry='36' fill='#66bb6a'/><ellipse cx='88' cy='76' rx='50' ry='27' fill='#b3e5fc'/><g fill='#fffde7' stroke='#8d6e63'><ellipse cx='88' cy='64' rx='4' ry='10'/><ellipse cx='78' cy='82' rx='4' ry='10' transform='rotate(60 78 82)'/><ellipse cx='98' cy='82' rx='4' ry='10' transform='rotate(-60 98 82)'/></g>"
 +"<ellipse cx='250' cy='78' rx='62' ry='36' fill='#66bb6a'/><ellipse cx='250' cy='76' rx='50' ry='27' fill='#b3e5fc'/><g fill='#fffde7' stroke='#8d6e63'><ellipse cx='228' cy='66' rx='4' ry='10'/><ellipse cx='272' cy='70' rx='4' ry='10'/></g><ellipse cx='250' cy='92' rx='4' ry='9' fill='#90a4ae'/>"
 +c(88,136,'chụm đầu: lấy tên này',{a:'middle',s:11})+c(250,136,'có hạt chìm: đổi tên khác',{a:'middle',s:11})),
vo:svg(170,c(170,20,'Bốn vò, bốn hướng',{a:'middle',b:1,s:14})
 +[[70,72,'Bắc',1],[150,72,'Đông',1],[70,142,'Tây',1],[150,142,'Nam',0.6]].map(d=>"<path d='M"+(d[0]-14)+" "+(d[1]-34)+" H"+(d[0]+14)+" Q"+(d[0]+30)+" "+(d[1]-14)+" "+(d[0]+12)+" "+d[1]+" H"+(d[0]-12)+" Q"+(d[0]-30)+" "+(d[1]-14)+" "+(d[0]-14)+" "+(d[1]-34)+" Z' fill='#bf7b52'/><rect x='"+(d[0]-10)+"' y='"+(d[1]-4-24*d[3])+"' width='20' height='"+(24*d[3])+"' fill='#64b5f6'/>"+c(d[0],d[1]+15,d[2],{a:'middle',s:11})).join('')
 +c(200,60,'Vò đầy: mưa nhiều',{s:12})+c(200,84,'Vò vơi: hướng ấy',{s:12})+c(200,100,'bị đoán là ít mưa',{s:12})+c(200,130,'Múc nước: im lặng,',{s:11})+c(200,146,'nín thở',{s:11})),
cuoi:svg(150,c(170,20,'Đám cưới của Đất',{a:'middle',b:1,s:14})
 +"<circle cx='80' cy='66' r='26' fill='#fdd835'/><path d='M80 30 V22 M80 102 V110 M44 66 H36 M116 66 H124 M55 41 L49 35 M105 41 L111 35' stroke='#fbc02d' stroke-width='4'/><path d='M196 98 Q250 34 304 98 Z' fill='#8d6e63'/><path d='M250 66 V44 M250 52 Q238 46 236 36 M250 48 Q262 42 264 32' stroke='#43a047' stroke-width='4' fill='none'/><path d='M134 70 H186' stroke='#d81b60' stroke-width='4' stroke-dasharray='7 5'/>"
 +c(80,130,'thầy cúng: Mặt Trời',{a:'middle',s:11})+c(250,130,'vợ thầy: bà cụ rừng',{a:'middle',s:11}))
};
})();
