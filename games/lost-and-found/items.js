const drawings={
우산:'<path d="M80 36v76q0 20 15 12l4-8" fill="none" stroke-width="6"/><path d="M12 76Q23 21 77 23V15h6v8q55 0 65 53Q125 63 115 80Q80 65 46 80Q34 63 12 76Z"/><path d="M46 79Q51 33 80 24Q108 36 115 80" fill="#ffffff33"/>',
모자:'<path d="M32 86Q36 26 78 27Q121 24 128 86Q164 92 143 105Q78 128 16 103Q-1 90 32 86Z"/><path fill="#95513d" d="M33 71Q83 87 126 70L128 88Q81 106 32 87Z"/>',
사진:'<path fill="#fffdf0" d="M18 18H142V119H18Z"/><path fill="#9be3ee" d="M27 28H133V95H27Z"/><circle cx="100" cy="50" r="13"/><path fill="#4a9187" d="M27 95V76L61 49L97 82L116 68L133 84V95Z"/>',
지갑:'<rect x="19" y="27" width="118" height="80" rx="10"/><path d="M29 36H126V97H29Z" stroke-dasharray="4 5" fill="none"/><rect x="91" y="52" width="51" height="30" rx="10"/><circle fill="gold" cx="106" cy="67" r="6"/>',
열쇠:'<path d="M45 74A31 31 0 1 1 75 55L136 99L121 119L110 110L116 101L102 93L95 101L85 94L91 86L62 66Z"/><circle cx="44" cy="44" r="11" fill="#fffbdd"/>',
안경:'<path d="M14 53L37 29M146 53L122 29M59 62Q78 47 99 62" stroke-width="7" fill="none"/><g fill="#afe2e2" stroke-width="6"><circle cx="43" cy="72" r="29"/><circle cx="117" cy="72" r="29"/></g><path stroke="white" stroke-width="6" d="M27 72L42 56M105 71L119 56"/>',
수첩:'<rect x="35" y="9" rx="6" width="90" height="116"/><path d="M49 10V125M104 10V125" stroke-width="5"/><path fill="ivory" d="M61 33H94V62H61Z"/><path d="M67 45H88M67 53H81"/>',
가방:'<rect x="59" y="9" width="42" height="34" rx="15" fill="none" stroke-width="7"/><rect x="25" y="23" width="110" height="101" rx="27"/><rect x="38" y="72" width="84" height="42" rx="10"/><path d="M38 85H121M100 86V96"/><path fill="#fff2c1" d="M80 33L95 46L80 58L65 46Z"/>',
장갑:'<path d="M56 114L25 71Q12 43 35 53L51 69V21Q60 7 68 20V44V14Q77 3 86 15V43V20Q101 8 104 25V49V31Q121 22 121 41V84L108 114Z"/><rect x="52" y="102" width="61" height="22" rx="6"/><path stroke="ivory" stroke-width="5" d="M65 71H103M84 54V88"/>',
시계:'<rect x="60" y="5" width="40" height="126" rx="5"/><circle cx="80" cy="68" r="43"/><circle cx="80" cy="68" r="35" fill="ivory"/><path d="M65 51L80 68L101 53" fill="none" stroke-width="5"/>',
편지:'<path fill="#fff3da" d="M13 24H147V111H13Z"/><path d="M14 25L80 80L146 25Z"/><path d="M14 111L59 68M146 111L101 68"/><circle cx="80" cy="74" r="12" fill="#dc5c44"/>',
무전기:'<path d="M54 59V9" stroke-width="9"/><rect x="41" y="33" width="78" height="97" rx="9"/><rect fill="#95e1ab" x="51" y="43" width="58" height="26" rx="3"/><path d="M54 81H104M54 92H104M54 103H104M54 114H104" stroke-width="5"/>',
카메라:'<path d="M14 42H51L61 25H97L110 42H147V109H14Z"/><circle cx="80" cy="73" r="35" fill="white"/><circle cx="80" cy="73" r="26" fill="#274052"/><circle cx="70" cy="64" r="7" fill="#aeefff"/><path d="M24 33H43" stroke-width="8"/>',
인형:'<circle cx="49" cy="33" r="21"/><circle cx="111" cy="33" r="21"/><ellipse cx="80" cy="94" rx="37" ry="29"/><circle cx="80" cy="51" r="40"/><ellipse cx="80" cy="64" rx="19" ry="14" fill="ivory"/><path d="M63 46h1M96 46h1M77 60h6" stroke-width="8"/><circle cx="48" cy="110" r="17"/><circle cx="112" cy="110" r="17"/>',
뚝배기:'<path d="M8 56H152L133 80H27Z"/><path d="M21 51Q28 125 80 119Q132 125 139 51Z" fill="#6a4132"/><ellipse cx="80" cy="51" rx="63" ry="24" fill="#392c28"/><ellipse cx="80" cy="55" rx="51" ry="15"/><path d="M40 82Q80 104 120 82" fill="none" stroke="#f5c481"/>'
}
function objectArt(item,j,name='',face='',clue=''){
 const tint=[...name].reduce((result,ch)=>result+ch.charCodeAt(),0)
 let marks=''
 if(item==='우산'){
 if(face.includes('흰색'))marks+='<path d="M80 89v23q0 20 15 12l4-8" stroke="#fff" fill="none"/>'
 if(clue.includes('실 매듭'))marks+='<path d="M71 107l19 -6m-19 0 19 6 -6 10" stroke="#13835c" stroke-width="6"/>'
 if(clue.includes('단추'))marks+='<circle cx="99" cy="116" r="7" fill="#59ca79"/>'
 if(clue.includes('긁힘'))marks+='<path d="M76 109l9 -9" stroke="#e5be94"/>'
 }
 let shape=drawings[item]
 if(name.includes('토끼'))shape='<g transform="translate(12 25) scale(.84)"><ellipse cx="58" cy="14" rx="14" ry="41"/><ellipse cx="102" cy="14" rx="14" ry="'+(face.includes('짧은')?22:41)+'"/>'+shape.slice(shape.indexOf('<ellipse'))+'</g>'
 if(name.includes('고래'))shape='<path d="M111 74Q124 74 128 62Q111 55 113 37Q135 36 138 50Q147 35 158 40Q157 61 142 64Q143 112 68 116Q7 115 9 72C10 11 98 9 111 74Z"/><path fill="#fff4cd" d="M13 88Q50 108 102 90Q91 116 58 115Q23 113 13 88Z"/><circle cx="42" cy="68" r="5" fill="#422e2a"/><path d="M60 78q9 33 30 14"/>'
 if(item==='장갑'&&face.includes('왼'))shape='<g transform="translate(160) scale(-1 1)">'+shape+'</g>'
 if(item==='안경')shape='<g stroke="'+(face.includes('금색')?'#b77712':face.includes('은색')?'#7996ac':'#423031')+'">'+shape+'</g>'
 if(face.includes('리본'))marks+='<path fill="'+(face.includes('빨간')?'#da3a28':'#3395db')+'" d="M60 79L100 101V79L60 101Z"/>'
 if(face.includes('반사띠'))marks+='<path stroke="#fff8c0" stroke-width="7" d="M29 76h101'+(face.includes('두')?'M29 90h101':'')+'"/>'
 if(face.includes('꽃'))for(let t=0,n=face.includes('다섯')?5:4;t<n;t++)marks+='<ellipse transform="rotate('+360*t/n+' 80 70)" cx="80" cy="59" rx="6" ry="11" fill="#ffddb5" stroke-width="2"/>'
 if(face.includes('촛불'))for(let t of face.includes('두')?[54,98]:[80])marks+='<rect x="'+t+'" y="62" width="8" height="28" fill="ivory"/><ellipse cx="'+(t+4)+'" cy="54" rx="5" ry="9" fill="#ff9515"/>'
 if(item==='열쇠'&&name.includes('작은'))shape='<g transform="translate(28 24) scale(.65)">'+shape+'</g>'
 if(item==='편지'&&name.includes('연보라'))shape=shape.replace('#fff3da','#dcc7f4')
 const color= /황동|금색|밀짚/.test(name+face)?'#ebbb59':/은색/.test(name+face)?'#b9c9cf':/남색|고래/.test(name)?'#42698b':/토끼/.test(name)?'#fee1cc':/흰색|하얀|흰 /.test(name)?'#fff9ea':/빨간|빨강|붉은/.test(name)?'#e5573d':/초록|녹색/.test(name)?'#62b283':/분홍/.test(name)?'#ed97ac':/노란|노랑/.test(name)?'#ffca43':/파란|하늘/.test(name)?'#76badf':/갈색/.test(name)?'#ba7c54':/검은|검정/.test(name)?'#585560':['#fcc252','#ea8967','#75b7ae','#c699c2','#91b1ce'][tint%5]
 return '<svg class="object" viewBox="0 0 160 136" stroke="#422e2a" stroke-linejoin="round" stroke-linecap="round" stroke-width="3.5" fill="'+color+'">'+shape+marks+'</svg>'
}
function guestArt(name){
 const seed=[...name].reduce((sum,c)=>sum+c.charCodeAt(),0)
 const coat=['#faac48','#78bfc6','#e46a50','#a29bc8','#90b46e'][seed%5]
 const hair=/할|어르신/.test(name)?'#a29d92':['#48332f','#894c36','#303343'][seed%3]
 return `<svg class="guest" viewBox="0 0 200 206" stroke="#402c2a" stroke-width="4" stroke-linejoin="round">
 <path d="M20 206Q22 134 99 134T180 206" fill="${coat}"/>
 <path d="M65 142Q100 214 135 142L111 135H89Z" fill="#fff2cc"/>
 <g fill="#ffdab6"><circle cx="34" cy="102" r="15"/><circle cx="166" cy="102" r="15"/>
 <rect x="33" y="28" width="134" height="128" rx="59"/></g>
 <path fill="${hair}" d="M30 96Q6 13 87 11Q181 -3 169 96L148 74L139 48Q126 72 95 75L104 54Q83 77 49 75Z"/>
 ${seed%2?'<path fill="'+coat+'" d="M21 54Q28 4 95 5Q159 0 172 50Q101 37 21 54Z"/><path d="M26 53Q104 29 188 51Q162 68 26 53" fill="'+coat+'"/>':''}
 <g fill="#422d2d"><ellipse cx="67" cy="100" rx="4" ry="7"/><ellipse cx="133" cy="100" rx="4" ry="7"/></g>
 <path fill="none" stroke-linecap="round" d="M94 123q6 6 13 0M56 85l13 -3M131 82l13 3"/>
 <path d="M50 116h16M134 116h16" stroke="#ef9b80" stroke-width="8" stroke-linecap="round"/>
 ${seed%3===1?'<g fill="none"><circle cx="67" cy="101" r="21"/><circle cx="133" cy="101" r="21"/><path d="M88 101H112"/></g>':''}</svg>`
}
