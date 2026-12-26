/* Hình tự vẽ cho tla32 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function hop(x,y,w,h,n,ds,v){ds=[].concat(ds);var H=ds.length*15;return "<rect x='"+x+"' y='"+y+"' width='"+w+"' height='"+h+"' rx='7' fill='"+n+"'"+(v?" stroke='"+v+"' stroke-width='1.5'":"")+"/>"+ds.map(function(d,i){return c(x+w/2,y+h/2-H/2+12+i*15,d,{a:'middle',b:i==0?1:0,s:i==0?12:11})}).join('');}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,k,x,y,w,m){var r="";for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%k)*w)+"' y='"+(y+Math.floor(i/k)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+m(i)+"'/>";}return r;}
function thanh(y,t,v,max,mau,nh){return c(12,y+11,t,{s:11})+"<rect x='130' y='"+y+"' width='"+(150*v/max)+"' height='14' rx='3' fill='"+mau+"'/>"+c(136+150*v/max,y+11,nh||v,{s:11,b:1});}
function T(s){return c(170,20,s,{a:'middle',b:1,s:14});}
function gach(x1,y1,x2,y2,m,w){return "<line x1='"+x1+"' y1='"+y1+"' x2='"+x2+"' y2='"+y2+"' stroke='"+(m||'#888')+"' stroke-width='"+(w||1.5)+"'/>";}
window.HINH_THANSOHEKHAC={

cheiro:svg(120,T('Cheiro, 1866 tới 1936')+hop(14,38,146,46,'#c8e6c9',['Tên thật','William John Warner'])+hop(180,38,146,46,'#e1bee7',['Nghệ danh','từ chữ xem chỉ tay'])+c(170,108,'Người Ireland, thầy xem cho giới nổi tiếng',{a:'middle',s:11})),
bangchal:svg(150,T('Bảng của Cheiro, vài chữ')+[['1','A I J Q Y'],['2','B R'],['3','C G L S'],['4','D M T'],['5','E H N X'],['6','U V W'],['7','O Z'],['8','P'],['9','để trống']].map(function(d,i){return hop(8+(i%3)*110,30+Math.floor(i/3)*39,104,35,i==8?'#ffcdd2':'#fff59d',d)}).join('')),
haibang:svg(130,T('NGUYEN')+hop(14,36,146,56,'#bbdefb',['Bảng quen','5+7+3+7+5+5 = 32','ra 5'])+hop(180,36,146,56,'#ffccbc',['Chaldean','5+3+6+1+5+5 = 25','ra 7'])+c(170,116,'Người thì vẫn là một',{a:'middle',b:1})),
doiten:svg(110,T('Thêm một chữ cho vừa số')+hop(10,38,140,46,'#eceff1',['John Smith','17, rút còn 8'])+c(170,64,'→',{a:'middle'})+hop(190,38,140,46,'#c8e6c9',['John C. Smith','20, rút còn 2'])),
goc:svg(120,T('Tìm giấy khai sinh')+hop(10,38,98,46,'#eceff1',['Chaldea cổ','chưa thấy bảng'])+gach(110,61,226,61,'#c62828',2)+c(168,56,'đứt đoạn',{a:'middle',f:'#c62828',b:1})+hop(230,38,100,46,'#fff59d',['Sách Cheiro','26 chữ cái'])+c(170,108,'Ông viết: gốc đã mất',{a:'middle',s:11})),
ruou:svg(120,T('Cùng là 70')+hop(14,38,146,46,'#ffcdd2',['Rượu','10 + 10 + 50'])+hop(180,38,146,46,'#bbdefb',['Bí mật','60 + 6 + 4'])+c(170,108,'Rượu vào, bí mật ra',{a:'middle',b:1})),
khach701:svg(120,T('Ba người khách là ai?')+hop(8,38,156,46,'#fff59d',['“và kìa, ba người”','701'])+hop(176,38,156,46,'#e1bee7',['Michael, Gabriel, Raphael','cả câu: 701'])+c(170,108,'Hai câu bằng nhau, nên đọc là một',{a:'middle',s:11})),
so18:svg(100,T('Chữ sống bằng 18')+hop(40,36,70,44,'#c8e6c9',['10'])+c(126,63,'+',{a:'middle'})+hop(142,36,70,44,'#c8e6c9',['8'])+c(228,63,'=',{a:'middle'})+hop(244,36,70,44,'#fff59d',['18'])),
tho:svg(130,T('Bia ở Sparta: dòng nào cũng 2730')+[0,1,2,3].map(function(i){return "<rect x='40' y='"+(34+i*22)+"' width='180' height='14' rx='3' fill='#d7ccc8'/>"+c(240,46+i*22,'= 2730',{b:1})}).join('')),
so888:svg(110,T('Tên Jesus, chữ Hy Lạp')+['10','8','200','70','400','200'].map(function(d,i){return hop(6+i*41,38,37,40,'#bbdefb',[d])}).join('')+hop(262,38,70,40,'#c8e6c9',['= 888'])),
abjad:svg(120,T('28 chữ Ả Rập kiêm số')+[['9 chữ','1 đến 9'],['9 chữ','10 đến 90'],['9 chữ','100 đến 900'],['1 chữ','1000']].map(function(d,i){return hop(6+i*83,40,79,46,['#c8e6c9','#fff59d','#ffccbc','#e1bee7'][i],d)}).join('')),
so786:svg(120,T('Câu mở đầu và tên Allah')+hop(14,38,146,46,'#c8e6c9',['Cả câu','786'])+hop(180,38,146,46,'#fff59d',['Riêng chữ Allah','1+30+30+5 = 66'])+c(170,108,'Một con số đứng thay lời cầu',{a:'middle',s:11})),
hurufi:svg(110,T('Chữ đọc trên mặt người')+hop(14,38,146,46,'#fff59d',['28 chữ','Ả Rập'])+hop(180,38,146,46,'#ffccbc',['32 chữ','thêm 4 chữ Ba Tư'])),
banganh:svg(120,T('Cứ lâu lâu lại có bảng mới')+gach(20,60,320,60,'#888',3)+[['1523','Skelton'],['1899','Whitehead'],['1976','Lees']].map(function(d,i){return hop(14+i*108,40,96,42,'#bbdefb',d)}).join('')),
ngan:svg(150,T('30 em bỏ vào 9 ngăn')+[0,1,2,3,4,5,6,7,8].map(function(i){return hop(16+i*35,112,31,26,'#eceff1',[(i+1)+''])+[0,1,2,3].slice(0,i<3?4:3).map(function(j){return "<circle cx='"+(31+i*35)+"' cy='"+(102-j*19)+"' r='7' fill='"+(j==3?'#ef9a9a':'#90caf9')+"'/>"}).join('')}).join('')),
haidong:svg(120,T('Hai dòng dưới một cái tên')+['T','A','N'].map(function(d,i){return hop(110+i*50,30,44,24,'#fff59d',[d])+hop(110+i*50,58,44,24,'#bbdefb',[['2','1','5'][i]])+hop(110+i*50,86,44,24,'#ffccbc',[['4','1','5'][i]])}).join('')+c(100,75,'bảng quen',{a:'end',s:11})+c(100,103,'Chaldean',{a:'end',s:11})+c(266,75,'= 8',{b:1})+c(266,103,'= 10, 1',{b:1})),
kechuyen:svg(90,T('Rồi hỏi câu này')+hop(30,34,280,40,'#c8e6c9',['Vì sao con tên là vậy?']))
};})();
