/* Trang Tủ sách (#tusach). Danh sách nằm ở tu-sach-data.js, chỉ tải khi mở trang. */
(function(){
function e(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function bo(s){return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d')}
var R={f:['Đọc miễn phí','Mở đọc','ok'],m:['Mượn đọc miễn phí','Mở để mượn','mu'],s:['Sách còn bán','Xem nơi bán','ba'],x:['Chưa thấy bản đọc hợp pháp','','ba']};
var LOC=[['all','Tất cả'],['f','Đọc miễn phí'],['v','Tiếng Việt'],['a','Dịch trọn được']],loc='all',chu='';
function hop(b){if(loc==='f'&&b.r!=='f')return 0;if(loc==='v'&&!/Việt/.test(b.l))return 0;if(loc==='a'&&b.s!=='a')return 0;
if(!chu)return 1;var t=bo([b.t,b.g,b.a,b.d,b.nh].join(' '));return bo(chu).trim().split(/\s+/).every(function(w){return t.indexOf(w)>=0})}
function dong(b){var r=R[b.r];return '<div class="card ts"><b>'+e(b.t)+'</b><small class="mut">'+(b.g!==b.t?e(b.g)+' · ':'')+e(b.a)+' · '+e(b.y)+' · tiếng '+e(b.l)+'</small><p>'+e(b.d)+'</p><div class="row"><span class="tsl '+r[2]+'">'+r[0]+'</span>'+(b.vi?'<a class="btn pri" href="#bai/'+e(b.vi)+'">Đọc bản tiếng Việt</a>':'')+(b.u?'<a class="btn pri" href="'+e(b.u)+'" target="_blank" rel="noopener">'+r[1]+'</a>':'')+(b.b.length?'<a class="btn" href="#bai/'+e(b.b[0])+'">Bài có dùng</a>':'')+'</div></div>'}
function ve(){var o=document.getElementById('tsd');if(!o)return;var n=0,h='',c='';window.TS.forEach(function(b){if(!hop(b))return;n++;if(b.nh!==c){c=b.nh;h+='<h2>'+e(c)+'</h2>'}h+=dong(b)});
document.getElementById('tsn').textContent=n+' cuốn';o.innerHTML=h||'<p class="mut">Không thấy cuốn nào. Thử gõ ít chữ hơn.</p>'}
function trang(m){
m.innerHTML='<div class="dong"><button class="btn ve" id="ve" type="button">← Quay lại</button><span class="bc"><a href="#">Trang đầu</a> › Tủ sách</span></div><h1>Tủ sách</h1>'+
'<p>Đây là những cuốn sách gốc mà các bài trong Góc tự học dựa vào. Mỗi cuốn có một câu kể sách nói gì và nút để mở.</p>'+
'<p class="mut">Phần lớn sách là tiếng Anh, bản tiếng Việt dễ hiểu sẽ được thêm dần. Nút “Mở để mượn” cần đăng nhập tài khoản miễn phí của trang archive.org.</p>'+
'<input id="tsq" type="search" autocomplete="off" placeholder="Tìm tên sách, tên người viết…" value="'+e(chu)+'"><div class="row" id="tsf">'+LOC.map(function(x){return '<button type="button" class="btn'+(x[0]===loc?' pri':'')+'" data-l="'+x[0]+'">'+x[1]+'</button>'}).join('')+'</div><p class="mut" id="tsn"></p><div id="tsd"></div>';
document.getElementById('tsq').oninput=function(){chu=this.value;ve()};
document.getElementById('tsf').onclick=function(ev){var b=ev.target.closest('button');if(!b)return;loc=b.getAttribute('data-l');[].forEach.call(this.children,function(x){x.className='btn'+(x===b?' pri':'')});ve()};
if(window.TS)return ve();var s=document.createElement('script');s.src='tu-sach-data.js?v=mydh1bvd';s.onload=ve;s.onerror=function(){var o=document.getElementById('tsd');if(o)o.innerHTML='<p>Chưa tải được danh sách. Kiểm tra mạng rồi mở lại trang.</p>'};document.body.appendChild(s)}
window.TUSACH={trang:trang,the:function(){return '<a class="card" href="#tusach"><b class="big">Tủ sách</b><span>232 cuốn sách gốc của các bài học, có nút mở đọc từng cuốn.</span></a>'}};
var st=document.createElement('style');st.textContent='.ts p{margin:6px 0 8px}.ts small{display:block;margin-top:2px;line-height:1.4;word-break:break-word}.ts .row{align-items:center}.tsl{font-size:13px;font-weight:800;border-radius:8px;padding:3px 9px}.tsl.ok{background:#e3f4e9;color:#1c6b3c}.tsl.mu{background:#eaf1f8;color:#245a86}.tsl.ba{background:#f4ece0;color:#7a4b00}#tsq{width:100%;box-sizing:border-box;font-size:17px;padding:10px 12px;border:1px solid var(--line);border-radius:10px;margin:4px 0 8px;background:var(--card);color:var(--ink)}';document.head.appendChild(st);
})();
