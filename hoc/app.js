(function(){
var MANG={ht:"Tư duy hệ thống",tl:"Tâm lý học",xh:"Bản chất xã hội",tr:"Triết học"};
var CD=[{k:"md",t:"Hiệu ứng Mandela",mo:"hiện tượng là gì; tâm lý học trí nhớ và khoa học thần kinh; góc xã hội; cách tự kiểm một ký ức; vật lý nói gì về đa vũ trụ và máy CERN; triết học về trí nhớ và sự thật; các thuyết giả khoa học và vì sao bị bác; tôn giáo và niềm tin “Kinh Thánh bị đổi chữ”; bài tổng kết nối tám góc nhìn."},{k:"ba",t:"Bắt ấn (thủ ấn, mudra)",mo:"nguồn gốc và ý nghĩa trong Phật giáo, Ấn Độ giáo, Mật tông, Đạo giáo; cách bắt từng ấn phổ biến theo từng bước; tác dụng: điều được tin, điều đã kiểm và điều chưa kiểm được."},{k:"at",t:"Ám thị, thôi miên và các hiện tượng tương tự",mo:"ám thị, tự ám thị và tự nói với bản thân; thôi miên: lịch sử, cách đo, các thuyết, não; thôi miên trong chữa bệnh, sân khấu và rủi ro; giả dược và nocebo; hiệu ứng mồi và khủng hoảng tái lập; NLP; hiệu ứng Barnum và đọc nguội; thao túng và tẩy não (nhận diện, tự vệ); lây lan cảm xúc, bệnh tâm lý tập thể và xuất thần; thôi miên và trí nhớ giả; các bước tự thôi miên theo nguồn lâm sàng; bài tổng kết có bảng so sánh và kết luận cuối."},{k:"jg",t:"Tâm lý học Carl Jung",mo:"Jung là ai và cuộc chia tay với Freud; cấu trúc tâm thần, phức cảm và thí nghiệm liên tưởng từ; vô thức tập thể và cổ mẫu; bóng tối, mặt nạ và trào lưu “shadow work”; kiểu tâm lý, MBTI và Big Five; đồng hiện và việc thấy quy luật trong ngẫu nhiên; giấc mơ; cá nhân hoá và liệu pháp phân tích; bài tổng kết phần nào có bằng chứng, phần nào chưa."},{k:"hm",t:"Hỗn mang và chaos magic",mo:"hỗn mang là gì và lịch sử chaos magic; niềm tin như công cụ; gnosis và trạng thái ý thức; sigil theo Spare 1913, làm từng bước có hình; ứng dụng trong đời sống, tâm linh, vật chất và phần nào có bằng chứng; ca WitchTok, sigil, manifest trên mạng xã hội; tổng kết mức bằng chứng; hệ tư tưởng chaos magic; năm loại thao tác của Carroll; servitor, egregore, godform; chương trình tập và nhật ký thực hành; nghi thức mở, đóng và trục xuất; tám màu và chaosphere; sigil nâng cao và hypersigil; bói toán, Tarot, Lenormand, đối chiếu hầu đồng và bùa; ứng dụng từng mục tiêu có đo."}];
var CDX={hm:{cau:"Hỗn mang là gì, chaos magic làm gì với nó, và phần nào trong đó đứng được trước bằng chứng?",
tang:[["1. Hỗn mang là gì, chaos magic từ đâu ra?",["hm1"]],["2. Chaos magic nghĩ gì về niềm tin và thực tại?",["hm8","hm2"]],["3. Người thực hành làm những gì, làm ra sao?",["hm3","hm4","hm14","hm9","hm13","hm15","hm10","hm12","hm11"]],["4. Có tác dụng thật không, vì sao người ta thấy nó “linh”?",["hm5","hm16","hm6"]],["5. Tổng kết: tin được tới đâu, dùng sao cho an toàn?",["hm7"]]]}};
var NHAN={BC:"BẰNG CHỨNG",GT:"GIẢ THUYẾT",PD:"PHỎNG ĐOÁN"};
var B=window.BAI,N=window.NGUON,byId={};
function ord(b){var o=({ht:0,tl:1,xh:2,tr:3}[b.m]||0)*1000,mm=b.id.match(/^([a-z]+?)(\d+)$/)||[0,'',0];var pre=mm[1],n=+mm[2];return o+({tra:100,trb:200,md:50,ba:60,at:70,jg:80,hm:90}[pre]||0)+n}
B.sort(function(a,c){return ord(a)-ord(c)});B.forEach(function(b){byId[b.id]=b});var MACH=window.MACH||{};B.forEach(function(b){var x=MACH[b.id];if(x)for(var k in x)if(b[k]==null)b[k]=x[k]});
(window.CHUYENDE||[]).forEach(function(c){if(!c||!c.k)return;var o=null;CD.forEach(function(x){if(x.k===c.k)o=x});if(!o){o={k:c.k,t:c.t||c.k,mo:c.mo||''};CD.push(o)}else{if(c.t)o.t=c.t;if(c.mo)o.mo=c.mo}if(c.cau||c.tang){var x=CDX[c.k]||(CDX[c.k]={tang:[]});if(c.cau)x.cau=c.cau;if(c.tang)x.tang=c.tang}});
B.forEach(function(b){if(b.tang==null)return;var k=pre(b),x=CDX[k];if(!x||!x.tang[b.tang-1])return;var l=x.tang[b.tang-1][1];if(l.indexOf(b.id)<0)l.push(b.id)});
var m=document.getElementById('m'),q=document.getElementById('q'),nav=document.getElementById('nav');
var TLI={},TLB={};(window.TL_BAI||[]).concat(window.YK_BAI||[]).forEach(function(x){x.bai.forEach(function(b){TLI[b.id]={id:b.id,t:b.t,hoi:b.hoi,tl:x.mon}});TLB[x.mon]=x});
/* mục nạp theo yêu cầu: Tâm linh (mã môn là số) và Y khoa (mã môn là chữ, khai ở y-khoa/mon.js) */
function mucT(k){return /^\d/.test(k)?{h:'tamlinh',t:'Tâm linh'}:{h:'ykhoa',t:'Y khoa'}}
function tlMon(k){var o=mucT(k).t;(window.TL_MON||[]).concat(window.YK_MON||[]).forEach(function(x){if(x.id===k)o=x.t});return o}
function tlDs(k){return TLB[k].bai.map(function(b){return byId[b.id]}).filter(Boolean)}
function tlNap(k,xong,loi){var x=TLB[k];if(x.ok)return xong();if(x.cho){x.cho.push([xong,loi]);return}x.cho=[[xong,loi]];var con=x.tep.length,hong=0;function het(){var c=x.cho;x.cho=null;if(!hong){(window.BAI||[]).forEach(function(b){if(TLI[b.id]&&!byId[b.id]){b.tl=TLI[b.id].tl;byId[b.id]=b}});x.ok=1}c.forEach(function(f){f[hong?1:0]()})}if(!con)return het();x.tep.forEach(function(t){var c=document.createElement('script');c.async=false;c.src=(/^\d/.test(k)?'tam-linh':'y-khoa')+'/bai/'+t;c.onload=function(){if(!--con)het()};c.onerror=function(){hong=1;if(!--con)het()};document.head.appendChild(c)})}
function bk(id){return byId[id]||TLI[id]}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function bo(s){return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').toLowerCase()}
function link(k){var s=N[k];if(!s)return '';if(s.d)return 'https://doi.org/'+s.d;return s.u||''}
function srcHtml(k){var s=N[k],l=link(k);if(!s)return esc(k);return esc(s.t)+(l?' <a href="'+esc(l)+'" target="_blank" rel="noopener">Mở nguồn</a>':(s.w?' <span class="mut">(phép tính do web làm)</span>':' <span class="mut">(sách in)</span>'))}
function lsGet(k,d){try{var v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}}
function lsSet(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function readSet(){return lsGet('hoc_da_doc',{})}
function markRead(id){var r=readSet();r[id]=1;lsSet('hoc_da_doc',r)}
function diem(){return lsGet('hoc_diem',{})}
var fs=18;try{fs=+localStorage.getItem('hoc_co')||18}catch(e){}
function setFs(v){fs=Math.max(15,Math.min(26,v));document.body.style.fontSize=fs+'px';try{localStorage.setItem('hoc_co',fs)}catch(e){}}
setFs(fs);
document.getElementById('bA').onclick=function(){setFs(fs-1)};document.getElementById('bB').onclick=function(){setFs(fs+1)};
/* xáo thứ tự phương án cố định theo mã câu, để đáp án đúng không dồn một chỗ */
function hash(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=(h*16777619)>>>0}return h}
function perm(key,n){var a=[],i;for(i=0;i<n;i++)a.push(i);var h=hash(key);for(i=n-1;i>0;i--){h=(h*1103515245+12345)>>>0;var j=h%(i+1),t=a[i];a[i]=a[j];a[j]=t}return a}
function navHtml(cur){var h='<a href="#" class="'+(cur==='home'?'on':'')+'">Trang đầu</a>';h+='<a href="#tusach" class="'+(cur==='tusach'?'on':'')+'">Tủ sách</a>';h+='<a href="#chuyende" class="'+(cur==='cd'?'on':'')+'">Chuyên đề</a>';h+='<a href="#tamlinh" class="'+(cur==='tamlinh'?'on':'')+'">Tâm linh</a><a href="#ykhoa" class="'+(cur==='ykhoa'?'on':'')+'">Y khoa</a>';for(var k in MANG)h+='<a href="#mang/'+k+'" class="'+(cur===k?'on':'')+'">'+MANG[k]+'</a>';h+='<a href="#luyen/all" class="'+(cur==='luyen'?'on':'')+'">Luyện tập</a><a href="#nguon" class="'+(cur==='nguon'?'on':'')+'">Nguồn</a>';nav.innerHTML=h}
function card(b){var r=readSet(),d=diem()[b.id];return '<a class="card" href="#bai/'+b.id+'"><b><span class="tag">'+(b.tl?mucT(b.tl).t:MANG[b.m])+'</span>'+esc(b.t)+(r[b.id]?'<span class="done"> ✓ đã đọc</span>':'')+(d&&b.lt?'<span class="sc"> · luyện tập '+d+'/'+b.lt.length+'</span>':'')+'</b><span>'+esc(b.tom||b.hoi||'')+'</span></a>'}
function home(){navHtml('home');var r=readSet(),dm=diem(),nr=0,nd=0;B.forEach(function(b){if(r[b.id])nr++;if(dm[b.id]!=null)nd++});
var h='<h1>Góc tự học của Nhi Đồng Nát: hệ thống, tâm lý, xã hội, triết học</h1>'+
'<p class="tom">Có '+B.length+' bài, viết cho người ngoài ngành. Mỗi bài gồm phần diễn giải từng bước, các ý chính cần nhớ, ví dụ, bốn câu luyện tập có giải thích và câu hỏi vận dụng vào đời sống. Mọi ý đều ghi nguồn; ý nào không tìm được nguồn uy tín thì không đưa vào.</p>'+
'<p class="mut">Bạn đã đọc '+nr+' bài và đã làm luyện tập '+nd+' bài trên máy này.</p>'+
'<h2>Các mảng</h2>';
for(var k in MANG){var bs=B.filter(function(b){return b.m===k});var c=bs.filter(function(b){return r[b.id]}).length;h+='<a class="card" href="#mang/'+k+'"><b class="big">'+MANG[k]+'</b><span>'+bs.length+' bài, đã đọc '+c+' bài</span></a>'}
h+='<h2>Tủ sách</h2>'+TUSACH.the()+'<h2>Tâm linh</h2>'+TAMLINH.the()+'<h2>Y khoa</h2>'+YKHOA.the();
h+='<h2>Chuyên đề</h2><p class="mut">Mỗi chuyên đề là một chuỗi bài đọc theo thứ tự. Bấm vào để xem mục lục.</p>';CD.forEach(function(c){h+=cdCard(c)});
h+='<h2>Luyện tập tổng hợp</h2><p>Mỗi lượt lấy ngẫu nhiên 10 câu hỏi trắc nghiệm từ các bài, làm xong được chấm điểm và xem giải thích.</p><div class="row"><a class="btn pri" href="#luyen/all">Trộn cả 4 mảng</a>';for(k in MANG)h+='<a class="btn" href="#luyen/'+k+'">'+MANG[k]+'</a>';h+='</div>'+
'<h2>Cách đọc nhãn</h2>'+
'<div class="y BC"><span class="lb BC">BẰNG CHỨNG</span>Điều có dữ liệu nghiên cứu ủng hộ vững, hoặc là điều nguồn thật sự viết. Ví dụ, câu “Kant cho rằng…” là sự thật về tác phẩm của Kant, chứ không có nghĩa ý của Kant chắc chắn đúng.</div>'+
'<div class="y GT"><span class="lb GT">GIẢ THUYẾT</span>Lý thuyết hoặc cách giải thích có cơ sở nhưng giới nghiên cứu còn tranh luận, hoặc chưa được kiểm chứng đủ.</div>'+
'<div class="y PD"><span class="lb PD">PHỎNG ĐOÁN</span>Ý mang tính suy đoán, khó kiểm chứng.</div>'+
'<div class="vd that"><small>VÍ DỤ CÓ THẬT</small>Khung xanh là ví dụ lấy từ sự việc hoặc nghiên cứu có thật, có ghi nguồn.</div>'+
'<div class="vd"><small>VÍ DỤ MINH HOẠ</small>Khung vàng là ví dụ đời thường do web soạn để dễ hiểu, không phải dữ kiện có nguồn.</div>'+
'<p class="mut">Mẹo: gõ từ khoá vào ô tìm kiếm, có dấu hay không dấu đều được.</p>';m.innerHTML=h}
function mang(k){navHtml(k);var bs=B.filter(function(b){return b.m===k});var h='<h1>'+MANG[k]+'</h1><p class="mut">'+bs.length+' bài. Nên đọc theo thứ tự từ trên xuống.</p><div class="row"><a class="btn pri" href="#luyen/'+k+'">Luyện tập 10 câu ngẫu nhiên của mảng này</a></div>';bs.forEach(function(b){h+=card(b)});m.innerHTML=h}
function supH(arr,num){if(!arr||!arr.length)return '';return ' <sup>'+arr.map(function(s){return '<a href="#" data-n="'+num[s]+'">['+num[s]+']</a>'}).join('')+'</sup>'}
function soBai(id){var b=bk(id);if(!b)return null;if(b.tl)return null;var c=cdOf(b);if(c){var l=cdBai(c.k);return {n:l.indexOf(b)+1,c:c}}return null}
function lk1(id){var b=bk(id),x=soBai(id);return '<a class="lk" href="#bai/'+id+'" title="'+esc(b.t)+'">'+(x?'bài '+x.n:'bài “'+esc(ngan(tach(b.t)[0]))+'”')+'</a>'}
function lienKet(h){return String(h).replace(/(?:([Bb])ài\s+)?\b([a-z]{2,3})(\d{1,4})(?:\s*[–-]\s*\2(\d{1,4}))?\b/g,function(m,B,p,a,z){if(z){var ids=[];for(var i=+a;i<=+z;i++)if(bk(p+i))ids.push(p+i);if(ids.length<2)return m;if(soBai(ids[0]))ids.sort(function(x,y){return (soBai(x)||{n:0}).n-(soBai(y)||{n:0}).n});return (B?(B==='B'?'Các ':'các '):'')+ids.map(lk1).join(', ')}var id=p+a;if(!bk(id))return m;var r=lk1(id);return B==='B'?r.replace('>bài','>Bài'):r})}
function khoi(y,num){return '<div class="y '+y[0]+'"><span class="lb '+y[0]+'">'+(NHAN[y[0]]||y[0])+'</span>'+lienKet(esc(y[1]))+supH(y[2],num)+'</div>'}
function mang1(x){return x?[].concat(x):[]}
function anhHtml(a){return '<figure class="anh"><a href="'+esc(a.trang)+'" target="_blank" rel="noopener"><img loading="lazy" referrerpolicy="no-referrer" src="'+esc(a.u)+'" alt="'+esc(a.t)+'"></a><figcaption>'+lienKet(esc(a.t))+'<small>Ảnh: '+esc(a.tg)+' · '+esc(a.gp)+' · <a href="'+esc(a.trang)+'" target="_blank" rel="noopener">trang gốc của ảnh</a></small></figcaption></figure>'}
function bangHtml(t){return '<div class="bangc"><table>'+(t.t?'<caption>'+esc(t.t)+'</caption>':'')+'<tr>'+t.dau.map(function(x){return '<th>'+esc(x)+'</th>'}).join('')+'</tr>'+t.hang.map(function(h){return '<tr>'+h.map(function(x){return '<td>'+lienKet(esc(x))+'</td>'}).join('')+'</tr>'}).join('')+'</table></div>'}
function themHtml(x){return x?mang1(x.svg).map(function(s){return '<div class="hinh">'+s+'</div>'}).join('')+mang1(x.bang).map(bangHtml).join('')+mang1(x.anh).map(anhHtml).join(''):''}
function nhoH(x){return x?'<div class="nh1"><small>NHỚ MỘT ĐIỀU</small>'+lienKet(esc(x))+'</div>':''}
function phanCua(S,mp){var p=String(mp||'').split(':'),k={giai:'giai',thuchanh:'tc',baitap:'bt',logic:'lg',anh:'an',tukho:'tk'}[p[0]]||p[0];for(var i=0;i<S.length;i++)if(S[i].k===k&&(p[1]==null||p[1]===''||S[i].i===+p[1]))return i+1;return 0}
function sdBai(b,S,mo){return{t:b.sd.g||tach(b.t)[0],con:b.sd.n.map(function(n){var i=phanCua(S,n.m);return{t:n.t,h:i?'#bai/'+b.id+'/'+i:'',mo:mo,con:(n.c||[]).map(function(c){var j=typeof c==='string'?i:phanCua(S,c[1])||i;return{t:typeof c==='string'?c:c[0],h:j?'#bai/'+b.id+'/'+j:''}})}})}}
function buocHtml(a,num){return '<ol class="lam">'+a.map(function(s){return '<li>'+lienKet(esc(s.t))+supH(s.n,num)+themHtml(s)+'</li>'}).join('')+'</ol>'}
var LG=[['tiende','Tiền đề: môn này giả định điều gì'],['chuoi','Từ tiền đề tới kết luận có chặt không'],['loi','Lỗi lập luận hay gặp'],['kiem','Điều gì kiểm được, kiểm bằng cách nào'],['ketqua','Đã có ai kiểm, kết quả ra sao'],['khac','Cách giải thích khác'],['ket','Kết luận']];
function cauHtml(id,qi,c,dDone){var p=perm(id+'#'+qi,c.c.length);var h='<div class="cau" data-id="'+id+'" data-qi="'+qi+'"><p class="cq"><b>Câu '+(qi+1)+'.</b> '+esc(c.q)+'</p>';
p.forEach(function(o,i){h+='<button class="op" data-o="'+o+'">'+String.fromCharCode(65+i)+'. '+esc(c.c[o])+'</button>'});
return h+'<div class="gi" hidden></div></div>'}
function pre(b){var mm=b.id.match(/^([a-z]+?)(\d+)$/);return mm?mm[1]:''}
function cdOf(b){if(b.tl)return null;var p=pre(b);for(var i=0;i<CD.length;i++)if(CD[i].k===p)return CD[i];return null}
function cdBai(k){var all=B.filter(function(b){return pre(b)===k}).sort(function(a,c){return +a.id.replace(/\D/g,'')-+c.id.replace(/\D/g,'')}),x=CDX[k];if(!x)return all;var o=[];x.tang.forEach(function(t){t[1].forEach(function(id){if(byId[id]&&o.indexOf(byId[id])<0)o.push(byId[id])})});all.forEach(function(b){if(o.indexOf(b)<0)o.push(b)});return o}
function dau(s){s=String(s).replace(/\s+/g,' ');var re=/[.?](\s|$)/g,mm;while((mm=re.exec(s))){var i=mm.index;if(i>120)break;var pr=s.slice(0,i);if(i<3||/(^|[\s(])(tr|tt|[A-ZĐ]|TS|Dr|St|Mr|vs|ed|No|pp|ca|v\.v)$/.test(pr))continue;return s.slice(0,i+(s[i]==='?'?1:0))}var c=s.indexOf(':');if(c>3&&c<100)return s.slice(0,c);return s.length>70?s.slice(0,67).replace(/\s\S*$/,'')+'…':s}
function bodau(s,h){s=String(s);var t=s.replace(/\s+/g,' ');if(h&&t.indexOf(h)===0){var r=t.slice(h.length).replace(/^[.:]\s*/,'');return r?r.charAt(0).toUpperCase()+r.slice(1):t}return s}
function cdCard(c){var bs=cdBai(c.k),r=readSet(),d=bs.filter(function(b){return r[b.id]}).length;return '<a class="card" href="#cd/'+c.k+'"><b class="big">'+esc(c.t)+'</b><span>'+bs.length+' bài, đã đọc '+d+'. '+esc(c.mo)+'</span></a>'}
function backBtn(){return '<button class="btn ve" id="ve" type="button">← Quay lại</button>'}
function chuyende(){navHtml('cd');var h='<div class="dong">'+backBtn()+'<span class="bc"><a href="#">Trang đầu</a> › Chuyên đề</span></div><h1>Chuyên đề</h1><p class="mut">'+CD.length+' chuyên đề. Mỗi chuyên đề là một chuỗi bài nên đọc theo thứ tự.</p>';CD.forEach(function(c){h+=cdCard(c)});m.innerHTML=h}
function cdTrang(k){var c=null;CD.forEach(function(x){if(x.k===k)c=x});if(!c)return chuyende();navHtml('cd');var bs=cdBai(k),r=readSet(),dm=diem(),cuoi=lsGet('hoc_cuoi',{})[k],x=CDX[k];
var h='<div class="dong">'+backBtn()+'<span class="bc"><a href="#">Trang đầu</a> › <a href="#chuyende">Chuyên đề</a> › '+esc(c.t)+'</span></div><h1>'+esc(c.t)+'</h1>';
if(x&&x.cau)h+='<div class="hoi"><small>CẢ CHUYÊN ĐỀ TRẢ LỜI CÂU HỎI</small>'+esc(x.cau)+'</div>';
var dang=null;bs.forEach(function(b){if(!dang&&!r[b.id])dang=b});var tiep=cuoi&&byId[cuoi]?byId[cuoi]:dang;
var nd=bs.filter(function(b){return r[b.id]}).length;h+='<p class="mut">'+bs.length+' bài, bạn đã mở '+nd+' bài. Đọc từ trên xuống: mỗi tầng trả lời một câu hỏi, và câu trả lời của tầng trên đặt ra câu hỏi cho tầng dưới.</p>';
if(tiep)h+='<div class="row"><a class="btn pri" href="#bai/'+tiep.id+'">'+(tiep===bs[0]&&!nd?'Bắt đầu từ bài 1':(tiep.id===cuoi?'Đọc tiếp bài đang dở':'Đọc tiếp')+': bài '+(bs.indexOf(tiep)+1))+' →</a></div>';
function o(b){var i=bs.indexOf(b);return '<a class="o'+(r[b.id]?' xong':'')+(cuoi===b.id?' day':'')+'" href="#bai/'+b.id+'"><span class="so">'+(i+1)+'</span><span class="ot">'+esc(tach(b.t)[0])+(b.hoi?'<small>'+esc(b.hoi)+'</small>':'')+'</span>'+(cuoi===b.id?'<em>đang đọc</em>':(r[b.id]?'<em class="ok">✓</em>':''))+'</a>'}
if(x){x.tang.forEach(function(t,ti){var ds=t[1].filter(function(id){return byId[id]}).map(function(id){return byId[id]});if(!ds.length)return;if(ti)h+='<div class="mui">↓</div>';h+='<div class="tang"><div class="tq">'+esc(t[0])+'</div>'+ds.map(o).join('')+'</div>'});
var le=bs.filter(function(b){var f=false;x.tang.forEach(function(t){if(t[1].indexOf(b.id)>=0)f=true});return !f});if(le.length)h+='<div class="mui">↓</div><div class="tang"><div class="tq">Bài khác</div>'+le.map(o).join('')+'</div>'}
else h+='<div class="tang"><div class="tq">Mục lục</div>'+bs.map(o).join('')+'</div>';
h+='<p class="mut">Nội dung: '+esc(c.mo)+'</p>';m.innerHTML=h}

function chang(b){var g=b.giai||[],C=(b.chang||[]).slice().sort(function(x,y){return x[1]-y[1]});if(!C.length||C[0][1]>0)C.unshift(['Diễn giải',0]);return C}
var NCT=[['nhan','Nhận biết: nhìn vào đâu để biết'],['cham','Chăm sóc tại nhà: làm gì, theo dõi gì'],['chua','Chữa trị: bác sĩ làm gì và vì sao']],NAM=[['chat','Bên trong có chất gì'],['tac','Chất đó làm gì trong cơ thể'],['bc','Đã thử trên người chưa, kết quả ra sao']];
function buoc(b){var S=[{k:'mo',t:'Tổng quan: bài này trả lời câu hỏi gì',ch:'Mở bài'}],g=b.giai||[],C=chang(b),ci=0;
for(var i=0;i<g.length;i++){while(ci+1<C.length&&C[ci+1][1]<=i)ci++;S.push({k:'giai',i:i,t:dau(g[i][1]),ch:C[ci][0],cn:ci+1,cs:C.length})}
if(b.nct)NCT.forEach(function(g,j){if((b.nct[g[0]]||[]).length)S.push({k:'nct',i:j,t:g[1],ch:'Nhận biết, chăm sóc, chữa trị'})});(b.nam||[]).forEach(function(t,i){S.push({k:'nam',i:i,t:t.t,ch:'Thuốc nam, món ăn, sinh hoạt'})});
(b.th||[]).forEach(function(t,i){S.push({k:'th',i:i,t:t.t,ch:'Thực hành có hình'})});
(b.thuchanh||[]).forEach(function(t,i){S.push({k:'tc',i:i,t:t.t,ch:'Thực hành từng bước'})});if(b.baitap&&b.baitap.length)S.push({k:'bt',t:'Bài tập tự làm có đáp án',ch:'Thực hành từng bước'});
if(b.logic)S.push({k:'lg',t:'Phân tích logic: tin được tới đâu',ch:'Phân tích logic'});if(b.anh&&[].concat(b.anh).length)S.push({k:'an',t:'Ảnh dẫn chứng',ch:'Bằng chứng'});
S.push({k:'y',t:'Ý chính cần nhớ',ch:'Tóm lại'});if(b.tukho&&b.tukho.length)S.push({k:'tk',t:'Từ khó trong bài',ch:'Tóm lại'});var v=b.vd||[];for(i=0;i<v.length;i++)S.push({k:'vd',a:i,z:i+1,t:'Ví dụ '+(i+1)+'/'+v.length,ch:'Ví dụ'});
S.push({k:'lt',t:'Luyện tập '+b.lt.length+' câu',ch:'Tự kiểm'});if(b.vdg&&b.vdg.length)S.push({k:'vdg',t:'Câu hỏi vận dụng',ch:'Tự kiểm'});S.push({k:'het',t:b.sau?'Bài sau trả lời câu hỏi gì':'Nguồn và bài tiếp theo',ch:'Kết bài'});return S}
function mucluc(S,id,s){var h='',last=null;S.forEach(function(x,i){if(x.ch!==last){if(last!==null)h+='</ol>';h+='<div class="chg">'+esc(x.ch)+'</div><ol start="'+(i+1)+'">';last=x.ch}h+='<li'+(i+1===s?' class="on"':'')+'><a href="#bai/'+id+'/'+(i+1)+'">'+esc(x.t)+'</a></li>'});return h+'</ol>'}
function tach(t){t=String(t);var i=t.indexOf(':');return i>3&&i<90?[t.slice(0,i),t.slice(i+1).trim()]:[t,'']}
function tieude(t){var x=tach(t);return esc(x[0])+(x[1]?'<span class="phu">'+esc(x[1])+'</span>':'')}
function ngan(s){s=String(s).replace(/\s+/g,' ');var c=s.search(/[.:;?!]/);if(c>8&&c<70)return s.slice(0,c);return s.length>60?s.slice(0,57).replace(/\s\S*$/,'')+'…':s}
function bai(id,si){var b=byId[id];if(!b&&TLI[id]){navHtml(mucT(TLI[id].tl).h);m.innerHTML='<p class="mut">Đang tải bài…</p>';var ho=location.hash;tlNap(TLI[id].tl,function(){if(location.hash===ho&&byId[id])bai(id,si)},function(){m.innerHTML='<p>Không tải được bài. Kiểm tra mạng rồi mở lại.</p><p><a class="btn" href="#'+mucT(TLI[id].tl).h+'/'+TLI[id].tl+'">Về mục '+mucT(TLI[id].tl).t+'</a></p>'});return}
if(!b)return home();navHtml(b.tl?mucT(b.tl).h:cdOf(b)?'cd':b.m);markRead(id);var srcs=[],num={};
function add(a){(a||[]).forEach(function(s){if(!(s in num)){num[s]=srcs.length+1;srcs.push(s)}})}
(b.giai||[]).forEach(function(y){add(y[2])});(b.th||[]).forEach(function(t){t.muc.forEach(function(x){add(x[3])})});(b.thuchanh||[]).forEach(function(t){t.buoc.concat(t.mau&&t.mau.buoc||[]).forEach(function(x){add(x.n)});if(t.mau)add(t.mau.n)});if(b.nct)NCT.forEach(function(g){(b.nct[g[0]]||[]).forEach(function(y){add(y[2])})});(b.nam||[]).forEach(function(t){NAM.forEach(function(g){(t[g[0]]||[]).forEach(function(y){add(y[2])})});(t.cach||[]).forEach(function(x){add(x.n)});(t.tranh||[]).forEach(function(y){add(y[2])})});if(b.logic)LG.forEach(function(g){(b.logic[g[0]]||[]).forEach(function(y){add(y[2])})});b.y.forEach(function(y){add(y[2])});(b.vd||[]).forEach(function(v){add(v.n)});
var S=buoc(b),n=S.length,s=Math.max(1,Math.min(n,+si||1)),st=S[s-1],c=cdOf(b),vt=lsGet('hoc_vt',{});if(s>1){vt[id]=s;lsSet('hoc_vt',vt)}
var dsach=b.tl?tlDs(b.tl):c?cdBai(c.k):B.filter(function(x){return x.m===b.m}),vi=dsach.indexOf(b);if(c){var cu=lsGet('hoc_cuoi',{});cu[c.k]=id;lsSet('hoc_cuoi',cu)}
var h='<div class="dong">'+backBtn()+'<span class="bc">'+(c?'<a href="#chuyende">Chuyên đề</a> › <a href="#cd/'+c.k+'">'+esc(c.t)+' (bản đồ)</a> › Bài '+(vi+1)+'/'+dsach.length:'<a href="'+(b.tl?'#'+mucT(b.tl).h+'">'+mucT(b.tl).t+'</a> › <a href="#'+mucT(b.tl).h+'/'+b.tl:'#mang/'+b.m)+'">'+esc(b.tl?tlMon(b.tl):MANG[b.m])+'</a> › Bài '+(vi+1)+'/'+dsach.length)+'</span></div>';
h+='<div class="tien" title="Phần '+s+'/'+n+'"><div style="width:'+Math.round(s/n*100)+'%"></div></div><details class="mlb"><summary>Phần '+s+'/'+n+': '+esc(st.t)+' <span class="mut">(mở mục lục)</span></summary>'+mucluc(S,id,s)+'</details>';
var body='';quiz=null;
if(st.k==='mo'){body='<h1>'+esc(tach(b.t)[0])+'</h1>'+(tach(b.t)[1]?'<p class="phu1">'+esc(tach(b.t)[1])+'</p>':'')+'<p class="tom">'+esc(b.tom)+'</p>'+(b.tl&&mucT(b.tl).h==='ykhoa'?YKHOA.canh(b.gap):'')+(b.nhanh?'<div class="hn"><small>HIỂU NHANH TRONG 1 PHÚT</small>'+mang1(b.nhanh).map(function(x){return '<p>'+lienKet(esc(x))+'</p>'}).join('')+'</div>':'')+(b.sd?'<div class="sdh">Sơ đồ tư duy của bài: chạm nhánh để tới phần đó</div><div id="sdb"></div>':'');if(vt[id]>1&&vt[id]<=n)body+='<div class="row"><a class="btn pri" href="#bai/'+id+'/'+vt[id]+'">Đọc tiếp từ phần '+vt[id]+' →</a></div>';
if(b.hoi)body+='<div class="hoi"><small>BÀI NÀY TRẢ LỜI CÂU HỎI</small>'+lienKet(esc(b.hoi))+'</div>';if(b.noi){var pv=dsach[vi-1];body+='<div class="noi"><small>NỐI TỪ BÀI TRƯỚC'+(pv?': <a href="#bai/'+pv.id+'">bài '+vi+'</a>':'')+'</small>'+lienKet(esc(b.noi))+'</div>'}
body+='<h2>Đường đi của bài ('+n+' bước)</h2><div class="mlo">'+mucluc(S,id,0)+'</div><p class="mut">Mỗi lần đọc một phần. Bấm “Tiếp” ở cuối trang để sang phần sau, hoặc mở mục lục ở đầu trang để nhảy tới phần cần đọc. Số nhỏ trong ngoặc vuông là nguồn: bấm vào để xem nguồn ngay tại chỗ.</p>'}
else if(st.k==='giai'){var y=b.giai[st.i];body=(st.cs>1?'<p class="chq">Chặng '+st.cn+'/'+st.cs+': '+esc(st.ch)+'</p>':'')+'<h2>'+esc(st.t)+'</h2>';if(st.i===0&&b.hc)body+='<div class="hinh">'+b.hc+'</div>';body+=khoi([y[0],bodau(y[1],st.t),y[2]],num)+themHtml(y[3]);if(b.tl){var ch=chang(b)[st.cn-1],sn=S[s];if(ch&&ch[2]&&!(sn&&sn.k==='giai'&&sn.cn===st.cn))body+=nhoH(ch[2])}}
else if(st.k==='th'){var t=b.th[st.i];body='<h2>'+esc(st.t)+'</h2><div class="hinh">'+t.svg+'</div>';t.muc.forEach(function(x){body+=khoi([x[0],x[1]+': '+x[2],x[3]],num)})}
else if(st.k==='nct'){var g0=NCT[st.i];body='<h2>'+g0[1]+'</h2>'+b.nct[g0[0]].map(function(y){return khoi(y,num)+themHtml(y[3])}).join('')}
else if(st.k==='nam'){var tn=b.nam[st.i];body='<h2>'+esc(tn.t)+'</h2>'+(tn.mo?'<p>'+lienKet(esc(tn.mo))+'</p>':'')+themHtml(tn);NAM.forEach(function(g){var a=tn[g[0]];if(a&&a.length)body+='<h3>'+g[1]+'</h3>'+a.map(function(y){return khoi(y,num)+themHtml(y[3])}).join('')});if((tn.cach||[]).length)body+='<h3>Cách làm trong bếp</h3>'+buocHtml(tn.cach,num);if((tn.tranh||[]).length)body+='<h3>Ai không nên dùng, khi nào phải dừng</h3>'+tn.tranh.map(function(y){return khoi(y,num)}).join('');body+=nhoH(tn.nho)}
else if(st.k==='tk'){body='<h2>Từ khó</h2>'+b.tukho.map(function(x){return '<div class="noi"><b>'+esc(x[0])+'</b><br>'+lienKet(esc(x[1]))+(x[2]?'<br><span class="mut">Ví dụ dễ hình dung: '+esc(x[2])+'</span>':'')+'</div>'}).join('')}
else if(st.k==='tc'){var tc=b.thuchanh[st.i];body='<h2>'+esc(tc.t)+'</h2>'+(tc.can?'<p><b>Chuẩn bị:</b> '+lienKet(esc(tc.can))+'</p>':'')+(tc.antoan?'<div class="y PD"><b>An toàn:</b> '+esc(tc.antoan)+'</div>':'')+buocHtml(tc.buoc,num);if(tc.mau)body+='<h2>Ví dụ làm trọn</h2><div class="vd"><p><b>'+esc(tc.mau.t)+'</b>'+supH(tc.mau.n,num)+'</p>'+buocHtml(tc.mau.buoc||[],num)+themHtml(tc.mau)+(tc.mau.ket?'<p><b>Kết quả:</b> '+lienKet(esc(tc.mau.ket))+'</p>':'')+'</div>';body+=nhoH(tc.nho)}
else if(st.k==='bt'){body='<h2>Bài tập tự làm</h2><p class="mut">Làm ra giấy trước, rồi mở đáp án để so.</p>'+b.baitap.map(function(x,i){return '<div class="vdg"><p><b>Bài '+(i+1)+'.</b> '+lienKet(esc(x.q))+'</p><details><summary>Xem đáp án</summary><p>'+lienKet(esc(x.da))+'</p>'+themHtml(x)+'</details></div>'}).join('')}
else if(st.k==='lg'){body='<h2>Phân tích logic</h2>';LG.forEach(function(g){var a=b.logic[g[0]];if(!a||!a.length)return;body+='<h3>'+g[1]+'</h3>'+a.map(function(y){return khoi(y,num)+themHtml(y[3])}).join('')});body+=nhoH(b.logic.nho)}
else if(st.k==='an'){body='<h2>Ảnh dẫn chứng</h2>'+mang1(b.anh).map(anhHtml).join('')}
else if(st.k==='y'){body='<h2>Ý chính cần nhớ</h2>';b.y.forEach(function(y){body+=khoi(y,num)})}
else if(st.k==='vd'){body='<h2>'+esc(st.t)+'</h2>';b.vd.slice(st.a,st.z).forEach(function(v){var that=v.n&&v.n.length;body+='<div class="vd'+(that?' that':'')+'"><small>'+(that?'VÍ DỤ CÓ THẬT (có nguồn)':'VÍ DỤ MINH HOẠ (do web soạn, không phải dữ kiện có nguồn)')+'</small>'+lienKet(esc(v.t))+supH(v.n,num)+'</div>'})}
else if(st.k==='lt'){body='<h2>Luyện tập</h2><p class="mut">Chọn một đáp án. Web sẽ cho biết đúng hay sai và giải thích vì sao.</p>';b.lt.forEach(function(q,qi){body+=cauHtml(b.id,qi,q)});body+='<p id="kq" class="kq"></p>';quiz={mode:'bai',id:b.id,n:b.lt.length,done:0,ok:0}}
else if(st.k==='vdg'){body='<h2>Câu hỏi vận dụng</h2><p class="mut">Tự suy nghĩ hoặc viết câu trả lời vào ô bên dưới (chỉ lưu trên máy này), rồi mở gợi ý để so sánh.</p>';var gc=lsGet('hoc_ghi',{});
b.vdg.forEach(function(v,i){var k=b.id+'_'+i;body+='<div class="vdg"><p><b>'+esc(v.q)+'</b></p><textarea data-k="'+k+'" rows="3" placeholder="Câu trả lời của bạn…">'+esc(gc[k]||'')+'</textarea><details><summary>Xem gợi ý</summary><p>'+esc(v.g)+'</p></details></div>'})}
else{var p=dsach[vi-1],nx=dsach[vi+1];body='<h2>Xong bài '+(vi+1)+'/'+dsach.length+'</h2>'+(b.sau?'<div class="hoi"><small>BÀI SAU TRẢ LỜI CÂU HỎI</small>'+lienKet(esc(b.sau))+'</div>':'')+'<div class="row">'+(nx?'<a class="btn pri" href="#bai/'+nx.id+'">Bài sau: '+esc(ngan(nx.t))+' →</a>':'')+(p?'<a class="btn" href="#bai/'+p.id+'">← Bài trước</a>':'')+'<a class="btn" href="'+(b.tl?'#'+mucT(b.tl).h+'/'+b.tl:c?'#cd/'+c.k:'#mang/'+b.m)+'">'+(b.tl?'Về môn '+esc(tlMon(b.tl)):c?'Mục lục chuyên đề':'Danh sách bài của mảng')+'</a></div>';
if(b.lq&&b.lq.length){body+='<h2>Bài liên quan</h2>';b.lq.forEach(function(l){if(bk(l))body+=card(bk(l))})}
body+='<details class="nguon"><summary>Nguồn của bài ('+srcs.length+')</summary><ol class="src">'+srcs.map(function(x,i){return '<li id="n-'+(i+1)+'">'+srcHtml(x)+'</li>'}).join('')+'</ol></details>'}
h+='<div class="buoc">'+body+'</div>';
h+='<div class="chan">'+(s>1?'<a class="btn" href="#bai/'+id+'/'+(s-1)+'">← Trước</a>':'<span></span>')+(s<n?'<a class="btn pri" href="#bai/'+id+'/'+(s+1)+'">Tiếp →<small>'+esc(ngan(S[s].t))+'</small></a>':'')+'</div>';
m.innerHTML=h;m.__src=srcs;var sb=document.getElementById('sdb');if(sb)SODO.ve(sb,sdBai(b,S,m.clientWidth>=720))}
var quiz=null;
function luyen(k){navHtml('luyen');var pool=[];B.forEach(function(b){if(k==='all'||b.m===k)b.lt.forEach(function(c,qi){pool.push([b,qi])})});
for(var i=pool.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=pool[i];pool[i]=pool[j];pool[j]=t}pool=pool.slice(0,10);
var h='<h1>Luyện tập: '+(k==='all'?'trộn cả 4 mảng':MANG[k])+'</h1><p class="mut">10 câu lấy ngẫu nhiên. Mỗi câu ghi tên bài gốc để bạn mở lại đọc khi trả lời sai.</p>';
pool.forEach(function(x,n){var c=x[0].lt[x[1]];var s=cauHtml(x[0].id,x[1],c);s=s.replace('<b>Câu '+(x[1]+1)+'.</b>','<b>Câu '+(n+1)+'.</b>');h+=s.replace('<div class="gi"','<p class="mut nho">Từ bài: <a href="#bai/'+x[0].id+'">'+esc(x[0].t)+'</a></p><div class="gi"')});
h+='<p id="kq" class="kq"></p><div class="row"><a class="btn pri" href="#luyen/'+k+'" id="lai">Làm lượt mới</a></div>';m.innerHTML=h;quiz={mode:'mix',n:pool.length,done:0,ok:0}}
m.addEventListener('click',function(e){var t=e.target;
if(t.getAttribute&&t.getAttribute('data-n')){e.preventDefault();var k=+t.getAttribute('data-n'),blk=t.closest('.lam li,.y,.vd'),src=(m.__src||[])[k-1];if(!blk||!src)return;var ex=blk.querySelector('.ng[data-k="'+k+'"]');if(ex){ex.parentNode.removeChild(ex);return}var d=document.createElement('div');d.className='ng';d.setAttribute('data-k',k);d.innerHTML='<b>['+k+']</b> '+srcHtml(src);blk.appendChild(d);return}
if(t.id==='ve'){e.preventDefault();quayLai();return}
if(t.getAttribute&&t.getAttribute('data-to')){e.preventDefault();var s=document.getElementById(t.getAttribute('data-to'));if(s)s.scrollIntoView();return}
if(t.id==='lai'&&location.hash==t.getAttribute('href')){e.preventDefault();route();return}
var op=t.closest?t.closest('.op'):null;if(!op)return;var cau=op.parentNode;if(cau.getAttribute('data-xong'))return;
var b=byId[cau.getAttribute('data-id')],qi=+cau.getAttribute('data-qi'),c=b.lt[qi],o=+op.getAttribute('data-o'),dung=o===c.d;
cau.setAttribute('data-xong','1');var ops=cau.querySelectorAll('.op');for(var i=0;i<ops.length;i++){var oo=+ops[i].getAttribute('data-o');if(oo===c.d)ops[i].className+=' dung';else if(oo===o)ops[i].className+=' sai';ops[i].disabled=true}
var gi=cau.querySelector('.gi');gi.hidden=false;gi.className='gi '+(dung?'ok':'no');gi.innerHTML='<b>'+(dung?'Đúng rồi.':'Chưa đúng.')+'</b> '+esc(c.g);
if(quiz){quiz.done++;if(dung)quiz.ok++;if(quiz.done===quiz.n){var kq=document.getElementById('kq');kq.textContent='Kết quả: đúng '+quiz.ok+' trên '+quiz.n+' câu.'+(quiz.ok===quiz.n?' Rất tốt!':' Hãy đọc lại phần giải thích của những câu sai.');
if(quiz.mode==='bai'){var d=diem();d[quiz.id]=quiz.ok;lsSet('hoc_diem',d)}}}});
m.addEventListener('input',function(e){var k=e.target.getAttribute&&e.target.getAttribute('data-k');if(!k)return;var g=lsGet('hoc_ghi',{});g[k]=e.target.value;lsSet('hoc_ghi',g)});
function nguon(){navHtml('nguon');var ks=Object.keys(N).sort(function(a,b){return N[a].t.localeCompare(N[b].t)});
var h='<h1>Tất cả nguồn ('+ks.length+')</h1><p class="mut">Gồm mục từ Bách khoa Triết học Stanford (SEP), Bách khoa Triết học Internet (IEP), bài nghiên cứu đã bình duyệt (có mã DOI), tài liệu của các tổ chức như WHO, và sách học thuật. Nguồn được đối chiếu ngày 17/12/2026.</p><ol class="src">'+ks.map(function(k){return '<li>'+srcHtml(k)+'</li>'}).join('')+'</ol>';m.innerHTML=h}
function text(b){return [b.t,b.tom,MANG[b.m]].concat((b.giai||[]).map(function(y){return y[1]}),b.y.map(function(y){return y[1]}),(b.vd||[]).map(function(v){return v.t}),b.lt.map(function(c){return c.q})).join(' ')}
var cache={};
function tim(s){var low=String(s).normalize('NFC').toLowerCase().trim(),t=bo(s).trim();if(!t){route();return}navHtml('');var acc=low!==t;var f=acc?function(x){return String(x).normalize('NFC').toLowerCase()}:bo;var ws=f(low).split(/\s+/);
var res=B.map(function(b){var key=(acc?'a':'b')+b.id;var all=cache[key]||(cache[key]=f(text(b)));var tt=f(b.t+' '+b.tom);var sc=0;for(var i=0;i<ws.length;i++){if(all.indexOf(ws[i])<0)return null;sc+=(tt.indexOf(ws[i])>=0?5:1)}return{b:b,sc:sc}}).filter(Boolean).sort(function(a,c){return c.sc-a.sc});
var ph=ws.join(' ');if(ws.length>1){var r2=res.filter(function(r){return cache[(acc?'a':'b')+r.b.id].indexOf(ph)>=0});if(r2.length)res=r2}
var h='<h1>Tìm “'+esc(s)+'”: '+res.length+' bài</h1>';var yk=[];for(var yi in TLI){var yt=f(TLI[yi].t+' '+TLI[yi].hoi+' '+tlMon(TLI[yi].tl));if(ws.every(function(w){return yt.indexOf(w)>=0}))yk.push(TLI[yi])}h=h.replace(': '+res.length+' bài',': '+(res.length+yk.length)+' bài');yk.forEach(function(b){h+=card(b)});res.forEach(function(r){h+=card(r.b)});if(!res.length&&!yk.length)h+='<p class="mut">Không thấy bài nào. Thử từ khác, hoặc bỏ bớt từ.</p>';m.innerHTML=h}
var tmr;q.addEventListener('input',function(){clearTimeout(tmr);tmr=setTimeout(function(){tim(q.value)},250)});
function hkey(h){return decodeURIComponent((h||'').replace(/^#/,''))}
function chaVe(h){var p=hkey(h).split('/');if(p[0]==='bai'&&TLI[p[1]])return '#'+mucT(TLI[p[1]].tl).h+'/'+TLI[p[1]].tl;if(p[0]==='bai'&&byId[p[1]]){var c=cdOf(byId[p[1]]);return c?'#cd/'+c.k:'#mang/'+byId[p[1]].m}if(p[0]==='cd')return '#chuyende';return '#'}
function ssGet(k,d){try{var v=sessionStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}}
function ssSet(k,v){try{sessionStorage.setItem(k,JSON.stringify(v))}catch(e){}}
var ST=ssGet('hoc_st',[]),POS=ssGet('hoc_pos',{}),bam=false,bamT;
function baiCua(h){var p=hkey(h).split('/');return p[0]==='bai'?p[1]:null}
function quayLai(){var cur=hkey(location.hash),L=baiCua(cur),k=0;for(var i=ST.length-1;i>=0;i--){k++;var x=ST[i];if(L?baiCua(x)!==L:x!==cur){history.go(-k);return}}
bam=true;location.hash=chaVe(location.hash)}
document.addEventListener('click',function(e){var a=e.target.closest?e.target.closest('a[href^="#"]'):null;if(!a||a.getAttribute('data-n')||a.getAttribute('data-to'))return;if(a.getAttribute('href')===(location.hash||'#'))return;bam=true;clearTimeout(bamT);bamT=setTimeout(function(){bam=false},1500)},true);
try{history.scrollRestoration='manual'}catch(e){}
function route(){var h=hkey(location.hash);if(q.value&&h)q.value='';var p=h.split('/');
if(p[0]==='bai')bai(p[1],p[2]);else if(p[0]==='tusach'){navHtml('tusach');TUSACH.trang(m)}else if(p[0]==='tamlinh'){navHtml('tamlinh');TAMLINH.trang(m,p[1],p.slice(2).join('/'))}else if(p[0]==='ykhoa'){navHtml('ykhoa');YKHOA.trang(m,p[1])}else if(p[0]==='chuyende')chuyende();else if(p[0]==='cd')cdTrang(p[1]);else if(p[0]==='mang'&&MANG[p[1]])mang(p[1]);else if(p[0]==='luyen'&&(MANG[p[1]]||p[1]==='all'))luyen(p[1]);else if(p[0]==='nguon')nguon();else home()}
window.addEventListener('hashchange',function(e){var old=hkey((e.oldURL||'').split('#')[1]||''),cur=hkey(location.hash);POS[old]=window.scrollY||0;
if(bam){ST.push(old);if(ST.length>200)ST=ST.slice(-200)}else{var i=ST.lastIndexOf(cur);if(i>=0)ST=ST.slice(0,i)}
ssSet('hoc_st',ST);ssSet('hoc_pos',POS);var dung=bam;bam=false;route();window.scrollTo(0,dung?0:(POS[cur]||0))});
route();
})();
