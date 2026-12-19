/* Hình cho bài tl1 và tl21 (người viết i). Sơ đồ do web vẽ, không phải hình của nguồn. */
(function(){

var VIEN='#33475b',XANH='#e3effa',VANG='#fff4d6',DO='#fde3e1',LUC='#e4f4e4',TIM='#efe4f7',XAM='#f2f2f2',DOD='#b3261e',XD='#2e6da4',LD='#2e7d32';
function svg(id,h,tieude,n){return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 '+h+'" width="100%" font-family="sans-serif" style="max-width:640px;display:block;margin:8px auto;background:#fff;border:1px solid #ddd;border-radius:10px"><title>'+tieude+'</title><defs><marker id="'+id+'" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="'+VIEN+'"/></marker></defs>'+n+'</svg>'}
/* chữ nhiều dòng: dòng cách bằng |, dòng bắt đầu bằng ! tô đỏ đậm */
function ch(x,y,t,o){o=o||{};var s=o.s||11,lh=o.lh||Math.round(s*1.3),p=t.split('|'),r='<text x="'+x+'" y="'+y+'" font-size="'+s+'" fill="'+(o.c||'#222')+'"'+(o.a?' text-anchor="'+o.a+'"':'')+(o.b?' font-weight="bold"':'')+(o.i?' font-style="italic"':'')+'>';
for(var i=0;i<p.length;i++){var d=p[i],dd='';if(d.charAt(0)==='!'){d=d.slice(1);dd=' fill="'+DOD+'" font-weight="bold"'}r+='<tspan x="'+x+'" dy="'+(i?lh:0)+'"'+dd+'>'+d+'</tspan>'}return r+'</text>'}
function hop(x,y,w,h,f,t,o){o=o||{};var r='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="6" fill="'+f+'" stroke="'+(o.v||VIEN)+'" stroke-width="1.2"'+(o.dash?' stroke-dasharray="4 3"':'')+'/>';
var n=t.split('|').length,s=o.s||11,lh=Math.round(s*1.3),ty=y+h/2-(n-1)*lh/2+s*0.36;return r+ch(o.a==='start'?x+8:x+w/2,ty,t,{s:s,a:o.a||'middle',b:o.b,c:o.c})}
function mt(x1,y1,x2,y2,id,o){o=o||{};return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+VIEN+'" stroke-width="1.4"'+(o.dash?' stroke-dasharray="5 4"':'')+' marker-end="url(#'+id+')"/>'}
function ln(x1,y1,x2,y2,c,w){return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+c+'" stroke-width="'+w+'"/>'}
function chuthich(y,t){return ch(220,y,t,{s:10,a:'middle',c:'#555',i:1})}
/* bảng: cột = [[tiêu đề, độ rộng]], số dòng trống */
function bang(y,cot,dong,o){o=o||{};var n='',x=10,hh=o.hh||36,rh=o.rh||22;n+='<rect x="10" y="'+y+'" width="420" height="'+hh+'" fill="'+XANH+'" stroke="'+VIEN+'"/>';
for(var i=0;i<cot.length;i++){n+=ch(x+cot[i][1]/2,y+15-(cot[i][0].split('|').length-1)*5,cot[i][0],{s:10,a:'middle',b:1,lh:12});if(i)n+=ln(x,y,x,y+hh+rh*dong.length,'#bbb',1);x+=cot[i][1]}
for(var j=0;j<dong.length;j++){var yy=y+hh+rh*j;n+='<rect x="10" y="'+yy+'" width="420" height="'+rh+'" fill="'+(j%2?'#fafafa':'#fff')+'" stroke="#bbb"/>';x=10;for(i=0;i<cot.length;i++){if(dong[j][i])n+=ch(x+cot[i][1]/2,yy+15,dong[j][i],{s:10,a:'middle',c:(dong[j][i].charAt(0)==='('?'#777':'#222'),i:dong[j][i].charAt(0)==='('});x+=cot[i][1]}}
return {n:n,y:y+hh+rh*dong.length}}

/* ===== tl1 ===== */
function dauhieu(){var id='tlim1',n=ch(220,22,'Lúc nào mình dễ chỉ dùng câu trả lời nhanh?',{s:13,a:'middle',b:1});
n+=hop(150,40,140,44,XANH,'Câu trả lời nhanh|hiện ra trước',{s:11,b:1});
var d=[['Bị ép thời gian','(đếm ngược)',VANG],['Đầu óc đang bận','(vừa làm vừa lướt)',VANG],['Tin gây cảm xúc mạnh','(sợ, giận, ngạc nhiên)',DO],['Tin rất mới lạ','(“chưa ai biết”)',DO]];
for(var i=0;i<4;i++){var x=6+(i%2)*298,y=100+Math.floor(i/2)*62;n+=hop(x,y,130,50,d[i][2],d[i][0]+'|'+d[i][1],{s:10});n+=mt(i%2?x:x+130,y+25,i%2?292:148,186,id)}
n+=hop(150,112,140,40,LUC,'Dừng lại kiểm|(nghĩ chậm)',{s:11,b:1});
n+=hop(150,166,140,40,XAM,'Tin luôn câu|trả lời đầu',{s:11,b:1});
n+=mt(220,84,220,110,id)+ch(226,100,'khi có thời gian',{s:9,c:'#555'});
n+=ch(220,238,'Bốn ô vàng, đỏ đẩy mình tới ô xám: bỏ qua bước kiểm.',{s:10.5,a:'middle',b:1});
n+=ch(14,258,'• Ép thời gian và tải trí nhớ làm tăng tin tiêu đề giả (Bago và cộng sự, 2020).|• Tư duy chậm cần trí nhớ làm việc, vốn có sức chứa giới hạn (Evans, Stanovich).|• Tin giả mới lạ hơn và gợi sợ hãi, ghê tởm, ngạc nhiên (Vosoughi và cộng sự).',{s:10,lh:15});
n+=chuthich(318,'Sơ đồ do web vẽ để tóm tắt các nghiên cứu trong bài, không phải hình của nguồn.');
return svg(id,330,'Bốn tình huống khiến người ta dễ tin luôn câu trả lời nhanh mà không kiểm lại',n)}

function dunghoikiem(){var id='tlim2',n=ch(220,22,'Dừng – Hỏi – Kiểm trước khi bấm chia sẻ',{s:13,a:'middle',b:1});
var b=[['1. DỪNG','Chưa bấm. Ghi nhận cảm|xúc đang có (sợ, giận...)',VANG],['2. HỎI','“Tin này có đúng không?”|Tự chấm mức đúng',XANH],['3. KIỂM','Ai đưa tin? Cơ quan|chính thức nói gì?',LUC]];
for(var i=0;i<3;i++){var x=10+i*146;n+=hop(x,40,128,30,b[i][2],b[i][0],{s:12,b:1});n+=ch(x+64,88,b[i][1],{s:10,a:'middle',lh:13});if(i<2)n+=mt(x+128,55,x+146,55,id)}
n+=ln(10,116,430,116,'#ccc',1);
n+=ch(14,134,'Căn cứ của từng bước:',{s:10.5,b:1});
n+=ch(14,152,'• Hỏi: nhắc chú ý độ chính xác (chấm một tiêu đề) làm chất lượng tin|  được chia sẻ trong 24 giờ tăng 4,8% (Pennycook và cộng sự, 2021).|• Kiểm: nghĩ lại không áp lực làm giảm tin tiêu đề giả, không giảm tin|  tiêu đề thật (Bago và cộng sự, 2020).|• Điểm CRT cao đi kèm phân biệt tin thật/giả tốt hơn (Pennycook, Rand).',{s:10,lh:15});
n+=hop(10,236,420,44,DO,'Nếu chưa kiểm được: không chia sẻ. Tung tin sai gây hoang mang có thể|bị phạt 10–20 triệu đồng (theo Công an Hưng Yên, Tuổi Trẻ 12/8/2025).',{s:10});
n+=chuthich(296,'Thời lượng mỗi bước: nguồn không quy định.|Ba bước do web gộp từ các nghiên cứu trên.');
return svg(id,320,'Ba bước dừng, hỏi, kiểm trước khi chia sẻ tin trên mạng',n)}

function livestream(){var id='tlim3',n=ch(220,22,'Dừng – Hỏi – Kiểm khi xem livestream bán hàng',{s:13,a:'middle',b:1});
n+=hop(10,38,200,92,DO,'!Tín hiệu ép nghĩ nhanh:|“Chốt đơn ngay kẻo lỡ”|“Chỉ còn 1 sản phẩm”|“500 người đang xem”|Giá gốc cao, giảm 50–70%',{s:10});
n+=hop(230,38,200,92,LUC,'Việc cần làm:|1. Thoát khỏi phiên live|2. So giá ở nơi khác|3. Kiểm thành phần, nguồn gốc|4. Chụp màn hình lời hứa',{s:10});
n+=mt(210,84,228,84,id);
n+=ch(14,152,'Vì sao hiệu quả với người mua:',{s:10.5,b:1});
n+=ch(14,170,'• Khan hiếm làm tăng ý định mua (phân tích tổng hợp 131 nghiên cứu,|  hệ số δ = 0,31; Barton và cộng sự, 2022).|• Uỷ ban Cạnh tranh Quốc gia cảnh báo khan hiếm giả và giảm giá ảo,|  khuyên so giá, lưu ảnh chụp màn hình (Tuổi Trẻ 9/12/2025).|• Kẹo Kera: bột rau thực tế 0,61–0,75% so với 28,13% công bố; hơn|  129.000 hộp bán cho hơn 56.000 khách (Tuổi Trẻ 3/4/2026).',{s:10,lh:15});
n+=chuthich(272,'Sơ đồ do web vẽ. Thời gian chờ trước khi mua: nguồn không quy định.');
return svg(id,284,'Tín hiệu ép nghĩ nhanh trong livestream và bốn việc cần làm trước khi mua',n)}

function phieu1(){var id='tlim4',n=ch(220,22,'Phiếu 7 ngày: bắt gặp mình nghĩ nhanh',{s:13,a:'middle',b:1});
var b=bang(34,[['Ngày',40],['Tình huống',84],['Câu trả lời|nhanh',76],['Tín hiệu|ép vội',70],['Sau khi|kiểm',80],['Đổi ý?',70]],[
['Ví dụ','(tin bắt cóc)','(chia sẻ ngay)','(sợ hãi)','(công an bác)','(có)'],['Thứ 2','','','','',''],['Thứ 3','','','','',''],['Thứ 4','','','','',''],['Thứ 5','','','','',''],['Thứ 6','','','','',''],['Thứ 7','','','','',''],['CN','','','','','']]);
n+=b.n;var y=b.y+16;
n+=ch(14,y,'Cách ghi:',{s:10.5,b:1});
n+=ch(14,y+16,'• Ghi lại mỗi lần định chia sẻ, mua, hoặc bình luận gấp.|• “Tín hiệu ép vội”: đếm ngược, cảm xúc mạnh, đang bận, tin quá lạ.|• Cuối tuần đếm số lần đổi ý: đó là số lần câu trả lời nhanh bị sai.',{s:10,lh:15});
n+=ch(14,y+68,'!Chữ trong ngoặc ở dòng ví dụ là minh hoạ, không phải dữ liệu.',{s:10});
n+=chuthich(y+88,'Phiếu do web thiết kế; số ngày theo dõi: nguồn không quy định.');
return svg(id,y+100,'Phiếu bảy ngày ghi những lần mình định hành động theo câu trả lời nhanh',n)}

/* ===== tl21 ===== */
function email(){var id='tlim5',n=ch(220,22,'Người gửi nghĩ người nhận hiểu giọng mình, thực tế thì không',{s:12,a:'middle',b:1});
var x0=150,x1=380,y=46,h=30,g=14,ds=[['Người gửi dự đoán',78,XD],['Nghe ghi âm: hiểu đúng',75,LD],['Đọc email: hiểu đúng',56,DOD],['Người nhận tự tin',90,'#8a6d00']];
n+=ln(x0,y-6,x0,y+4*(h+g)-g+6,'#555',1.2);
for(var i=0;i<4;i++){var yy=y+i*(h+g),w=(x1-x0)*ds[i][1]/100;n+=ch(x0-6,yy+19,ds[i][0],{s:10.5,a:'end'});n+='<rect x="'+x0+'" y="'+yy+'" width="'+w.toFixed(1)+'" height="'+h+'" fill="'+ds[i][2]+'"/>';n+=ch(x0+w+4,yy+19,'khoảng '+ds[i][1]+'%',{s:10,b:1})}
var y50=x0+(x1-x0)*0.5;n+='<line x1="'+y50+'" y1="40" x2="'+y50+'" y2="218" stroke="#999" stroke-dasharray="3 3"/>';n+=ch(y50,232,'50% = đoán mò giữa “mỉa mai” và “nghiêm túc”',{s:9.5,a:'middle',c:'#555'});
n+=ch(14,254,'30 cặp sinh viên, 20 câu nói, giọng mỉa mai hoặc nghiêm túc (APA Monitor,|2006, tóm tắt Kruger, Epley và cộng sự, 2005). Email mất ngữ điệu, nhấn giọng,|cử chỉ, nhưng người viết vẫn “nghe” giọng của chính mình khi đọc lại.|“Người nhận tự tin”: mức người nhận nghĩ mình đã hiểu đúng giọng.',{s:10,lh:15});
n+=chuthich(328,'Biểu đồ do web vẽ lại từ các con số làm tròn trong bài của APA.');
return svg(id,340,'So sánh mức hiểu đúng giọng điệu qua ghi âm và qua email với mức người gửi dự đoán',n)}

function doclai(){var id='tlim6',n=ch(220,22,'Đọc lại tin nhắn bằng “giọng ngược” trước khi gửi',{s:13,a:'middle',b:1});
var b=[['1. Viết xong,|chưa gửi',XAM],['2. Đọc to bằng|giọng ngược',VANG],['3. Người nhận|biết những gì?',XANH],['4. Nói rõ ý,|hoặc gọi điện',LUC]];
for(var i=0;i<4;i++){var x=10+i*108;n+=hop(x,40,96,52,b[i][1],b[i][0],{s:10});if(i<3)n+=mt(x+96,66,x+108,66,id)}
n+=hop(10,108,200,64,DO,'Tin gốc: “Ừ, hay lắm.”|Ý mình: khen thật.|Đọc giọng ngược: nghe như mỉa.',{s:10,a:'start'});
n+=hop(230,108,200,64,LUC,'Sửa: “Mình thấy ý này hay|thật, nhất là phần số liệu.”|Ý khen không còn hai cách hiểu.',{s:10,a:'start'});
n+=mt(210,140,228,140,id);
n+=ch(14,194,'Căn cứ:',{s:10.5,b:1});
n+=ch(14,212,'• Người đọc to tin của mình bằng giọng ngược ý định không còn đánh giá|  quá cao mức người nhận hiểu đúng (APA Monitor, 2006).|• Lời khuyên được APA dẫn: đọc to bằng nhiều giọng; chuyện cảm xúc thì|  nên gọi điện (Epley).|• Ép thời gian làm tăng thiên lệch lấy mình làm mốc (Epley và cộng sự, 2004).',{s:10,lh:15});
n+=chuthich(296,'Sơ đồ do web vẽ. Câu ví dụ do web soạn. Thời gian mỗi bước: nguồn không quy định.');
return svg(id,308,'Bốn bước đọc lại tin nhắn từ góc nhìn người nhận trước khi gửi',n)}

function binhluan(){var id='tlim7',n=ch(220,22,'Kiểm tra hiểu ý trước khi đáp lại một bình luận',{s:13,a:'middle',b:1});
n+=hop(130,38,180,40,DO,'Đọc thấy một bình luận|làm mình bực',{s:10.5,b:1});
n+=mt(220,78,220,94,id);
n+=hop(10,96,200,62,VANG,'Cách hiểu đầu tiên của mình:|“Họ cố tình chê bai mình.”|(nghe hợp lý nên dễ dừng ở đây)',{s:10,a:'start'});
n+=hop(230,96,200,62,XANH,'Viết thêm ít nhất 2 cách hiểu:|“Họ đùa?” “Họ thiếu thông tin?”|“Họ hỏi thật?”',{s:10,a:'start'});
n+=mt(210,127,228,127,id);
n+=mt(330,158,330,174,id);
n+=hop(130,176,300,40,LUC,'Hỏi lại: “Ý bạn là … phải không?”|rồi mới trả lời',{s:10.5,b:1});
n+=ch(14,236,'Căn cứ:',{s:10.5,b:1});
n+=ch(14,254,'• Người ta đoán ý người khác bằng cách điều chỉnh từ góc nhìn của mình,|  và hay dừng khi gặp cách hiểu nghe hợp lý (Epley và cộng sự, 2004).|• Qua chữ viết, giọng mỉa mai và nghiêm túc bị nhầm gần như đoán mò.',{s:10,lh:15});
n+=chuthich(310,'Sơ đồ do web vẽ; số cách hiểu cần viết là web gợi ý, nguồn không quy định.');
return svg(id,322,'Các bước kiểm tra hiểu ý người viết trước khi đáp lại một bình luận gây bực',n)}

function phieu21(){var id='tlim8',n=ch(220,22,'Phiếu 7 ngày: mình hiểu đúng ý người khác chưa?',{s:13,a:'middle',b:1});
var b=bang(34,[['Ngày',40],['Tin nhắn,|bình luận',80],['Mình hiểu|lúc đầu',78],['Cách hiểu|khác',76],['Đã hỏi|lại?',60],['Ý thật',86]],[
['Ví dụ','(“Ừ.”)','(họ giận)','(họ bận)','(có)','(đang họp)'],['Thứ 2','','','','',''],['Thứ 3','','','','',''],['Thứ 4','','','','',''],['Thứ 5','','','','',''],['Thứ 6','','','','',''],['Thứ 7','','','','',''],['CN','','','','','']]);
n+=b.n;var y=b.y+16;
n+=ch(14,y,'Cách ghi:',{s:10.5,b:1});
n+=ch(14,y+16,'• Ghi những tin nhắn, bình luận làm mình phân vân hoặc khó chịu.|• Cột “Ý thật” chỉ ghi khi người kia đã trả lời câu hỏi lại.|• Cuối tuần đếm: bao nhiêu lần cách hiểu đầu tiên khác ý thật.',{s:10,lh:15});
n+=ch(14,y+68,'!Chữ trong ngoặc ở dòng ví dụ là minh hoạ, không phải dữ liệu.',{s:10});
n+=chuthich(y+88,'Phiếu do web thiết kế; số ngày theo dõi: nguồn không quy định.');
return svg(id,y+100,'Phiếu bảy ngày ghi cách hiểu đầu tiên, cách hiểu khác và ý thật của người viết',n)}

window.HINH_TL_I={dauhieu:dauhieu(),dunghoikiem:dunghoikiem(),livestream:livestream(),phieu1:phieu1(),email:email(),doclai:doclai(),binhluan:binhluan(),phieu21:phieu21()};
})();
