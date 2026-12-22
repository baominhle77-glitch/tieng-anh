/* Khung chuyên đề Huyền học. Quy ước: hoc/HUYEN-HOC-QUY-UOC.md. Nạp trước app.js. */
(function(){
var HH=window.HH={dm:{},co:{}};
/* nhóm gọi HH.nhom([{k:"thtuvi",tep:["th-tu-vi.js"]}]) trong tệp nhom-xx.js */
HH.nhom=function(ds){ds.forEach(function(x){HH.co[x.k]=x;(x.tep||[]).forEach(function(f){document.write('<script src="hh/'+f+'"><\/script>')})})};
document.write('<script src="hh/danh-muc.js"><\/script>'+['nm','th','ca','pt','cd'].map(function(g){return '<script src="hh/nhom-'+g+'.js"><\/script>'}).join(''));
function e(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
HH.mon=function(k){return HH.dm[k]||(HH.co[k]?{k:k,t:HH.co[k].t||k,l:HH.co[k].l||'goc',mo:HH.co[k].mo||'',tu:[]}:null)};
HH.vungCua=function(k){return k.slice(0,2)};
HH.tatCa=function(){var a=Object.keys(HH.dm);for(var k in HH.co)if(a.indexOf(k)<0)a.push(k);return a.map(HH.mon)};
function nut(k){var x=HH.mon(k);return x?'<a class="hhn" href="#cd/'+k+'">'+e(x.t)+'</a>':''}
HH.quanhe=function(k){var x=HH.mon(k),con=HH.tatCa().filter(function(y){return y.tu.indexOf(k)>=0});
return (x.tu.length?'<h2>Môn này lấy ý từ đâu</h2><div class="muc">'+x.tu.map(nut).join('')+'</div>':'')+(con.length?'<h2>Môn nào lấy ý từ môn này</h2><div class="muc">'+con.map(function(y){return nut(y.k)}).join('')+'</div>':'')};
/* so(k) trả về số bài đã viết của môn k */
HH.trang=function(so,da,loc){var A=HH.tatCa(),xong=A.filter(function(x){return so(x.k)}).length;
var h='<p class="tom">Mọi môn huyền học đều trả lời một trong 12 câu hỏi dưới đây. Bấm một câu hỏi để xem các môn thuộc về nó, rồi bấm tên môn để đọc.</p><p class="mut">Danh mục hiện có '+A.length+' mục, '+xong+' mục đã có bài. Mục màu xám là <b>chưa viết</b>. Danh mục còn được bổ sung, không coi là đã đủ tuyệt đối.</p>';
if(so('nmbangchung'))h+='<div class="row"><a class="btn pri" href="#cd/nmbangchung">Đọc trước: cách đọc bằng chứng →</a></div>';
h+='<div class="row hhl">'+[['','Tất cả vùng']].concat(Object.keys(HH.vung).map(function(v){return[v,HH.vung[v]]})).map(function(v){return '<a class="btn'+((loc||'')===v[0]?' pri':'')+'" href="#cd/hh'+(v[0]?'/'+v[0]:'')+'">'+e(v[1])+'</a>'}).join('')+'</div>';
HH.loai.forEach(function(L,i){var ds=A.filter(function(x){return x.l===L[0]&&x.k!=='nmbangchung'&&(!loc||HH.vungCua(x.k)===loc)});if(!ds.length)return;
ds.sort(function(a,b){return (so(b.k)?1:0)-(so(a.k)?1:0)});var c=ds.filter(function(x){return so(x.k)}).length;
h+='<details class="hhk"'+(loc?' open':'')+'><summary>'+(i+1)+'. '+e(L[1])+' <span class="mut">('+c+'/'+ds.length+' đã viết)</span><span class="phu">'+e(L[2])+'</span></summary>'+ds.map(function(x){var n=so(x.k);return '<a class="hhm'+(n?'':' chua')+'" href="#cd/'+x.k+'"><b>'+e(x.t)+'</b> <i>'+(n?n+' bài'+(da(x.k)===n?' ✓':''):'chưa viết')+'</i><span>'+e(x.mo)+'</span></a>'}).join('')+'</details>'});
return h};
var st=document.createElement('style');st.textContent='.hhk{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:8px 12px;margin:10px 0}.hhk>summary{color:var(--ink);font-size:18px}.hhm{display:block;border-top:1px solid var(--line);padding:9px 2px;text-decoration:none;color:var(--ink)}.hhm b{color:var(--acc)}.hhm i{font-style:normal;font-size:13px;color:var(--bc);font-weight:700}.hhm span{display:block;font-size:15px;color:var(--mut);line-height:1.45}.hhm.chua b,.hhm.chua i{color:var(--mut)}.hhm.chua b{font-weight:600}.hhl .btn{font-size:14px;padding:5px 10px}.y.TT{border-left-color:#8a5a00}.y.LS{border-left-color:#2f5d8a}.y.KN{border-left-color:#1f7a4d}.y.SL{border-left-color:#8a3ba8}.lb.TT{background:#8a5a00}.lb.LS{background:#2f5d8a}.lb.KN{background:#1f7a4d}.lb.SL{background:#8a3ba8}.hoi{font-size:20px;font-weight:700;line-height:1.4;margin:10px 0}.chuoi{list-style:none;padding:0}.chuoi li{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:8px 12px}.chuoi li+li{margin-top:22px;position:relative}.chuoi li+li:before{content:"↓";position:absolute;top:-23px;left:50%;color:var(--mut)}';document.head.appendChild(st);
})();
