/* Giọng ghi sẵn: mỗi câu được tách thành đoạn, mỗi đoạn có một tệp mp3 làm trước bằng giọng máy học. Thiếu tệp thì trang dùng giọng của máy. */
(function(){
var base=(function(){var s=document.currentScript&&document.currentScript.src||'';return s.replace(/[^\/]*$/,'')+'au/'})();
var HAS={vi:{},en:{}},ready={vi:false,en:false};
function h(s){var x=0x811c9dc5;for(var i=0;i<s.length;i++){x^=s.charCodeAt(i);x=Math.imul(x,16777619)>>>0}return('0000000'+x.toString(16)).slice(-8)}
var VS=/ là (từ chỉ (?:sự vật|hoạt động|đặc điểm)|danh từ, từ chỉ sự vật|động từ, từ chỉ hoạt động|tính từ, từ chỉ đặc điểm)$/;
function key(s){return s.replace(/[\s.;:,…]+$/,'').replace(/^[\s,]+/,'').trim()}
function pieces(t,l){t=String(t).normalize('NFC').replace(/\s+/g,' ').trim();if(!t)return[];
 var seg=t.match(/[^.!?;:…]+[.!?;:…]*/g)||[t],out=[];
 seg.forEach(function(s){s=key(s);if(!/[A-Za-z0-9À-ỹ]/.test(s))return;
  if(l==='vi'){var m;
   if(s.indexOf('Con tìm ')===0&&s.length>8){out.push('Con tìm');s=s.slice(8)}
   if((m=s.match(VS))&&m.index>0){out.push(key(s.slice(0,m.index)));out.push('là '+m[1]);return}}
  out.push(s)});
 return out}
window.AU_VI='hoaimy';
function url(l,p){return base+l+'/'+h(p)+'.mp3'+(l==='vi'?'?v=hm':'')}
var A=null,tok=0,on=true;
function el(){if(!A){A=new Audio();A.preload='auto'}return A}
function can(items){if(!on)return false;for(var i=0;i<items.length;i++){var ps=pieces(items[i].t,items[i].l);if(!ps.length)continue;for(var j=0;j<ps.length;j++)if(!HAS[items[i].l][h(ps[j])])return false}return true}
function play(items,rate,done,fail){var my=++tok,q=[];items.forEach(function(it,i){pieces(it.t,it.l).forEach(function(p){q.push(url(it.l,p))})});
 try{if(window.fetch)q.slice(1,6).forEach(function(u){fetch(u).catch(function(){})})}catch(e){}
 var a=el(),k=0;function fin(){if(my===tok){a.onended=a.onerror=null;done&&done()}}
 function nx(){if(my!==tok)return;if(k>=q.length){fin();return}a.src=q[k++];a.playbackRate=rate||1;try{a.defaultPlaybackRate=rate||1}catch(e){}
  var p=a.play();if(p&&p.catch)p.catch(function(){if(my===tok){a.onended=a.onerror=null;fail&&fail()}})}
 a.onended=function(){setTimeout(nx,120)};a.onerror=function(){if(my===tok){a.onended=a.onerror=null;fail&&fail()}};nx()}
function stop(){tok++;if(A){try{A.pause()}catch(e){}}}
var un=false;['pointerdown','touchend','click'].forEach(function(ev){document.addEventListener(ev,function(){if(un)return;un=true;var a=el();try{a.src=base+'s.mp3';var p=a.play();if(p&&p.catch)p.catch(function(){})}catch(e){}},true)});
window.AU={h:h,pieces:pieces,key:key,can:can,play:play,stop:stop,add:function(l,s){s.split(' ').forEach(function(x){if(x)HAS[l][x]=1});ready[l]=true},ready:function(l){return ready[l]},set:function(v){on=!!v},get on(){return on}};
})();
