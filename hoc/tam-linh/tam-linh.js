/* Mục Tâm linh: danh mục tra cứu. Dữ liệu mỗi môn ở tam-linh/NN.txt, chỉ nạp khi mở môn đó hoặc khi tìm. Khuôn: tam-linh/HUONG-DAN.md */
(function(){
var goc=(document.currentScript&&document.currentScript.src||'tam-linh/tam-linh.js').replace(/[^\/]*$/,'');
var BH={};(window.TL_BAI||[]).forEach(function(x){if(x.bai.length)BH[x.mon]=x.bai});var D=window.TL_MON||[],kho={},T=window.TAMLINH={};
function e(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function thuong(s){return String(s).normalize('NFC').toLowerCase()}
function bo(s){return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/gi,'d').toLowerCase()}
function so(n){return String(n).replace(/\B(?=(\d{3})+$)/g,'.')}
/* đọc khuôn chữ thành cây */
T.doc=function(txt){var g={con:[],ng:{},tat:[]},ng=[g];
String(txt).split(/\r?\n/).forEach(function(l){var x=l.match(/^(@|##|###|-|--)\s+(.*)$/);if(!x)return;var c=x[2].split('|').map(function(a){return a.trim()});
if(x[1]==='@'){g.ng[c[0]]={t:c[1]||c[0],u:/^https?:\/\//.test(c[2]||'')?c[2]:'',l:c[3]||''};return}
var b={'##':1,'###':2,'-':3,'--':4}[x[1]],o={b:b,t:c[0],g:c[1]||'',mo:c[2]||'',n:(c[3]||'').split(/[,\s]+/).filter(Boolean),con:[]};
ng.length=Math.min(ng.length,b);var k=b-1;while(k>0&&!ng[k])k--;o.cha=ng[k];ng[k].con.push(o);ng[b]=o;o.i=g.tat.length;g.tat.push(o)});
return g};
function nap(d){if(!kho[d.id])kho[d.id]=fetch(goc+d.id+'.txt?v='+d.v).then(function(r){if(!r.ok)throw r.status;return r.text()}).then(function(t){var g=T.doc(t);g.d=d;return g}).catch(function(x){delete kho[d.id];throw x});return kho[d.id]}
function dem(o){var n=0;o.con.forEach(function(c){n+=1+dem(c)});return n}
function dong(o,id){return '<b>'+e(o.t)+'</b>'+(o.g&&o.g!==o.t?' <i>'+e(o.g)+'</i>':'')+(o.mo?'<span class="tlm">'+e(o.mo)+'</span>':'')+(o.n.length?' <button class="tln" type="button" data-mon="'+id+'" data-i="'+o.i+'">nguồn</button>':'')}
function cay(a,id){return a.map(function(o){if(!o.con.length)return '<div class="tl3">'+dong(o,id)+'</div>';
if(o.b>2)return '<div class="tl3">'+dong(o,id)+'<div class="tl4">'+cay(o.con,id)+'</div></div>';
return '<details class="tl'+o.b+'" data-mon="'+id+'" data-i="'+o.i+'"><summary>'+e(o.t)+(o.g&&o.g!==o.t?' <i>'+e(o.g)+'</i>':'')+' <small>'+so(dem(o))+' mục</small></summary><div class="tlc"></div></details>'}).join('')}
T.the=function(){var n=0,nb=0;for(var k in BH)nb+=BH[k].length;D.forEach(function(d){n+=d.n});return '<a class="card" href="#tamlinh"><b class="big">Danh mục Tâm linh</b><span>'+D.length+' môn'+(nb?', '+nb+' bài học':'')+(n?', '+so(n)+' mục':', đang bổ sung dữ liệu')+'. Mệnh lý, chiêm tinh, bói toán, Tarot, phong thủy, tôn giáo, tín ngưỡng, thần học và các môn khác.</span></a>'};
var NHOM=[['Đoán mệnh, đoán việc',['01','02','03','04','22','05','06','07']],['Phép thuật, đồng cốt',['08','09','25','10']],['Tu tập, chữa lành',['11','12']],['Tôn giáo, tín ngưỡng',['13','14','15','16','17','24','26']],['Suy tư về thần và điều huyền nhiệm',['18','19']],['Nhìn bằng khoa học và học thuật',['20','21','23']]];
function sdMuc(rong){var da={},g={t:'Tâm linh',s:D.length+' môn, '+NHOM.length+' nhóm',con:[]};function mon(d){da[d.id]=1;var b=BH[d.id];return{t:d.t,s:(b?b.length+' bài học · ':'')+(d.n?so(d.n)+' mục':'đang bổ sung'),h:'#tamlinh/'+d.id}}
NHOM.forEach(function(n){g.con.push({t:n[0],mo:rong,con:n[1].map(function(i){return D.filter(function(d){return d.id===i})[0]}).filter(Boolean).map(mon)})});var le=D.filter(function(d){return !da[d.id]}).map(mon);if(le.length)g.con.push({t:'Môn khác',mo:rong,con:le});return g}
function sdMon(d,g){var b=BH[d.id],r={t:d.t,con:[]};function nut(o){var c=o.b<2?o.con.filter(function(x){return x.b===2}):[];return{t:o.t,s:dem(o)?so(dem(o))+' mục':'',h:'#tamlinh/'+d.id+'/i'+o.i,con:c.map(nut)}}
if(b){var nh={},ds=[];b.forEach(function(x){var c=x.t.indexOf(':'),q={t:c>3&&c<90?x.t.slice(0,c):x.t,h:'#bai/'+x.id};if(!x.nhom){ds.push(q);return}if(!nh[x.nhom]){nh[x.nhom]={t:x.nhom,s:'bài học',con:[]};ds.push(nh[x.nhom])}nh[x.nhom].con.push(q)});r.con=ds}
if(g){var c=g.con.map(nut);if(c.length===1&&c[0].con.length)c=c[0].con;if(b)r.con.push({t:'Danh mục tên và nguồn',con:c});else r.con=c}
return r}
function daDoc(){try{return JSON.parse(localStorage.getItem('hoc_da_doc')||'{}')}catch(x){return{}}}
function bh(id){var a=BH[id];if(!a)return '';var r=daDoc(),nh=null;return '<div class="tlb"><div class="tlbt">Bài học</div>'+a.map(function(b,i){var h='',c=b.t.indexOf(':'),t=c>3&&c<90?b.t.slice(0,c):b.t;if(b.nhom&&b.nhom!==nh){nh=b.nhom;h='<div class="tlbn">'+e(nh)+'</div>'}return h+'<a class="o'+(r[b.id]?' xong':'')+'" href="#bai/'+b.id+'"><span class="so">'+(i+1)+'</span><span class="ot">'+e(t)+(b.hoi?'<small>'+e(b.hoi)+'</small>':'')+'</span>'+(r[b.id]?'<em class="ok">✓</em>':'')+'</a>'}).join('')+'</div>'}
/* mở thẳng tới mục số i của môn id */
function toi(m,id,i){var d=D.filter(function(x){return x.id===id})[0];if(!d||!d.n)return;nap(d).then(function(g){var o=g.tat[i],p=[];if(!o)return;for(var x=o;x&&x.t;x=x.cha)p.unshift(x);var n=0,het=0;(function buoc(){var h=m.querySelector('.tl0[data-id="'+id+'"]');if(!h)return;var t=null,el;while(n<p.length&&(el=h.querySelector('details[data-i="'+p[n].i+'"]'))){el.open=true;t=el;n++}if(n<p.length&&p[n].b<3&&het++<20){setTimeout(buoc,40);return}t=t||h.querySelector('details[data-i="'+p[Math.max(0,n-1)].i+'"]');if(t)setTimeout(function(){t.scrollIntoView();window.scrollBy(0,-document.querySelector('header').offsetHeight-8)},80)})()})}
function so1(d){var b=BH[d.id];return (b?b.length+' bài học · ':'')+(d.n?so(d.n)+' mục':'đang bổ sung')}
function moMon(el){var id=el.getAttribute('data-id'),d=null,c=el.querySelector('.tlc');D.forEach(function(x){if(x.id===id)d=x});if(!d||c.getAttribute('data-ok'))return;
var dau=bh(id),dm=dau?'<div class="tlbt">Danh mục tên và nguồn</div>':'';if(!d.n){c.innerHTML=dau+'<p class="mut">Đang bổ sung. Môn này chưa có mục nào.</p>';return}
c.innerHTML=dau+'<p class="mut">Đang tải…</p>';nap(d).then(function(g){c.setAttribute('data-ok','1');c.innerHTML='<div class="sdh">Sơ đồ tư duy của môn</div><div></div>'+dau+dm+cay(g.con,id);SODO.ve(c.children[1],sdMon(d,g))}).catch(function(){c.innerHTML=dau+'<p class="mut">Không tải được. Kiểm tra mạng, đóng môn này rồi mở lại.</p>'})}
T.trang=function(m,a,b){
m.innerHTML='<div class="dong"><button class="btn ve" id="ve" type="button">← Quay lại</button><span class="bc"><a href="#">Trang đầu</a> › Tâm linh</span></div><h1>Tâm linh</h1><p class="mut">'+D.length+' môn. Bấm tên môn để mở.</p><input id="tlq" type="search" placeholder="Tìm trong Tâm linh: tử vi, Tarot, hầu đồng…" aria-label="Tìm trong mục Tâm linh" autocomplete="off"><div id="tlk"></div><div id="tls"><div class="sdh">Sơ đồ tư duy: chạm dấu + để mở nhánh, chạm tên môn để vào</div><div></div></div><div id="tld">'+D.map(function(d,i){return '<details class="tl0" data-id="'+d.id+'"><summary>'+(i+1)+'. '+e(d.t)+' <small>'+so1(d)+'</small></summary><div class="tlc"></div></details>'}).join('')+'</div><p class="mut nho">Danh mục để biết tên và nguồn, không xác nhận phép nào đúng về mặt khoa học, không thay điều trị y tế.</p>';
SODO.ve(m.querySelector('#tls').children[1],sdMuc(m.clientWidth>=720));var o=m.querySelector('#tlq'),hen;o.addEventListener('input',function(){clearTimeout(hen);hen=setTimeout(function(){tim(m,o.value)},250)});
if(a==='tim'&&b){o.value=b;tim(m,b)}else if(a){var x=m.querySelector('.tl0[data-id="'+String(a).replace(/\D/g,'')+'"]');if(x&&/^i\d+$/.test(b||'')){x.open=true;toi(m,x.getAttribute('data-id'),+b.slice(1))}else if(x){x.open=true;setTimeout(function(){x.scrollIntoView();window.scrollBy(0,-document.querySelector('header').offsetHeight-8)},60)}}};
var luot=0;
function tim(m,s){var L=++luot,k=m.querySelector('#tlk'),ds=m.querySelector('#tld'),low=thuong(s).trim(),f=low===bo(low)?bo:thuong;ds.hidden=!!low;m.querySelector('#tls').hidden=!!low;if(!low){k.innerHTML='';return}
var ws=low.split(/\s+/);function co(x){return ws.every(function(w){return x.indexOf(w)>=0})}
var mon=D.filter(function(d){return co(f(d.t))}),dau=mon.map(function(d){return '<a class="card" href="#tamlinh/'+d.id+'"><b>'+e(d.t)+'</b><span>Môn · '+(d.n?so(d.n)+' mục':'đang bổ sung')+'</span></a>'}).join('');
for(var mm in BH)BH[mm].forEach(function(b){if(co(f(b.t+' '+(b.hoi||''))))dau+='<a class="card" href="#bai/'+b.id+'"><b><span class="tag">Bài học</span>'+e(b.t)+'</b><span>'+e(b.hoi||'')+'</span></a>'});
k.innerHTML=dau+'<p class="mut">Đang tìm…</p>';var loi=0;
Promise.all(D.filter(function(d){return d.n}).map(function(d){return nap(d).catch(function(){loi++;return null})})).then(function(gs){if(L!==luot)return;var r=[];
gs.forEach(function(g){if(!g)return;g.tat.forEach(function(o){var t=f(o.t+' '+o.g),all=t+' '+f(o.mo);if(!co(all))return;r.push({o:o,g:g,d:(t.indexOf(low)===0?0:t.indexOf(low)>=0?1:co(t)?2:3)})})});
r.sort(function(x,y){return x.d-y.d});
var hien=100;function ve(){k.innerHTML=dau+'<p class="mut">'+(r.length?'Thấy '+so(r.length)+' mục.':(dau?'':'Chưa thấy mục nào. Danh mục còn đang bổ sung; thử từ khác hoặc bỏ dấu.'))+(loi?' Có '+loi+' môn không tải được nên chưa tìm hết.':'')+'</p>'+r.slice(0,hien).map(function(x){var p=[],c=x.o.cha;while(c&&c.t){p.unshift(c.t);c=c.cha}p.unshift(x.g.d.t);return '<div class="tlr"><small>'+e(p.join(' › '))+'</small>'+dong(x.o,x.g.d.id)+'</div>'}).join('')+(r.length>hien?'<button class="btn" type="button" id="tlx">Xem thêm</button>':'');var b=k.querySelector('#tlx');if(b)b.onclick=function(){hien+=200;ve()}}ve()})}
document.addEventListener('toggle',function(ev){var t=ev.target;if(!t.open||!t.classList)return;if(t.classList.contains('tl0')){moMon(t);return}
if(t.classList.contains('tl1')||t.classList.contains('tl2')){var c=t.querySelector('.tlc');if(c.innerHTML)return;var id=t.getAttribute('data-mon');kho[id]&&kho[id].then(function(g){if(c.innerHTML)return;var o=g.tat[+t.getAttribute('data-i')];c.innerHTML=(o.mo||o.n.length?'<div class="tl3">'+dong(o,id)+'</div>':'')+cay(o.con,id)})}},true);
document.addEventListener('click',function(ev){var t=ev.target;if(!t.classList||!t.classList.contains('tln'))return;var x=t.nextElementSibling;if(x&&x.className==='tls'){x.parentNode.removeChild(x);return}
var id=t.getAttribute('data-mon');kho[id]&&kho[id].then(function(g){var o=g.tat[+t.getAttribute('data-i')],d=document.createElement('div');d.className='tls';d.innerHTML=o.n.map(function(n){var s=g.ng[n];return s?'<div>'+e(s.t)+(s.l?' ('+e(s.l)+')':'')+(s.u?' <a href="'+e(s.u)+'" target="_blank" rel="noopener">Mở nguồn</a>':'')+'</div>':''}).join('');t.parentNode.insertBefore(d,t.nextSibling)})});
var st=document.createElement('style');st.textContent='#tlq{display:block;width:100%;font:inherit;font-size:17px;padding:10px 12px;border-radius:10px;border:1px solid var(--line);background:var(--card);color:var(--ink);margin:0 0 10px}'+
'.tl0{background:var(--card);border:1px solid var(--line);border-radius:12px;margin:8px 0;padding:0 12px}.tl0>summary{color:var(--ink);font-size:18px;margin:0;padding:11px 0}.tl0 small{font-weight:400;color:var(--mut);font-size:13px;white-space:nowrap}'+
'.tlc{padding-bottom:6px}.tl1,.tl2{border-top:1px solid var(--line)}.tl1>summary,.tl2>summary{margin:0;padding:9px 0;font-size:17px}.tl2{margin-left:10px}.tl2>summary{font-size:16px}.tl1 i,.tl2 i,.tl3 i,.tlr i{font-weight:400;color:var(--mut);font-size:.92em}'+
'.tl3{border-top:1px solid var(--line);padding:7px 0;margin-left:10px;font-size:16px;line-height:1.45;overflow-wrap:anywhere}.tl4{margin:4px 0 0 4px}.tlm{display:block;font-size:15px;color:var(--mut)}'+
'.tln{font:inherit;font-size:13px;color:var(--acc);background:#e8edf3;border:0;border-radius:8px;padding:3px 10px;cursor:pointer}.tls{background:#f4f1ea;border-radius:8px;padding:7px 9px;margin-top:5px;font-size:14px}'+
'.tlb{margin:2px 0 10px}.tlbt{font-size:13px;font-weight:800;letter-spacing:.3px;color:var(--acc);text-transform:uppercase;margin:8px 0 2px}.tlbn{font-weight:800;font-size:15px;margin:10px 0 2px}'+
'.tlr{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:8px 12px;margin:8px 0;font-size:16px;line-height:1.45;overflow-wrap:anywhere}.tlr>small{display:block;color:var(--mut);font-size:13px}';document.head.appendChild(st);
})();
