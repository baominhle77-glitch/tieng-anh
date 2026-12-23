/* Mục Y khoa: trang mục, trang môn, khung cảnh báo. Dàn ý ở mon.js, bài đã lên ở danh-sach-bai.js */
(function(){
var D=window.YK_MON||[],BH={},Y=window.YKHOA={};(window.YK_BAI||[]).forEach(function(x){x.bai.forEach(function(b){BH[b.id]=b})});
function e(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function dem(d){var a=0,b=0;d.nhom.forEach(function(n){n[1].forEach(function(x){a++;if(BH[x[0]])b++})});return[b,a]}
function daDoc(){try{return JSON.parse(localStorage.getItem('hoc_da_doc')||'{}')}catch(x){return{}}}
function nen(){return '<div class="hoi"><small>ĐỌC TRƯỚC</small>Các bài này giúp hiểu bệnh, không thay cho việc khám. Không tự chẩn đoán, tự mua thuốc hay tự bỏ thuốc theo bài. Cấp cứu gọi 115.</div>'}
Y.canh=function(gap){return '<div class="hoi" style="border-color:#c0392b"><small style="color:#c0392b">ĐI KHÁM NGAY HOẶC GỌI 115 KHI</small>'+(gap||[]).map(function(x){return '<div>• '+e(x)+'</div>'}).join('')+'<div class="mut" style="margin-top:6px">Bài giúp hiểu bệnh, không thay cho việc khám.</div></div>'};
Y.the=function(){return D.map(function(d){var n=dem(d);return '<a class="card" href="#ykhoa/'+d.id+'"><b class="big">'+e(d.t)+'</b><span>'+e(d.mo)+' Đã có '+n[0]+'/'+n[1]+' bài.</span></a>'}).join('')};
function cay(d,rong){return d.nhom.map(function(n){return{t:n[0],s:n[1].filter(function(x){return BH[x[0]]}).length+'/'+n[1].length+' bài',mo:rong,con:n[1].map(function(x){return BH[x[0]]?{t:x[1],h:'#bai/'+x[0]}:{t:x[1],s:'đang viết'}})}})}
Y.trang=function(m,k){var d=D.filter(function(x){return x.id===k})[0],r=daDoc();
var h='<div class="dong"><button class="btn ve" id="ve" type="button">← Quay lại</button><span class="bc"><a href="#">Trang đầu</a> › '+(d?'<a href="#ykhoa">Y khoa</a> › '+e(d.t):'Y khoa')+'</span></div><h1>'+e(d?d.t:'Y khoa')+'</h1>';
if(!d){m.innerHTML=h+nen()+Y.the()+'<div class="sdh">Sơ đồ tư duy của mục</div><div id="yks"></div>';SODO.ve(document.getElementById('yks'),{t:'Y khoa',con:D.map(function(x){var n=dem(x);return{t:x.t,s:n[0]+'/'+n[1]+' bài',h:'#ykhoa/'+x.id,con:cay(x)}})});return}
var i=0;h+='<p class="mut">'+e(d.mo)+'</p>'+nen()+'<div class="sdh">Sơ đồ tư duy của môn: chạm dấu + để mở nhánh</div><div id="yks"></div><div class="tlb">'+d.nhom.map(function(n){return '<div class="tlbn">'+e(n[0])+'</div>'+n[1].map(function(x){i++;var b=BH[x[0]],c='<span class="so">'+i+'</span><span class="ot">'+e(x[1])+'<small>'+(b?e(b.hoi):'đang viết')+'</small></span>';
return b?'<a class="o'+(r[x[0]]?' xong':'')+'" href="#bai/'+x[0]+'">'+c+(r[x[0]]?'<em class="ok">✓</em>':'')+'</a>':'<div class="o" style="opacity:.5">'+c+'</div>'}).join('')}).join('')+'</div>';
m.innerHTML=h;SODO.ve(document.getElementById('yks'),{t:d.t,con:cay(d)})};
})();
