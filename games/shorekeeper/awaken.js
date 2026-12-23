
// Evolved forms attach to the live attack, in the same local space as its base art.
function ascended(o,kind){
 const i=o.i
 if(i==null||P.s[i]!==9)return
 if(o.shape==='impact')return evolvedContact(o)
 const f=o.life?1-o.time/o.life:0, phase=t*5, white='#ffffec',ink='#101938'
 const col=['#ffc03b','#a5eaff','#ff7121','#ff6354','#48c9ff','#3e9bff','#35edca','#75beff','#ffd579','#8174fc',
 '#cb7aff','#36f8ca','#ff60af','#399eff','#8c74ff','#ff967a','#ec6eab','#ff7636','#ffbd2e','#ab95ff',
 '#ff6937','#ff69cb','#b49071','#ff4717','#ffc44b','#ffca38','#56e5ff','#57ffee','#ff70cb','#ff772c',
 '#d597fc','#ffb44c','#6cfbff','#c58246','#87deff','#ff9d2d','#bcf4ff','#22e1fc','#38ffc0','#b7abff',
 '#ff6047','#ffc37b','#52caff','#ff6c3d','#33f8f3','#fff6c7','#bd89ff','#ff7158','#a1f6ff','#32cafa'][i]
 c.save();c.translate(o.x,o.y);c.lineJoin='round'
 if(kind==='cast')c.globalAlpha*=min(1,o.time*9)
 function line(points,color,width=2,fill=false){
 c.beginPath()
 for(let j=0;j<points.length;j+=2)c.lineTo(points[j],points[j+1])
 if(fill){c.closePath();c.fillStyle=color;c.fill()}
 else{c.strokeStyle=color;c.lineWidth=width;c.stroke()}
 }
 function gem(x,y,a,l,w,hue=col){
 c.save();c.translate(x,y);c.rotate(a)
 line([-l,0,-l*.24,-w,l,0,-l*.24,w],ink,0,true)
 line([-l*.88,0,-l*.22,-w*.83,l*.86,0,-l*.22,w*.83],hue,0,true)
 line([-l*.8,0,-l*.22,-w*.72,l*.72,0,-l*.17,-w*.16],white,0,true);c.restore()
 }
 function radial(n,spin,draw){
 c.save();c.rotate(spin)
 for(let j=0;j<n;j++){draw(j);c.rotate(TAU/n)}
 c.restore()
 }
 function crest(r,n,w,spin){
 radial(n,spin,j=>gem(r,0,(j%2?.19:-.19),w*(j%2?.7:1),w*.39))
 }
 function paired(fn){for(let s of [-1,1]){c.save();c.scale(1,s);fn();c.restore()}}
 function flame(x,y,len,w,hue=col){
 c.save();c.translate(x,y)
 c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-.52*len,-w*1.7,-len,-w*.34)
 c.quadraticCurveTo(-.43*len,-w*.62,-len*.68,w*.12);c.quadraticCurveTo(-len*.32,w,0,0)
 c.fillStyle=hue;c.fill();c.lineWidth=1.4;c.strokeStyle=white;c.stroke();c.restore()
 }
 if(kind==='shot'){
 c.rotate(o.a)
 switch(i){
 case 0:
 paired(()=>{flame(5,6,49,6,'#d8811d');for(let j=0;j<3;j++)gem(-19-15*j,10+sin(phase+j)*4,-.32,6-j,3,'#ffd366')})
 gem(3,0,0,24,14,'#ec9123');paired(()=>gem(-21,12,-.53,17,6,'#f5b232'));break
 case 1:
 paired(()=>{c.save();c.translate(-6,4);c.rotate(1.35+.31*sin(phase));crescent(32,1.04,11,'#7f71cc',white);c.restore()})
 radial(3,phase,()=>{dot(0,32,6,ink);dot(0,32,5,'#b7faff');dot(-1,30,2,white)})
 aura(0,0,33,'#f4baff',.6);break
 case 2:crest(18,9,11,phase);dot(0,0,10,'#631a35');ring(0,0,11,white,2);break
 case 3:paired(()=>{line([5,0,-11,15,-28,15,-34,23],ink,8);line([5,0,-11,15,-28,15,-34,23],col,5);gem(-13,18,1.8,11,5)});break
 case 4:radial(3,phase,()=>gem(-3,19,.52,13,6));gem(0,0,0,22,8);break
 case 35:paired(()=>{c.rotate(.43);flame(8,10,58,9);crescent(31,1.2,9,col,white)});break
 case 36:paired(()=>{for(let j=0;j<4;j++)gem(-6-j*9,9+j*4,.87,19-j*2,6)});break
 case 37:radial(3,phase,()=>{c.translate(18,0);crescent(18,2.1,8,col,white);c.translate(-18,0)});break
 case 38:for(let j=-1;j<=1;j++)flame(21-Math.abs(j)*9,j*14,76,9);break
 case 39:radial(2,phase,()=>crescent(32,1.46,12,col,white));break
 case 45:paired(()=>flame(6,5,42,11));break
 case 46:gem(0,0,0,33,8,'#6137a6');paired(()=>gem(-19,9,-.54,16,4));break
 case 47:crest(21,5,12,phase);break
 case 48:radial(6,phase,()=>{line([0,0,22,0],white);gem(17,0,0,9,5)});break
 case 49:paired(()=>flame(0,6,56,5));gem(0,0,0,23,7);break
 }
 }else if(kind==='orbit'){
 c.rotate(o.q)
 switch(i){
 case 15:
 for(let j=-2;j<=2;j++){c.save();c.rotate(j*.46);gem(34,0,0,j===0?20:14,9);c.restore()}
 dot(0,0,11,'#ffe9bf');dot(-2,-2,6,white);break
 case 16:radial(4,phase*2,()=>gem(27,0,.8,20,8));break
 case 17:
 for(let j=30;j<o.r-15;j+=18)gem(-j,0,0,10,5)
 paired(()=>{line([-9,0,12,26,27,20],ink,11);line([-9,0,12,26,27,20],col,7);gem(23,22,-.5,20,9)})
 gem(17,0,0,25,9);break
 case 18:crest(28,12,18,phase);dot(0,0,13,white);break
 case 19:gem(0,0,PI/2,33,8);crescent(39,1.13,8,col,white);break
 case 45:case 46:
 c.rotate(-o.q)
 paired(()=>{c.rotate(-PI/2);for(let j=0;j<4;j++)gem(16-j*7,22+5*j,.51+sin(phase)*.26,23-j,6,i===46?'#6030a0':white)})
 break
 case 47:crest(33,5,16,phase);break
 case 48:radial(3,phase,()=>{c.save();c.translate(0,32);flame(0,0,36,13);c.restore()});break
 case 49:paired(()=>gem(-23,10,.52,31,7));break
 }
 }else if(o.shape==='beam'){
 switch(i){
 case 25:{
 let a=o.a-o.fan+2*o.fan*min(1,f/.84)
 c.rotate(a)
 for(let j=0;j<4;j++){let x=o.reach*(.21+.19*j)
 c.beginPath();c.ellipse(x,0,9,x*.21,0,0,TAU);c.lineWidth=3;c.strokeStyle=white;c.stroke()
 paired(()=>gem(x,x*.21,0,18,7))}
 paired(()=>flame(o.reach,0,o.reach*.7,19,'#ffad26a6'));break}
 case 26:
 for(let j=1;j<o.nodes.length;j++){
 let p=o.nodes[j];c.save();c.translate(p.x-o.x,p.y-o.y);crest(27,4,12,f*PI)
 line([0,-31,22,0,0,31,-22,0,0,-31],white,2);c.restore()}
 break
 case 27:{
 let h=o.half,d=o.depth
 c.translate(0,-max(0,1-f/.24)*120)
 for(let j=-4;j<=4;j++){
 let x=j*h/5,y=d*(.26*sin(j+6*f)-.1),l=d*(1.16+.42*cos(j+phase))
 gem(x,y-l*.62,-PI/2,l*.83,18,['#38dfed','#986dff','#47ffc2'][Math.abs(j)%3])
 line([x-17,y,x,y+26,x+17,y],'#a4fff7',2)}
 let points=[];for(let j=0;j<=32;j++)points.push(h*(j/16-1),d*.52*sin(j*.35+7*f))
 line(points,'#a356ff',8);line(points,white,2);break}
 case 28:for(let p of o.centers){c.save();c.translate(p.x-o.x,p.y-o.y);radial(6,f*PI,()=>gem(o.radius*.68,0,PI/2,o.radius*.38,8));c.restore()}break
 case 29:
 for(let j=1;j<12;j++){c.save();c.rotate(-j*PI/12);gem(o.radius*.86,0,0,j%2?38:24,10);c.restore()}
 c.beginPath();c.arc(0,0,o.radius*.46,PI,TAU);c.fillStyle='#56183e';c.fill();ring(0,0,o.radius*.46,white,4,PI,TAU);break
 }
 }else if(o.shape==='bolt'){
 const dx=o.u-o.x,dy=o.v-o.y,L=hypot(dx,dy);c.rotate(atan2(dy,dx))
 switch(i){
 case 10:if(o.first){c.save();c.translate(L,0);c.rotate(-atan2(dy,dx));for(let j of [-1,1]){line([0,0,32*j,-49,21*j,-42,48*j,-92],'#bc79ff',7);line([0,0,32*j,-49,21*j,-42,48*j,-92],white,2);sprite(0,3,46*j,-91,54)}c.restore()}line([0,0,L*.4,-24,L*.56,-12,L*.45,-33,L,0],col,3);gem(L,-8,1.75,34,9);break
 case 11:for(let j=1;j<15;j++)gem(j*L/15,19*sin(j*.69-8*f),.3*cos(j*.69-8*f),19,8);break
 case 12:paired(()=>{line([0,0,L*.5,14,L,0],col,3);gem(L*.5,14,0,14,7)});break
 case 13:paired(()=>line([L,0,L+18,21,L-7,18,L+7,53],white,3));break
 case 14:c.translate(L,0);crest(15,5,11,phase);break
 }
 }else if(o.shape==='surf'){
 c.rotate(o.a);c.translate(o.last,0)
 for(let j=-3;j<=3;j++){
 let y=o.width*j/3.5
 flame(0,y,78+29*cos(phase+j),16,'#138ec7')
 gem(0,y,0,31-4*Math.abs(j),12)}
 }else if(o.shape==='slash'){
 c.rotate(o.a)
 const r=o.r
 switch(i){
 case 40:for(let j=-3;j<=3;j++){c.save();c.rotate(j*.36);gem(r*.83,0,.58,31,10);c.restore()}break
 case 41:radial(6,.3,()=>line([0,0,.32*r,11,.46*r,-3,.93*r,10],col,4));gem(0,-34,PI/2,62,15);break
 case 42:paired(()=>{line([15,0,r*.56,26,r,0],col,5);gem(.77*r,11,-.16,r*.24,11)});break
 case 43:paired(()=>{for(let j=-2;j<=2;j++)gem(j*19,r*.47-j*j*3,-PI/2,21,9)});break
 case 44:radial(5,f*2,()=>{c.save();c.translate(r*.73,0);crescent(28,2.4,14,col,white);c.restore()});break
 }
 }else{
 const r=o.r*(i===9?1-f*.92:1-(1-f)**3)
 if(r>4)switch(i){
 case 5:
 radial(3,f*4,()=>{c.save();c.translate(r*.52,0);crescent(r*.38,2.3,r*.14,'#2372b8',white);gem(r*.35,0,1.1,24,9);c.restore()});break
 case 7:radial(8,0,()=>{line([r*.3,0,r*.53,-9,r*.6,11,r,0],col,4);gem(r*.87,0,0,16,6)});break
 case 8:for(let j=-2;j<=2;j++)gem(j*r*.32,-r*.44,PI/2,r*.79,11);motif(8,0,-55,86);break
 case 9:radial(6,-f*3,()=>gem(r*.72,0,2.52,25,9));dot(0,0,21,'#130e35');ring(0,0,22,col,4);break
 case 20:radial(7,f*.63,()=>{c.save();c.translate(r*.75,0);c.rotate(.4);flame(14,0,48,15);c.restore()});break
 case 21:radial(6,f*.3,()=>{c.save();c.translate(r*.78,0);crest(12,5,9,f*3);c.restore()});break
 case 22:radial(7,0,()=>gem(r*.67,0,.25,34,18));break
 case 23:for(let j=-2;j<=2;j++)gem(j*r*.29,-14,1.42,(3-Math.abs(j))*23,13);break
 case 24:for(let j=-1;j<=1;j++)gem(j*27,-31,-1.04,56,9);break
 case 30:crest(r*.78,13,31,f*.32);crest(r*.35,7,19,-f);break
 case 31:for(let j=0;j<3;j++){c.save();c.translate(0,-j*20);c.scale(1,.35);crescent(r*(.6+j*.19),2.9,23,col,white);c.restore()}break
 case 32:for(let j=-3;j<=3;j++){let x=j*r*.2;line([x,-r*.32,x+11,0,x-9,r*.22,x+14,r*.54],col,4);gem(x+14,r*.54,1.47,15,6)}break
 case 33:for(let j=-1;j<=1;j++)gem(18*j,-17,j*.44-PI/2,45,12);break
 case 34:radial(8,f*.34,()=>{line([0,0,r*.43,13,r*.55,-9,r*.83,0],white,2);gem(r*.8,0,0,23,9)});dot(0,0,30,ink);ring(0,0,31,col,4);break
 }
 }
 c.restore()
}
// Impact debris disperses from the contact point and does not add a second hit.
function evolvedContact(o){
 let i=o.i,p=1-o.time/.23
 if(low||P.s[i]!==9||p<0||p>=1)return
 let color=tones[i],n=6
 c.save();c.translate(o.x,o.y);c.rotate(o.a);c.globalAlpha=(1-p)**.72
 if(i===0){
 for(let j=-2;j<=2;j++){
 let x=9+p*(56-9*Math.abs(j)),y=j*(3+20*p)+p*p*16
 c.beginPath();c.moveTo(x,y);c.lineTo(x-20,y-6-j*4);c.lineTo(x-11,y+4-j*4);c.closePath();c.fillStyle='#ffd36a';c.fill();c.strokeStyle='#893c12';c.lineWidth=1.6;c.stroke()
 }
 }else if(i===1){
 for(let j=0;j<n;j++){c.rotate(TAU/n);let x=16+41*p;dot(x,0,8,'#9e9af6');dot(x-1,-1,6,'#c4ffff');dot(x-3,-3,3,'#fff')}
 }else if(i===10){
 c.rotate(-o.a)
 for(let dir of [-1,1]){c.beginPath();c.moveTo(0,0);c.lineTo(dir*18,-26);c.lineTo(dir*8,-24);c.lineTo(dir*34,-73);c.strokeStyle='#9946ff';c.lineWidth=8;c.stroke();c.strokeStyle='#fffaff';c.lineWidth=3;c.stroke()}
 }else if(i===5||i===6||i===27){
 for(let j=-2;j<=2;j++)sprite(12,32+min(7,floor(p*8)),j*14*p,-38*p+6*Math.abs(j),35,63,.4*j)
 }else if(i===30){
 for(let j=0;j<8;j++){c.rotate(PI/4);c.beginPath();c.moveTo(54*p+16,0);c.lineTo(19*p,5);c.lineTo(19*p,-5);c.fillStyle='#592366';c.fill();c.strokeStyle='#fccfff';c.lineWidth=1;c.stroke()}
 }else{
 for(let j=0;j<3;j++){c.rotate(2.1);c.save();c.translate(26*p,0);crescent(19+p*17,1.25,8,color,'#fff');c.restore()}
 }
 c.restore()
}
