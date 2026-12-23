/* node kiem-bai.js <thư mục> <k> : kiểm một bộ bài. node kiem-bai.js --dung : dựng lại ../danh-sach-bai.js từ khai.json */
const fs=require('fs'),path=require('path'),vm=require('vm'),cr=require('crypto');
function nap(d,k){const w={NGUON:{},BAI:[]},c=vm.createContext({window:w,console}),f=['nguon','hinh','bai'].map(x=>path.join(d,x+'-'+k+'.js')).filter(p=>fs.existsSync(p));for(const p of f)vm.runInContext(fs.readFileSync(p,'utf8'),c,{filename:p});return{w,f}}
function kiem(d,k){const L=[];let r;try{r=nap(d,k)}catch(e){return{L:['cú pháp: '+(e.stack||e).split('\n').slice(0,3).join(' ')]}}const N=r.w.NGUON,B=r.w.BAI,lg={tiende:1,chuoi:1,loi:1,kiem:1,ketqua:1,khac:1,ket:1};
 if(!B.length)L.push('không có bài');
 for(const s in N){if(!s.startsWith(k+'_'))L.push('mã nguồn phải bắt đầu bằng '+k+'_: '+s);if(!N[s].t)L.push('nguồn thiếu t: '+s);if(!N[s].d&&!N[s].u)L.push('nguồn thiếu d hoặc u: '+s);if(N[s].u&&!/^https?:\/\//.test(N[s].u))L.push('link sai: '+s)}
 for(const b of B){const e=x=>L.push((b.id||'?')+': '+x);let svg=0,anh=0;
  if(!/^tl[a-z]\d{1,4}$/.test(b.id||''))e('id phải dạng tla1');if(!/^\d\d$/.test(b.mon||''))e('thiếu mon NN');['t','tom','hoi'].forEach(x=>b[x]||e('thiếu '+x));
  const ng=(a,w)=>(a||[]).forEach(s=>N[s]||e(w+': nguồn chưa khai '+s)),ar=x=>x?[].concat(x):[];
  const A=(a,w)=>ar(a).forEach(x=>{anh++;if(!/^https:\/\//.test(x.u||''))e(w+' ảnh thiếu u');if(!/^https:\/\//.test(x.trang||''))e(w+' ảnh thiếu trang');['t','tg','gp'].forEach(q=>x[q]||e(w+' ảnh thiếu '+q));if(x.gp&&/NC|ND|fair|bản quyền/i.test(x.gp))e(w+' giấy phép cần xem lại: '+x.gp)});
  const X=(o,w)=>{if(!o)return;ar(o.svg).forEach(s=>{svg++;if(!/^\s*<svg[^>]*viewBox/.test(s)||/<script|onload=|javascript:/i.test(s))e(w+' svg sai')});ar(o.bang).forEach(t=>{if(!t.dau||!t.hang)return e(w+' bảng thiếu dau/hang');t.hang.forEach(h=>h.length===t.dau.length||e(w+' bảng lệch cột: '+h[0]))});A(o.anh,w)};
  const Y=(a,w)=>(a||[]).forEach((y,i)=>{if(!/^(BC|GT|PD)$/.test(y[0]))e(w+i+' nhãn sai '+y[0]);if(typeof y[1]!=='string'||!y[1])e(w+i+' thiếu chữ');if(y[0]==='BC'&&!(y[2]||[]).length&&!/logic/.test(w))e(w+i+' BC thiếu nguồn');ng(y[2],w+i);X(y[3],w+i)});
  if(!(b.giai||[]).length)e('thiếu giai');Y(b.giai,'giai');if(!(b.y||[]).length)e('thiếu y');Y(b.y,'y');
  (b.chang||[]).forEach(c=>c[1]<(b.giai||[]).length||e('chang vượt giai: '+c[0]));
  (b.thuchanh||[]).forEach((t,i)=>{const w='thuchanh'+i;if(!t.t||!(t.buoc||[]).length)e(w+' thiếu t/buoc');(t.buoc||[]).concat(t.mau&&t.mau.buoc||[]).forEach(s=>{if(!s.t)e(w+' bước thiếu t');ng(s.n,w);X(s,w)});if(t.mau)ng(t.mau.n,w)});
  if(!(b.thuchanh||[]).length&&!(b.th||[]).length)e('thiếu thuchanh');(b.th||[]).forEach(t=>{svg++;(t.muc||[]).forEach(x=>ng(x[3],'th'))});if(!(b.baitap||[]).length)e('thiếu baitap');(b.baitap||[]).forEach(x=>x.q&&x.da||e('baitap thiếu q/da'));
  const sl=(b.giai||[]).length,mp=(m,w)=>{const p=String(m||'').split(':');if(!['giai','thuchanh','baitap','logic','anh','tukho','y','vd','lt','vdg','th'].includes(p[0]))return e(w+' mã phần sai: '+m);if(p[0]==='giai'&&!(+p[1]<sl)||p[0]==='thuchanh'&&p[1]&&!(+p[1]<(b.thuchanh||[]).length))e(w+' mã phần không có: '+m)};
  if([].concat(b.nhanh||[]).length<3)e('nhanh cần 3–5 câu');if(!(b.tukho||[]).length)e('thiếu tukho');(b.tukho||[]).forEach(x=>x[0]&&x[1]||e('tukho thiếu cột'));
  if(!b.sd||!(b.sd.n||[]).length)e('thiếu sd');else b.sd.n.forEach(n=>{if(!n.t)e('sd nhánh thiếu t');mp(n.m,'sd '+n.t);(n.c||[]).forEach(c=>{const t=typeof c==='string'?c:c[0];if(t.split(/\s+/).length>12)e('sd ý quá dài: '+t);if(typeof c!=='string')mp(c[1],'sd '+t)})});
  (b.chang||[]).forEach(c=>c[2]||e('chang thiếu câu nhớ: '+c[0]));if(!(b.chang||[]).length)e('thiếu chang');
  if(!b.logic)e('thiếu logic');else{for(const x in b.logic)lg[x]||x==='nho'||e('logic khoá lạ '+x);['tiende','chuoi','loi','kiem','ketqua','ket'].forEach(x=>(b.logic[x]||[]).length||e('logic thiếu '+x));for(const x in b.logic)if(x!=='nho')Y(b.logic[x],'logic.'+x)}
  A(b.anh,'anh');(b.vd||[]).forEach(v=>ng(v.n,'vd'));if((b.lt||[]).length!==4)e('lt phải đúng 4 câu');(b.lt||[]).forEach((q,i)=>{if(!q.q||!q.g||(q.c||[]).length<3||!(q.d>=0&&q.d<q.c.length))e('lt'+i+' sai')});
  if(b.hc)svg++;if(svg<2)e('mới có '+svg+' hình svg, cần ≥2');if(anh<1)e('chưa có ảnh thật')}
 return{L,B,r}}
module.exports={kiem,nap};
if(require.main===module){if(process.argv[2]==='--dung'){const K=JSON.parse(fs.readFileSync(path.join(__dirname,'khai.json'),'utf8')),o=[],da={};let n=0;for(const m of Object.keys(K).sort()){const x={mon:m,tep:[],bai:[]};for(const k of K[m]){const{L,B,r}=kiem(__dirname,k);if(L.length){console.log('LỖI',k,L.slice(0,10).join('\n'));process.exit(1)}r.f.forEach(p=>x.tep.push(path.basename(p)+'?v='+cr.createHash('md5').update(fs.readFileSync(p)).digest('hex').slice(0,8)));B.forEach(b=>{if(da[b.id]){console.log('TRÙNG id',b.id);process.exit(1)}if(b.mon!==m){console.log('SAI MÔN',b.id,b.mon,m);process.exit(1)}da[b.id]=1;n++;x.bai.push({id:b.id,t:b.t,hoi:b.hoi,nhom:b.nhom||''})})}o.push(x)}
 const t='/* Tự dựng bằng: node hoc/tam-linh/bai/kiem-bai.js --dung */\nwindow.TL_BAI='+JSON.stringify(o)+';\n';fs.writeFileSync(path.join(__dirname,'../danh-sach-bai.js'),t);const h=path.join(__dirname,'../../index.html');fs.writeFileSync(h,fs.readFileSync(h,'utf8').replace(/(danh-sach-bai\.js\?v=)[^"]*/,'$1'+cr.createHash('md5').update(t).digest('hex').slice(0,8)));console.log('OK',n,'bài')}
 else{const{L,B}=kiem(process.argv[2],process.argv[3]);if(L.length){console.log('CÓ '+L.length+' LỖI\n'+L.join('\n'));process.exit(1)}console.log('OK',B.map(b=>b.id).join(' '))}}
