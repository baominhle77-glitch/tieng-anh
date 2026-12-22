/* Hình SVG cho bài hm13 (tám màu, chaosphere) và hm14 (sigil nâng cao), 23/12/2026. Hàm vẽ chép từ hinh-hm-e.js. */
(function(){
var VIEN='#33475b',XANH='#e3effa',VANG='#fff4d6',DO='#fde3e1',LUC='#e4f4e4',TIM='#efe4f7',XAM='#f2f2f2',DOD='#b3261e',XD='#2f6fb0',LD='#2e7d32';
function svg(id,h,tieude,n){return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 '+h+'" width="100%" font-family="sans-serif" style="max-width:640px;display:block;margin:8px auto;background:#fff;border:1px solid #ddd;border-radius:10px"><title>'+tieude+'</title><defs><marker id="'+id+'" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><polygon points="0,0 10,5 0,10" fill="'+VIEN+'"/></marker><marker id="'+id+'d" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><polygon points="0,0 10,5 0,10" fill="'+DOD+'"/></marker></defs>'+n+'</svg>'}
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

var M8={trang:['Tím hoặc bạc','#d9c6ee'],den:['Đen','#444'],cam:['Cam','#ffd3a3'],duong:['Xanh dương','#c4dcf7'],la:['Xanh lá','#c9ebc9'],do_:['Đỏ','#f7bdb8'],vang:['Vàng','#fff0a8'],oct:['Octarine','#e8f7c8']};
function goc(cx,cy,r,d){return [Math.round((cx+r*Math.cos(d*Math.PI/180))*10)/10,Math.round((cy-r*Math.sin(d*Math.PI/180))*10)/10]}
function hm13map(){var id='hmf1',n=ch(220,22,'Tám tia, bốn trục, hai đầu đối nhau',{s:12.5,a:'middle',b:1});
var T=[[90,'Phép thuần tuý (octarine)|Thiên Vương: tìm hiểu, nghiên cứu','#e8f7c8'],[45,'Tình thương (xanh lá)|Kim: gắn bó, đồng cảm','#c9ebc9'],[0,'Ham muốn (xanh dương)|Mộc: của cải, vị thế','#c4dcf7'],[-45,'Cái chết (đen)|Thổ: nhớ mình hữu hạn','#555'],[-90,'Cái tôi (vàng)|Mặt Trời: tự tin, thuyết phục','#fff0a8'],[-135,'Chiến đấu (đỏ)|Hoả: sức, ganh đua','#f7bdb8'],[180,'Nỗi sợ (cam)|Thuỷ: nghĩ nhanh, khéo','#ffd3a3'],[135,'Tính dục (tím, bạc)|Mặt Trăng: hấp dẫn, cảm hứng','#d9c6ee']];
var P={90:[122,40,196,36],45:[288,92,146,36],0:[300,172,134,36],'-45':[288,252,146,36],'-90':[122,306,196,36],'-135':[6,252,146,36],180:[6,172,134,36],135:[6,92,146,36]};
for(var i=0;i<8;i++){var a=T[i][0],p=goc(220,190,74,a),q=goc(220,190,20,a);n+=mt(q[0],q[1],p[0],p[1],id);var b=P[a];n+=hop(b[0],b[1],b[2],b[3],T[i][2],T[i][1],{s:9,c:a===-45?'#fff':'#222'})}
n+='<circle cx="220" cy="190" r="19" fill="#fff" stroke="'+VIEN+'" stroke-width="1.4"/>'+ch(220,194,'Kia',{s:11,a:'middle',b:1});
n+=chuthich(362,'Nội dung theo Carroll 2014 và 2023; hướng đặt từng tia do web chọn để cặp đối nằm đối diện');
return svg(id,374,'Sơ đồ tám tia của ngôi sao hỗn mang với màu, hành tinh và động lực',n)}
function hm13bang(){var id='hmf2',n=ch(220,22,'Bảng màu của Carroll khớp thang nào trong bảng 777 năm 1909?',{s:12,a:'middle',b:1});
var K='#c9ebc9',X='#fde3e1';function r(a){a.mau=['#fff','#fff',K,X];return a}
n+=bang(10,36,[88,104,120,108],['Hành tinh','Carroll 2014','777, thang Nữ hoàng','777, thang Vua'],[r(['Thổ','đen','đen','đỏ thẫm']),r(['Mộc','xanh dương','xanh dương','tím đậm']),r(['Hoả','đỏ','đỏ tươi','cam']),r(['Mặt Trời','vàng','vàng (kim)','hồng nhạt']),r(['Kim','xanh lá','lục bảo','hổ phách']),r(['Thuỷ','cam','cam','tím']),r(['Mặt Trăng','tím hoặc bạc','tím (số 9)|bạc (số 13)','chàm (số 9)'])],{hh:28,rh:30});
n+=hop(10,284,420,44,VANG,'Khớp 7/7 với thang Nữ hoàng, 0/7 với thang Vua.|Phần mới của Carroll: octarine gắn với Thiên Vương.',{s:11,b:1});
n+=chuthich(346,'Nguồn: Carroll 2014 (trang chính thức); Crowley 777, cột VI–VII, XV, XVI');
return svg(id,358,'Bảng so màu của Carroll với hai thang màu trong 777',n)}
function hm13cau(){var id='hmf3',n=ch(220,22,'Làm một chaosphere bằng giấy và tăm',{s:12.5,a:'middle',b:1});
var cx=110,cy=128;function tia(x,y,c,w){var k=18/Math.sqrt(x*x+y*y);return '<line x1="'+Math.round(cx+x*k)+'" y1="'+Math.round(cy+y*k)+'" x2="'+(cx+x)+'" y2="'+(cy+y)+'" stroke="'+c+'" stroke-width="'+w+'"/><circle cx="'+(cx+x)+'" cy="'+(cy+y)+'" r="5" fill="'+c+'"/>'}
n+=tia(-46,-62,'#8a5cc0',2)+tia(28,-66,'#6aa84f',2)+tia(-28,60,'#d99a00',2)+tia(48,54,'#777',2);
n+='<circle cx="'+cx+'" cy="'+cy+'" r="27" fill="#eef3f8" stroke="'+VIEN+'" stroke-width="1.5"/>';
n+=tia(-78,-24,'#e69138',3)+tia(76,-32,'#3d85c6',3)+tia(-74,40,'#cc0000',3)+tia(80,22,'#222',3);
n+=ch(110,218,'Tám que cắm về tám góc|của một khối lập phương tưởng tượng',{s:9.5,a:'middle',lh:13});
var b=[['Viên giấy','vo chặt cỡ quả bóng bàn, quấn băng dính'],['Tám tăm tre','bẻ đầu nhọn, tô mỗi que một màu'],['Bốn que nửa trên','cách đều một phần tư vòng, chếch lên'],['Bốn que nửa dưới','thẳng hàng với que trên, chếch xuống'],['Một nhãn giấy','gắn vào que màu của tuần này']];
for(var i=0;i<b.length;i++){var y=40+i*40;n+=hop(218,y,214,34,i===4?LUC:'#fff',b[i][0]+'|'+b[i][1],{s:9});n+=so(218,y+3,i+1,XD)}
n+=chuthich(258,'Hình dạng ba chiều theo Carroll 2023; cách làm bằng giấy do web soạn');
return svg(id,270,'Quả cầu giấy với tám que màu và năm bước làm',n)}
function hm13tuan(){var id='hmf4',n=ch(220,22,'Một tuần, một màu, một dấu nhắc',{s:12.5,a:'middle',b:1});
var b=[['Chấm tám màu','0–5: mảng nào đang bị bỏ quên?',XANH],['Chọn đúng một','ví dụ: xanh dương (tiền)',VANG],['Viết hành vi','“ăn tối xong ghi chi tiêu 3 phút”',VANG],['Đặt dấu nhắc','kẹp giấy xanh dương ở chỗ ăn cơm',LUC],['Đánh dấu mỗi tối','có làm: chấm đậm; không: để trống',LUC]];
for(var i=0;i<5;i++){var y=36+i*44;n+=hop(14,y,128,34,b[i][2],b[i][0],{s:10,b:1})+ch(152,y+21,b[i][1],{s:10});if(i<4)n+=mt(78,y+34,78,y+43,id)}
n+=ch(362,52,'Tuần mẫu',{s:10,a:'middle',b:1});var d=['T2','T3','T4','T5','T6','T7','CN'],k=[1,1,0,1,1,0,1];for(i=0;i<7;i++){var yy=70+i*26;n+=ch(346,yy+4,d[i],{s:10,a:'end'})+'<circle cx="372" cy="'+yy+'" r="8" fill="'+(k[i]?'#3d85c6':'#fff')+'" stroke="#3d85c6" stroke-width="1.5"/>'}
n+=ch(362,262,'5/7',{s:12,a:'middle',b:1});
n+=chuthich(282,'Dấu nhắc khác thường giúp nhớ việc: Rogers và Milkman 2016. Tuần mẫu là số liệu minh hoạ');
return svg(id,294,'Quy trình năm bước dùng một màu làm dấu nhắc trong tuần',n)}
/* ===== hm14 ===== */
function hm14vong(){var id='hmf5',n=ch(220,22,'Vẽ sigil bằng vòng chín số',{s:12.5,a:'middle',b:1}),cx=120,cy=150,R=78,i,P={};
n+='<circle cx="'+cx+'" cy="'+cy+'" r="'+R+'" fill="none" stroke="#bbb" stroke-width="1"/>';
for(i=1;i<=9;i++){P[i]=goc(cx,cy,R,90-(i-1)*40);var q=goc(cx,cy,R+14,90-(i-1)*40);n+='<circle cx="'+P[i][0]+'" cy="'+P[i][1]+'" r="3" fill="'+VIEN+'"/>'+ch(q[0],q[1]+4,String(i),{s:10,a:'middle',b:1})}
var d=[2,6,9,4,5,4,5,7,1,7],s=d.map(function(x){return P[x].join(',')}).join(' ');n+='<polyline points="'+s+'" fill="none" stroke="'+XD+'" stroke-width="2.4" stroke-linejoin="round"/><circle cx="'+P[2][0]+'" cy="'+P[2][1]+'" r="6" fill="none" stroke="'+LD+'" stroke-width="2"/><rect x="'+(P[7][0]-6)+'" y="'+(P[7][1]-6)+'" width="12" height="12" fill="none" stroke="'+DOD+'" stroke-width="2"/>';
n+=ch(120,262,'Vòng xanh: điểm đầu (2). Ô đỏ: điểm cuối (7)',{s:9,a:'middle'});
n+=hop(238,38,194,40,VANG,'Câu ý định (bỏ dấu)|TOI VIET MOI NGAY',{s:10.5,b:1})+mt(335,78,335,88,id);
n+=hop(238,90,194,40,'#fff','Giữ mỗi chữ một lần|T O I V E M N G A Y',{s:10.5})+mt(335,130,335,140,id);
n+=hop(238,142,194,40,'#fff','Đổi chữ ra số theo bảng 1–9|2 6 9 4 5 4 5 7 1 7',{s:10.5})+mt(335,182,335,192,id);
n+=hop(238,194,194,40,LUC,'Nối các số theo thứ tự,|rồi bỏ vòng tròn đi',{s:10.5,b:1});
n+=ch(335,252,'Bảng: A J S =1, B K T =2, C L U =3,|D M V =4, E N W =5, F O X =6,|G P Y =7, H Q Z =8, I R =9',{s:9,a:'middle',lh:12});
n+=chuthich(300,'Cách vòng số do web soạn; bước ghép chữ thành hình theo ý Spare 1913');
return svg(id,312,'Cách vẽ sigil bằng cách đổi chữ thành số và nối trên vòng chín điểm',n)}
function hm14mantra(){var id='hmf6',n=ch(220,22,'Từ câu ý định tới một tiếng vô nghĩa',{s:12.5,a:'middle',b:1});
var b=[['TOI VIET MOI NGAY','câu có nghĩa',VANG],['T O I V E M N G A Y','mỗi chữ một lần','#fff'],['to · vi · me · nga · y','xếp thành tiếng đọc được',XANH]];
for(var i=0;i<3;i++){var x=10+i*143;n+=hop(x,36,134,42,b[i][2],b[i][0]+'|'+b[i][1],{s:9.6});if(i<2)n+=mt(x+134,57,x+143,57,id)}
n+=mt(50,220,50,96,id)+mt(50,220,424,220,id)+ch(56,104,'mức thấy “có nghĩa”',{s:9.5})+ch(420,234,'số lần lặp',{s:9.5,a:'end'});
n+='<path d="M52 122 C120 128 160 178 230 194 S360 208 410 210" fill="none" stroke="'+XD+'" stroke-width="2.4"/>';
n+=ch(120,130,'đầu: còn nhớ câu gốc',{s:9.5})+ch(258,186,'sau: chỉ còn âm thanh',{s:9.5});
n+=hop(10,246,420,40,LUC,'Đọc thầm hoặc thì thào 2 phút, thở bình thường. Dừng ngay nếu chóng mặt.',{s:10,b:1});
n+=chuthich(304,'Đường cong chỉ minh hoạ hướng thay đổi, không phải số đo; ý theo Tian và Huber 2010');
return svg(id,316,'Ba bước làm sigil âm thanh và hình minh hoạ nghĩa mờ dần khi lặp',n)}
function hm14dan(){var id='hmf7',n=ch(220,22,'Cả đàn sigil: sáu tấm thẻ và một phong bì niêm',{s:12.5,a:'middle',b:1});
var V=['M10 40 L40 10 L40 40 L10 14','M8 26 C20 2 34 50 44 24','M10 10 H42 L10 42 H42','M26 8 V44 M10 18 L42 34','M12 40 C12 6 42 6 42 40 M12 26 H42','M10 12 L26 44 L42 12 M16 28 H36'];
for(var i=0;i<6;i++){var x=14+(i%3)*70,y=40+Math.floor(i/3)*76;n+='<rect x="'+x+'" y="'+y+'" width="60" height="62" rx="5" fill="#fff" stroke="'+VIEN+'"/><path transform="translate('+(x+4)+','+(y+2)+')" d="'+V[i]+'" fill="none" stroke="'+XD+'" stroke-width="2.4"/>'+ch(x+30,y+58,'thẻ '+(i+1),{s:8.5,a:'middle',c:'#555'})}
n+=hop(238,40,194,138,XAM,'',{})+'<path d="M238 40 L335 104 L432 40" fill="none" stroke="'+VIEN+'" stroke-width="1.2"/>'+ch(335,126,'Thẻ nào là việc nào|ghi ở đây, dán kín',{s:10.5,a:'middle',b:1})+ch(335,164,'mở ngày: ___/___',{s:10,a:'middle',c:DOD});
n+=hop(14,200,204,46,VANG,'Ngày thường: mỗi việc vẫn có|kế hoạch riêng trong lịch',{s:10})+hop(228,200,204,46,LUC,'Ngày mở: đối chiếu từng thẻ,|ghi được / không / chưa rõ',{s:10});
n+=chuthich(266,'Ý “ít nhất nửa tá sigil” và “sổ riêng cất kín” theo Carroll 2020; thẻ trong hình là hình mẫu');
return svg(id,278,'Sáu thẻ sigil và một phong bì niêm ghi nghĩa của từng thẻ',n)}
function hm14hyper(){var id='hmf8',n=ch(220,22,'Hypersigil bốn tuần: truyện đi trước, đời thật theo sau',{s:12.5,a:'middle',b:1});
var b=[['Tuần 1','Nhân vật giống mình,|hơn mình một nết'],['Tuần 2','Nhân vật gặp đúng|trở ngại của mình'],['Tuần 3','Nhân vật thử cách,|hỏng, thử lại'],['Tuần 4','Nhân vật làm được,|trả giá điều gì đó']],c=['chép 1 việc nhỏ ra lịch','làm việc ấy 2 lần','sửa cách theo chỗ hỏng','làm 3 lần, ghi kết quả'];
for(var i=0;i<4;i++){var x=8+i*108;n+=hop(x,38,100,22,XANH,b[i][0],{s:10,b:1})+hop(x,62,100,46,'#fff',b[i][1],{s:8.9})+mt(x+50,108,x+50,128,id)+hop(x,130,100,40,LUC,c[i].replace(/ (nhỏ|ấy|theo|ghi) /,' $1|'),{s:8.9});if(i<3)n+=mt(x+100,85,x+108,85,id)}
n+=ch(12,190,'Hàng trên: trong truyện. Hàng dưới: ngoài đời.',{s:9.5});
n+=hop(8,204,424,44,VANG,'Luật an toàn: nhân vật không ốm, không bị thương, không mất người thân;|không viết về người thật khác; cuối mỗi buổi viết “hết phần hôm nay”.',{s:9.6});
n+=chuthich(266,'Khái niệm: Morrison (phỏng vấn 2017); khung bốn tuần và luật an toàn do web soạn');
return svg(id,278,'Bốn tuần viết truyện và việc thật tương ứng mỗi tuần',n)}
window.HINH_HM_F={hm13map:hm13map(),hm13bang:hm13bang(),hm13cau:hm13cau(),hm13tuan:hm13tuan(),hm14vong:hm14vong(),hm14mantra:hm14mantra(),hm14dan:hm14dan(),hm14hyper:hm14hyper()};
})();
