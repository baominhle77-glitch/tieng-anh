'use strict';
/* ===== Lưu tiến độ ===== */
const YQ=+((location.search.match(/[?&]y=(\d)/)||[])[1]||1);const YR=window.VAN[YQ]?YQ:1;
let S={};try{S=JSON.parse(localStorage.getItem('van'+YR)||'{}')||{}}catch(e){}if(S.gvv!==2){delete S.gv;S.gvv=2}
S.d=S.d||{};S.st=S.st||0;S.y=S.y||1;
function store(){try{localStorage.setItem('van'+YR,JSON.stringify(S))}catch(e){}}
const $m=document.getElementById('m');
const R=a=>a[Math.floor(Math.random()*a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const uniq=a=>[...new Set(a)];
function el(t,c,h){const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
function esc(s){return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
/* ===== Giọng đọc tiếng Việt ===== */
let vvoice=null,hasVoice=false,tok=0,lastSay=[];
let VIS=[];function pick(){try{VIS=speechSynthesis.getVoices().filter(x=>/^vi/i.test(x.lang));vvoice=VIS.find(x=>x.name===S.vn)||VIS.find(x=>/enhanced|premium|nâng cao|cao cấp/i.test(x.name))||VIS.find(x=>x.localService)||VIS[0]||null;hasVoice=!!vvoice}catch(e){}}
try{pick();speechSynthesis.onvoiceschanged=pick}catch(e){}
function tts(a,end){a.forEach((t,i)=>{t=String(t).normalize('NFC');if(/^[^\s.,!?;:…]+$/.test(t))t+='.';const u=new SpeechSynthesisUtterance(t);u.lang='vi-VN';if(vvoice)u.voice=vvoice;u.rate=S.rate||.85;if(i===a.length-1){u.onend=end;u.onerror=end}speechSynthesis.speak(u)});
  const ms=1500+a.join(' ').length*110;setTimeout(end,ms)}
function say(list,cb){const my=++tok;lastSay=[].concat(list);let done=false;const end=()=>{if(done||my!==tok)return;done=true;cb&&cb()};
 try{try{window.AU&&AU.stop()}catch(e){}speechSynthesis.cancel();const a=[].concat(list).filter(Boolean);if(!a.length){end();return}
  const it=a.map(t=>({t:String(t),l:'vi'}));
  if(S.gv!==0&&window.AU&&AU.can(it)){AU.play(it,(S.rate||.85)/.85,end,()=>{if(my===tok){try{tts(a,end)}catch(e){setTimeout(end,300)}}});return}
  tts(a,end);
 }catch(e){setTimeout(end,300)}}
function hush(){tok++;try{window.AU&&AU.stop()}catch(e){}try{speechSynthesis.cancel()}catch(e){}}
let unlocked=false;['pointerdown','touchend','click'].forEach(ev=>document.addEventListener(ev,()=>{if(unlocked)return;unlocked=true;try{const u=new SpeechSynthesisUtterance(' ');u.volume=0;u.lang='vi-VN';speechSynthesis.speak(u)}catch(e){}},true));
document.getElementById('bSay').onclick=()=>say(lastSay);
document.getElementById('bHome').onclick=()=>{hush();home()};
/* ===== Dấu thanh, tách tiếng ===== */
const TN={'\u0300':'huyền','\u0301':'sắc','\u0309':'hỏi','\u0303':'ngã','\u0323':'nặng'},TONES=Object.keys(TN);
const DAU={h:'\u0300',s:'\u0301',ho:'\u0309',ng:'\u0303',n:'\u0323'};
const VW='aăâeêioôơuưy';
const untone=s=>s.normalize('NFD').replace(/[\u0300\u0301\u0303\u0309\u0323]/g,'').normalize('NFC');
const toneOf=s=>{const m=s.normalize('NFD').match(/[\u0300\u0301\u0303\u0309\u0323]/);return m?m[0]:''};
function initOf(lo){const m=lo.match(/^(ngh|ng|gh|gi|kh|ph|th|tr|ch|nh|qu|[bcdđghklmnpqrstvx])?/);let a=m[0];if((a==='gi'||a==='qu')&&!VW.includes(lo[a.length]||''))a=a[0];return a}
function setTone(syl,t){const b=untone(syl);if(!t)return b;const lo=b.toLowerCase();const st=initOf(lo).length;let en=st;while(en<lo.length&&VW.includes(lo[en]))en++;if(en===st)return b;
 const cl=lo.slice(st,en);let p;const mk=[...cl].map((c,k)=>'ăâêôơư'.includes(c)?k:-1).filter(k=>k>=0);
 if(mk.length)p=mk[mk.length-1];else if(en<lo.length)p=cl.length-1;else if(cl.length>=3)p=1;else p=0;
 const i=st+p;return b.slice(0,i)+(b[i].normalize('NFD')+t).normalize('NFC')+b.slice(i+1)}
function split(syl){const lo=syl.toLowerCase(),b=untone(lo),i=initOf(b);return{i,v:b.slice(i.length),t:toneOf(lo)}}
const sylls=w=>w.toLowerCase().replace(/[.,!?;:"“”…()-]/g,' ').split(/\s+/).filter(Boolean);
/* tên âm để đọc */
const AMN={b:'bờ',c:'cờ',d:'dờ','đ':'đờ',g:'gờ',gh:'gờ kép',gi:'di',h:'hờ',k:'ca',kh:'khờ',l:'lờ',m:'mờ',n:'nờ',ng:'ngờ',ngh:'ngờ kép',nh:'nhờ',p:'pờ',ph:'phờ',qu:'quờ',r:'rờ',s:'sờ',t:'tờ',th:'thờ',tr:'trờ',v:'vờ',x:'xờ',ch:'chờ',y:'i dài',i:'i ngắn',a:'a','ă':'á','â':'ớ',e:'e','ê':'ê',o:'o','ô':'ô','ơ':'ơ',u:'u','ư':'ư'};
const amName=a=>AMN[a]||a;
function spell(syl){const p=split(syl),out=[];if(p.i)out.push(amName(p.i));if(p.v)out.push(p.v.length===1?amName(p.v):'vần '+p.v);out.push(untone(syl.toLowerCase()));if(p.t){out.push(TN[p.t]);out.push(syl.toLowerCase())}return out}
/* ===== Dữ liệu ===== */
const Y=window.VAN[YR];
const L=Y.bai.map((s,ix)=>{const f=s.split('|');const am=(f[1]||'').trim().split(/\s+/).filter(Boolean);
 const dc=f[1]==='đọc';if(dc)am.length=0;
 return{ix,t:f[0],on:f[1]==='ôn',doc:dc,am:f[1]==='ôn'?[]:am.map(a=>a.replace(/^v:/,'')),van:am.filter(a=>a.startsWith('v:')).map(a=>a.slice(2)),cons:am.filter(a=>!a.startsWith('v:')&&!VW.includes(a)),vow:am.filter(a=>a.length===1&&VW.includes(a)),dau:(f[2]||'').split(' ').filter(Boolean).map(k=>DAU[k]),
  tu:(f[3]||'').split(',').map(x=>x.trim()).filter(Boolean).map(x=>{const m=x.match(EMO_WORD);return m?{e:m[1],w:m[2]}:{e:'',w:x}}),
  cau:(f[4]||'').split(';').map(x=>x.trim()).filter(Boolean),truyen:f[5]!=null&&f[5]!==''?+f[5]:-1,tho:f[6]!=null&&f[6]!==''?+f[6]:-1,lt:(f[7]||'//').split('/').map(x=>x.split(',').map(y=>y.trim()).filter(Boolean)),ct:f[8]||'',chu:f[9]||'',ss:(f[10]||'').split('~'),cn:(f[11]||'').split(';'),dn:(f[12]||'').split('~')}});
/* điều đã học tới bài i */
const KN=[];{let c=new Set(),v=new Set(),vn=new Set(),d=new Set();L.forEach((l,i)=>{l.cons.forEach(x=>c.add(x));l.vow.forEach(x=>v.add(x));l.van.forEach(x=>vn.add(x));l.dau.forEach(x=>d.add(x));KN[i]={c:new Set(c),v:new Set(v),vn:new Set(vn),d:new Set(d)}})}
function canRead(word,i){if(YR>1)return true;const k=KN[i];return sylls(word).every(s=>{const p=split(s);if(p.i&&!k.c.has(p.i))return false;if(p.t&&!k.d.has(p.t))return false;if(!p.v)return p.i==='gi';
 if(p.v.length===1)return k.v.has(p.v);if(k.vn.has(p.v))return true;if(p.i==='gi'&&p.v[0]==='ê'&&k.vn.has('i'+p.v))return true;
 // vần có âm cuối đã học dạng vần dài hơn: cho phép nếu là vần trong danh sách
 return false})}
function wordsUpTo(i,needPic){const a=[];for(let j=0;j<=i;j++)L[j].tu.forEach(t=>{if(!needPic||t.e)a.push(Object.assign({b:j},t))});const seen=new Set();return a.filter(t=>seen.has(t.w)?false:(seen.add(t.w),true))}
function readable(i){return wordsUpTo(i).filter(t=>canRead(t.w,i))}
function sentsUpTo(i){const a=[];for(let j=0;j<=i;j++)L[j].cau.forEach(c=>{if(canRead(c,i))a.push({c,b:j})});return a}
function amsUpTo(i){const a=[];for(let j=0;j<=i;j++)L[j].am.forEach(x=>a.push(x));return uniq(a)}
const HOA='A Ă Â B C D Đ E Ê G H I K L M N O Ô Ơ P Q R S T U Ư V X Y'.split(' ');
const UP=s=>s.charAt(0).toUpperCase()+s.slice(1);
/* ===== Khung một trò ===== */
let G=null;
function frame(title,n){$m.innerHTML='';const h=el('div');h.innerHTML='<h2>'+esc(title)+'</h2><div class="bar"><i style="width:0"></i></div>';$m.append(h);const body=el('div');$m.append(body);return{body,bar:h.querySelector('.bar i'),n}}
function praise(){return R(['Giỏi quá!','Đúng rồi!','Con làm tốt lắm!','Hoan hô!','Tuyệt vời!'])}
/* hỏi chọn: items=[{q:[lời nói], show:html, ch:[{h:html, ok:bool, say:lời}]}] */
function quiz(title,items,done){if(!items.length){done(0);return}const F=frame(title,items.length);let k=0,stars=0;
 function next(){if(k>=items.length){finish(title,stars,items.length,done);return}F.bar.style.width=(k/items.length*100)+'%';const it=items[k];F.body.innerHTML='';
  const q=el('div','q',it.show||'');F.body.append(q);const g=el('div','grid'+(it.ch.length===3?' g3':''));F.body.append(g);let first=true,lock=false;
  it.ch.forEach(c=>{const b=el('button',c.cls||'',c.h);b.onclick=()=>{if(lock)return;if(c.ok){lock=true;b.classList.add('right');if(first)stars++;say([praise()].concat(c.after||[]),()=>{k++;next()})}else{first=false;b.classList.add('wrong');setTimeout(()=>b.classList.remove('wrong'),400);say(['Chưa đúng, con thử lại nhé.'].concat(it.q))}};g.append(b)});
  say(it.q)}
 next()}
function finish(title,stars,n,done){S.st+=stars;store();$m.innerHTML='';const c=el('div','card','<div class="q">'+'⭐'.repeat(Math.max(1,Math.min(5,Math.round(stars/Math.max(1,n)*5))))+'</div><div class="q">Xong trò '+esc(title)+'!</div>');$m.append(c);const b=el('button','go','Tiếp ▶');b.onclick=()=>done(stars);addRow(c,b);say('Con được '+stars+' sao. Bấm nút Tiếp nhé.')}
function choices(ok,wrongs,fmt,n){const w=shuf(uniq(wrongs.filter(x=>x!==ok))).slice(0,(n||4)-1);return shuf([{v:ok,ok:true}].concat(w.map(v=>({v,ok:false})))).map(c=>Object.assign(c,fmt(c.v)))}
/* ===== 12 trò ===== */
function addRow(p,...b){const r=el('div','row');r.append(...b);p.append(r);return r}
const T={};
// 1. Nhận biết chữ cái
T.nhan=(i,done)=>{if(YR>1)return T.phanloai(i,done);const l=L[i];let tgt=l.am.length?l.am:amsUpTo(i);const pool=amsUpTo(Math.max(i,3)).concat(['a','b','c','e','o','m','n','t','h','l']);
 const it=[];for(let k=0;k<5;k++){const a=tgt[k%tgt.length];const isV=a.length>1&&VW.includes(a[0]);const up=!isV&&Math.random()<.4;
  it.push({q:['Con tìm '+(isV?'vần ':'chữ ')+(isV?a:amName(a))],show:'👂 Tìm '+(isV?'vần':'chữ')+' máy đọc',ch:choices(a,pool.filter(x=>(x.length>1&&VW.includes(x[0]))===isV||!isV),v=>({h:'<span class="big">'+esc(up?UP(v):v)+'</span>',after:[]}))})}
 quiz('Nhận biết chữ',it,done)};
// 2. Âm vần: tiếng nào có âm/vần
T.amvan=(i,done)=>{if(YR>1)return T.dau(i,done);const l=L[i];const tgt=l.am.length?l.am:amsUpTo(i).slice(-4);const ws=wordsUpTo(i,true);const it=[];
 for(let k=0;k<5;k++){const a=tgt[k%tgt.length];const has=w=>sylls(w).some(s=>{const p=split(s);return p.i===a||p.v===a||(a.length===1&&p.v.includes(a))});
  const yes=ws.filter(t=>has(t.w)),no=ws.filter(t=>!has(t.w));if(!yes.length||no.length<2)continue;const ok=R(yes);const isV=VW.includes(a[0]);
  it.push({q:['Tiếng nào có '+(isV&&a.length>1?'vần '+a:'âm '+amName(a))+'?'],show:'Hình nào có <b>'+esc(a)+'</b>?',ch:choices(ok,shuf(no).slice(0,3),t=>({h:'<span class="e">'+t.e+'</span><div class="w">'+esc(t.w)+'</div>',after:[t.w]}),3)})}
 if(!it.length)return T.tuvung(i,done);quiz('Âm và vần',it,done)};
// 3. Ghép tiếng
T.ghep=(i,done)=>{if(YR>1)return T.xepcau(i,done);const ws=readable(i);const cur=ws.filter(t=>t.b===i);const src=(cur.length?cur:ws);const it=[];
 for(let k=0;k<5&&src.length;k++){const t=src[k%src.length];const s=R(sylls(t.w));const p=split(s);if(!p.v)continue;const alt=TONES.map(x=>setTone(untone(s),x)).concat([untone(s)]);
  const parts=[p.i,p.v].filter(Boolean).map(x=>'<span class="tile" style="display:inline-block;padding:4px 10px;background:#fff;border-radius:14px;margin:4px">'+esc(x)+'</span>').join(' + ')+(p.t?' + <span class="tile" style="display:inline-block;padding:4px 10px;background:#fff;border-radius:14px">dấu '+TN[p.t]+'</span>':'');
  it.push({q:spell(s).slice(0,-1).concat(['Con chọn tiếng đúng nhé']),show:'<div style="font-size:clamp(28px,7vw,48px)">'+parts+'</div>',ch:choices(s,alt,v=>({h:'<span class="big">'+esc(v)+'</span>',after:spell(v)}),3)})}
 if(!it.length)return T.nhan(i,done);quiz('Ghép tiếng',it,done)};
// 4. Đọc từ: nhìn hình chọn chữ
T.doctu=(i,done)=>{const ws=readable(i);const pic=ws.filter(t=>t.e);if(pic.length<1||ws.length<3)return T.ghep(i,done);const it=[];
 shuf(pic).sort((a,b)=>(b.b===i)-(a.b===i)).slice(0,5).forEach(t=>it.push({q:['Con đọc các chữ rồi chọn tên của hình'],show:'<span class="e">'+t.e+'</span>',ch:choices(t.w,ws.map(x=>x.w),v=>({h:'<span class="w" style="font-size:clamp(30px,7vw,48px)">'+esc(v)+'</span>',after:[v]}),3)}));quiz('Đọc từ',it,done)};
// 5. Từ vựng: nghe chọn hình
T.tuvung=(i,done)=>{const ws=wordsUpTo(i,true);const cur=ws.filter(t=>t.b===i);const src=shuf(cur.length>=3?cur:ws).slice(0,5);const it=src.map(t=>({q:['Con tìm '+t.w],show:'👂 Tìm hình máy đọc',ch:choices(t,ws.filter(x=>x.w!==t.w),x=>({h:'<span class="e">'+x.e+'</span>',after:[x.w]}),4)}));quiz('Từ ngữ',it,done)};
// 6. Đọc câu
T.docau=(i,done)=>{const ss=sentsUpTo(i);if(ss.length<2)return T.doctu(i,done);const cur=ss.filter(s=>s.b===i);const src=shuf(cur.length?cur:ss).slice(0,3);let k=0;const F=frame('Đọc câu',src.length*2);
 function along(){if(k>=src.length){quizPart();return}F.bar.style.width=(k/src.length*50)+'%';const c=src[k].c;F.body.innerHTML='';const box=el('div','card');const words=c.split(' ');
  words.forEach(w=>{const s=el('span','word line',esc(w));s.onclick=()=>{box.querySelectorAll('.word').forEach(x=>x.classList.remove('on'));s.classList.add('on');say(w.replace(/[.,!?]/g,''))};box.append(s,document.createTextNode(' '))});
  F.body.append(el('div','q','Con nghe rồi đọc theo. Bấm từng chữ để nghe lại.'),box);const b=el('button','go','Con đọc xong ▶');b.onclick=()=>{k++;along()};const r=el('button','','🔊 Nghe cả câu');r.onclick=()=>say(c);addRow(F.body,r,b);say(['Con nghe nhé',c,'Giờ con đọc theo'])}
 function quizPart(){const it=src.map(s=>({q:['Câu nào máy vừa đọc?',s.c],show:'👂 Câu nào máy vừa đọc?',ch:choices(s.c,ss.map(x=>x.c),v=>({h:'<span style="font-size:clamp(22px,5vw,32px)">'+esc(v)+'</span>',after:[]}),3)}));quiz('Đọc câu',it,done)}
 along()};
// 7. Chính tả nghe viết: chọn cách viết đúng / ghép chữ
const SWP=[['ngh','ng'],['gh','g'],['k','c'],['s','x'],['tr','ch'],['gi','d'],['l','n'],['v','d'],['r','g']];
function misspell(w){const ss=w.split(' ');const out=[];for(let n=0;n<14;n++){const j=Math.floor(Math.random()*ss.length);const s=ss[j];let v=s;const p=split(s);
 if(Math.random()<.55||!p.i){v=setTone(untone(s),R(TONES.concat([''])))}else{const sw=SWP.find(x=>x.includes(p.i));if(sw){const o=sw[0]===p.i?sw[1]:sw[0];v=(s[0]===s[0].toUpperCase()?UP(o):o)+s.slice(p.i.length)}else v=setTone(untone(s),R(TONES))}
 const c=ss.slice();c[j]=v;const r=c.join(' ');if(r!==w)out.push(r)}return uniq(out)}
T.chinhta=(i,done)=>{const ws=readable(i);if(ws.length<2)return T.nhan(i,done);const cur=ws.filter(t=>t.b===i);const src=shuf(cur.length>=2?cur:ws).slice(0,5);
 const it=src.map(t=>({q:['Con nghe rồi chọn cách viết đúng',t.w,t.w],show:'✏️ Chữ nào viết đúng?',ch:choices(t.w,misspell(t.w),v=>({h:'<span style="font-size:clamp(30px,7vw,48px)">'+esc(v)+'</span>',after:[]}),3)}));quiz('Chính tả',it,done)};
// 8. Tập viết: tô chữ bằng ngón tay
T.viet=(i,done)=>{const l=L[i];let tgt=(l.am.length?l.am:amsUpTo(i).slice(-3)).slice(0,3);if(l.van.length)tgt=l.van.slice(0,3);if(l.doc){const di=L.slice(0,i+1).filter(x=>x.doc).length-1;tgt=[HOA[di%HOA.length]];const w=l.tu.find(t=>t.w[0].toUpperCase()===tgt[0]);if(w)tgt.push(UP(w.w.split(' ')[0]))}if(!tgt.length)tgt=[HOA[i%HOA.length]];let k=0,stars=0;const F=frame('Tập viết',tgt.length);
 function one(){if(k>=tgt.length){finish('Tập viết',stars,tgt.length,done);return}F.bar.style.width=(k/tgt.length*100)+'%';const a=tgt[k];F.body.innerHTML='';
  const cv=el('canvas');cv.width=cv.height=520;F.body.append(el('div','q','Con dùng ngón tay tô theo chữ '+esc(a)),cv);const ctx=cv.getContext('2d');
  const fs=a.length>2?190:a.length>1?250:380;function guide(){ctx.clearRect(0,0,520,520);ctx.fillStyle='#e8eef7';ctx.font='700 '+fs+'px system-ui,-apple-system,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(a,260,280);ctx.strokeStyle='#f0c4c4';ctx.lineWidth=2;[160,280,400].forEach(y=>{ctx.beginPath();ctx.moveTo(10,y);ctx.lineTo(510,y);ctx.stroke()})}
  guide();const mask=ctx.getImageData(0,0,520,520).data;let pts=0,inside=0,down=false,lx=0,ly=0;
  const pos=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*520/r.width,(e.clientY-r.top)*520/r.height]};
  cv.onpointerdown=e=>{down=true;[lx,ly]=pos(e);try{cv.setPointerCapture(e.pointerId)}catch(_){}};
  cv.onpointermove=e=>{if(!down)return;const[x,y]=pos(e);ctx.strokeStyle='#e8590c';ctx.lineWidth=22;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(lx,ly);ctx.lineTo(x,y);ctx.stroke();lx=x;ly=y;pts++;const ix=(Math.round(y)*520+Math.round(x))*4;if(mask[ix+3]>0&&mask[ix+2]>mask[ix])inside++};
  cv.onpointerup=cv.onpointercancel=()=>{down=false};
  if(!window.PointerEvent){const T1=(f)=>e=>{e.preventDefault();if(e.touches[0])f(e.touches[0])};cv.addEventListener('touchstart',T1(cv.onpointerdown),{passive:false});cv.addEventListener('touchmove',T1(cv.onpointermove),{passive:false});cv.addEventListener('touchend',()=>{down=false})}
  const ok=el('button','go','Con tô xong ▶'),re=el('button','','↺ Tô lại');re.onclick=()=>{guide();pts=0;inside=0};
  ok.onclick=()=>{if(pts<15){say('Con tô thêm theo chữ nhé');return}const good=inside/pts>.35;if(good)stars++;say([good?praise():'Con tô gần đúng rồi, lần sau tô sát chữ hơn nhé'],()=>{k++;one()})};
  addRow(F.body,re,ok);say(['Con tô theo chữ',a.length===1?amName(a):a])}
 one()};
// 9. Đọc hiểu truyện
T.truyen=(i,done)=>{const tr=Y.truyen[(L[i].truyen>=0?L[i].truyen:i)%Y.truyen.length];let k=0;const F=frame('Truyện: '+tr.t,tr.l.length+tr.q.length);
 function line(){if(k>=tr.l.length){ask();return}F.bar.style.width=(k/(tr.l.length+tr.q.length)*100)+'%';const[e,tx]=tr.l[k].split('#');F.body.innerHTML='';
  F.body.append(el('div','card','<div class="e" style="text-align:center">'+e+'</div><div class="line">'+esc(tx)+'</div>'));const r=el('button','','🔊 Nghe lại'),b=el('button','go','Tiếp ▶');r.onclick=()=>say(tx);b.onclick=()=>{k++;line()};addRow(F.body,r,b);say(k===0?['Truyện '+tr.t,tx]:tx)}
 function ask(){quiz('Hiểu truyện',tr.q.map(q=>{const opts=q.slice(1).map(o=>{const[e,t]=o.split('#');return{e,t}});const ok=opts[0];
  return{q:[q[0]].concat(opts.map(o=>o.t)),show:esc(q[0]),ch:choices(ok,opts.slice(1),o=>({h:'<span class="e">'+o.e+'</span><div class="w" style="font-size:22px">'+esc(o.t)+'</div>',after:[o.t]}),3)}}),done)}
 line()};
// 10. Nói và kể chuyện: xếp tranh rồi kể lại
T.kechuyen=(i,done)=>{const tr=Y.truyen[(L[i].truyen>=0?L[i].truyen:i)%Y.truyen.length];const parts=tr.l.slice(0,4).map((x,ix)=>{const[e,t]=x.split('#');return{e,t,ix}});
 const F=frame('Kể chuyện: '+tr.t,2);let need=0,miss=0;F.body.innerHTML='';const q=el('div','q','Con bấm tranh theo thứ tự câu chuyện: tranh 1, tranh 2...');const g=el('div','grid');F.body.append(q,g);
 shuf(parts).forEach(p=>{const b=el('button','','<span class="e">'+p.e+'</span>');b.onclick=()=>{if(b.disabled)return;if(p.ix===need){b.disabled=true;b.classList.add('right');b.insertAdjacentHTML('beforeend','<div class="w">'+(need+1)+'</div>');need++;say(p.t,()=>{if(need>=parts.length)nextQ()})}else{miss++;b.classList.add('wrong');setTimeout(()=>b.classList.remove('wrong'),400);say('Chưa đúng. Chuyện kể gì trước nhỉ?')}};g.append(b)});
 say(['Truyện '+tr.t,'Con bấm các tranh theo đúng thứ tự câu chuyện nhé']);
 function nextQ(){const its=[];for(let a=0;a<parts.length-1;a++)its.push({q:['Sau khi',parts[a].t,'thì chuyện gì xảy ra tiếp theo?'],show:'<div class="e">'+parts[a].e+'</div>Tiếp theo là tranh nào?',ch:choices(parts[a+1],parts.filter(x=>x.ix!==a+1&&x.ix!==a),x=>({h:'<span class="e">'+x.e+'</span>',after:[x.t]}),3)});quiz('Đoán tiếp theo',shuf(its).slice(0,2),()=>tell())}
 function tell(){const F=frame('Kể chuyện: '+tr.t,2);F.bar.style.width='50%';const g2=el('div','grid');parts.forEach(p=>{const b=el('button','','<span class="e">'+p.e+'</span><div class="w">'+(p.ix+1)+'</div>');b.onclick=()=>say(p.t);g2.append(b)});
  F.body.append(el('div','q','Giờ con nhìn tranh và tự kể lại câu chuyện bằng lời của con. Quên thì bấm tranh để nghe.'),g2);const b=el('button','go','Con kể xong ⭐');b.onclick=()=>{hush();const st=miss===0?3:2;finish('Kể chuyện',st,3,done)};const out=el('div','q','');const SR=window.SpeechRecognition||window.webkitSpeechRecognition;const btns=[b];
  if(SR){const mic=el('button','','🎤 Con kể, máy nghe');mic.onclick=()=>{try{hush();const r=new SR();r.lang='vi-VN';r.interimResults=false;r.onresult=e=>{const t=e.results[0][0].transcript;out.textContent='Máy nghe: '+t;say('Con kể hay lắm')};r.onerror=()=>{out.textContent='Máy chưa nghe rõ, con kể lại cho bố mẹ nghe nhé.'};out.textContent='Máy đang nghe...';r.start()}catch(e){out.textContent='Máy này chưa nghe được, con kể cho bố mẹ nghe nhé.'}};btns.unshift(mic)}
  addRow(F.body,...btns);F.body.append(out);say('Giỏi lắm. Bây giờ con nhìn tranh và kể lại cho bố mẹ nghe nhé. Kể xong thì bấm nút sao.')}};
// 11. Thơ, đồng dao: nghe đọc theo, điền từ
T.tho=(i,done)=>{const th=Y.tho[(L[i].tho>=0?L[i].tho:i)%Y.tho.length];const F=frame('Đồng dao: '+th.t,2);F.body.innerHTML='';const box=el('div','card');
 const ls=th.l.map(t=>{const d=el('div','line',esc(t));d.onclick=()=>say(t);box.append(d);return d});F.body.append(el('div','q','Con nghe rồi đọc theo từng câu. Bấm câu nào để nghe lại câu đó.'),box);
 let k=0;function hl(){ls.forEach((d,j)=>d.classList.toggle('on',j===k));if(k<th.l.length)say(th.l[k],()=>{k++;hl()})}
 const r=el('button','','🔊 Nghe cả bài'),b=el('button','go','Chơi điền từ ▶');r.onclick=()=>{k=0;hl()};b.onclick=()=>{hush();th.l.length>=4?order():fill()};addRow(F.body,r,b);say('Bài '+th.t,()=>{k=0;hl()});
 function order(){const n=Math.min(4,th.l.length);const ls=th.l.slice(0,n).map((t,ix)=>({t,ix}));let need=0;F.body.innerHTML='';F.bar.style.width='50%';const g=el('div');
  F.body.append(el('div','q','Con bấm các câu theo đúng thứ tự bài đồng dao'),g);shuf(ls).forEach(x=>{const bt=el('button','',esc(x.t));bt.style.cssText='display:block;width:100%;margin:10px 0;font-size:clamp(22px,5vw,32px)';bt.onclick=()=>{if(bt.disabled)return;if(x.ix===need){bt.disabled=true;bt.classList.add('right');bt.insertAdjacentHTML('afterbegin',(need+1)+'. ');need++;say(x.t,()=>{if(need>=n)fill()})}else{bt.classList.add('wrong');setTimeout(()=>bt.classList.remove('wrong'),400);say('Chưa đúng. Câu nào đứng trước nhỉ?')}};g.append(bt)});say(['Con bấm các câu theo đúng thứ tự nhé',th.l[0]])}
 function fill(){const allw=uniq(th.l.join(' ').replace(/[.,!?;:]/g,'').split(' ').filter(w=>w.length>1));const it=shuf(th.l.map((t,j)=>j)).slice(0,Math.min(5,th.l.length)).map(j=>{const ws=th.l[j].replace(/[.,!?;:]/g,'').split(' ');let wi=ws.length-1;const ans=ws[wi];
  const shown=th.l[j].replace(new RegExp(ans.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'([.,!?;:]?)$'),'___$1');return{q:['Con nghe câu này',th.l[j],'Chữ nào còn thiếu?'],show:'<div class="line">'+esc(shown)+'</div>',ch:choices(ans,allw,v=>({h:'<span class="w">'+esc(v)+'</span>',after:[th.l[j]]}),3)}});quiz('Điền từ',it,done)}};
// Năm 2+: từ chỉ sự vật, hoạt động, đặc điểm
const LT=YR>3?[['🧸','Danh từ','danh từ, từ chỉ sự vật'],['🏃','Động từ','động từ, từ chỉ hoạt động'],['🌈','Tính từ','tính từ, từ chỉ đặc điểm']]:[['🧸','Sự vật','từ chỉ sự vật'],['🏃','Hoạt động','từ chỉ hoạt động'],['🌈','Đặc điểm','từ chỉ đặc điểm']];
T.phanloai=(i,done)=>{let src=[];for(let j=i;j>=0&&src.length<12;j--)L[j].lt.forEach((a,k)=>a.forEach(w=>src.push({w,k,b:j})));if(src.length<3)return T.tuvung(i,done);
 const cur=src.filter(x=>x.b===i);const pk=shuf(cur.length>=5?cur:src).slice(0,6);
 quiz('Từ chỉ gì?',pk.map(x=>({q:['Từ',x.w,'là từ chỉ gì?'],show:'<div class="line">'+esc(x.w)+'</div>',ch:LT.map((t,k)=>({v:k,ok:k===x.k,h:'<span class="e">'+t[0]+'</span>'+t[1],after:[x.w+' là '+t[2]]}))})),done)};
function sentPool(i){const a=[];for(let j=i;j>=0&&a.length<40;j--){L[j].cau.forEach(c=>a.push({c,b:j}));const tr=Y.truyen[(L[j].truyen>=0?L[j].truyen:j)%Y.truyen.length];tr.l.forEach(x=>{const t=x.split('#')[1];if(t&&t.length<70&&!/[:“”]/.test(t))a.push({c:t,b:j})})}return a}
const DC=[['.','Dấu chấm','kể hoặc nói một việc'],['?','Dấu chấm hỏi','hỏi'],['!','Dấu chấm than','vui mừng hay ngạc nhiên, ra lệnh']];
T.dau=(i,done)=>{const ss=sentPool(i).filter(x=>/[.?!]$/.test(x.c)&&!/[.?!].*[.?!]$/.test(x.c.slice(0,-1)));if(ss.length<2)return T.docau(i,done);
 const q=ss.filter(x=>/[?!]$/.test(x.c));const pk=shuf(shuf(q).slice(0,3).concat(shuf(ss.filter(x=>/\.$/.test(x.c))).slice(0,3))).slice(0,5);
 quiz('Dấu câu',pk.map(x=>{const m=x.c.slice(-1),b=x.c.slice(0,-1);return{q:['Con nghe câu này',x.c,'Cuối câu cần dấu gì?'],show:'<div class="line">'+esc(b)+' ___</div>',ch:DC.map(d=>({v:d[0],ok:d[0]===m,h:'<span class="w" style="font-size:56px">'+d[0]+'</span>'+d[1],after:[d[1]+' dùng khi '+d[2]+'.',x.c]}))}}),done)};
T.xepcau=(i,done)=>{const ss=sentPool(i).map(x=>x.c).filter(c=>{const n=c.split(' ').length;return n>=3&&n<=7});if(!ss.length)return T.docau(i,done);
 const cur=L[i].cau.filter(c=>ss.includes(c));const pk=uniq(shuf(cur).concat(shuf(ss))).slice(0,3);let k=0,stars=0;const F=frame('Xếp câu',pk.length);
 function one(){if(k>=pk.length){finish('Xếp câu',stars,pk.length,done);return}F.bar.style.width=(k/pk.length*100)+'%';const c=pk[k];const ws=c.split(' ');let need=0,miss=false;F.body.innerHTML='';
  const line=el('div','line','&nbsp;');const g=el('div','grid');F.body.append(el('div','q','Con bấm các từ cho thành câu đúng'),line,g);let built=[];
  let order=shuf(ws.map((w,ix)=>({w,ix})));if(order.every((o,ix)=>o.ix===ix)&&ws.length>1)order.reverse();
  order.forEach(o=>{const b=el('button','',esc(o.w));b.onclick=()=>{if(b.disabled)return;if(o.w===ws[need]){b.disabled=true;b.classList.add('right');built.push(o.w);line.textContent=built.join(' ');need++;if(need>=ws.length){if(!miss)stars++;k++;say([praise(),c],one)}else say(o.w.replace(/[.,!?]/g,''))}else{miss=true;b.classList.add('wrong');setTimeout(()=>b.classList.remove('wrong'),400);say(['Chưa đúng. Câu là',c])}};g.append(b)});
  say(['Con nghe câu này',c,'Con bấm các từ cho đúng thứ tự nhé.'])}
 one()};
const KC=[['Ai là gì?','🪪','giới thiệu'],['Ai làm gì?','🏃','kể hoạt động'],['Ai thế nào?','🌈','nói đặc điểm']];
T.kieucau=(i,done)=>{const src=[];for(let j=i;j>=0&&src.length<12;j--)if(L[j].cau.length===3)L[j].cau.forEach((c,k)=>src.push({c,k,b:j}));if(src.length<3)return T.dau(i,done);
 const cur=src.filter(x=>x.b===i);const pk=shuf(cur.length?cur.concat(shuf(src.filter(x=>x.b!==i)).slice(0,2)):src).slice(0,5);
 quiz('Kiểu câu',pk.map(x=>({q:['Con nghe câu này',x.c,'Câu này thuộc kiểu câu nào?'],show:'<div class="line">'+esc(x.c)+'</div>',ch:KC.map((t,k)=>({v:k,ok:k===x.k,h:'<span class="e">'+t[1]+'</span>'+t[0],after:['Câu '+t[0]+' dùng để '+t[2]+'.',x.c]}))})),done)};
T.sosanh=(i,done)=>{const src=[];for(let j=0;j<L.length;j++)if(L[j].ss.length===3&&L[j].ss[2])src.push({a:L[j].ss,b:j});const pool=src.filter(x=>x.b<=i);if(src.length<3||!pool.length)return T.tuvung(i,done);
 const cur=pool.filter(x=>x.b===i);const pk=uniq(cur.concat(shuf(pool))).slice(0,3);
 quiz('So sánh',pk.map(x=>{const [A,m,B]=x.a;const others=shuf(src.filter(y=>y.a[2]!==B)).slice(0,2).map(y=>y.a[2]);return{q:['Con nghe',A+' '+m+' gì?','Con chọn từ đúng nhé.'],show:'<div class="line">'+esc(A+' '+m)+' ___</div>',ch:shuf([B].concat(others)).map(w=>({v:w,ok:w===B,h:esc(w),after:[A+' '+m+' '+B+'.']}))}}),done)};
T.chungu=(i,done)=>{const src=[];for(let j=i;j>=0&&src.length<12;j--)if(L[j].cau.length===3&&L[j].cn.length===3)L[j].cau.forEach((c,k)=>{const a=L[j].cn[k];if(a&&c.indexOf(a+' ')===0)src.push({c,a,b:j})});if(src.length<3)return T.kieucau(i,done);
 const cur=src.filter(x=>x.b===i);const pk=shuf(cur.length?cur.concat(shuf(src.filter(x=>x.b!==i)).slice(0,2)):src).slice(0,5);
 quiz('Chủ ngữ',pk.map(x=>{const ws=x.c.replace(/[.?!]$/,'').split(' ');const n=x.a.split(' ').length;const opts=uniq([n,Math.max(1,n-1),n+1,n+2].filter(m=>m>=1&&m<ws.length)).slice(0,3);while(opts.length<2&&opts[opts.length-1]+1<ws.length)opts.push(opts[opts.length-1]+1);
  return{q:['Con nghe câu này',x.c,'Bộ phận nào là chủ ngữ, trả lời câu hỏi Ai hoặc Cái gì?'],show:'<div class="line">'+esc(x.c)+'</div>',ch:shuf(opts).map(m=>{const t=ws.slice(0,m).join(' ');return{v:m,ok:m===n,h:esc(t),after:['Chủ ngữ là: '+x.a+'.','Vị ngữ là phần còn lại: '+x.c.slice(x.a.length+1)]}})}}),done)};
T.dongnghia=(i,done)=>{const src=[];for(let j=0;j<L.length;j++)if(L[j].dn.length===3&&L[j].dn[2])src.push({a:L[j].dn,b:j});const pool=src.filter(x=>x.b<=i);if(src.length<4||!pool.length)return T.chungu(i,done);
 const cur=pool.filter(x=>x.b===i);const pk=uniq(cur.concat(shuf(pool))).slice(0,4);
 quiz('Đồng nghĩa, trái nghĩa',pk.map((x,n)=>{const [w,d,t]=x.a;const tr=(n%2===1);const ok=tr?t:d;const others=shuf(src.filter(y=>y.b!==x.b).map(y=>y.a[tr?2:1]).filter(v=>v!==ok&&v!==w&&v!==d&&v!==t)).slice(0,2);const k=tr?'trái nghĩa':'đồng nghĩa';
  return{q:['Từ nào '+k+' với từ',w+'?'],show:'<div class="line">'+esc(w)+' ↔ ___</div><div class="q">Từ '+k+'</div>',ch:shuf([ok].concat(others)).map(v=>({v,ok:v===ok,h:esc(v),after:[w+' '+k+' với '+ok+'.']}))}}),done)};
// 12. Ôn tập: trộn trò của các bài đã học
T.on=(i,done)=>{const past=[];for(let j=0;j<i;j++)if(!L[j].on)past.push(j);if(!past.length)return T.nhan(i,done);
 const w=past.map(j=>({j,w:1+(S.d[j]?0:2)+((i-j)%7===0?2:0)}));let tot=w.reduce((a,b)=>a+b.w,0),r=Math.random()*tot,j=past[past.length-1];for(const x of w){r-=x.w;if(r<=0){j=x.j;break}}
 const kind=R(YR>4?['dongnghia','chungu','kieucau','sosanh','phanloai','dau','xepcau','chinhta','tuvung','docau']:YR>3?['chungu','kieucau','sosanh','phanloai','dau','xepcau','chinhta','tuvung','docau']:YR>2?['kieucau','sosanh','phanloai','dau','xepcau','chinhta','tuvung','docau']:YR>1?['phanloai','dau','xepcau','chinhta','tuvung','docau','doctu']:['nhan','ghep','doctu','chinhta','tuvung','docau','amvan']);T[kind](j,done)};
const KINDS0=[['nhan','🔤','Nhận biết chữ'],['amvan','🎵','Âm và vần'],['ghep','🧩','Ghép tiếng'],['doctu','📖','Đọc từ'],['docau','📜','Đọc câu'],['truyen','📚','Đọc hiểu truyện'],['chinhta','✏️','Chính tả'],['viet','🖍️','Tập viết'],['tuvung','🖼️','Từ ngữ'],['kechuyen','🗣️','Kể chuyện'],['tho','🎶','Thơ, đồng dao'],['on','🔁','Ôn tập']];
/* ===== Kế hoạch buổi học ===== */
const KINDS=YR>1?(YR>4?[['dongnghia','↔️','Đồng nghĩa, trái nghĩa']]:[]).concat(YR>3?[['chungu','🎯','Chủ ngữ, vị ngữ']]:[]).concat(YR>2?[['kieucau','🪪','Kiểu câu Ai là gì, làm gì, thế nào'],['sosanh','🔗','So sánh']]:[]).concat([['phanloai','🗂️',YR>3?'Danh từ, động từ, tính từ':'Từ chỉ sự vật, hoạt động'],['dau','❗','Dấu câu'],['xepcau','🧱','Xếp câu']]).concat(KINDS0.slice(3)):KINDS0;
const PD2=[['truyen','phanloai','viet'],['docau','dau','chinhta','kechuyen'],['truyen','xepcau','tuvung','tho'],['on','phanloai','dau','xepcau']];
const PL=[['nhan','amvan','tuvung','viet'],['ghep','doctu','chinhta','viet'],['docau','ghep','tuvung','tho'],['chinhta','doctu','truyen','on']];
const PO=[['truyen','on','tho'],['kechuyen','on','chinhta'],['tho','on','docau','viet'],['on','on','doctu','ghep']];
const NB=4;
const PD=[['truyen','tuvung','viet'],['docau','chinhta','kechuyen'],['truyen','doctu','tho'],['on','chinhta','docau','viet']];
const PO2=[['on','phanloai','dau','kechuyen'],['on','xepcau','chinhta','tho'],['on','dau','tuvung','docau'],['on','on','phanloai','xepcau']];
const PD3=[['truyen','kieucau','viet'],['docau','sosanh','chinhta','kechuyen'],['truyen','phanloai','xepcau','tho'],['on','dau','kieucau','sosanh']];
const PO3=[['on','kieucau','sosanh','kechuyen'],['on','xepcau','chinhta','tho'],['on','dau','phanloai','docau'],['on','on','kieucau','sosanh']];
const PD4=[['truyen','chungu','viet'],['docau','sosanh','chinhta','kechuyen'],['truyen','phanloai','kieucau','tho'],['on','dau','chungu','xepcau']];
const PO4=[['on','chungu','sosanh','kechuyen'],['on','phanloai','chinhta','tho'],['on','kieucau','dau','docau'],['on','on','chungu','xepcau']];
const PD5=[['truyen','dongnghia','viet'],['docau','chungu','chinhta','kechuyen'],['truyen','phanloai','sosanh','tho'],['on','dongnghia','kieucau','xepcau']];
const PO5=[['on','dongnghia','chungu','kechuyen'],['on','phanloai','chinhta','tho'],['on','sosanh','dau','docau'],['on','on','dongnghia','xepcau']];
function plan(i,b){if(YR>4)return (L[i].on?PO5:PD5)[b%NB];if(YR>3)return (L[i].on?PO4:PD4)[b%NB];if(YR>2)return (L[i].on?PO3:PD3)[b%NB];if(YR>1)return (L[i].on?PO2:PD2)[b%NB];return (L[i].on?PO:L[i].doc?PD:PL)[b%NB]}
function nextLesson(){for(let i=0;i<L.length;i++)if((S.d[i]||0)<NB)return i;return L.length-1}
function runList(i,list,cb){let k=0;const step=()=>{if(k>=list.length){cb();return}const kind=list[k++];try{T[kind](i,()=>step())}catch(e){console.error(e);step()}};step()}
function today(){const i=nextLesson(),b=(S.d[i]||0)%NB;runList(i,plan(i,b),()=>{S.d[i]=(S.d[i]||0)+1;store();doneDay(i)})}
function doneDay(i){$m.innerHTML='';const c=el('div','card','<div class="q">🎉 Xong bài hôm nay!</div><div class="q">Con có tất cả '+S.st+' ⭐</div>');$m.append(c);const b=el('button','go','Về trang đầu');b.onclick=home;addRow(c,b);say('Hoan hô! Con học xong bài hôm nay rồi. Hẹn con ngày mai nhé.')}
/* ===== Trang đầu ===== */
function home(){hush();$m.innerHTML='';const i=nextLesson();
 const top=el('div','card');top.innerHTML='<div class="q">⭐ '+S.st+' sao · Bài '+(i+1)+': '+esc(L[i].t)+' (buổi '+((S.d[i]||0)%NB+1)+'/'+NB+')</div>';const go=el('button','go','▶ Bài hôm nay');go.onclick=today;addRow(top,go);$m.append(top);
 if(!hasVoice){$m.append(el('div','note','🔈 Máy chưa thấy giọng đọc tiếng Việt. Bố mẹ vào Cài đặt → Trợ năng → Nội dung được đọc → Giọng nói → Tiếng Việt, tải một giọng (ví dụ Linh), rồi mở lại trang. Chưa có giọng thì trang vẫn chạy nhưng có thể đọc sai.'))}
 $m.append(el('h2','','Chơi theo mảng'));const g=el('div','grid');KINDS.forEach(([k,e,n])=>{const b=el('button','les','<span class="e" style="font-size:48px">'+e+'</span>'+n);b.onclick=()=>T[k](nextLesson(),()=>home());g.append(b)});$m.append(g);
 $m.append(el('h2','',YR>1?'Các bài '+Y.name+' (theo chủ đề sách Tiếng Việt '+YR+')':'Các bài Năm 1 (bài 1–83: Tập 1 học chữ, vần; từ bài 84: Tập 2 đọc theo chủ đề)'));const g2=el('div','grid');L.forEach((l,j)=>{const d=S.d[j]||0;const b=el('button','les'+(j>i?' lock':''),'<b>'+(j+1)+'</b><span>'+esc(l.t)+'</span>'+(l.chu&&(!j||L[j-1].chu!==l.chu)?'<small>📌 '+esc(l.chu)+'</small>':'')+'<small>'+'⭐'.repeat(Math.min(d,NB))+(d?'':' chưa học')+'</small>');b.onclick=()=>{const bb=(S.d[j]||0)%NB;runList(j,plan(j,bb),()=>{S.d[j]=(S.d[j]||0)+1;store();doneDay(j)})};g2.append(b)});$m.append(g2);
 $m.append(el('h2','','Chọn năm học'));const gy=el('div','grid');[1,2,3,4,5].forEach(n=>{const ok=!!window.VAN[n];const a=el('button','les'+(ok?'':' lock')+(n===YR?' right':''),'<b>Năm '+n+'</b><small>'+(n===YR?'đang học':ok?'bấm để mở':'sắp có')+'</small>');a.onclick=()=>{if(!ok){say('Năm '+n+' sắp có.');return}if(n!==YR)location.search='?y='+n};gy.append(a)});$m.append(gy);
 const p=el('div','card par');p.innerHTML='<b>Dành cho bố mẹ</b><br>Mỗi ngày bấm <b>Bài hôm nay</b> (10–15 phút, 3–4 trò). Mỗi bài có '+NB+' buổi. Thứ tự bài theo sách Tiếng Việt '+YR+' (bám chương trình GDPT 2018). Trang chỉ dùng giọng đọc có sẵn của máy, không gửi gì ra ngoài. Tiến độ lưu trên máy này.<br>';
 const sl=el('button','','🐢 Đọc chậm hơn'),fa=el('button','','🐇 Đọc nhanh hơn'),rs=el('button','','Xoá tiến độ');sl.onclick=()=>{S.rate=Math.max(.55,(S.rate||.85)-.1);store();say('Máy đọc thế này nhé')};fa.onclick=()=>{S.rate=Math.min(1.2,(S.rate||.85)+.1);store();say('Máy đọc thế này nhé')};rs.onclick=()=>{if(confirm('Xoá hết sao và tiến độ?')){S={d:{},st:0,y:YR};store();home()}};addRow(p,sl,fa,rs);pick();{const gb=el('button',S.gv!==0?'right':'','🎧 Giọng cô HoaiMy (rõ nhất)');gb.onclick=()=>{S.gv=1;store();say(['Bé','Bà','Bố','Bé bế bê'],home)};const vb=VIS.map(v=>{const b=el('button',S.gv===0&&v===vvoice?'right':'','🗣️ '+esc(v.name));b.onclick=()=>{S.gv=0;S.vn=v.name;store();pick();say(['Bé','Bà','Bố','Bé bế bê'],home)};return b});p.append(el('div','','<br><b>Giọng đọc</b> (mặc định là giọng cô HoaiMy ghi sẵn; câu nào chưa có thì dùng giọng của iPad):'));addRow(p,gb,...vb)}$m.append(p);
 lastSay=['Chào Boo-Shin-Tủn. Bấm nút Bài hôm nay để học nhé.']}
window.VANAPP={T,L,S,say,home,today,canRead,readable,sentsUpTo,setTone,split,spell,KN,plan,NB,nextLesson};
home();
