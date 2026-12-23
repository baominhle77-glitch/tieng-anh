(function(){
/* Hàm vẽ: chép nguyên khối này vào đầu hinh-<k>.js, trong (function(){ ... })(); */
var VIEN='#33475b',XANH='#e3effa',VANG='#fff4d6',DO='#fde3e1',LUC='#e4f4e4',TIM='#efe4f7',XAM='#f2f2f2',DOD='#b3261e',XD='#2f6fb0',LD='#2e7d32';
function svg(id,h,tieude,n){return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 '+h+'" font-family="sans-serif" style="background:#fff"><title>'+tieude+'</title><defs><marker id="'+id+'" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><polygon points="0,0 10,5 0,10" fill="'+VIEN+'"/></marker><marker id="'+id+'d" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><polygon points="0,0 10,5 0,10" fill="'+DOD+'"/></marker></defs>'+n+'</svg>'}
function ch(x,y,t,o){o=o||{};var s=o.s||11,lh=o.lh||Math.round(s*1.3),p=t.split('|'),r='<text x="'+x+'" y="'+y+'" font-size="'+s+'" fill="'+(o.c||'#222')+'"'+(o.a?' text-anchor="'+o.a+'"':'')+(o.b?' font-weight="bold"':'')+(o.i?' font-style="italic"':'')+'>';
for(var i=0;i<p.length;i++){var d=p[i],dd='';if(d.charAt(0)==='!'){d=d.slice(1);dd=' fill="'+DOD+'" font-weight="bold"'}r+='<tspan x="'+x+'" dy="'+(i?lh:0)+'"'+dd+'>'+d+'</tspan>'}return r+'</text>'}
function hop(x,y,w,h,f,t,o){o=o||{};var r='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="6" fill="'+f+'" stroke="'+(o.v||VIEN)+'" stroke-width="1.2"'+(o.dash?' stroke-dasharray="4 3"':'')+'/>';
var n=t.split('|').length,s=o.s||11,lh=Math.round(s*1.3),ty=y+h/2-(n-1)*lh/2+s*0.36;return r+ch(o.a==='start'?x+8:x+w/2,ty,t,{s:s,a:o.a||'middle',b:o.b,c:o.c})}
function mt(x1,y1,x2,y2,id,o){o=o||{};return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+(o.do?DOD:VIEN)+'" stroke-width="1.4"'+(o.dash?' stroke-dasharray="5 4"':'')+' marker-end="url(#'+id+(o.do?'d':'')+')"/>'}
function so(x,y,k,c){return '<rect x="'+(x-9)+'" y="'+(y-9)+'" width="18" height="18" rx="9" fill="'+(c||DOD)+'"/>'+ch(x,y+4,String(k),{s:10,a:'middle',b:1,c:'#fff'})}
function chuthich(y,t){return ch(220,y,t,{s:9,a:'middle',c:'#555',i:1})}
function bang(x,y,cot,tieude,hang,o){o=o||{};var r='',hh=o.hh||32,rh=o.rh||34,xx,i,j;
xx=x;for(i=0;i<cot.length;i++){r+=hop(xx,y,cot[i],hh,XANH,tieude[i],{s:9.2,b:1});xx+=cot[i]}
for(j=0;j<hang.length;j++){xx=x;var yy=y+hh+j*rh;for(i=0;i<cot.length;i++){var f=(hang[j].mau&&hang[j].mau[i])||'#fff';r+='<rect x="'+xx+'" y="'+yy+'" width="'+cot[i]+'" height="'+rh+'" fill="'+f+'" stroke="'+VIEN+'" stroke-width="0.8"/>';var t=hang[j][i]||'',n=t.split('|').length;if(t)r+=ch(xx+cot[i]/2,yy+rh/2-(n-1)*6+3.5,t,{s:8.6,a:'middle',lh:12});xx+=cot[i]}}
return r}
var H={};
/* ===== tld4 ===== */
H.duong=svg('r2a',396,'Tám lỗi nằm ở đâu trên đường đi của một câu chuyện lạ',
 ch(220,18,'Một chuyện lạ đi qua bốn chặng trước khi thành niềm tin',{a:'middle',b:1,s:12})
 +hop(10,34,130,66,XANH,'1. Chuyện lọt|vào mắt mình',{b:1})+hop(160,34,270,30,'#fff','Sống sót: ca hỏng đã biến mất từ trước')+hop(160,70,270,30,'#fff','Thấy hình trong nhiễu: mây thành rồng')
 +mt(75,100,75,122,'r2a')
 +hop(10,124,130,66,VANG,'2. Mình thấy nó|đúng, nó hợp',{b:1})+hop(160,124,270,30,'#fff','Barnum: câu chung nghe như nói riêng mình')+hop(160,160,270,30,'#fff','Xác nhận: chỉ đi tìm và nhớ lần trúng')
 +mt(75,190,75,212,'r2a')
 +hop(10,214,130,96,LUC,'3. Mình tìm|nguyên nhân',{b:1})+hop(160,214,270,28,'#fff','Trùng hợp: quên đếm số cơ hội')+hop(160,248,270,28,'#fff','Hồi quy: đang cực đoan thì tự dịu đi')+hop(160,282,270,28,'#fff','Tương quan ảo: chỉ đếm một ô trong bốn ô')
 +mt(75,310,75,332,'r2a')
 +hop(10,334,130,42,TIM,'4. Mình kể lại',{b:1})+hop(160,334,270,42,'#fff','Hậu nghiệm: biết kết quả rồi thấy|“tôi đã biết trước mà”'));
H.xacnhan=svg('r2b',250,'Bài đố ba số của Wason',
 ch(220,18,'Bộ ba 2, 4, 6 hợp với một quy tắc giấu kín. Quy tắc là gì?',{a:'middle',b:1,s:12})
 +hop(10,34,205,90,DO,'Cách hỏi hay gặp|“8, 10, 12?”  Hợp.|“20, 22, 24?”  Hợp.|“100, 102, 104?”  Hợp.')
 +hop(225,34,205,90,LUC,'Cách hỏi để tự bắt lỗi|“1, 2, 3?”  Hợp!|“5, 17, 90?”  Hợp!|“6, 4, 2?”  Không hợp.')
 +mt(112,124,112,150,'r2b',{do:1})+mt(327,124,327,150,'r2b')
 +hop(10,152,205,50,'#fff','Kết luận chắc nịch mà sai:|“số chẵn, tăng thêm 2”')
 +hop(225,152,205,50,'#fff','Kết luận đúng:|“ba số bất kỳ, tăng dần”',{b:1})
 +ch(220,224,'Mười lần “hợp” không phân biệt được hai quy tắc.|Một câu hỏi có thể ra “không” mới phân biệt được.',{a:'middle'}));
var duongc='';(function(){var p=[],x;for(x=0;x<=400;x+=5){var y=130-38*Math.sin(x/33)-22*Math.sin(x/14+1)-8*Math.sin(x/6);p.push((20+x)+','+y.toFixed(1))}duongc='<polyline points="'+p.join(' ')+'" fill="none" stroke="'+XD+'" stroke-width="2"/>'})();
H.hoiquy=svg('r2c',250,'Người ta đi thầy đúng lúc nặng nhất',
 ch(220,18,'Cơn đau lên xuống tự nhiên theo ngày',{a:'middle',b:1,s:12})
 +'<rect x="20" y="30" width="400" height="180" fill="#fafafa" stroke="#ccc"/>'
 +'<line x1="20" y1="130" x2="420" y2="130" stroke="#888" stroke-dasharray="4 3"/>'+ch(24,144,'mức thường ngày',{c:'#555'})+duongc
 +ch(26,44,'đau nhiều',{c:'#555'})+ch(26,204,'đau ít',{c:'#555'})
 +'<rect x="285" y="60" width="10" height="10" fill="'+DOD+'"/>'+ch(304,67,'!lúc đi gặp thầy')
 +ch(220,230,'Đi chữa ở đỉnh thì những ngày sau thường sẽ đỡ hơn,|dù người ta làm phép gì hoặc không làm gì.',{a:'middle'}));
H.bon=svg('r2d',262,'Bảng bốn ô: có mơ hay không, có chuyện hay không',
 ch(220,18,'Muốn biết mơ có báo trước không, phải đủ bốn ô',{a:'middle',b:1,s:12})
 +bang(20,32,[130,135,135],['Đêm trước','Hôm sau có|chuyện xấu','Hôm sau|bình thường'],[
  Object.assign(['Có mơ thấy|rụng răng','6|(ô ai cũng nhớ)','54|(ô bị quên)'],{mau:[XAM,DO,'#fff']}),
  Object.assign(['Không mơ thấy|rụng răng','14|(ô không ai đếm)','126|(ô không ai đếm)'],{mau:[XAM,'#fff','#fff']})],{hh:36,rh:46})
 +hop(20,176,200,30,VANG,'Có mơ: 6 trên 60 = 10%')+hop(228,176,192,30,VANG,'Không mơ: 14 trên 140 = 10%')
 +ch(220,226,'Sáu lần “linh” có thật. Nhưng hai tỉ lệ bằng nhau,|nên giấc mơ không cho biết thêm điều gì.',{a:'middle'})
 +chuthich(256,'Số liệu tự đặt để minh hoạ'));
H.songsot=svg('r2e',250,'1024 người đoán bừa, còn lại một “nhà tiên tri”',
 (function(){var r=ch(220,18,'1.024 người đoán bừa kết quả mười trận liền',{a:'middle',b:1,s:12}),v=[1024,512,256,128,64,32,16,8,4,2,1];for(var i=0;i<11;i++){var w=Math.max(4,300*v[i]/1024),y=30+i*16;r+='<rect x="90" y="'+y+'" width="'+w.toFixed(1)+'" height="12" rx="3" fill="'+(i===10?DOD:'#9cc3e6')+'"/>'+ch(84,y+10,i?'đúng '+i+' trận':'lúc đầu',{a:'end'})+ch(96+w,y+10,String(v[i]).replace('1024','1.024'),{b:i===10})}return r})()
 +ch(220,222,'Người cuối cùng đúng cả mười trận mà không biết gì hết.|Báo chỉ phỏng vấn người ấy, không ai hỏi 1.023 người kia.',{a:'middle'}));
H.dut=svg('r2f',300,'Chỗ đứt trong lập luận “trúng nên linh”',
 hop(20,10,400,34,XANH,'P1. Tôi mơ thấy bà, sáng sau nghe tin bà mất. (đúng)')
 +hop(20,54,400,34,XANH,'P2. Hai việc này khớp nhau đến lạnh người. (đúng)')
 +mt(220,88,220,112,'r2f',{do:1,dash:1})+ch(232,105,'!thiếu một câu ở đây')
 +hop(20,114,400,46,DO,'P3 ngầm. Nếu chỉ do tình cờ thì chuyện như vậy|gần như không thể xảy ra với bất kỳ ai. (chưa kiểm)',{dash:1,v:DOD})
 +mt(220,160,220,184,'r2f')
 +hop(20,186,400,34,VANG,'C. Vậy giấc mơ đã báo trước.',{b:1})
 +ch(220,244,'P3 trả lời bằng phép đếm: bao nhiêu người, bao nhiêu đêm,|bao nhiêu kiểu khớp được tính là “trúng”?|Đếm xong thì P3 thường sai, nên C mất chỗ đứng.',{a:'middle'}));
/* ===== tld5 ===== */
function chuong(x0,y0,w,hh,z1){var p=[],q=[],i;for(i=-35;i<=35;i++){var z=i/10,x=x0+w*(z+3.5)/7,y=y0-hh*Math.exp(-z*z/2);p.push(x.toFixed(1)+','+y.toFixed(1));if(z>=z1-0.001)q.push(x.toFixed(1)+','+y.toFixed(1))}
 var xb=(x0+w*(Math.ceil(z1*10)/10+3.5)/7).toFixed(1);return '<polygon points="'+xb+','+y0+' '+q.join(' ')+' '+(x0+w)+','+y0+'" fill="'+DOD+'" opacity="0.55"/><polyline points="'+p.join(' ')+'" fill="none" stroke="'+VIEN+'" stroke-width="1.8"/><line x1="'+x0+'" y1="'+y0+'" x2="'+(x0+w)+'" y2="'+y0+'" stroke="'+VIEN+'"/>'}
H.p=svg('r2g',248,'Trị số p là phần đuôi',
 ch(220,18,'Tung đồng xu cân 100 lần: hay ra bao nhiêu mặt ngửa?',{a:'middle',b:1,s:12})
 +chuong(40,170,360,125,1.9)
 +ch(220,186,'50',{a:'middle',b:1})+ch(117,186,'40',{a:'middle'})+ch(323,186,'60',{a:'middle'})
 +ch(330,88,'Phần tô đỏ: từ 60|trở lên, chỉ 2,8%',{c:DOD,b:1})+mt(352,108,335,160,'r2g',{do:1})
 +ch(220,212,'Trị số p = diện tích phần đuôi: “nếu chỉ có tình cờ thì kết quả|lạ cỡ này trở lên hay gặp tới đâu”. Nó không nói|“khả năng đồng xu bị gian lận là bao nhiêu”.',{a:'middle'}));
H.kho=svg('r2h',286,'Ngăn kéo: nghiên cứu nào được ra báo',
 ch(220,18,'1.000 phép thử về một thứ không hề có thật',{a:'middle',b:1,s:12})
 +hop(120,30,200,34,XANH,'1.000 nhóm làm nghiêm túc')
 +mt(170,64,100,90,'r2h')+mt(270,64,340,90,'r2h')
 +hop(10,92,190,50,XAM,'khoảng 950 nhóm:|“không thấy gì”')+hop(240,92,190,50,VANG,'khoảng 50 nhóm:|“có ý nghĩa thống kê!”')
 +mt(105,142,105,166,'r2h')+mt(335,142,335,166,'r2h')
 +hop(10,168,190,44,'#fff','cất ngăn kéo, không ai biết',{dash:1})+hop(240,168,190,44,DO,'được in, được lên báo',{v:DOD})
 +ch(220,238,'Người đọc chỉ thấy cột bên phải nên tưởng: năm mươi nghiên cứu|đều nói có. Không ai gian dối cả, mà bức tranh vẫn sai.',{a:'middle'}));
H.dagiac=svg('r2k',226,'Thử nhiều lần thì thế nào cũng trúng',
 ch(220,18,'Không có gì thật, mà vẫn “tìm ra” ít nhất một lần',{a:'middle',b:1,s:12})
 +(function(){var r='',v=[[1,5],[5,22.6],[8,33.7],[20,64.2]];for(var i=0;i<4;i++){var y=38+i*34;r+=ch(124,y+15,'thử '+v[i][0]+' cách',{a:'end'})+'<rect x="132" y="'+y+'" width="260" height="22" fill="'+XAM+'"/><rect x="132" y="'+y+'" width="'+(2.6*v[i][1])+'" height="22" fill="'+(i===3?DOD:'#e39a94')+'"/>'+ch(398,y+15,Math.round(v[i][1])+'%')}return r})()
 +ch(220,192,'Vì vậy câu cần hỏi không phải “p bằng bao nhiêu”|mà là “họ đã thử bao nhiêu cách trước khi ra số p này”.',{a:'middle'}));
H.khoang=svg('r2l',252,'Hai nghiên cứu cùng một phép thử, đặt cạnh nhau',
 (function(){function X(v){return 40+(v-48)*(360/8)}var r=ch(220,18,'Tỉ lệ đoán đúng, kèm khoảng tin cậy 95%',{a:'middle',b:1,s:12});
 for(var v=48;v<=56;v++){r+='<line x1="'+X(v)+'" y1="36" x2="'+X(v)+'" y2="160" stroke="'+(v===50?DOD:'#ddd')+'" stroke-width="'+(v===50?2:1)+'"/>'+ch(X(v),176,v+'%',{a:'middle',c:v===50?DOD:'#444',b:v===50})}
 r+='<line x1="'+X(50.65)+'" y1="72" x2="'+X(55.55)+'" y2="72" stroke="'+XD+'" stroke-width="3"/><rect x="'+(X(53.1)-5)+'" y="67" width="10" height="10" fill="'+XD+'"/>'+ch(X(53.1),58,'Năm 2011: 100 người, 53,1%',{a:'middle',b:1})
 +'<line x1="'+X(49.39)+'" y1="130" x2="'+X(50.39)+'" y2="130" stroke="'+LD+'" stroke-width="3"/><rect x="'+(X(49.89)-5)+'" y="125" width="10" height="10" fill="'+LD+'"/>'+ch(X(50.6),134,'Năm 2023: 37.836 lượt, 49,89%',{b:1});return r})()
 +ch(220,202,'Vạch đỏ là mức đoán bừa. Đoạn càng ngắn thì càng chắc.|Đoạn dưới ngắn hơn nhiều, ôm đúng vạch đỏ|và không chạm tới con số 53,1% của lần đầu.',{a:'middle'}));
H.dong=svg('r2m',330,'Mười hai năm của một phát hiện',
 '<line x1="70" y1="30" x2="70" y2="285" stroke="'+VIEN+'" stroke-width="2"/>'
 +[[40,'2011','Bem công bố chín thí nghiệm, tám cái “có ý nghĩa”|trên một tạp chí tâm lý hàng đầu',VANG],[105,'2012','Ba nhóm ở Anh lặp lại một thí nghiệm: không thấy|Galak và đồng nghiệp: bảy lần, 3.289 người, không thấy',XANH],[170,'2015','Bem gộp 90 thí nghiệm: có hiệu ứng nhỏ, 0,09|Người khác hỏi: có bao nhiêu cái nằm trong ngăn kéo?',VANG],[235,'2023','Mười phòng thí nghiệm, đăng ký trước, máy ghi mọi lượt:|49,89%, bằng đoán bừa',LUC]].map(function(a){return '<rect x="62" y="'+(a[0]+15)+'" width="16" height="16" rx="8" fill="'+DOD+'"/>'+ch(54,a[0]+27,a[1],{a:'end',b:1})+hop(92,a[0],340,48,a[3],a[2])}).join('')
 +ch(220,314,'Thí nghiệm càng chặt, hiệu ứng càng nhỏ, rồi về không.',{a:'middle',b:1}));
H.muoi=svg('r2n',392,'Mười câu hỏi khi đọc một nghiên cứu',
 [['A. Có đáng đọc tiếp?',XANH,['1. Bài gốc ở đâu, tạp chí nào?','2. Họ hỏi đúng một câu gì?']],['B. Làm có chặt không?',VANG,['3. So với cái gì, chia nhóm ra sao?','4. Ai biết đáp án lúc đo?','5. Bao nhiêu người, bao nhiêu lượt?']],['C. Con số nói gì?',LUC,['6. Lớn bao nhiêu, khoảng tin cậy?','7. Thử mấy cách, có đăng ký trước?']],['D. Đứng một mình hay cả bầy?',TIM,['8. Ai khác đã làm lại?','9. Phân tích tổng hợp gộp cái gì?','10. Còn cách giải thích nào khác?']]].reduce(function(s,g){var h=g[2].length*26+8;s.r+=hop(10,s.y,140,h,g[1],g[0].replace(' tiếp?',' tiếp?').replace(' không?','|không?').replace('một mình ','một mình|').replace(' đọc tiếp','|đọc tiếp').replace(' nói gì','|nói gì'),{b:1});g[2].forEach(function(t,i){s.r+=ch(162,s.y+20+i*26,t,{s:12})});s.y+=h+12;return s},{r:'',y:28}).r+ch(220,16,'Mười câu, bốn nhóm, hỏi theo thứ tự',{a:'middle',b:1,s:12})
 +ch(220,382,'Hỏng ở nhóm A thì dừng, khỏi đọc tiếp.',{a:'middle',i:1,c:'#555'}));
window.HINH_RANHGIOI2=H;
})();
