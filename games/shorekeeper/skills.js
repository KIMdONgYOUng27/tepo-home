'use strict'
// VFX use the same coordinates and lifetimes as the hit tests.
function aura(x,y,r,tone,opacity=.5){
 if(low||r<1)return
 let grad=c.createRadialGradient(x,y,0,x,y,r)
 grad.addColorStop(0,tone);grad.addColorStop(1,tone+'00')
 c.save();c.globalAlpha*=opacity;c.fillStyle=grad;c.fillRect(x-r,y-r,2*r,2*r);c.restore()
}
function flecks(n,r,phase,col,s=3,drift=0){
 for(let j=0;j<(low?3:n);j++){
 let a=j*2.39996+phase*.5,d=(.44+.55*(.5+.5*sin(j*29)))*r
 c.save();c.translate(cos(a)*d,sin(a)*d+drift);c.rotate(a)
 let k=s*(1+.45*sin(j*7))
 c.fillStyle=j%3?col:'#fffbe2';c.beginPath();c.moveTo(-k,0);c.lineTo(k*.65,-k*.46);c.lineTo(k*1.7,0);c.lineTo(k*.5,k*.46);c.fill();c.restore()
 }
}
function crescent(r,span,w,ink,edge){
 c.beginPath();c.moveTo(r*cos(span),-r*sin(span));c.arc(0,0,r,-span,span)
 for(let j=24;j>=0;j--){let a=span*(j/12-1),d=r-w*sin(j*PI/24);c.lineTo(cos(a)*d,sin(a)*d)}
 c.closePath();c.fillStyle=ink;c.fill();c.lineWidth=1.35;c.strokeStyle=edge;c.stroke()
}
function breakwater(r){
 let p=1-r.time/r.life
 c.save();c.translate(r.x,r.y);c.rotate(r.a);c.translate(r.last,0)
 c.globalAlpha=min(1,r.time*10)
 const water=c.createLinearGradient(-84,0,7,0)
 water.addColorStop(0,'#008dbe00');water.addColorStop(.72,'#038dc9bc');water.addColorStop(1,'#72ffe8')
 c.fillStyle=water;c.fillRect(-84,-r.width,88,r.width*2)
 for(let j=0;j<9;j++){
 let y=r.width*(j-4)/4.3,x=5*sin(p*12+j)
 sprite(12,32+floor((p*14+j)%8),x-14,y,65,51,.1)
 dot(x,y,4,'#ffffff')
 dot(x+10,y-7,2,'#95ffe8')
 }
 c.restore()
}
function current(r){
 let f=1-r.time/.42,m=r.i==null?5:r.i%5,radius=r.r*(m===4?1-f*.92:1-(1-f)**3)
 if(radius<2)return
 let n=[5,3,8,6,5,9][m],tint=['#158ccd','#20aeb9','#206695','#85cdee','#342389','#358eca'][m]
 c.save();c.translate(r.x,r.y);c.globalAlpha*=min(1,r.time*6)
 if(m===4){
 for(let j=0;j<7;j++){
 c.rotate(TAU/7);let inner=radius*.46,outer=min(r.r,radius+85)
 c.beginPath();c.moveTo(inner,0);c.quadraticCurveTo((outer+inner)/2,-42,outer,-14);c.quadraticCurveTo((inner+outer)/2,-8,inner,0)
 c.fillStyle='#58dbffb0';c.fill();c.strokeStyle='#c0f8ff';c.lineWidth=1.4;c.stroke()
 sprite(12,16+min(7,floor(f*8)),inner+15,0,75,38,PI)
 }
 aura(0,0,52,'#6743a1')
 }else if(m===2||m===3){
 let beat=m===2
 motif(r.i,0,-43,55,sin(f*TAU)*.25)
 if(!beat){aura(0,0,70,"#ffa72e");for(let j=-2;j<=2;j++){let x=j*radius*.36; sprite(12,32+floor(7*f),x,-radius*.52,92,radius*1.4,-PI/2)}}
 for(let u=0;u<(beat?2:1);u++){
 let d=radius*(1-u*.18)
 ring(0,0,d,beat?'#18314e':'#a65c0a',5)
 ring(0,0,d+1,beat?'#b6edff':'#ffe47d',2)
 }
 flecks(20,radius*1.16,f,'#9bffff',4)
 }else{
 let spin=m===4?-1:1
 c.rotate(spin*f*1.52)
 for(let j=0;j<(low?3:n);j++){
 c.rotate(TAU/(low?3:n))
 let w=radius*(m===1?1:.72)
 c.save();c.rotate(.6);crescent(radius,.65,radius*.14,tint,'#c6faff');c.restore()
 if(!low){
 c.save();c.rotate(.3);c.translate(radius*.84,0);c.rotate(1.74)
 sprite(12,8*(m===1||m===5?4:3)+min(7,floor(f*8)),0,0,w,w*.7)
 c.restore()
 }
 }
 if(m===0)sprite(0,12,0,0,radius*1.1,radius*1.1,spin*5*f)
 flecks(24,radius*1.18,f,'#85e7ff',3)
 }
 c.restore()
}
function satellite(o){
 const i=o.i,m=i%5,ev=P.s[i]===9,tone=tones[i]
 c.save()
 if(family(i)===9){
 aura(o.x,o.y,35,tone,.45)
 if(m===3)sprite(2,7,o.x,o.y,44,44,t*2)
 else if(m===2)sprite(2,15,o.x,o.y,48,48,t*2)
 else {c.translate(o.x,o.y);c.scale(cos(o.q)<0?-1:1,1+sin(t*13)*.15);motif(i,0,0,ev?57:43,sin(t*6)*.14)}
 c.restore();return
 }
 if(m===2){
 let dx=o.x-P.x,dy=o.y-P.y
 for(let j=30;j<o.r;j+=9){
 c.save();c.translate(P.x+dx*j/o.r,P.y+dy*j/o.r);c.rotate(o.q)
 c.beginPath();c.ellipse(0,0,7,(floor(j/9)%2?3.3:1.7),0,0,TAU)
 c.strokeStyle='#142432';c.lineWidth=4;c.stroke();c.strokeStyle='#aaaebd';c.lineWidth=1.5;c.stroke();c.restore()
 }}
 if(!low&&m===4){
 c.beginPath()
 for(let j=0;j<=80;j++){let z=TAU*j/80;c.lineTo(P.x+sin(z+PI/2)*1.52*o.base,P.y+sin(2*z)*.75*o.base)}
 c.lineWidth=2;c.strokeStyle='#cdabff52';c.stroke()
 }else if(!low&&m!==2){
 for(let j=1;j<=9;j++){
 let a=o.q-j*.065
 c.globalAlpha=(10-j)*.068
 ring(P.x,P.y,o.r,tone,19-j*1.7,a-.065,a)
 }
 c.globalAlpha=1
 }
 c.translate(o.x,o.y);aura(0,0,38,tone,.73)
 let size=ev?54:42
 if(m===4){c.rotate(o.q);crescent(size*.56,1.7,14,'#cbb8ff','#ffffff');crescent(size*.47,1.35,6,'#6371ed','#d4eaff')}
 else{
 if(m===0){c.rotate(o.q);crescent(size*.7,1.04,11,'#f57978','#ffe3ab');motif(15,0,0,size*1.24,-o.q)}else if(m===1){c.rotate(t*7);for(let j=0;j<3;j++){c.rotate(TAU/3);crescent(size*.61,1.02,12,'#be4a8e','#ffe5f8')}motif(16,0,0,size)}
 else sprite(...[[0,1],[5,16],[0,10],[0,5]][m],0,0,size,size,o.q+(m===1?t*7:0))
 if(m===0&&ev)dot(1,6,5,'#fff3dd')
 if(m===3)flecks(9,32,t,'#ffb239',5)
 }
 c.restore()
}
function blast(r){
 const m=r.i%5,f=1-r.time/.42,d=r.r*(1-(1-f)**3),mine=family(r.i)===6
 c.save();c.translate(r.x,r.y)
 c.globalAlpha=min(1,r.time*5)
 if(mine){
 if(m===1){sprite(2,11,0,0,d*1.9,d*1.7,f);flecks(20,d,f,'#ce8539',4)}
 else if(m===2){sprite(7,2,0,-d*.39,d*1.19,d*1.23);sprite(2,4,0,0,d*1.75,d*.96);flecks(12,d,f,'#93eaff',5)}
 else{
 let n=low?5:m===0?17:10
 for(let j=0;j<n;j++){
 c.rotate(TAU/n)
 if(m===0){c.beginPath();c.moveTo(d*.35,-6);c.lineTo(d,0);c.lineTo(d*.35,6);c.fillStyle='#4a255b';c.fill();c.strokeStyle='#ffd5c2';c.lineWidth=1.4;c.stroke()}
 else sprite(m===3?5:2,m===3?3:10,d*.72,0,d*.39,d*.39,f*4)
 }
 sprite(2,m===4?4:10,0,0,d,d,f*2)
 }
 }else{
 const tone=['#ff7e1a','#ff62c3','#b59078','#ff3c19','#ffde73'][m]
 aura(0,0,d,tone,.84)
 if(m===2){sprite(2,11,0,0,d*1.7,d*1.6);for(let j=0;j<8;j++){c.rotate(.785);sprite(8,48+floor(f*8)%8,d*.8,0,38,38,j+f*3)}}
 else if(m===3){
 dot(0,0,d,'#661318bb')
 for(let j=0;j<7;j++){c.rotate(TAU/7);c.beginPath();c.moveTo(0,0);c.lineTo(d*.43,12);c.lineTo(d*.61,-3);c.lineTo(d,10);c.strokeStyle='#ffbd39';c.lineWidth=4;c.stroke()}
 motif(23,0,0,68,f)
 }else{
 let n=low?4:m===1?18:11
 for(let j=0;j<n;j++){
 c.rotate(TAU/n)
 let dist=d*(.74+.2*sin(33*j))
 let grad=c.createLinearGradient(dist*.24,0,dist,0)
 grad.addColorStop(0,tone+'00');grad.addColorStop(.84,m===1?['#ff93d5','#f8e067','#93fcff'][j%3]:tone);grad.addColorStop(1,'#fff5bc')
 c.fillStyle=grad;c.beginPath();c.moveTo(dist*.24,-3);c.lineTo(dist,0);c.lineTo(dist*.24,3);c.fill()
 dot(dist,0,3,'#fffbbb')
 }
 if(m===0)sprite(2,9,0,0,d*.99,d*.99,f);if(m===4)sprite(2,0,0,0,d*1.16,d*1.16,-f)
 }
 flecks(15,d,f,tone,4)
 }
 c.restore()
}
function warning(q){
 let m=q.i%5,d=q.r
 c.save();c.translate(q.x,q.y)
 if(family(q.i)===4){
 if(q.wait>0){
 let h=min(1,q.wait/(m===2?.56:.29))
 dot(0,0,18*(1-h)+7,'#24162e73',7)
 c.translate(h*112,-h*245);c.rotate(-1.14)
 sprite(3,4+floor(t*19)%4,0,0,104,67);motif(q.i,0,0,m===2?58:36,t*6)
 }else if(q.linger>0){aura(0,0,d,'#ff6500');for(let i=0;i<5;i++){c.rotate(TAU/5);sprite(3,16+floor(t*13+i)%8,d*.58,0,46,46)}}
 }else if(family(q.i)===6){
 
 c.globalAlpha=min(1,(q.linger+max(q.wait,0))*4)
 if(q.wait<=0){dot(0,0,d,m===2?'#2975c833':'#3f1d2a2e');flecks(13,d,t,'#cffbff',2)}
 motif(q.i,0,0,47,sin(t*7)*.15)
 }
 c.restore()
}
function cut(r){
 let m=r.i%5,f=1-r.time/r.life,angle=r.a-r.width+2*r.width*min(1,1-(1-f)**3)
 c.save();c.translate(r.x,r.y);c.rotate(r.a);c.globalAlpha=min(1,r.time*8)
 const tone=['#ff7256','#dfbea1','#51c8ff','#ff7240','#55f3ef'][m]
 if(m===1){
 c.rotate(-r.a)
 c.scale(1,.42);ring(0,0,r.r*(.4+f),'#ffd493',5);flecks(16,r.r,f,'#faac54',7);c.scale(1,1/.42)
 for(let j=-2;j<=2;j++){
 let x=j*14
 c.fillStyle='#ffdc9669';c.fillRect(x,-125+20*Math.abs(j),6,125-20*Math.abs(j))
 }
 motif(41,0,-12-105*max(0,1-f*4),105,.18)
 }else if(m===3){
 let gap=r.r*(.1+(1-f)**4)
 for(let side of [-1,1]){
 c.save();c.scale(1,side);c.translate(0,gap);c.rotate(PI/2)
 crescent(r.r*.76,1.67,24,'#cd3924','#ffab4f')
 crescent(r.r*.71,1.42,6,'#fff7b8','#ff742a')
 c.restore()
 }
 motif(43,-r.r*.7,0,56);flecks(9,r.r*.72,f,'#ffbf65',5)
 }else if(m===2){
 c.scale(min(1,f*6+.1),1)
 c.beginPath();c.moveTo(11,-8);c.lineTo(r.r,0);c.lineTo(11,8);c.fillStyle='#bdfbff';c.fill();c.strokeStyle='#124c9d';c.lineWidth=2;c.stroke()
 motif(42,r.r*.67,0,87,.77)
 }else{
 let w=min(PI,r.width),len=r.r*.78
 c.rotate(angle-r.a-w)
 crescent(len,w,len*.18,tone,'#17283c')
 crescent(len*.99,w*.96,len*.056,'#f9ffff',tone)
 if(m===4)for(let j=0;j<6;j++){c.rotate(PI/3);sprite(12,24+min(7,floor(f*8)),len*.9,0,102,65,PI/2)}
 else{c.rotate(w);sprite(...[[5,24],[0,10],[0,8],[7,1]][m],len*.86,0,70,70,PI*.5)}
 }
 c.restore()
}
function drawSkills(){
 c.save()
 for(let q of P.zones)warning(q)
 for(let r of R){
 if(r.shape==='impact')materialHit(r)
 else if(r.shape==='beam'||r.shape==='bolt'){
 drawOptics(r)
 if(r.i===12&&r.first){aura(r.u,r.v,60,'#ed3388');motif(12,r.u,r.v,62)}
 if(r.i===11)motif(11,r.u,r.v,62)
 }
 else if(r.shape==='surf')breakwater(r)
 else if(r.shape==='slash')cut(r)
 else if(r.i==null||family(r.i)===1)current(r)
 else blast(r)
   ascended(r,'cast')
 }
 for(let o of P.orbs){satellite(o);ascended(o,'orbit')}
 for(let b of B){drawFlight(b);ascended(b,'shot')}
 c.restore()
}

function materialHit(r){
 let f=1-r.time/.23,i=r.i,k=family(i)
 c.save();c.translate(r.x,r.y);c.rotate(r.a);c.globalAlpha=(1-f)**.7
 if(i===0||i===31){
 sprite(2,11,0,0,26+f*53,24+f*39)
 for(let j=0;j<13;j++){let a=j*9.12;dot(cos(a)*(13+30*f),sin(a)*(8+24*f)+12*f*f,1.8,j%2?'#985213':'#ffd386')}
 }else if(k===1||i===48){sprite(12,48+min(7,floor(f*8)),0,0,72,64)}
 else if(k===2||k===5){c.scale(1.6,.63);flecks(9,20+f*20,f,tones[i],3)}
 else if(k===4){sprite(3,24+floor(f*7),0,0,67,67)}
 else if(i===1||i===15){for(let j=0;j<5;j++){let x=cos(j*2.4)*f*31,y=sin(j*2.4)*f*31;dot(x,y,4,'#d3f4ff');dot(x-1,y-1,2,'#fff')}}
 else flecks(7,12+26*f,f,tones[i],4)
 c.restore()
}
const emblems=[]
function motif(i,x,y,w,a=0){
 c.save();c.translate(x,y);c.rotate(a);c.scale(w/64,w/64)
 let tone=tones[i]
 function plate(path,fill,stroke='#172239',width=2.4){
 let p=new Path2D(path);c.fillStyle=fill;c.fill(p);if(stroke){c.lineWidth=width;c.strokeStyle=stroke;c.stroke(p)}
 }
 function star(col){c.beginPath();for(let j=0;j<10;j++){let d=j%2?12:29;c.lineTo(d*sin(j*PI/5),-d*cos(j*PI/5))}c.closePath();c.fillStyle=col;c.fill();c.lineWidth=3;c.strokeStyle='#332449';c.stroke()}
 function img(j,k,d=62){c.save();c.beginPath();c.rect(-d*.44,-d*.41,d*.87,d*.84);c.clip();sprite(j,k,0,0,d);c.restore()}
 function sword(col){
 plate('M-18 13 L11 -22 28 -29 23 -11 -12 18Z',col)
 plate('M-12 13L26 -26 20 -12Z','#ffffffac',null)
 plate('M-25 7 L-19 4 -4 19 -6 25 -14 18 -23 28 -28 23 -19 14Z','#e7b85c')
 }
 function moon(){plate('M0 -28 Q30 2 -1 28 Q12 2 0 -28Z','#c6e7ff','#7061ca')}
 switch(i){
 case 0:img(5,0,72);break
 case 1:dot(0,1,21,"#bbfaff");ring(0,1,21,"#5ec2db",2);dot(0,1,18,"#e1d5ef");dot(-5,-5,12,"#fffcf0");dot(9,10,4,"#ffe7b8");break
 case 5:case 37:img(0,12);break
 case 3:img(5,24,68);break
 case 10:img(0,3);break
 case 6:case 44:c.save();c.beginPath();c.rect(-30,-20,60,40);c.clip();img(0,9);c.restore();if(i===44)sword('#318fd3');break
 case 7:plate('M-22 -11V14Q-2 30 22 14V-11Z','#9e4934');dot(0,-10,23,'#ffe5a4',11);ring(0,-10,21,'#723421',2,0,PI);for(let j=-1;j<2;j++)dot(j*14,9,3,'#ffd974');plate('M5 -8L21 -29L25 -26L8 -4Z','#ffc573');break
 case 8:img(5,29);break
 case 9:for(let j=0;j<3;j++){c.rotate(TAU/3);plate('M30 -10Q14 -16 4 -2L13 -1L0 5L1 -9L4 -6Q11 -24 30 -10Z','#6edcff','#3157ae',1)}break
 case 11:plate('M-29 17Q-17 -26 4 -8Q15 4 17 -17Q26 -27 28 -7Q23 21 0 5Q-10 -2 -29 17Z','#46dac4');dot(21,-12,3,'white');dot(22,-12,1.7,'black');break
 case 12:img(0,0);break
 case 13:plate('M8 -30L-22 6L-3 4L-12 30L23 -9L5 -6L19 -30Z','#47b6ff','#ecffff');break
 case 14:img(0,12);ring(0,0,24,'#beb0ff',3);break
 case 15:img(0,1);break
 case 16:img(5,16,72);break
 case 17:img(0,10);break
 case 18:case 29:img(0,5);break
 case 19:c.translate(-6,0);moon();break
 case 20:img(2,9);break
 case 21:img(9,6,55);for(let j=-1;j<2;j++)dot(j*15,-20-j*j*4,4,j?'#ffa825':'#fff');break
 case 22:img(0,4);break
 case 23:img(0,4);plate('M-14 -11L6 -2L-3 6L6 17L0 5L10 -2Z','#ff7436','#ffb54f',1);break
 case 24:img(2,0);break
 case 25:img(5,15,73);break
 case 26:plate('M0 -29L22 -4L6 24L-22 4Z','#58cce0','#eefffe');plate('M0 -29L-6 5L6 24L4 0Z','#fff',null);break
 case 27:for(let j=0;j<6;j++){c.save();c.translate(j*8-21,sin(j)*6);plate('M-5 -20Q4 -13 0 24L9 13L6 -25Z',['#9cd4ff','#78ffdb','#5de9ff','#7192ff','#bd94ff','#8de3ff'][j],null);c.restore()}break
 case 28:dot(0,0,22,'#a5448b');ring(0,0,23,'#ffd1fc',4);dot(-7,-7,9,'#fff3ff');dot(0,0,30,'#ffcced',2);break
 case 30:img(7,3);break
 case 31:img(5,8,75);break
 case 32:img(7,2);break
 case 33:img(5,3,73);break
 case 34:dot(0,4,22,'#182039');ring(0,4,22,'#778da4',3);box(-6,-23,12,9,'#b6cad5');dot(7,-25,5,'#ff9244');dot(-7,-2,4,'#a0c3d8');break
 case 35:img(0,2);break
 case 36:c.save();c.beginPath();c.rect(-30,-21,60,40);c.clip();img(0,8);c.restore();break
 case 38:for(let j=0;j<3;j++){c.translate(-6,3);c.rotate(.24);plate('M-7 -26Q24 0 -8 25Q11 1 -7 -26Z','#73ffc5','#134f39',1.4)}break
 case 39:moon();c.rotate(PI);moon();break
 case 40:img(5,24);sword('#f67568');break
 case 41:img(0,10);break
 case 42:plate('M-27 25L-12 3L30 -28L-4 11Z','#88ddff');plate('M-18 18L-22 -2L-5 5Z','#357fbc');break
 case 43:plate('M-22 27Q-35 -4 -4 -28L-6 -6L20 -20Q31 12 -6 17L-9 28Z','#ff794e');dot(-12,6,4,'#ffbd73');break
 case 45:img(0,6);break
 case 46:img(0,7);break
 case 47:star('#ff8951');break
 case 48:img(2,7);dot(-6,0,2,'#0c4d6d');dot(4,0,2,'#0c4d6d');break
 case 49:plate('M-30 12L-10 1L-20 -24L5 -9Q14 -23 21 -10L33 -7L17 -4Q6 19 -30 12Z','#1fa8d7');plate('M-10 8L17 -4Q8 15 -10 8Z','#ffb735',null);dot(13,-10,2,'#071524');break
 default:img(...icon(i))
 }
 c.restore()
}
function initMarks(){
 const old=c
 for(let i=0;i<50;i++){
 const artboard=document.createElement('canvas')
 artboard.width=artboard.height=92;c=artboard.getContext('2d')
 motif(i,46,46,83);emblems.push(artboard)
 }
 c=old
}
function fillMarks(){
 document.querySelectorAll('.emblem').forEach(el=>el.getContext('2d').drawImage(emblems[Number(el.dataset.id)],0,0))
}
const clips={}
// All friendly skills use one ink, edge, light and core ramp.
const tideInk={edge:'#061942',body:'#1658ca',rim:'#59cfff',core:'#eefcff',glow:'#1985ff99'}
function bindTideSheet(){
 const sheet=document.createElement('canvas')
 sheet.width=art[12].width;sheet.height=art[12].height
 const brush=sheet.getContext('2d')
 brush.drawImage(art[12],0,0)
 brush.globalCompositeOperation='source-in'
 brush.fillStyle=tideInk.rim;brush.fillRect(0,0,sheet.width,sheet.height)
 return sheet
}
function setupSprites(){
 const animations={}
 for(let i of [1,2,3,4,7])animations['row'+i]={frames:Array.from({length:8},(_,j)=>8*i+j),frameRate:8,loop:false}
 const sheet=kontra.SpriteSheet({image:bindTideSheet(),frameWidth:art[12].width/8,frameHeight:art[12].height/8,animations})
 for(let i of [1,2,3,4,7])clips[i]=sheet.animations['row'+i]
}
function strip(row,progress,x,y,width,height,angle){
 const anim=clips[row]
 anim.reset();anim.update(min(.999,max(0,progress)))
 c.save();c.translate(x,y);c.rotate(angle)
 anim.render({context:c,x:-width/2,y:-height/2,width,height})
 c.restore()
}

function ambientLight(){
 const dusk=hard?1:max(.12,min(1,(t/limit-.2)*2))
 const left=P.x-W/2-12,top=P.y-H/2-12
 c.save()
 if(dusk>0){
 c.globalAlpha=dusk*.85
 c.fillStyle='#071c43';c.fillRect(left,top,W+24,H+24)
 c.globalAlpha=dusk*.35;c.globalCompositeOperation='screen'
 let light=c.createRadialGradient(P.x,P.y,0,P.x,P.y,300)
 light.addColorStop(0,'#367daa');light.addColorStop(1,'#04274b00')
 c.fillStyle=light;c.fillRect(P.x-300,P.y-300,600,600)
 c.globalCompositeOperation='source-over'
 }
 c.globalAlpha=1
 let rim=c.createRadialGradient(P.x,P.y,H*.22,P.x,P.y,hypot(W,H)*.54)
 rim.addColorStop(0,'#09153100');rim.addColorStop(1,'#030c2b85')
 c.fillStyle=rim;c.fillRect(left,top,W+24,H+24)
 if(!low)for(let j=0;j<48;j++){
 let x=left+((j*193+t*11)%W),y=top+((j*47+H*20-t*17)%H)
 c.globalAlpha=.3+.24*sin(j+t*2);dot(x,y,1+j%3*.5,dusk>.4?'#5deaff':'#fff0b0')
 }
 c.restore()
}
function slashTrail(){
 if(P.dash<-.15||low||P.ready<=0)return
 c.save();c.translate(P.x,P.y);c.rotate(atan2(P.dy,P.dx))
 let d=min(.16,.16-P.dash)*800
 c.globalAlpha=min(1,max(0,(P.dash+.15)*5))
 for(let i=-2;i<3;i++){
 let h=i*11
 c.beginPath();c.moveTo(-d-25,h);c.lineTo(32,h-4);c.lineTo(56,h);c.lineTo(14,h+2)
 c.fillStyle=i%2?'#1382fb':'#bdffff';c.fill()
 }
 strip(2,1-(P.dash+.15)/.31,-d/2,0,d+80,78,0);c.restore()
}







