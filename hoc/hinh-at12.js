(function(){
var VIEN='#33475b',XANH='#e3effa',VANG='#fff4d6',DO='#fde3e1',LUC='#e4f4e4',TIM='#efe4f7',XAM='#f2f2f2',DA='#f1c9a5',DAV='#9a6a48',AO='#9fb7d3',QUAN='#5f7896',NAU='#8b5a2b',DOD='#b3261e';
function svg(id,h,tieude,n){return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 '+h+'" width="100%" font-family="sans-serif" style="max-width:640px;display:block;margin:8px auto;background:#fff;border:1px solid #ddd;border-radius:10px"><title>'+tieude+'</title><defs><marker id="'+id+'" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="'+VIEN+'"/></marker><marker id="'+id+'d" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="'+DOD+'"/></marker></defs>'+n+'</svg>'}
/* chữ nhiều dòng: dòng cách bằng |, dòng bắt đầu bằng ! tô đỏ đậm */
function ch(x,y,t,o){o=o||{};var s=o.s||11,lh=o.lh||Math.round(s*1.3),p=t.split('|'),r='<text x="'+x+'" y="'+y+'" font-size="'+s+'" fill="'+(o.c||'#222')+'"'+(o.a?' text-anchor="'+o.a+'"':'')+(o.b?' font-weight="bold"':'')+(o.i?' font-style="italic"':'')+'>';
for(var i=0;i<p.length;i++){var d=p[i],dd='';if(d.charAt(0)==='!'){d=d.slice(1);dd=' fill="'+DOD+'" font-weight="bold"'}r+='<tspan x="'+x+'" dy="'+(i?lh:0)+'"'+dd+'>'+d+'</tspan>'}return r+'</text>'}
function hop(x,y,w,h,f,t,o){o=o||{};var r='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="6" fill="'+f+'" stroke="'+(o.v||VIEN)+'" stroke-width="1.2"'+(o.dash?' stroke-dasharray="4 3"':'')+'/>';
var n=t.split('|').length,s=o.s||11,lh=Math.round(s*1.3),ty=y+h/2-(n-1)*lh/2+s*0.36;return r+ch(o.a==='start'?x+8:x+w/2,ty,t,{s:s,a:o.a||'middle',b:o.b,c:o.c})}
function mt(x1,y1,x2,y2,id,o){o=o||{};return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+(o.do?DOD:VIEN)+'" stroke-width="1.4"'+(o.dash?' stroke-dasharray="5 4"':'')+' marker-end="url(#'+id+(o.do?'d':'')+')"/>'}
function ln(x1,y1,x2,y2,c,w,o){o=o||{};return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round"'+(o.dash?' stroke-dasharray="4 3"':'')+'/>'}
function chuthich(y,t){return ch(220,y,t,{s:10,a:'middle',c:'#555',i:1})}

/* 1. Sơ đồ luồng toàn bộ quy trình */
function luong(){var id='at12m1',n=ch(220,22,'Toàn bộ quy trình tự thôi miên, từ sàng lọc đến kết thúc',{s:13,a:'middle',b:1});
n+=hop(20,36,255,34,XANH,'Tự sàng lọc: bạn có thuộc nhóm|cần hỏi chuyên gia trước không?');
n+=mt(275,53,293,53,id)+ch(279,47,'Có',{s:10});
n+=hop(295,36,135,34,DO,'Hỏi chuyên gia trước,|chưa tự tập một mình');
n+=mt(147,70,147,84,id)+ch(154,81,'Không',{s:10});
n+=hop(20,86,255,34,VANG,'Nên học vài buổi có người hướng dẫn|(Eason, Thomson: khuyên, không bắt buộc)',{s:10.5});
n+=mt(147,120,147,134,id);
n+=ch(20,146,'12 bước của Cleveland Clinic:',{b:1});
var B=['1. Chỗ yên tĩnh; ngồi hoặc nằm','2. Gồng rồi thả cơ, từ ngón chân lên đầu','3. Chọn một mục tiêu rõ ràng','4. Nhìn một vật đơn giản trong tầm mắt','5. Thở chậm, sâu; mí mắt nặng dần','6. Mắt tự nhắm; chú ý vào hơi thở','7. Tạo nơi yên bình bằng các giác quan','8. Tưởng tượng cơ thể nặng như sắp ngủ','9. Hình dung mục tiêu thật chi tiết','10. Lặp câu ngắn: “Tôi đang ngủ yên”','11. Khoảng 5 phút: cử động ngón tay, chân','12. Từ từ trở về phòng (hoặc đếm ngược 10)'];
var M=[XANH,XANH,XANH,VANG,VANG,VANG,LUC,LUC,TIM,TIM,XAM,XAM];
for(var i=0;i<12;i++){var y=152+34*i;n+=hop(20,y,255,26,M[i],B[i],{a:'start'});if(i<11)n+=mt(147,y+26,147,y+34,id)}
var G=[[0,2,'Chuẩn bị'],[3,5,'Dẫn nhập'],[6,7,'Làm sâu'],[8,9,'Tự ám thị'],[10,11,'Kết thúc']];
for(var j=0;j<5;j++){var a=152+34*G[j][0],b=152+34*G[j][1]+26;n+='<path d="M281 '+a+' h5 v'+(b-a)+' h-5" fill="none" stroke="'+VIEN+'" stroke-width="1.2"/>'+ch(292,(a+b)/2+4,G[j][2],{s:11,b:1,c:QUAN})}
n+=ch(400,132,'Có thể dừng|ở mọi bước',{s:10,a:'middle',c:DOD,b:1});
n+=ln(400,152,400,560,DOD,1.6,{dash:1})+mt(400,560,400,606,id,{do:1});
n+=hop(20,562,350,36,LUC,'Thomson thêm: trước khi kết thúc, nhớ lại mình|đã làm thế nào, rồi hình dung lần tập sau',{dash:1,s:10.5});
n+=hop(20,608,410,56,DO,'Dừng lại nếu thấy: chóng mặt, đau đầu, buồn nôn, buồn ngủ|bất thường, lo âu, cảm xúc mạnh, hoặc chuyện cũ nổi lên.|Khi đó: trở về tỉnh táo như bước 11–12, rồi hỏi chuyên gia.',{v:DOD});
n+=chuthich(684,'Sơ đồ do web vẽ để tóm tắt các bước trong bài, không phải hình của nguồn.');
return svg(id,696,'Sơ đồ luồng tự thôi miên: sàng lọc, học có hướng dẫn, 12 bước của Cleveland Clinic chia năm giai đoạn, và nhánh dừng lại',n)}

/* 9. Bảng an toàn */
function dsach(x,y,items,o){o=o||{};var r='',yy=y;for(var i=0;i<items.length;i++){r+=ch(x,yy,items[i],{s:11,c:o.c});yy+=items[i].split('|').length*14+6}return r}
function anToan(){var id='at12m9',n=ch(220,22,'Khi nào cần hỏi chuyên gia, khi nào dừng lại',{s:13,a:'middle',b:1});
n+='<rect x="10" y="36" width="206" height="238" rx="6" fill="#fff" stroke="'+DOD+'" stroke-width="1.2"/><rect x="224" y="36" width="206" height="238" rx="6" fill="#fff" stroke="#b07d00" stroke-width="1.2"/>';
n+=hop(10,36,206,50,DO,'TRƯỚC khi tập: hỏi chuyên|gia trước nếu bạn có|(Cleveland, Mayo)',{b:1,v:DOD});
n+=hop(224,36,206,50,VANG,'TRONG hoặc SAU khi tập:|phản ứng có hại hiếm gặp|(Mayo, VA)',{b:1,v:'#b07d00'});
n+=dsach(18,106,['• Tâm thần phân liệt hoặc|  rối loạn phân ly','• Tiền sử co giật (động kinh)|  hoặc bệnh thần kinh khác','• Đau khổ cảm xúc cực độ','• Vừa trải qua sang chấn lớn','• Rối loạn căng thẳng sau|  sang chấn (PTSD)','• Bệnh tâm thần nặng (Mayo)']);
n+=dsach(232,106,['• Chóng mặt','• Đau đầu','• Buồn nôn','• Buồn ngủ bất thường','• Lo âu hoặc đau khổ','• Rối loạn giấc ngủ','• Cảm xúc mạnh khi nhớ lại|  chuyện căng thẳng cũ (Mayo)']);
n+=hop(10,284,420,58,XAM,'KHÔNG dùng tự thôi miên để: ra quyết định có thể gây hại|cho mình hay người khác (Cleveland); đào lại ký ức cũ, vì có thể|tạo ký ức giả (VA); thay cho điều trị y khoa, tâm lý (Cleveland).');
n+=chuthich(360,'Nguồn liệt kê các dấu hiệu. Việc “dừng rồi hỏi chuyên gia” là suy luận của web.');
return svg(id,372,'Bảng an toàn: nhóm cần hỏi chuyên gia trước khi tập, phản ứng có hại cần dừng, và những việc không dùng tự thôi miên để làm',n)}

/* 2. Tư thế ngồi và nằm */
function tuThe(){var id='at12m2',n=ch(220,22,'Hai tư thế mà nguồn cho phép',{s:13,a:'middle',b:1});
n+=ch(110,44,'Ngồi trên ghế',{s:12,a:'middle',b:1})+ch(328,44,'Nằm ngửa',{s:12,a:'middle',b:1});
n+=ln(20,216,205,216,'#999',2)+ln(225,196,430,196,'#999',2);
/* ghế */
n+=ln(76,100,76,214,NAU,6)+'<rect x="74" y="148" width="86" height="8" rx="3" fill="'+NAU+'"/>'+ln(154,156,154,214,NAU,5);
/* người ngồi */
n+=ln(97,90,96,146,AO,18)+ln(98,150,150,150,QUAN,14)+ln(150,152,152,204,QUAN,12)+ln(152,208,174,209,'#444',8);
n+='<circle cx="98" cy="72" r="15" fill="'+DA+'" stroke="'+DAV+'" stroke-width="1.5"/>';
n+=ln(99,98,112,128,DA,8)+ln(112,128,140,142,DA,7);
/* đệm và người nằm */
n+='<rect x="232" y="182" width="196" height="12" rx="5" fill="#c9d6e8" stroke="'+QUAN+'" stroke-width="1"/>';
n+=ln(270,170,338,170,AO,18)+ln(338,171,408,173,QUAN,13)+ln(410,173,412,158,'#444',7);
n+='<circle cx="253" cy="166" r="14" fill="'+DA+'" stroke="'+DAV+'" stroke-width="1.5"/>';
n+=ln(278,178,330,179,DA,7);
n+=ch(220,238,'Cleveland: “Bạn có thể ngồi hoặc nằm, tư thế nào thoải mái cũng được.”|Tài liệu Đại học Wisconsin mô tả người tập ngồi trên ghế.',{s:10.5,a:'middle'});
n+=chuthich(272,'Vị trí tay, chân trong hình chỉ là minh hoạ: nguồn không quy định.');
return svg(id,284,'Hai tư thế tự thôi miên: ngồi trên ghế và nằm ngửa trên đệm',n)}

/* 3. Mắt nhìn điểm cố định: ba khung */
var demMat=0;
function mat(cx,cy,L){demMat++;var a='M'+(cx-35)+','+cy+' Q'+cx+','+(cy-22)+' '+(cx+35)+','+cy+' Q'+cx+','+(cy+22)+' '+(cx-35)+','+cy+' Z',cid='at12cm'+demMat;
var r='<clipPath id="'+cid+'"><path d="'+a+'"/></clipPath><path d="M'+(cx-38)+','+(cy-20)+' Q'+cx+','+(cy-40)+' '+(cx+38)+','+(cy-20)+'" fill="none" stroke="'+DAV+'" stroke-width="4" stroke-linecap="round"/>';
r+='<path d="'+a+'" fill="#fff" stroke="'+VIEN+'" stroke-width="1.5"/><g clip-path="url(#'+cid+')"><circle cx="'+(cx+6)+'" cy="'+(cy-3)+'" r="10" fill="#5a7fa8"/><circle cx="'+(cx+6)+'" cy="'+(cy-3)+'" r="4.5" fill="#111"/><circle cx="'+(cx+9)+'" cy="'+(cy-6)+'" r="1.8" fill="#fff"/>';
r+='<path d="M'+(cx-36)+','+(cy-30)+' L'+(cx+36)+','+(cy-30)+' L'+(cx+35)+','+cy+' Q'+cx+','+L+' '+(cx-35)+','+cy+' Z" fill="'+DA+'" stroke="'+DAV+'" stroke-width="1.5"/></g>';
r+='<path d="'+a+'" fill="none" stroke="'+VIEN+'" stroke-width="1.5"/>';
if(L>=cy+22){for(var k=-2;k<=2;k++){var xx=cx+k*12;r+=ln(xx,cy+10.5-Math.abs(k)*1.5,xx+k*2,cy+17-Math.abs(k)*1.5,VIEN,1.5)}}
return r}
function matNhin(){var id='at12m3',n=ch(220,22,'Nhìn một điểm, mí mắt nặng dần rồi tự nhắm',{s:13,a:'middle',b:1});
var X=[8,152,296],L=[100,128,150],T=['1. Mắt mở, nhìn một vật|đơn giản trong tầm mắt','2. Thở chậm, sâu; mỗi lần|thở ra, mí mắt nặng hơn','3. Nặng quá không mở nổi:|mắt tự nhắm, chú ý hơi thở'];
for(var i=0;i<3;i++){var x=X[i],cx=x+62;n+='<rect x="'+x+'" y="34" width="136" height="146" rx="8" fill="'+(i===2?'#eef1f5':'#f7f9fc')+'" stroke="#bbb"/>';
n+='<circle cx="'+(x+112)+'" cy="58" r="6" fill="'+DOD+'"'+(i===2?' opacity="0.3"':'')+'/>';if(i===0)n+=ch(x+104,80,'điểm nhìn',{s:10,a:'middle',c:DOD});
if(i<2)n+=ln(cx+10,108,x+106,62,DOD,1.2,{dash:1});
n+=mat(cx,122,L[i]);n+=ch(x+68,198,T[i],{s:10.5,a:'middle'});if(i<2)n+=mt(x+137,107,x+151,107,id)}
n+=chuthich(240,'Nguồn không quy định điểm nhìn cao hay thấp, xa hay gần, hay phải nhìn bao lâu.');
return svg(id,252,'Ba khung: mắt mở nhìn một điểm, mí mắt nặng dần sau mỗi lần thở ra, rồi mắt tự nhắm',n)}

/* 4. Căng và thả cơ */
function nguoiTruoc(cx,t){var r=ln(cx-27,t+46,cx-42,t+124,DA,11)+ln(cx+27,t+46,cx+42,t+124,DA,11)+ln(cx-12,t+120,cx-15,t+228,QUAN,15)+ln(cx+12,t+120,cx+15,t+228,QUAN,15);
r+='<ellipse cx="'+(cx-18)+'" cy="'+(t+234)+'" rx="10" ry="5" fill="#444"/><ellipse cx="'+(cx+18)+'" cy="'+(t+234)+'" rx="10" ry="5" fill="#444"/>';
r+='<rect x="'+(cx-28)+'" y="'+(t+38)+'" width="56" height="86" rx="14" fill="'+AO+'" stroke="'+QUAN+'" stroke-width="1.2"/>'+ln(cx,t+30,cx,t+40,DA,9);
r+='<circle cx="'+cx+'" cy="'+(t+18)+'" r="16" fill="'+DA+'" stroke="'+DAV+'" stroke-width="1.5"/>';return r}
function co(){var id='at12m4',t=72,n=ch(220,22,'Hai cách thả lỏng cơ thể trong các nguồn',{s:13,a:'middle',b:1});
n+=ch(108,42,'Cleveland: gồng rồi thả, đi lên',{s:11,a:'middle',b:1})+ch(330,42,'Đại học Wisconsin: chỉ thả lỏng,|đi xuống theo cầu thang 10 → 1',{s:11,a:'middle',b:1});
n+=ln(220,34,220,t+280,'#ccc',1);
n+=nguoiTruoc(80,t);
n+='<line x1="150" y1="'+(t+236)+'" x2="150" y2="'+(t+4)+'" stroke="'+DOD+'" stroke-width="4" marker-end="url(#'+id+'d)"/>';
n+=ch(158,t+6,'Kết thúc:|đỉnh đầu',{s:10.5,b:1})+ch(158,t+110,'Gồng, rồi|thả, lần|lượt từng|nhóm cơ',{s:10.5})+ch(158,t+222,'Bắt đầu:|ngón chân',{s:10.5,b:1});
n+=nguoiTruoc(272,t);
var P=[[278,t+24],[280,t+12],[295,t+42],[308,t+84],[284,t+58],[280,t+92],[282,t+116],[286,t+172],[290,t+234]],Lb=['mặt, hàm','thái dương, mắt','cổ, vai','cánh tay','ngực','bụng','hông, chậu','chân','ngón chân'];
for(var i=0;i<9;i++){var ly=t+8+i*27;n+=ln(P[i][0],P[i][1],336,ly,'#777',1)+'<circle cx="'+P[i][0]+'" cy="'+P[i][1]+'" r="2.6" fill="'+DOD+'"/><circle cx="344" cy="'+ly+'" r="8" fill="'+LUC+'" stroke="'+VIEN+'"/>'+ch(344,ly+4,String(i+1),{s:10,a:'middle',b:1})+ch(356,ly+4,Lb[i],{s:10.5})}
n+=ch(108,t+262,'!Nguồn không liệt kê từng nhóm cơ|!và không quy định số giây gồng.',{s:10.5,a:'middle'});
n+=ch(330,t+262,'Mỗi bậc thả lỏng một vùng, theo|thứ tự tài liệu nêu (9 vùng, 10 bậc).',{s:10.5,a:'middle'});
n+=chuthich(t+300,'Hai hình minh hoạ hai cách khác nhau của hai nguồn; chọn một trong hai cách.');
return svg(id,t+312,'Căng rồi thả cơ từ ngón chân lên đỉnh đầu theo Cleveland Clinic, và thả lỏng chín vùng cơ thể từ mặt xuống ngón chân theo tài liệu Đại học Wisconsin',n)}

/* 5. Hơi thở */
function tho(){var id='at12m5',n=ch(220,22,'Nhịp thở trong bước dẫn nhập',{s:13,a:'middle',b:1});
n+=ln(30,136,420,136,'#999',1.2)+ch(420,150,'thời gian →',{s:10,a:'end',c:'#555'})+ch(30,46,'lượng hơi trong phổi',{s:10,c:'#555'});n+=ln(166,43,184,43,'#2b6cb0',3)+ch(190,47,'hít vào chậm, sâu',{s:10.5,c:'#2b6cb0',b:1})+ln(166,59,184,59,'#d97706',3)+ch(190,63,'thở ra: tưởng tượng mí mắt nặng hơn',{s:10.5,c:'#b45309',b:1});
var x=30,w=65,up='',dn='';for(var i=0;i<3;i++){up+='<path d="M'+x+',130 C'+(x+32)+',130 '+(x+33)+',76 '+(x+w)+',76" fill="none" stroke="#2b6cb0" stroke-width="3"/>';dn+='<path d="M'+(x+w)+',76 C'+(x+w+32)+',76 '+(x+w+33)+',130 '+(x+2*w)+',130" fill="none" stroke="#d97706" stroke-width="3"/>';x+=2*w}
n+=up+dn;
n+=hop(30,158,390,38,'#fff','!Số giây hít vào, thở ra, giữ hơi: nguồn không quy định.|Cleveland chỉ viết “thở chậm và sâu”. Hình không có thang giây.',{v:DOD,s:10.5});
n+=ch(30,220,'Tài liệu Đại học Wisconsin: “neo” bằng ngón tay',{s:11,b:1});
n+=hop(20,228,128,40,VANG,'Ấn đầu ngón cái vào|ngón trỏ (dấu “OK”)',{s:10.5})+mt(148,248,158,248,id)+hop(160,228,120,40,XANH,'Hít sâu, giữ hơi|trong khi đếm đến 5',{s:10.5})+mt(280,248,290,248,id)+hop(292,228,128,40,LUC,'Thở ra và|thả ngón tay',{s:10.5});
n+=chuthich(290,'“Đếm đến 5” là đếm theo nguồn, không phải 5 giây.');
return svg(id,302,'Sơ đồ hơi thở dạng sóng: hít vào chậm sâu, thở ra kèm cảm giác mí mắt nặng; số giây không được nguồn quy định; và ba bước neo ngón tay',n)}

/* 6. Nơi yên bình đủ giác quan */
function giacQuan(){var id='at12m6',n=ch(220,20,'Nơi yên bình được tạo bằng các giác quan',{s:13,a:'middle',b:1});
var C=[[220,150]],Bx=[[160,32,120,40,'NHÌN|Bạn thấy gì?',XANH],[8,124,124,40,'NGHE|Bạn nghe thấy gì?',VANG],[308,124,124,40,'NGỬI|Bạn ngửi thấy mùi gì?',TIM],[30,226,150,40,'CHẠM, CẢM GIÁC|Da bạn cảm thấy gì?',DO],[262,226,150,40,'NẾM|Nguồn không nêu riêng','#fafafa']];
var E=[[220,72,220,110],[132,144,128,148],[308,144,312,148],[140,226,170,180],[300,226,270,180]];
for(var i=0;i<5;i++)n+=ln(E[i][0],E[i][1],E[i][2],E[i][3],'#777',1.3,{dash:i===4?1:0});
n+='<ellipse cx="220" cy="150" rx="88" ry="38" fill="'+LUC+'" stroke="'+VIEN+'" stroke-width="1.3"/>'+ch(220,140,'Nơi yên bình của bạn:|bãi biển, đồng cỏ, núi,|hoặc sân sau nhà',{s:11,a:'middle',b:1});
for(var j=0;j<5;j++)n+=hop(Bx[j][0],Bx[j][1],Bx[j][2],Bx[j][3],Bx[j][5],Bx[j][4],{s:10.5,dash:j===4,v:j===4?'#999':VIEN,c:j===4?'#777':'#222'});
n+=ch(220,288,'Cleveland: “dùng các giác quan”. Đại học Wisconsin: khám phá điều bạn|thấy, ngửi, nghe và cảm nhận. Sau đó, Cleveland bước 8: tưởng tượng|cơ thể rất nặng, như lúc bạn sắp ngủ.',{s:10.5,a:'middle'});
return svg(id,338,'Sơ đồ nơi yên bình ở giữa, nối với các giác quan nhìn, nghe, ngửi, chạm; vị giác không được nguồn nêu riêng',n)}

/* 7. Thẻ lời tự ám thị */
function theLoi(){var id='at12m7',n=ch(220,22,'Thẻ lời tự ám thị',{s:13,a:'middle',b:1});
n+='<rect x="10" y="34" width="206" height="214" rx="8" fill="'+LUC+'" stroke="#2f7d32" stroke-width="1.5"/>'+ch(113,54,'Câu mẫu có trong nguồn',{s:12,a:'middle',b:1,c:'#1b5e20'});
n+=ch(20,80,'“Tôi đang nói một cách tự tin.”|(Cleveland Clinic)',{s:11})+ch(20,122,'“Tôi đang ngủ yên.”|(Cleveland Clinic)',{s:11})+ch(20,164,'“Bạn học nhanh.”|“Bạn làm việc này giỏi.”|(Thomson: lời người hướng dẫn|nói với người tập; người tập|được tự sửa câu cho hợp mình)',{s:11});
n+='<rect x="224" y="34" width="206" height="214" rx="8" fill="'+XAM+'" stroke="#999" stroke-width="1.5" stroke-dasharray="5 4"/>'+ch(327,54,'Câu “không nên dùng”',{s:12,a:'middle',b:1,c:'#555'});
n+=ch(234,80,'!Các nguồn đã đọc không đưa|!ví dụ nào về câu không nên|!dùng. Web không tự đặt ra.',{s:11});
n+=ch(234,134,'Điểm chung của các câu mẫu|(web quan sát, không phải|quy tắc nguồn viết ra):|• ngắn|• ngôi thứ nhất (“Tôi”)|• thì hiện tại (“đang”)|• nói điều mình muốn có',{s:11});
n+=hop(10,258,420,40,VANG,'Cleveland: vừa hình dung mục tiêu thật chi tiết, vừa lặp câu,|với thái độ thương yêu chính mình.',{s:10.5});
return svg(id,308,'Thẻ lời tự ám thị: câu mẫu lấy từ Cleveland Clinic và Thomson, đặt cạnh ô câu không nên dùng mà nguồn không có ví dụ',n)}

/* 8. Kết thúc */
function ketThuc(){var id='at12m8',n=ch(220,22,'Kết thúc theo đúng thứ tự của Cleveland Clinic',{s:13,a:'middle',b:1});
n+=hop(12,36,196,46,XAM,'① Sau khoảng 5 phút: chuẩn|bị rời trạng thái thôi miên',{s:10.5})+mt(208,59,230,59,id);
n+=hop(232,36,196,46,XAM,'② Cử động các ngón tay|và ngón chân',{s:10.5})+mt(330,82,330,100,id);
n+=hop(232,102,196,46,XAM,'③ Cảm nhận bề mặt|bên dưới người mình',{s:10.5})+mt(232,125,210,125,id);
n+=hop(12,102,196,46,XAM,'④ Từ từ, nhẹ nhàng|trở về căn phòng',{s:10.5,b:1});
n+=hop(12,162,416,40,VANG,'Cleveland gợi ý thêm: “đánh thức” cơ thể dần, bắt đầu từ ngón chân,|hoặc đếm ngược từ 10 đến lúc tỉnh táo; làm nhẹ nhàng, có chủ ý.',{s:10.5});
n+=hop(12,210,416,40,XANH,'Đại học Wisconsin: leo cầu thang trong đầu, đếm từ 1 đến 10; năng|lượng trở lại từ ngón chân đi lên; mở mắt khi bạn sẵn sàng.',{s:10.5});
n+=hop(12,258,416,40,LUC,'Thomson: trước khi kết thúc, nhớ lại mình đã làm thế nào để có cảm|giác như bây giờ, rồi hình dung lần tập sau (chiều nay, ngày mai).',{s:10.5});
n+=chuthich(318,'Hai nguồn đếm theo hai chiều khác nhau; không nguồn nào nói cách nào tốt hơn.');
return svg(id,330,'Bốn bước kết thúc của Cleveland Clinic: chờ khoảng 5 phút, cử động ngón tay ngón chân, cảm nhận bề mặt, trở về phòng; cùng các cách đếm của hai nguồn',n)}

/* 10. Lịch tập */
function lich(){var id='at12m10',n=ch(220,22,'Lịch tập: nguồn nói gì, chỗ nào nguồn không quy định',{s:13,a:'middle',b:1});
var R=[['Học có người|hướng dẫn trước?','Eason: 13 trong 14 thử nghiệm có buổi dẫn trước|có hiệu quả, nhưng buổi đó không bắt buộc.|Thomson: dạy sau một trải nghiệm thôi miên tốt.'],
['Bao nhiêu buổi?','Eason: 15 trong 16 thử nghiệm có hơn 3 buổi|có hiệu quả. VA: đau mạn tính cần ít nhất 8 buổi.|NHS East Kent (nhi khoa): thường 4–6 buổi.'],
['Mỗi lần bao lâu?','Cleveland: khoảng 5 phút ở trạng thái thôi miên.|!Số phút cả buổi: nguồn không quy định.'],
['Mấy lần mỗi ngày?|Bao nhiêu tuần?','Đại học Wisconsin: tập bao nhiêu tùy thích.|!Số lần mỗi ngày và số tuần:|!nguồn không quy định.'],
['Chỉ nghe băng|ghi âm có đủ?','Eason: cả 4 thử nghiệm chỉ nghe băng người khác|dẫn, không dạy tự làm, đều không có tác dụng.|Thomson: băng như “bánh xe phụ”, bỏ dần.']];
n+='<rect x="10" y="34" width="420" height="24" fill="'+XANH+'" stroke="'+VIEN+'"/>'+ch(18,50,'Câu hỏi',{b:1})+ch(140,50,'Điều nguồn nói',{b:1});
var y=58;for(var i=0;i<R.length;i++){var k=Math.max(R[i][0].split('|').length,R[i][1].split('|').length),h=k*14+12;n+='<rect x="10" y="'+y+'" width="420" height="'+h+'" fill="'+(i%2?'#fafafa':'#fff')+'" stroke="#bbb"/>'+ln(134,y,134,y+h,'#bbb',1);
n+=ch(18,y+17,R[i][0],{s:10.5,b:1,lh:14})+ch(140,y+17,R[i][1],{s:10.5,lh:14});y+=h}
n+=chuthich(y+20,'Bảng do web tổng hợp từ các nguồn trong bài; dòng đỏ là chỗ nguồn không quy định.');
return svg(id,y+32,'Bảng lịch tập: học có hướng dẫn, số buổi, thời lượng, tần suất, băng ghi âm theo từng nguồn',n)}

window.HINH_AT_D={luong:luong(),anToan:anToan(),tuThe:tuThe(),matNhin:matNhin(),co:co(),tho:tho(),giacQuan:giacQuan(),theLoi:theLoi(),ketThuc:ketThuc(),lich:lich()};
})();
