/* Kiểm dữ liệu huyền học: node hoc/hh/kiem.js */
var fs=require('fs'),vm=require('vm'),P=__dirname+'/',loi=[],q=[];
var w={BAI:[],NGUON:{}};w.window=w;w.document={write:function(s){(s.match(/src="hh\/([^"]+)"/g)||[]).forEach(function(x){q.push(x.slice(8,-1))})},createElement:function(){return{}},head:{appendChild:function(){}}};
vm.createContext(w);function nap(f){var truoc=q;q=[];try{vm.runInContext(fs.readFileSync(P+f,'utf8'),w,{filename:f})}catch(e){loi.push(f+': '+e.message)}q=q.concat(truoc)}
nap('khung.js');while(q.length)nap(q.shift());
var HH=w.HH,ids={},nh={TT:1,LS:1,KN:1,SL:1,GT:1,PD:1,BC:1};
w.BAI.forEach(function(b){var p=b.id+': ',m=/^([a-z]+)(\d+)$/.exec(b.id);if(!m)return loi.push(p+'mã bài sai dạng');if(ids[b.id])loi.push(p+'trùng mã');ids[b.id]=1;if(!HH.co[m[1]])loi.push(p+'môn '+m[1]+' chưa đăng ký');if(b.m!=='hh')loi.push(p+'m phải là "hh"');
['t','tom','hoi','noi','sau'].forEach(function(k){if(!b[k])loi.push(p+'thiếu '+k)});['giai','y','vd','lt','vdg'].forEach(function(k){if(!b[k]||!b[k].length)loi.push(p+'thiếu '+k)});
(b.giai||[]).concat(b.y||[]).forEach(function(y,i){if(!nh[y[0]])loi.push(p+'nhãn lạ '+y[0]);if((y[0]==='TT'||y[0]==='LS'||y[0]==='KN'||y[0]==='BC')&&!(y[2]&&y[2].length)&&!/chưa tìm thấy|không tìm thấy/i.test(y[1]))loi.push(p+'ý '+(i+1)+' nhãn '+y[0]+' không có nguồn');(y[2]||[]).forEach(function(n){if(!w.NGUON[n])loi.push(p+'nguồn thiếu '+n)})});
(b.vd||[]).forEach(function(v){(v.n||[]).forEach(function(n){if(!w.NGUON[n])loi.push(p+'nguồn thiếu '+n)})});
(b.lt||[]).forEach(function(c,i){if(!c.q||!c.c||c.c.length!==4||!(c.d>=0&&c.d<4)||!c.g)loi.push(p+'câu '+(i+1)+' sai dạng')});
var tr=-1;(b.chang||[]).forEach(function(c){if(!(c[1]>tr&&c[1]<b.giai.length))loi.push(p+'chang sai chỉ mục');tr=c[1]})});
for(var k in HH.co){if(!w.BAI.some(function(b){return b.id.replace(/\d+$/,'')===k}))loi.push(k+': đã đăng ký nhưng không có bài')}
for(var n in w.NGUON){var s=w.NGUON[n];if(!s.t||!(s.u||s.d||s.w||/sách in/i.test(s.t)))loi.push('nguồn '+n+' thiếu t hoặc link')}
console.log(loi.length?loi.join('\n')+'\nCÓ '+loi.length+' LỖI':'OK: '+w.BAI.length+' bài, '+Object.keys(HH.co).length+' môn, '+Object.keys(w.NGUON).length+' nguồn');process.exit(loi.length?1:0);
