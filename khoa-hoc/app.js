/* Khoa học cho bé – đọc bằng giọng tiếng Việt của máy (iPad). Không dùng regex Unicode để chạy được Safari 16. */
(function(){'use strict';
var KEY='kh';var S={};try{S=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){S={}}if(S.gvv!==2){delete S.gv;S.gvv=2}
S.d=S.d||{};S.st=S.st||0;S.y=S.y||1;
function store(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
var $m=document.getElementById('m');
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
function R(a){return a[Math.floor(Math.random()*a.length)]}
function addRow(p){var r=el('div','row');for(var i=1;i<arguments.length;i++)r.appendChild(arguments[i]);p.appendChild(r);return r}
function btn(c,h,f){var b=el('button',c,h);b.onclick=f;return b}
/* ---- giọng đọc ---- */
var vvoice=null,hasVoice=false,tok=0,lastSay=[],VIS=[];
function pick(){try{VIS=speechSynthesis.getVoices().filter(function(x){return /^vi/i.test(x.lang)});
 vvoice=VIS.filter(function(x){return x.name===S.vn})[0]||VIS.filter(function(x){return /enhanced|premium|nâng cao|cao cấp/i.test(x.name)})[0]||VIS.filter(function(x){return x.localService})[0]||VIS[0]||null;hasVoice=!!vvoice}catch(e){}}
try{pick();speechSynthesis.onvoiceschanged=pick}catch(e){}
function say(list,cb){var my=++tok;lastSay=[].concat(list);var done=false;
 function end(){if(done||my!==tok)return;done=true;if(cb)cb()}
 try{try{window.AU&&AU.stop()}catch(e){}speechSynthesis.cancel();var a=[].concat(list).filter(Boolean);if(!a.length){end();return}
  var it=a.map(function(t){return{t:String(t),l:'vi'}});
  if((S.gv===1||(S.gv!==0&&window.AU_VI==='hoaimy'))&&window.AU&&AU.can(it)){AU.play(it,(S.rate||.85)/.85,end,function(){if(my===tok){try{tts(a,end)}catch(e){setTimeout(end,300)}}});return}
  tts(a,end);
 }catch(e){setTimeout(end,300)}}
function tts(a,end){try{speechSynthesis.cancel();
  a.forEach(function(t,i){t=String(t).normalize('NFC');var u=new SpeechSynthesisUtterance(t);u.lang='vi-VN';if(vvoice)u.voice=vvoice;u.rate=S.rate||.85;if(i===a.length-1){u.onend=end;u.onerror=end}speechSynthesis.speak(u)});
  setTimeout(end,1500+a.join(' ').length*110);
 }catch(e){setTimeout(end,300)}}
function hush(){tok++;try{window.AU&&AU.stop()}catch(e){}try{speechSynthesis.cancel()}catch(e){}}
var unlocked=false;['pointerdown','touchend','click'].forEach(function(ev){document.addEventListener(ev,function(){if(unlocked)return;unlocked=true;try{var u=new SpeechSynthesisUtterance(' ');u.volume=0;u.lang='vi-VN';speechSynthesis.speak(u)}catch(e){}},true)});
document.getElementById('bSay').onclick=function(){say(lastSay)};
document.getElementById('bHome').onclick=function(){home()};
function txt(s){return String(s).split('#')}
/* chữ đọc: thay số điện thoại để máy đọc từng chữ số */
function rd(s){return String(s).replace(/\b115\b/g,'một một năm').replace(/\b114\b/g,'một một bốn').replace(/\b113\b/g,'một một ba')}
function praise(){return R(['Giỏi quá!','Đúng rồi!','Con làm tốt lắm!','Hoan hô!','Tuyệt vời!'])}
/* ---- khung ---- */
function frame(title){$m.innerHTML='';var h=el('div');h.innerHTML='<h2>'+esc(title)+'</h2><div class="bar"><i style="width:0"></i></div>';$m.appendChild(h);var body=el('div');$m.appendChild(body);return{body:body,bar:h.querySelector('.bar i')}}
function Y(){return window.KH[S.y]}
/* 1. Xem và nghe */
function learn(L,done){var F=frame('👀 '+L.t),k=0;
 function show(){if(k>=L.y.length){done();return}F.bar.style.width=(k/L.y.length*100)+'%';var it=L.y[k];F.body.innerHTML='';
  var c=el('div','card');c.style.textAlign='center';c.innerHTML='<div class="e">'+it[0]+'</div><div class="line">'+esc(it[1])+'</div>';c.onclick=function(){say(it[1])};F.body.appendChild(c);
  var nx=btn('go','Tiếp ▶',function(){k++;show()});nx.disabled=true;
  addRow(F.body,btn('','🔊 Nghe lại',function(){say(it[1])}),nx);
  say(it[1],function(){nx.disabled=false});setTimeout(function(){nx.disabled=false},6000)}
 show()}
/* 2. Đố vui */
function quiz(title,items,done){if(!items.length){done(0,0);return}var F=frame(title),k=0,stars=0;
 function next(){if(k>=items.length){done(stars,items.length);return}F.bar.style.width=(k/items.length*100)+'%';var q=items[k],tried=false;F.body.innerHTML='';
  F.body.appendChild(el('div','q',esc(q[0])));
  var opts=shuf(q.slice(1).map(function(o,i){var p=txt(o);return{e:p[0],t:p[1],ok:i===0}}));var bs=[];
  opts.forEach(function(o){var b=el('button','opt','<span class="e">'+o.e+'</span><span class="w">'+esc(o.t)+'</span>');bs.push(b);
   b.onclick=function(){if(o.ok){b.classList.add('right');if(!tried)stars++;bs.forEach(function(x){x.disabled=true});say([praise(),rd(o.t)],function(){k++;next()})}
    else{tried=true;b.classList.add('wrong');b.disabled=true;say(['Chưa đúng rồi.','Con thử lại nhé.'])}};
   F.body.appendChild(b)});
  addRow(F.body,btn('','🔊 Nghe lại',readQ));
  function readQ(){var i=0;var parts=[rd(q[0])];opts.forEach(function(o){parts.push(rd(o.t))});
   hush();function step(){bs.forEach(function(b,j){b.classList.toggle('on',j===i-1)});if(i>=parts.length){bs.forEach(function(b){b.classList.remove('on')});return}var s=parts[i];i++;say(s,step)}
   step()}
  readQ()}
 next()}
/* 3. Nên hay không nên */
function nennot(items,done){if(!items.length){done(0,0);return}var F=frame('👍 Nên hay không nên?'),k=0,stars=0;
 function next(){if(k>=items.length){done(stars,items.length);return}F.bar.style.width=(k/items.length*100)+'%';var it=items[k],p=txt(it[0]),tried=false;F.body.innerHTML='';
  var c=el('div','card');c.style.textAlign='center';c.innerHTML='<div class="e">'+p[0]+'</div><div class="line">'+esc(p[1])+'</div>';c.onclick=function(){say(p[1])};F.body.appendChild(c);
  function ans(v,b){if(v===it[1]){b.classList.add('right');if(!tried)stars++;say([praise(),(it[1]?'Nên ':'Không nên ')+p[1].charAt(0).toLowerCase()+p[1].slice(1)],function(){k++;next()})}else{tried=true;b.classList.add('wrong');say('Chưa đúng. Con nghĩ lại nhé.')}}
  var y=el('button','nn','👍 Nên');y.onclick=function(){ans(1,y)};var n=el('button','nn','👎 Không nên');n.onclick=function(){ans(0,n)};
  addRow(F.body,y,n);addRow(F.body,btn('','🔊 Nghe lại',function(){say([p[1],'Việc này nên làm hay không nên?'])}));
  say([p[1],'Việc này nên làm hay không nên?'])}
 next()}
function finish(L,i,stars,n){S.st+=stars;S.d[S.y+'-'+i]=1;store();$m.innerHTML='';
 var c=el('div','card','<div class="q">'+'⭐'.repeat(Math.max(1,Math.min(5,Math.round(stars/Math.max(1,n)*5))))+'</div><div class="q">Xong bài '+esc(L.t)+'!</div><div class="q">Con có tất cả '+S.st+' ⭐</div>');$m.appendChild(c);
 addRow(c,btn('go','Về trang đầu',home));say(['Hoan hô! Con học xong bài '+L.t+'.','Con được '+stars+' sao.'])}
function poolOf(c,key){var a=[];Y().bai.forEach(function(b){if(b.c===c&&b[key])a=a.concat(b[key])});return a}
function lesson(i){hush();var L=Y().bai[i];
 if(L.on){var q=shuf(poolOf(L.c,'q')).slice(0,6),nn=shuf(poolOf(L.c,'nn')).slice(0,6);
  quiz('🧠 '+L.t,q,function(s1,n1){nennot(nn,function(s2,n2){finish(L,i,s1+s2,n1+n2)})});return}
 learn(L,function(){quiz('🧠 Đố vui: '+L.t,shuf(L.q||[]),function(s1,n1){nennot(shuf(L.nn||[]),function(s2,n2){finish(L,i,s1+s2,n1+n2)})})})}
function nextLesson(){var b=Y().bai;for(var i=0;i<b.length;i++)if(!S.d[S.y+'-'+i])return i;return 0}
function sources(i){hush();var L=Y().bai[i],NG=window.KH.NG;$m.innerHTML='';var c=el('div','card src');
 c.innerHTML='<h2>📚 Nguồn bài '+esc(L.t)+'</h2><p class="par">Mỗi câu trong bài lấy từ các nguồn dưới đây (đọc ngày 16–17/12/2026). Câu đố là tự viết, chỉ hỏi lại ý đã có nguồn.</p>';
 var ks=(L.n||[]).concat([Y().ml||'ml']);ks.forEach(function(k){var s=NG[k];if(s)c.appendChild(el('p','par','<a href="'+esc(s.u)+'" target="_blank" rel="noopener">'+esc(s.t)+'</a>'))});
 $m.appendChild(c);addRow(c,btn('go','Về trang đầu',home))}
function home(){hush();$m.innerHTML='';var y=Y(),ni=nextLesson();
 if(!hasVoice)$m.appendChild(el('div','note','🔈 Máy chưa thấy giọng đọc tiếng Việt. Bố mẹ vào Cài đặt → Trợ năng → Nội dung được đọc → Giọng nói → Tiếng Việt, tải một giọng (ví dụ Linh), rồi mở lại trang.'));
 var yr=el('div','row');[1,2,3,4,5].forEach(function(n){if(!window.KH[n])return;var b=btn(n===S.y?'go':'','Năm '+n,function(){S.y=n;store();home()});yr.appendChild(b)});$m.appendChild(yr);
 var g0=el('div','card');g0.style.textAlign='center';g0.innerHTML='<div class="q">Bài tiếp theo: '+esc(y.bai[ni].t)+'</div>';addRow(g0,btn('go','▶ Học tiếp',function(){lesson(ni)}));$m.appendChild(g0);
 y.cd.forEach(function(name,c){$m.appendChild(el('div','cd',esc('Chủ đề '+(c+1)+': '+name)));var g=el('div','grid');
  y.bai.forEach(function(L,i){if(L.c!==c)return;var b=el('button','les','<span>'+(S.d[S.y+'-'+i]?'⭐ ':'')+esc(L.t)+'</span><small>Bài '+(i+1)+'</small>');b.onclick=function(){lesson(i)};g.appendChild(b)});$m.appendChild(g)});
 var p=el('div','note');p.innerHTML='<b>Dành cho bố mẹ:</b> bài học theo môn Tự nhiên và Xã hội 1 (chương trình GDPT 2018, sách Kết nối tri thức). Bấm tên bài dưới đây để xem nguồn của từng bài.';$m.appendChild(p);
 var g2=el('div','row');y.bai.forEach(function(L,i){if(L.on)return;var b=el('button','','📚 '+(i+1));b.style.minHeight='44px';b.style.fontSize='16px';b.onclick=function(){sources(i)};g2.appendChild(b)});$m.appendChild(g2);
 if(VIS.length>1){var s=el('select');s.style.fontSize='18px';VIS.forEach(function(v){var o=el('option',null,esc(v.name));o.value=v.name;if(vvoice&&v.name===vvoice.name)o.selected=true;s.appendChild(o)});s.onchange=function(){S.vn=s.value;store();pick();say('Xin chào, mình là giọng đọc mới.')};var w=el('div','note','Giọng đọc: ');w.appendChild(s);$m.appendChild(w)}
 say('Chào Boo-Shin-Tủn! Hôm nay mình học bài '+y.bai[ni].t+'. Bấm nút Học tiếp nhé.')}
window.KHAPP={lesson:lesson,home:home,S:S};
home();
})();
