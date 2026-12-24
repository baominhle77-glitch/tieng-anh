/* Hình tự vẽ cho yka16 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_NHIEMTIEU={
duongdi:svg(200,c(170,20,'Vi khuẩn đi ngược dòng nước tiểu',{a:'middle',b:1,s:14})
 +"<ellipse cx='70' cy='58' rx='20' ry='28' fill='#a1514a'/><ellipse cx='170' cy='58' rx='20' ry='28' fill='#a1514a'/><path d='M80 70 Q100 100 108 124 M160 70 Q140 100 132 124' stroke='#f0b27a' stroke-width='7' fill='none'/><ellipse cx='120' cy='140' rx='34' ry='24' fill='#ffe082' stroke='#f9a825' stroke-width='2'/><path d='M120 164 V190' stroke='#f0b27a' stroke-width='8'/><path d='M210 186 V60' stroke='#c62828' stroke-width='4'/><path d='M203 66 L210 50 L217 66 Z' fill='#c62828'/>"
 +c(226,62,'3. Thận',{b:1,s:13})+c(226,78,'nặng',{s:12.5})+c(226,138,'2. Bàng quang',{b:1,s:13})+c(226,154,'buốt, mót',{s:12.5})+c(226,188,'1. Lỗ tiểu',{b:1,s:13})),
bay:svg(170,c(170,20,'100 trẻ nhỏ đi khám vì sốt',{a:'middle',b:1,s:14})
 +Array.from({length:100},function(_,i){return "<circle cx='"+(50+(i%20)*12.6)+"' cy='"+(44+Math.floor(i/20)*20)+"' r='5' fill='"+(i<7?'#e53935':'#cfd8dc')+"'/>"}).join('')
 +c(170,150,'7 bé (đỏ): nhiễm trùng tiểu, cần thuốc',{a:'middle',b:1,s:13})),
mau:svg(140,c(170,20,'Trong 100 mẫu cấy, mấy mẫu bị bẩn?',{a:'middle',b:1,s:14})
 +c(8,60,'Túi dán',{s:13})+"<rect x='84' y='42' width='189' height='28' rx='4' fill='#ef5350'/>"+c(280,61,'63',{b:1,s:14})
 +c(8,104,'Ống thông',{s:13})+"<rect x='84' y='86' width='27' height='28' rx='4' fill='#66bb6a'/>"+c(118,105,'9',{b:1,s:14})
 +c(170,134,'mẫu bẩn dễ làm bé bị chữa oan',{a:'middle',s:12.5})),
hung:svg(150,c(170,20,'Hứng phần giữa',{a:'middle',b:1,s:14})
 +"<path d='M57 40 V74' stroke='#fbc02d' stroke-width='5' stroke-dasharray='7 6'/><path d='M170 40 V84' stroke='#fbc02d' stroke-width='7'/><path d='M150 62 L156 104 H184 L190 62' fill='#e3f2fd' stroke='#1e88e5' stroke-width='3'/><path d='M154 88 L156 104 H184 L186 88 Z' fill='#ffe082'/><rect x='262' y='62' width='42' height='42' fill='#ffe082' stroke='#1e88e5' stroke-width='3'/><rect x='258' y='52' width='50' height='11' rx='3' fill='#1e88e5'/><path d='M90 74 H126 M212 74 H246' stroke='#777' stroke-width='3'/>"
 +c(57,128,'1. Bỏ dòng đầu',{a:'middle',b:1,s:12.5})+c(170,128,'2. Hứng giữa',{a:'middle',b:1,s:12.5})+c(283,128,'3. Đậy nắp',{a:'middle',b:1,s:12.5})),
seo:svg(140,c(170,20,'Sốt bao lâu thì được uống thuốc?',{a:'middle',b:1,s:14})
 +c(8,60,'Không sẹo',{s:13})+"<rect x='88' y='42' width='120' height='28' rx='4' fill='#66bb6a'/>"+c(216,61,'48 giờ',{b:1,s:14})
 +c(8,104,'Có sẹo',{s:13})+"<rect x='88' y='86' width='180' height='28' rx='4' fill='#ef5350'/>"+c(275,105,'72 giờ',{b:1,s:14})
 +c(170,134,'482 trẻ, con số đứng giữa mỗi nhóm',{a:'middle',s:12.5})),
van:svg(170,c(85,20,'Van kín',{a:'middle',b:1,s:14})+c(255,20,'Van hở',{a:'middle',b:1,s:14})
 +"<path d='M85 36 V88' stroke='#f0b27a' stroke-width='12'/><ellipse cx='85' cy='114' rx='44' ry='28' fill='#ffe082' stroke='#f9a825' stroke-width='2'/><path d='M74 88 H96' stroke='#2e7d32' stroke-width='6'/><path d='M255 36 V88' stroke='#f0b27a' stroke-width='12'/><ellipse cx='255' cy='114' rx='44' ry='28' fill='#ffe082' stroke='#f9a825' stroke-width='2'/><path d='M255 104 V52' stroke='#c62828' stroke-width='4'/><path d='M248 56 L255 42 L262 56 Z' fill='#c62828'/>"
 +c(85,119,'bàng quang',{a:'middle',s:12.5})+c(255,126,'bàng quang',{a:'middle',s:12.5})+c(85,162,'chỉ chảy xuống',{a:'middle',s:12.5})+c(255,162,'trào ngược lên thận',{a:'middle',s:12.5}))
};
})();
