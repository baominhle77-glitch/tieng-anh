/* Hình tự vẽ cho tla57 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function hop(x,y,w,h,n,ds,v){ds=[].concat(ds);var H=ds.length*15;return "<rect x='"+x+"' y='"+y+"' width='"+w+"' height='"+h+"' rx='7' fill='"+n+"'"+(v?" stroke='"+v+"' stroke-width='1.5'":"")+"/>"+ds.map(function(d,i){return c(x+w/2,y+h/2-H/2+12+i*15,d,{a:'middle',b:i==0?1:0,s:i==0?12:11})}).join('');}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,k,x,y,w,m){var r="";for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%k)*w)+"' y='"+(y+Math.floor(i/k)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+m(i)+"'/>";}return r;}
function thanh(y,t,v,max,mau,nh){return c(12,y+11,t,{s:11})+"<rect x='130' y='"+y+"' width='"+(150*v/max)+"' height='14' rx='3' fill='"+mau+"'/>"+c(136+150*v/max,y+11,nh||v,{s:11,b:1});}
function T(s){return c(170,20,s,{a:'middle',b:1,s:14});}
function gach(x1,y1,x2,y2,m,w){return "<line x1='"+x1+"' y1='"+y1+"' x2='"+x2+"' y2='"+y2+"' stroke='"+(m||'#888')+"' stroke-width='"+(w||1.5)+"'/>";}
window.HINH_CONLAC={

dungcu:svg(150,T('Ba món đồ')+gach(56,40,56,92,'#546e7a',2)+"<circle cx='56' cy='100' r='9' fill='#ffb300'/>"+gach(150,44,170,74,'#6d4c41',4)+gach(190,44,170,74,'#6d4c41',4)+gach(170,74,170,108,'#6d4c41',4)+gach(262,108,262,70,'#546e7a',4)+gach(262,70,240,48,'#546e7a',4)+gach(306,108,306,70,'#546e7a',4)+gach(306,70,328,48,'#546e7a',4)+c(56,136,'Con lắc',{a:'middle',b:1})+c(170,136,'Que chữ Y',{a:'middle',b:1})+c(284,136,'Đôi đũa chữ L',{a:'middle',b:1})),
vandong:svg(120,T('Đường đi của một ý nghĩ')+['Nghĩ: xoay','Ngón nhích','Dây rung','Nhẫn xoay'].map(function(d,i){return hop(4+i*85,40,72,36,['#e1bee7','#ffe0b2','#fff59d','#c8e6c9'][i],d)+(i<3?c(82+i*85,62,'→',{a:'middle'}):'')}).join('')+c(170,102,'Mình chỉ hay biết ô đầu và ô cuối',{a:'middle',b:1})),
xichdu:svg(130,T('Đẩy nhẹ mà đúng nhịp')+cot(32,'#e3f2fd','#1565c0','Dây dài 30 phân',['Một vòng đưa mất chừng 1,1 giây'])+c(170,104,'Tay rung nhẹ đúng nhịp ấy',{a:'middle'})+c(170,122,'thì vòng đưa lớn dần như xích đu',{a:'middle',b:1})),
dual:svg(140,T('Cổ tay nghiêng, đũa chụm')+gach(40,104,40,50,'#546e7a',4)+gach(110,104,110,50,'#546e7a',4)+c(75,128,'Tay thẳng: đũa song song',{a:'middle',s:11})+gach(220,104,262,54,'#c62828',4)+gach(300,104,258,54,'#c62828',4)+c(260,128,'Tay nghiêng vào: đũa chụm',{a:'middle',s:11})),
munich:svg(140,T('Munich: lọc dần')+thanh(36,'Vào thử',500,500,'#90caf9','500')+thanh(58,'Qua vòng đầu',43,500,'#64b5f6','43')+thanh(80,'Được bảo có tài',6,500,'#ef9a9a','6')+thanh(102,'Thử lại vẫn hơn',0,500,'#b0bec5','0')+c(170,132,'Con số người theo McGill và Wikipedia',{a:'middle',s:11})),
ade:svg(140,T('Máy dò bom ADE 651')+cot(32,'#ffebee','#c62828','Bên ngoài',['Vỏ cứng, ăng ten, thẻ lập trình','Giá có khi tới 60.000 đô'])+cot(92,'#eceff1','#546e7a','Bên trong',['Rỗng. Cần xoay theo cổ tay'])),
hoiconlac:svg(150,cot(8,'#e8f5e9','#2e7d32','Hỏi được: điều trong lòng',['Mình có muốn nhận việc này không?','Mình đang sợ hay đang thích?'])+cot(80,'#ffebee','#c62828','Đừng hỏi: điều ngoài đời',['Thuốc nào, ai lấy trộm, có bom không?'])+c(170,144,'Tay chỉ biết điều đầu đã nghĩ',{a:'middle',s:11})),
vongtron:svg(150,T('Tấm giấy cho con lắc')+"<circle cx='170' cy='86' r='46' fill='#fffde7' stroke='#f9a825' stroke-width='3'/>"+gach(124,86,216,86,'#90a4ae',2)+gach(170,40,170,132,'#90a4ae',2)+"<circle cx='170' cy='86' r='7' fill='#ffb300' stroke='#6d4c41'/>"+c(62,84,'Khuỷu tay',{a:'middle'})+c(62,100,'tì lên bàn',{a:'middle'})+c(280,84,'Thả nhẫn',{a:'middle'})+c(280,100,'ngay tâm',{a:'middle'})),
namcoc:svg(120,T('Năm cốc, một đồng xu')+[0,1,2,3,4].map(function(i){return "<path d='M"+(24+i*62)+" 82 L"+(30+i*62)+" 40 L"+(62+i*62)+" 40 L"+(68+i*62)+" 82 Z' fill='#bcaaa4' stroke='#5d4037'/>"+c(46+i*62,66,String(i+1),{a:'middle',b:1})}).join('')+c(170,108,'Đoán mò: 10 lượt trúng khoảng 2',{a:'middle',b:1}))
};})();
