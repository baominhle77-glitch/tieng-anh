(function(){
var MANG={ht:"Tư duy hệ thống",tl:"Tâm lý học",xh:"Bản chất xã hội",tr:"Triết học"};
var NHAN={BC:"BẰNG CHỨNG",GT:"GIẢ THUYẾT",PD:"PHỎNG ĐOÁN"};
var B=window.BAI,N=window.NGUON,byId={};B.forEach(function(b){byId[b.id]=b});
var m=document.getElementById('m'),q=document.getElementById('q'),nav=document.getElementById('nav');
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function bo(s){return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').toLowerCase()}
function link(k){var s=N[k];if(s.d)return 'https://doi.org/'+s.d;return s.u||''}
function srcHtml(k){var s=N[k],l=link(k);return esc(s.t)+(l?' <a href="'+esc(l)+'" target="_blank" rel="noopener">Mở nguồn</a>':' <span class="mut">(sách in)</span>')}
function readSet(){try{return JSON.parse(localStorage.getItem('hoc_da_doc')||'{}')}catch(e){return{}}}
function markRead(id){var r=readSet();r[id]=1;try{localStorage.setItem('hoc_da_doc',JSON.stringify(r))}catch(e){}}
var fs=18;try{fs=+localStorage.getItem('hoc_co')||18}catch(e){}
function setFs(v){fs=Math.max(15,Math.min(26,v));document.body.style.fontSize=fs+'px';try{localStorage.setItem('hoc_co',fs)}catch(e){}}
setFs(fs);
document.getElementById('bA').onclick=function(){setFs(fs-1)};document.getElementById('bB').onclick=function(){setFs(fs+1)};
function navHtml(cur){var h='<a href="#" class="'+(cur==='home'?'on':'')+'">Trang đầu</a>';for(var k in MANG)h+='<a href="#mang/'+k+'" class="'+(cur===k?'on':'')+'">'+MANG[k]+'</a>';h+='<a href="#nguon" class="'+(cur==='nguon'?'on':'')+'">Nguồn</a>';nav.innerHTML=h}
function card(b,hl){var r=readSet();return '<a class="card" href="#bai/'+b.id+'"><b><span class="tag">'+MANG[b.m]+'</span>'+(hl?hl(b.t):esc(b.t))+(r[b.id]?'<span class="done">✓</span>':'')+'</b><span>'+(hl?hl(b.tom):esc(b.tom))+'</span></a>'}
function home(){navHtml('home');var h='<h1>Góc tự học: hệ thống, tâm lý, xã hội, triết học</h1>'+
'<p class="tom">'+B.length+' bài ngắn, viết cho người ngoài ngành. Mỗi ý đều ghi nguồn; ý nào không tìm được nguồn uy tín thì không đưa vào.</p>'+
'<h2>Cách đọc nhãn</h2>'+
'<div class="y BC"><span class="lb BC">BẰNG CHỨNG</span>Điều có dữ liệu nghiên cứu ủng hộ vững, hoặc là điều nguồn thật sự viết (ví dụ: “Kant cho rằng…” là sự thật về tác phẩm của Kant, không có nghĩa ý của Kant chắc chắn đúng).</div>'+
'<div class="y GT"><span class="lb GT">GIẢ THUYẾT</span>Lý thuyết, cách giải thích có cơ sở nhưng còn tranh luận hoặc chưa được kiểm chứng đủ.</div>'+
'<div class="y PD"><span class="lb PD">PHỎNG ĐOÁN</span>Ý mang tính suy đoán, khó kiểm chứng.</div>'+
'<div class="vd"><small>VÍ DỤ MINH HOẠ</small>Khung vàng là ví dụ đời thường do web soạn để dễ hiểu, không phải dữ kiện có nguồn.</div>'+
'<h2>Các mảng</h2>';
for(var k in MANG){var n=B.filter(function(b){return b.m===k}).length;h+='<a class="card" href="#mang/'+k+'"><b class="big">'+MANG[k]+'</b><span>'+n+' bài</span></a>'}
h+='<p class="mut">Mẹo: gõ từ khoá vào ô tìm kiếm, có dấu hay không dấu đều được.</p>';m.innerHTML=h}
function mang(k){navHtml(k);var h='<h1>'+MANG[k]+'</h1>';B.filter(function(b){return b.m===k}).forEach(function(b){h+=card(b)});m.innerHTML=h}
function bai(id){var b=byId[id];if(!b)return home();navHtml(b.m);markRead(id);var srcs=[],num={};
b.y.forEach(function(y){y[2].forEach(function(s){if(!(s in num)){num[s]=srcs.length+1;srcs.push(s)}})});
var h='<p class="mut"><a href="#mang/'+b.m+'">'+MANG[b.m]+'</a></p><h1>'+esc(b.t)+'</h1><p class="tom">'+esc(b.tom)+'</p>';
b.y.forEach(function(y){h+='<div class="y '+y[0]+'"><span class="lb '+y[0]+'">'+NHAN[y[0]]+'</span>'+esc(y[1])+' <sup>'+y[2].map(function(s){return '<a href="#n-'+num[s]+'" onclick="document.getElementById(\'n-'+num[s]+'\').scrollIntoView();return false">['+num[s]+']</a>'}).join('')+'</sup></div>'});
if(b.vd)h+='<div class="vd"><small>VÍ DỤ MINH HOẠ (không phải dữ kiện có nguồn)</small>'+esc(b.vd)+'</div>';
if(b.lq&&b.lq.length){h+='<h2>Bài liên quan</h2>';b.lq.forEach(function(l){if(byId[l])h+=card(byId[l])})}
h+='<h2>Nguồn</h2><ol class="src">'+srcs.map(function(s,i){return '<li id="n-'+(i+1)+'">'+srcHtml(s)+'</li>'}).join('')+'</ol>';
var i=B.indexOf(b),p=B[i-1],n=B[i+1];h+='<div class="row">'+(p&&p.m===b.m?'<a class="btn" href="#bai/'+p.id+'">← Bài trước</a>':'')+(n&&n.m===b.m?'<a class="btn" href="#bai/'+n.id+'">Bài sau →</a>':'')+'</div>';
m.innerHTML=h;window.scrollTo(0,0)}
function nguon(){navHtml('nguon');var ks=Object.keys(N).sort(function(a,b){return N[a].t.localeCompare(N[b].t)});
var h='<h1>Tất cả nguồn ('+ks.length+')</h1><p class="mut">Gồm mục từ Bách khoa Triết học Stanford (SEP), Bách khoa Triết học Internet (IEP), bài nghiên cứu đã bình duyệt (có mã DOI) và sách học thuật. Các nguồn đã được đối chiếu ngày 17/12/2026.</p><ol class="src">'+ks.map(function(k){return '<li>'+srcHtml(k)+'</li>'}).join('')+'</ol>';m.innerHTML=h}
function tim(s){var low=String(s).normalize('NFC').toLowerCase().trim(),t=bo(s).trim();if(!t){route();return}navHtml('');var f=(low!==t)?function(x){return String(x).normalize('NFC').toLowerCase()}:bo;var ws=f(low).split(/\s+/);
var res=B.map(function(b){var all=f(b.t+' '+b.tom+' '+b.y.map(function(y){return y[1]}).join(' ')+' '+b.vd+' '+MANG[b.m]);var tt=f(b.t);var sc=0;for(var i=0;i<ws.length;i++){if(all.indexOf(ws[i])<0)return null;sc+=(tt.indexOf(ws[i])>=0?5:1)}return{b:b,sc:sc}}).filter(Boolean).sort(function(a,c){return c.sc-a.sc});
var h='<h1>Tìm “'+esc(s)+'”: '+res.length+' bài</h1>';res.forEach(function(r){h+=card(r.b)});if(!res.length)h+='<p class="mut">Không thấy bài nào. Thử từ khác, hoặc bỏ bớt từ.</p>';m.innerHTML=h}
var tmr;q.addEventListener('input',function(){clearTimeout(tmr);tmr=setTimeout(function(){tim(q.value)},200)});
function route(){var h=decodeURIComponent(location.hash.slice(1));if(q.value&&h)q.value='';var p=h.split('/');
if(p[0]==='bai')bai(p[1]);else if(p[0]==='mang'&&MANG[p[1]])mang(p[1]);else if(p[0]==='nguon')nguon();else home()}
window.addEventListener('hashchange',route);route();
})();
