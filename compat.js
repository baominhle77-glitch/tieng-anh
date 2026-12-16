/* Cho Safari iOS cũ: thêm hàm còn thiếu, dựng regex emoji an toàn */
(function(){var A=Array.prototype;
if(!A.flat)A.flat=function(d){d=d===undefined?1:d;return d<1?A.slice.call(this):A.reduce.call(this,function(a,x){return a.concat(Array.isArray(x)?x.flat(d-1):x)},[])};
if(!A.flatMap)A.flatMap=function(f,t){return A.concat.apply([],A.map.call(this,f,t))};
if(!A.includes)A.includes=function(v){return A.indexOf.call(this,v)!==-1||(v!==v&&A.some.call(this,function(x){return x!==x}))};
if(!String.prototype.includes)String.prototype.includes=function(s,i){return this.indexOf(s,i||0)!==-1};
if(!Object.fromEntries)Object.fromEntries=function(it){var o={};Array.from(it).forEach(function(p){o[p[0]]=p[1]});return o};
if(!Object.assign)Object.assign=function(t){for(var i=1;i<arguments.length;i++){var s=arguments[i];if(s)for(var k in s)if(Object.prototype.hasOwnProperty.call(s,k))t[k]=s[k]}return t};
if(!String.prototype.normalize)String.prototype.normalize=function(){return String(this)};
var E='(?:[\\u00A9\\u00AE\\u203C-\\u3299]|[\\uD83C-\\uDBFF][\\uDC00-\\uDFFF])';
function mk(src,fl){try{return new RegExp(src.replace(/EMO/g,'\\p{Extended_Pictographic}'),'u'+(fl||''))}catch(e){return new RegExp(src.replace(/EMO/g,E).replace(/\\S/g,'[^\\s]'),fl||'')}}
window.EMO_START=mk('^EMO');window.EMO_WORD=mk('^(\\S*EMO\\S*)\\s+(.+)$');})();
