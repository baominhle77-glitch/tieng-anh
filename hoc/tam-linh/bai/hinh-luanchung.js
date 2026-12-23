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
function chuthich(y,t){return ch(220,y,t,{s:10.5,a:'middle',c:'#555',i:1})}
function bang(x,y,cot,tieude,hang,o){o=o||{};var r='',hh=o.hh||32,rh=o.rh||34,xx,i,j;
xx=x;for(i=0;i<cot.length;i++){r+=hop(xx,y,cot[i],hh,XANH,tieude[i],{s:9.2,b:1});xx+=cot[i]}
for(j=0;j<hang.length;j++){xx=x;var yy=y+hh+j*rh;for(i=0;i<cot.length;i++){var f=(hang[j].mau&&hang[j].mau[i])||'#fff';r+='<rect x="'+xx+'" y="'+yy+'" width="'+cot[i]+'" height="'+rh+'" fill="'+f+'" stroke="'+VIEN+'" stroke-width="0.8"/>';var t=hang[j][i]||'',n=t.split('|').length;if(t)r+=ch(xx+cot[i]/2,yy+rh/2-(n-1)*6+3.5,t,{s:8.6,a:'middle',lh:12});xx+=cot[i]}}
return r}
/* sơ đồ lập luận: ds = [[mã, chữ 1-2 dòng, màu, ghi chú đỏ (tuỳ)]], kl = chữ kết luận */
function ll(id,tieude,ds,kl,duoi,omau){var y=34,n=ch(220,20,tieude,{s:12.5,a:'middle',b:1});
for(var i=0;i<ds.length;i++){var d=ds[i],h=d[1].split('|').length*15+16;n+=hop(40,y,384,h,d[2]||XANH,d[1]);n+=so(24,y+h/2,d[0],XD).replace('width="18"','width="24"').replace('x="15"','x="12"');y+=h;if(d[3]){n+=ch(232,y+14,'!'+d[3],{s:10.5,a:'middle'});y+=14}y+=9}
n+=mt(232,y-6,232,y+18,id);y+=20;var hk=kl.split('|').length*15+18;n+=hop(40,y,384,hk,omau||LUC,kl,{b:1});n+=so(24,y+hk/2,'C',LD);y+=hk+18;
if(duoi){n+=chuthich(y,duoi);y+=duoi.split('|').length*12}return svg(id,y,tieude,n)}
var H={};
H.bando=svg('lca',318,'Bản đồ các luận chứng',ch(220,20,'Các luận chứng xuất phát từ đâu',{s:12.5,a:'middle',b:1})
+hop(130,32,180,34,VANG,'Có Thượng đế không?',{b:1})+mt(180,66,105,92,'lca')+mt(260,66,320,92,'lca')
+hop(14,94,180,50,TIM,'TIỀN NGHIỆM|chỉ dùng ý niệm và lý lẽ')+hop(212,94,214,50,XANH,'HẬU NGHIỆM|cần ít nhất một điều quan sát')
+mt(104,144,104,176,'lca')+hop(14,178,180,46,'#fff','Bản thể luận|từ khái niệm “lớn nhất”')
+'<line x1="222" y1="144" x2="222" y2="278" stroke="'+VIEN+'" stroke-width="1.4"/>'
+mt(222,170,240,170,'lca')+hop(242,154,184,32,'#fff','Vũ trụ luận: có thế giới')
+mt(222,206,240,206,'lca')+hop(242,190,184,32,'#fff','Thiết kế: có trật tự')
+mt(222,242,240,242,'lca')+hop(242,226,184,32,'#fff','Trải nghiệm: có người thấy')
+mt(222,278,240,278,'lca')+hop(242,262,184,32,'#fff','Đạo đức: có đúng và sai',{dash:1})
+chuthich(310,'Khung nét đứt: giới nghiên cứu còn cãi nhau có xếp vào nhóm này không'));
H.hailoi=svg('lcb',300,'Hai câu hỏi để chấm một lập luận',ch(220,20,'Chấm một lập luận bằng hai câu hỏi',{s:12.5,a:'middle',b:1})
+hop(70,34,300,46,XANH,'Câu 1. Nếu mọi tiền đề đều đúng,|kết luận có buộc phải đúng không?')
+mt(130,80,90,112,'lcb',{do:1})+ch(78,98,'!không',{s:11,a:'middle'})+hop(14,114,150,46,DO,'KHÔNG HỢP LỆ|hỏng ở cách nối')
+mt(290,80,300,112,'lcb')+ch(316,98,'có',{s:11})+hop(190,114,236,46,LUC,'HỢP LỆ|chưa có nghĩa kết luận đúng')
+mt(300,160,300,184,'lcb')+hop(150,186,276,34,XANH,'Câu 2. Mọi tiền đề có đúng thật không?')
+mt(200,220,140,248,'lcb',{do:1})+ch(112,236,'!không, chưa rõ',{s:11,a:'middle'})+hop(14,250,196,40,DO,'Kết luận còn treo')
+mt(350,220,350,248,'lcb')+ch(362,238,'có',{s:11})+hop(250,250,176,40,LUC,'VỮNG: kết luận đúng',{b:1}));
(function(){var A=[50,66.7,75,90,69.2],B=[10,18.2,25,50,20],t=['Lúc đầu','Tin 1|×2','Tin 2|×1,5','Tin 3|×3','Tin 4|×1/4'],n=ch(220,20,'Cùng bằng chứng, khác điểm xuất phát',{s:12.5,a:'middle',b:1}),x,i;
n+='<line x1="40" y1="220" x2="430" y2="220" stroke="'+VIEN+'"/><line x1="40" y1="140" x2="430" y2="140" stroke="#bbb" stroke-dasharray="4 4"/>'+ch(36,144,'50%',{s:10,a:'end'})+ch(36,64,'100%',{s:10,a:'end'})+ch(36,224,'0',{s:10,a:'end'});
for(i=0;i<5;i++){x=52+i*76;n+='<rect x="'+x+'" y="'+(220-A[i]*1.6)+'" width="28" height="'+A[i]*1.6+'" fill="'+XD+'"/><rect x="'+(x+31)+'" y="'+(220-B[i]*1.6)+'" width="28" height="'+B[i]*1.6+'" fill="#e08a3c"/>';n+=ch(x+14,215-A[i]*1.6,String(A[i]).replace('.',','),{s:10,a:'middle'})+ch(x+45,215-B[i]*1.6,String(B[i]).replace('.',','),{s:10,a:'middle'})+ch(x+30,236,t[i],{s:10.5,a:'middle'})}
n+='<rect x="90" y="264" width="12" height="12" fill="'+XD+'"/>'+ch(107,274,'An, bắt đầu 50%',{s:11})+'<rect x="240" y="264" width="12" height="12" fill="#e08a3c"/>'+ch(257,274,'Bình, bắt đầu 10%',{s:11})+chuthich(294,'Số tự đặt để tập tính, không phải số đo về Thượng đế');H.bayes=svg('lcc',302,'Cộng dồn bằng chứng',n)})();
H.lytri=svg('lcd',238,'Đức tin và lý trí',ch(220,20,'Bốn cách đặt đức tin cạnh lý trí',{s:12.5,a:'middle',b:1})
+hop(14,34,412,40,XANH,'Theo chứng cứ: chỉ tin tới mức chứng cứ cho phép (Clifford)')
+hop(14,82,412,40,LUC,'Lý trí mở lối, đức tin đi tiếp (Aquinas, Giáo hội Công giáo)')
+hop(14,130,412,40,VANG,'Tin có cơ sở mà không cần chứng minh trước (Plantinga)')
+hop(14,178,412,40,TIM,'Đức tin không chịu thước đo của lý trí (duy tín)')
+chuthich(233,'Từ trên xuống: vai trò của luận chứng giảm dần'));
/* vũ trụ luận */
H.bacho=svg('lce',262,'Ba họ luận chứng vũ trụ luận',ch(220,20,'Ba câu hỏi khác nhau, ba họ luận chứng',{s:12.5,a:'middle',b:1})
+hop(10,34,134,56,XANH,'Cái gì đang|giữ mọi thứ|ngay lúc này?')+hop(153,34,134,56,VANG,'Cái gì đã làm|mọi thứ|bắt đầu?')+hop(296,34,134,56,TIM,'Vì sao có thế giới|thay vì|không có gì?')
+mt(77,90,77,112,'lce')+mt(220,90,220,112,'lce')+mt(363,90,363,112,'lce')
+hop(10,114,134,52,'#fff','Aquinas|(1225 đến 1274)')+hop(153,114,134,52,'#fff','Kalam: al-Ghazali,|nay là Craig')+hop(296,114,134,52,'#fff','Leibniz|(1646 đến 1716)')
+mt(77,166,77,188,'lce')+mt(220,166,220,188,'lce')+mt(363,166,363,188,'lce')
+hop(10,190,134,56,LUC,'Nguồn đầu tiên|của chuỗi|đang chạy')+hop(153,190,134,56,LUC,'Nguyên nhân|của lúc|khởi đầu')+hop(296,190,134,56,LUC,'Hữu thể tất yếu,|tự có lý do|nơi mình'));
H.haichuoi=svg('lcf',300,'Hai loại chuỗi nguyên nhân',ch(220,20,'Hai loại chuỗi: chỉ một loại cần điểm đầu ngay lúc này',{s:12,a:'middle',b:1})
+ch(14,44,'A. Chuỗi phụ thuộc cùng lúc',{b:1,c:XD})+hop(14,54,90,40,VANG,'bàn tay')+mt(104,74,136,74,'lcf')+hop(138,54,90,40,XANH,'cây gậy')+mt(228,74,260,74,'lcf')+hop(262,54,90,40,XANH,'hòn đá')
+ch(14,114,'Tay dừng thì gậy dừng, đá dừng. Bỏ mắt xích đầu là mất hết.')+ch(14,130,'Aquinas: chuỗi này không thể kéo mãi về trước.',{c:LD,b:1})
+'<line x1="14" y1="146" x2="426" y2="146" stroke="#bbb"/>'
+ch(14,168,'B. Chuỗi nối tiếp theo thời gian',{b:1,c:XD})+hop(14,178,90,40,XAM,'ông cố')+mt(104,198,136,198,'lcf')+hop(138,178,90,40,XAM,'ông nội')+mt(228,198,260,198,'lcf')+hop(262,178,90,40,XANH,'cha')+mt(352,198,376,198,'lcf')+hop(378,178,48,40,XANH,'con')
+ch(14,238,'Ông mất rồi, cha vẫn sinh con được. Mắt xích cũ không cần còn đó.')+ch(14,254,'Aquinas: chuỗi này kéo vô tận cũng không vô lý.',{c:LD,b:1})+ch(14,270,'Kalam: không, chuỗi này cũng phải có lúc bắt đầu.',{c:DOD,b:1})+chuthich(290,'Ví dụ tay, gậy, đá và người sinh người lấy từ sách của Aquinas'));
H.kalam=ll('lcg','Luận chứng Kalam viết thành từng dòng',[['P1','Mọi thứ bắt đầu có đều có nguyên nhân.',XANH,'Có đúng cho cả vũ trụ, không chỉ vật trong vũ trụ?'],['P2','Vũ trụ đã bắt đầu có.',XANH,'Quá khứ vô tận có thật là vô lý? Vụ Nổ Lớn có là khởi đầu?']],'Vũ trụ có nguyên nhân.','Từ P1, P2 tới C: hợp lệ. Mọi tranh cãi nằm ở hai dòng đỏ.');
H.doicho=svg('lch',250,'Lỗi đổi chỗ chữ mỗi và chữ một',ch(220,20,'“Mỗi thứ có một nguồn” khác “có một nguồn của mọi thứ”',{s:12,a:'middle',b:1})
+ch(110,44,'Điều đã biết',{a:'middle',b:1})+ch(330,44,'Điều muốn kết luận',{a:'middle',b:1})
+[0,1,2].map(function(i){return hop(20+i*62,54,54,30,VANG,'nguồn '+(i+1),{s:10.5})+mt(47+i*62,84,47+i*62,126,'lch')+hop(20+i*62,128,54,30,XANH,'vật '+(i+1),{s:10.5})+mt(330,84,267+i*62,126,'lch')+hop(240+i*62,128,54,30,XANH,'vật '+(i+1),{s:10.5})}).join('')
+hop(294,54,72,30,VANG,'1 nguồn')+'<line x1="220" y1="40" x2="220" y2="164" stroke="#bbb"/>'
+hop(20,174,400,50,DO,'Hình trái không buộc hình phải phải đúng. Giống như: ai cũng có mẹ,|nhưng không suy ra có một người là mẹ của tất cả.')+chuthich(243,'Muốn sang hình phải, cần thêm một lý lẽ riêng'));
H.khoangcach=svg('lci',224,'Khoảng cách từ nguyên nhân tới Thượng đế',ch(220,20,'Dù luận chứng đúng, vẫn còn những bậc phải leo',{s:12.5,a:'middle',b:1})
+hop(10,150,112,44,LUC,'Có một nguyên|nhân đầu')+mt(122,160,140,146,'lci')+hop(130,112,92,34,VANG,'chỉ có một?')+mt(222,120,240,108,'lci')+hop(232,74,92,34,VANG,'có ý chí?')+mt(324,82,342,70,'lci')+hop(332,36,98,34,VANG,'tốt lành?')
+mt(381,70,381,148,'lci',{dash:1})+hop(300,150,130,44,TIM,'Thượng đế như|các đạo mô tả')+chuthich(214,'Mỗi ô vàng cần một luận chứng riêng'));
/* bản thể luận */
H.anselm=svg('lcj',330,'Lập luận của Anselm từng bước',ch(220,20,'Cách Anselm dồn vào thế bí',{s:12.5,a:'middle',b:1})
+hop(40,34,360,42,XANH,'P1. Thượng đế là cái không thể nghĩ ra|gì lớn hơn. Người không tin cũng hiểu câu này.')+mt(220,76,220,92,'lcj')
+hop(40,94,360,32,XANH,'P2. Vậy cái đó có ít nhất ở trong đầu người hiểu.')+mt(220,126,220,142,'lcj')
+hop(40,144,360,32,VANG,'Giả thử: nó CHỈ có trong đầu, ngoài đời không có.',{b:1})+mt(220,176,220,192,'lcj')
+hop(40,194,360,42,XANH,'P3. Có cả ngoài đời thì lớn hơn chỉ có trong đầu.|Vậy ta nghĩ ra được một cái lớn hơn nó.')+mt(220,236,220,252,'lcj',{do:1})
+hop(40,254,360,28,DO,'Mâu thuẫn với P1: bỏ điều giả thử.')+hop(40,290,360,28,LUC,'C. Cái đó có cả ngoài đời.',{b:1}));
H.hondao=svg('lck',212,'Phép thay của Gaunilo',ch(220,20,'Giữ khuôn, thay một chữ',{s:12.5,a:'middle',b:1})
+bang(14,32,[132,140,140],['Dòng','Anselm','Gaunilo'],[['Định nghĩa','hữu thể không gì|lớn hơn','hòn đảo không gì|hơn được'],['Có trong đầu','hiểu được câu','hiểu được câu'],['Có thật thì hơn','lớn hơn','tốt hơn'],Object.assign(['Vậy có thật','Thượng đế có thật','hòn đảo có thật'],{mau:['#fff',LUC,DO]})],{hh:26,rh:34}).replace(/font-size="(8.6|9.2)"/g,'font-size="11"')
+chuthich(206,'Cột phải rõ ràng vô lý, vậy khuôn hoặc một tiền đề phải có vấn đề'));
H.kant=svg('lcl',228,'Kant: có thật không phải một nét thêm',ch(220,20,'Một trăm đồng trong đầu và một trăm đồng trong túi',{s:12,a:'middle',b:1})
+hop(20,34,190,112,XAM,'')+ch(30,54,'100 đồng nghĩ tới',{b:1})+ch(30,74,'giá trị: 100|chất liệu: bạc|hình: tròn',{lh:18})
+hop(230,34,190,112,LUC,'')+ch(240,54,'100 đồng có thật',{b:1})+ch(240,74,'giá trị: 100|chất liệu: bạc|hình: tròn',{lh:18})
+ch(220,166,'Bản mô tả giống hệt nhau, không cột nào có thêm một nét.',{a:'middle'})+hop(20,176,400,40,VANG,'“Có thật” không phải nét thứ tư trong bản mô tả. Nó nói rằng|ngoài đời có một vật khớp với bản mô tả ấy.'));
H.thegioi=svg('lcm',292,'Hai khả năng trong logic S5',ch(220,20,'Hữu thể “phải có”: hoặc ở mọi thế giới, hoặc không ở đâu',{s:12,a:'middle',b:1})
+[['Khả năng 1',50,1],['Khả năng 2',150,0]].map(function(q){return ch(14,q[1]+30,q[0],{b:1})+[0,1,2,3].map(function(i){return '<rect x="'+(96+i*82)+'" y="'+q[1]+'" width="66" height="54" rx="27" fill="'+(q[2]?LUC:XAM)+'" stroke="'+VIEN+'"/>'+ch(129+i*82,q[1]+24,'thế giới '+(i+1)+'|'+(q[2]?'có':'không'),{s:10.5,a:'middle'})}).join('')}).join('')
+ch(96,122,'Chỉ cần một thế giới có là mọi thế giới có.',{c:LD,b:1})+ch(96,222,'Chỉ cần một thế giới không là mọi thế giới không.',{c:DOD,b:1})
+hop(14,238,412,38,VANG,'Luật S5 cấm trường hợp nửa có nửa không. Luật ấy không cho biết|ta đang ở hàng trên hay hàng dưới.')+chuthich(288,'Thế giới khả hữu: một cách mọi chuyện có thể đã diễn ra'));
(function(){var a=[['1078','Anselm viết Proslogion; Gaunilo đáp lại ngay sau đó'],['Thế kỷ 13','Aquinas không nhận lối đi từ khái niệm'],['1637','Descartes: đấng hoàn hảo mà thiếu “có thật” là mâu thuẫn'],['1787','Kant: “có thật” không phải một nét thêm vào khái niệm'],['1970','Gödel ghi bản chứng minh bằng ký hiệu logic'],['1974','Plantinga dùng các thế giới khả hữu'],['2013','Máy tính tìm ra mâu thuẫn trong bản gốc của Gödel']],n=ch(220,20,'Gần một nghìn năm của một lập luận',{s:12.5,a:'middle',b:1})+'<line x1="90" y1="38" x2="90" y2="'+(38+a.length*32-10)+'" stroke="'+VIEN+'" stroke-width="2"/>';
a.forEach(function(q,i){var y=46+i*32;n+='<circle cx="90" cy="'+y+'" r="5" fill="'+(i==6?DOD:XD)+'"/>'+ch(80,y+4,q[0],{b:1,a:'end'})+ch(102,y+4,q[1])});H.thoigian=svg('lcn',270,'Dòng thời gian',n)})();
window.HINH_LUANCHUNG=H;
})();
