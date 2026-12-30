'use strict'
let $=id=>document.getElementById(id),canvas=document.querySelector('canvas'),c=canvas.getContext('2d'),ui=$('ui'),PI=Math.PI,TAU=2*PI,{sin,cos,atan2,hypot,min,max,floor,random}=Math
const art={},cols={3:8,8:8,2:4,0:4,5:8,6:4,7:4,9:4,10:4,11:4,12:8,13:2},rows={3:8,8:8,2:4,0:4,5:4,6:2,7:1,9:2,10:2,11:2,12:8,13:2}
let report,W,H,z,mode='load',clock=0,P,E,B,G,D,R,t,kills,lv,xp,need,spawn,stage,boss,next,shake,stop,toast,ttl,rolls,options,hard,coins,record,muted,low,keys={},joy=null,track
const bg=new Audio();bg.loop=true;bg.volume=.29*(window.TepoSiteAudio?.gain()??1)
window.TepoMusic={setSiteGain(gain){bg.volume=.29*gain},stop(){bg.pause()}}
function notifyHost(status){if(parent!==window)parent.postMessage({type:'tepo-game',status},location.origin)}
function music(s){if(s!==track){track=s;bg.src='music/'+s+'.ogg'}if(!muted&&mode==='run')bg.play().catch(()=>{})}
function read(k){try{return +localStorage.getItem('tide1'+k)||0}catch{return 0}}
function save(k,v){try{localStorage.setItem('tide1'+k,+v)}catch{}}
muted=!!read('silent');low=!!read('low')
function prefs(){FX.mute(muted);FX.reduce(low);$('sound').textContent=muted?'소리 끔':'소리 켬';$('motion').textContent=low?'효과 약하게':'효과 기본';if(muted)bg.pause();else if(track)music(track)}
$('sound').onclick=()=>{FX.unlock();muted=!muted;save('silent',muted);prefs()}
$('motion').onclick=()=>{low=!low;save('low',low);prefs()}
function resize(){z=min(innerWidth/840,innerHeight/540);if(innerWidth<innerHeight)z=min(innerWidth/485,innerHeight/760);$('forge').style.setProperty('--slots',Math.ceil(226*z)+'px');W=innerWidth/z;H=innerHeight/z;let d=min(devicePixelRatio,2,2000/innerWidth);canvas.width=innerWidth*d;canvas.height=innerHeight*d;c.setTransform(z*d,0,0,z*d,0,0)}
window.onresize=resize;resize()
function sprite(a,i,x,y,w,h=w,r=0,flip=false){let m=art[a],u=m.width/cols[a],v=m.height/rows[a];c.save();c.translate(x,y);if(r)c.rotate(r);if(flip)c.scale(-1,1);c.drawImage(m,i%cols[a]*u,floor(i/cols[a])*v,u,v,-w/2,-h/2,w,h);c.restore()}
function dot(x,y,r,color,h=r){c.fillStyle=color;c.beginPath();c.ellipse(x,y,r,h,0,0,TAU);c.fill()}
function ring(x,y,r,color,width=3,start=0,end=TAU){c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.arc(x,y,r,start,end);c.stroke()}
function box(x,y,w,h,color,r=8){if(w<=0)return;c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,min(r,w/2,h/2));c.fill()}
function label(s,x,y,size=16,col='#fff',align='center'){c.font='900 '+size+'px "Malgun Gothic",sans-serif';c.textAlign=align;c.textBaseline='middle';c.lineWidth=4;c.strokeStyle='#10304b';c.strokeText(s,x,y);c.fillStyle=col;c.fillText(s,x,y)}
const fmt=v=>floor(v/60)+':'+String(floor(v%60)).padStart(2,'0')
const distance=(a,b)=>hypot(a.x-b.x,a.y-b.y),aim=(a,b)=>atan2(b.y-a.y,b.x-a.x)
function setMode(s,html=''){mode=s;$('forge').hidden=!['home','run','pause','pick'].includes(s);$('forge').textContent='진화 도감';$('forge').classList.remove('available');$('shop').hidden=s!=='home';ui.innerHTML=html;fillMarks();joy=null;if(s!=='run')keys={};$('dash').hidden=$('pause').hidden=s!=='run';if(s!=='run')bg.pause();else music(boss?'boss':stage>=2?'late':'combat')}
function panel(title,html){return '<div class="veil"><div class="panel"><h2>'+title+'</h2>'+html+'</div></div>'}
function home(){if(unlocked().includes(read('starter')))tepo.starter=read('starter');setMode('home',`<div class="home"><small>광 안 리　대 소 동</small><h1>테포<b>서바이벌</b></h1><div class="kit"><button onclick="chooseStarter()">${sigil(tepo.starter)}${skills[tepo.starter][0]} · 무기 선택</button><button onclick="switchCourse()">${full?'12분 정규':alternate?'3분 외해':'3분 속전'}　⇄</button></div><div class="row"><button class="go" onclick="start(false)">출항하기　▶</button><button onclick="start(true)">거친 바다</button></div><p>방향키 · 드래그 이동　/　스페이스 대시<br>대장 첫 격파로 시작 무기 해금　${unlocked().length}/7</p><small>최다 처치 ${read('best')}　 |　 승리 ${read('wins')}회</small>${parent===window?'':'<button onclick="notifyHost(&quot;exit&quot;)">오락실로</button>'}</div>`)}
function start(h){let starter=tepo.starter;keys={};hard=h;limit=full?720:180;rounds=full?6:3;period=limit/rounds;report={damage:Array(51).fill(0),cause:"",first:0,bosses:[]};FX.unlock();FX.clear();let health=100+10*rank(0);P={cores:0,loot:[],bounty:0,eliteAt:full?55:25,awake:0,boots:rank(1),x:0,y:0,hp:health,max:health,s:Array(67).fill(0),cd:Array(50).fill(0),weapons:[starter],zones:[],orbs:[],dx:1,dy:0,dash:0,ready:0,inv:0,charge:0,face:0,surge:full?44:29};P.s[starter]=1;E=[];B=[];G=[];D=[];R=[];t=kills=xp=stage=shake=stop=spawn=0;lv=1;need=3;rolls=3+rank(2);next=period;boss=null;setMode('run');initVoyage();for(let i=0;i<8;i++)enemy(0,i*.785,170+i*32)}
function say(msg,time=1.7){toast=msg;ttl=time}
function pauseGame(){if(mode==='run')setMode('pause',panel('잠시 정박 중',`<p>테포 · 뚝배기 갑옷　피해 −${armor()}</p><p>${fmt(t)}　·　${kills} 처치　·　Lv. ${lv}</p><p>${P.s.map((v,i)=>v?(v===9?skills[i][3]:skills[i][0]+' '+v):'').filter(Boolean).join('　')}</p><p>급류가 몰려오면 민트 화살표 쪽이 비어 있어요.<br>대시는 이동 방향으로 짧게 무적이 됩니다.<br>새우 +15 · 버거 +30 · 대시로 나무 상자 파괴<br>무기 Lv.8과 짝 패시브를 갖춘 뒤 금빛 상자를 주우세요.<br>${P.relics.map((n,i)=>relics[i][0]+" "+n).join("　")}</p><div class="row"><button onclick="home()">항구로 나가기</button><button class="go" onclick="setMode('run')">계속하기</button></div>`));else if(mode==='pause')setMode('run')}
$('pause').onclick=pauseGame
function end(win){let gain=floor(kills/50*(1+.2*stat(11)))+P.bounty+(win?12:0);save('wallet',read('wallet')+gain);if(win)save('wins',read('wins')+1);save('best',max(read('best'),kills));FX.emit(win?'win':'lose',P.x,P.y,'#fff');setMode('end',panel(win?'광안리를 지켰어요!':'파도에 휩쓸렸어요',`<p>${win?(read("wins")===1?"새 항로 해금 · 항구에서 3분 외해 선택":"마지막 대장 격파"):"마지막 피해 · "+report.cause}<br>${hard?'거친 바다':'광안리'}　·　${fmt(t)}　·　Lv. ${lv}<br>${kills} 처치　/　대장 ${stage}마리 격파 · 간식 ${P.feasts}개<br>${P.seals.length?"다음 출항 무기 해금 · "+P.seals.join(" / "):"시작 무기 "+unlocked().length+"/7"}</p><p>조개 코인 +${gain}　·　무기별 피해량</p><div class="stats">${report.damage.map((v,i)=>v?`<div>${i===50?"만조 해일":skills[i][0]} <b>${Math.round(v).toLocaleString("ko-KR")}</b></div>`:"").join("")}</div><p>${P.s.map((v,i)=>v?(v===9?skills[i][3]:skills[i][0]+' '+v):'').filter(Boolean).join('　')}</p><div class="row"><button onclick="home()">항구로</button><button class="go" onclick="start(hard)">재도전</button></div>`))}
function offer(reroll=false){
 const pass=owned(true),weps=P.weapons
 let pool=poolIds.filter(i=>P.s[i]<cap(i)&&(P.s[i]||(i<50?weps:pass).length<6))
 if(!pool.length){P.bounty++;if(lv%4===0)foodAt(P.x,P.y,true);say('조개 코인 +1',.72);return}
 if(reroll){if(!rolls||pool.length<=options.length)return;rolls--}else FX.emit('level',P.x,P.y,'#ffe374')
 let count=reroll?options.length:(random()<.22?4:3),old=reroll?options:[];options=[]
 function one(ids){
 let a=pool.filter(i=>ids.includes(i)&&!old.includes(i))
 if(!a.length)return
 let pick=a[floor(random()*a.length)]
 options.push(pick);pool.splice(pool.indexOf(pick),1)}
 one(weps)
 if(weps.length<6)one(pool.filter(i=>i<50&&!P.s[i]))
 if(options.length<count&&random()<.72)one(weps.filter(i=>P.s[i]>=2&&!P.s[partner[i]]).map(i=>partner[i]))
 if(options.length<count)one(pool.filter(i=>i>=50))
 while(options.length<count&&pool.length){if(!pool.some(i=>!old.includes(i)))old=[];one(pool)}
 showChoices()
}
function showChoices(){
 let n=owned(true).length,eligibleCount=poolIds.filter(i=>P.s[i]<cap(i)&&(P.s[i]||(i<50?P.weapons.length:n)<6)).length
 setMode('pick',panel('레벨 업　'+lv,`<div class="slots">무기 ${P.weapons.length} / 6　 ·　 패시브 ${n} / 6　 ·　 Lv.8 + 짝 패시브 + 상자</div><div class="cards ${options.length===4?'four':''}">${options.map((i,j)=>{
 let w=i<50,v=P.s[i]+1,pair=w?partner[i]:tepo.weapons.find(k=>partner[k]===i)
 let info=w?'위력 '+potency(i,v)+' · '+delay(i,v).toFixed(2)+'초 간격':'Lv.'+v+'/'+cap(i)+' · '+passiveTotal(i,v)
 return `<button class="card ${w?'attack':'passive'}" style="--tone:${tones[i]}" onclick="pick(${j})"><small>${j+1}　${w?'공격 무기':'패시브'}　${v===1?'신규':'Lv.'+v+'/'+cap(i)}</small>${sigil(i)}<strong>${skills[i][0]}</strong><span class="summary">${skills[i][2]}</span><span>${info}</span><em>${w?'진화 짝 · '+skills[pair][0]+(P.s[pair]?' ✓':n===6?' (빈칸 없음)':''):pair!=null?(P.s[pair]?'보유 ✓ ':'짝 무기 · ')+skills[pair][0]+' 진화':'보조 능력 · 최대 3단계'}</em></button>`
 }).join('')}</div><button onclick="offer(true)" ${rolls&&eligibleCount>options.length?'':'disabled'}>다시 뽑기　${rolls}회</button>`))}
function pick(j){
 if(mode!=='pick'||options[j]==null)return
 let i=options[j]
 if(!poolIds.includes(i)||P.s[i]>=cap(i)||!P.s[i]&&owned(i>=50).length===6)return
 if(!P.s[i]&&i<50)P.weapons.push(i)
 P.s[i]++
 if(i===52){P.max+=18;P.hp=min(P.max,P.hp+18)}
 if(i===65)rolls++
 P.inv=max(P.inv,.42);setMode('run')
 if(P.weapons.some(paired))say("진화 준비 완료 · 금빛 상자를 주우세요")
}
function dash(){if(mode!=='run'||P.ready>0)return;P.ready=2.4*(1-.09*stat(10));P.dash=.16;P.pulse=!!P.relics[0];P.inv=max(P.inv,.34);FX.emit('dash',P.x,P.y,'#6cf6ff',atan2(P.dy,P.dx))}
$('dash').onpointerdown=dash
window.onkeydown=e=>{if(e.repeat){if(mode==='run'&&e.code!=='Space')keys[e.code]=1;return}keys[e.code]=1;if(e.code==="KeyE"||(mode==="book"&&e.code==="Escape")){book();return}if(['Space','Enter'].includes(e.code)&&e.target.tagName==='BUTTON'&&mode!=='run')return;if(e.code==='Escape'||e.code==='KeyP')pauseGame();if(mode==='dock'&&e.code==='Escape'){home();return}if(mode==='landfall'&&['1','2','3'].includes(e.key)){takeRelic(+e.key-1);return}if(mode==='pick')pick(+e.key-1);else if(e.code==='Space'||e.code.startsWith('Shift')){e.preventDefault();dash()}else if(e.code==='Enter'&&mode==='home')start(false)}
window.onkeyup=e=>delete keys[e.code]
window.onblur=()=>{keys={};if(mode==='run')pauseGame()}
document.onvisibilitychange=()=>{if(document.hidden&&mode==='run')pauseGame()}
canvas.onpointerdown=e=>{if(mode==='run'&&!joy){canvas.setPointerCapture(e.pointerId);joy={id:e.pointerId,x:e.clientX/z,y:e.clientY/z,u:0,v:0}}}
canvas.onpointermove=e=>{if(joy&&joy.id===e.pointerId){joy.u=e.clientX/z-joy.x;joy.v=e.clientY/z-joy.y}}
canvas.onlostpointercapture=e=>{if(joy?.id===e.pointerId)joy=null}
const types=[[15,72,15],[42,46,21],[65,50,24],[24,125,17],[83,70,24],[18,145,13],[110,40,25],[34,63,19],[60,58,21]]
function enemy(i,a,r,big=false){
 let [hp,speed,size]=types[i],k=min(1,t/limit)
 let m=(big?(full?2300+stage*3200+stage*stage*550:[1100,3800,8200][stage]):hp*(1+k*(full?5.6:2.55)+k*k*(full?10:4)))*(hard?1.32:1)
 let e={x:P.x+cos(a)*r,y:P.y+sin(a)*r,hp:m,max:m,i,r:big?51:size,speed:(big?88+38*k:speed+65*k)*(hard?1.1:1),flash:0,fire:big?1.1:2+random()*3,big};E.push(e)
 if(big){boss=e;captain(e)}
}
function hit(e,val,dir,push=6,crit=false,source=0){
if(previewing||e.hp<=0)return
if(e.reef)return damageReef(e,val)
if(source<50&&!low&&!(e.lastMaterial>t)){
 e.lastMaterial=t+.12
 if(R.length<64)R.push({shape:'impact',i:source,x:e.x,y:e.y,a:dir,time:.23,life:.23})
}
let amount=Math.round(val*(1+.10*stat(3))*(crit?1.85:1));if(e.big)amount=min(112,amount);report.damage[source]+=min(amount,e.hp);e.hp-=amount;e.flash=.095
push*=1+.2*stat(14);if(!e.big){if(e.rip)push*=.32;if(e.elite||e.root)push*=.25;e.x+=cos(dir)*push;e.y+=sin(dir)*push}
FX.emit(crit?'crit':'hit',e.x,e.y,crit?'#ffcd44':'#fff9da',dir,(e.labelAt||0)>t?0:amount);if(!(e.labelAt>t))e.labelAt=t+.16
if(crit&&t>(P.lastCrit||0)){P.lastCrit=t+.25;shake=max(shake,2.2);stop=.023}
if(e.hp<=0){kills++;FX.emit('kill',e.x,e.y,'#fff1b3',dir);if(!e.rip||random()<.22)G.push({x:e.x,y:e.y,v:e.big?10:e.max>=60?2:1,pull:e.big})
if(!e.rip)killDrop(e);if(e.elite)dropLoot(e);if(e.big)rewardCaptain(e)}
}
function wave(radius,dmg){R.push({x:P.x,y:P.y,r:radius,time:.42});FX.emit('boom',P.x,P.y,'#5ff9ff',0,radius);for(let e of E)if(distance(e,P)<radius+e.r)hit(e,dmg,aim(P,e),18,false,50)}
function hurt(v,cause='적과 충돌'){if(P.inv>0)return;report.cause=cause;P.hp-=max(4,v-2*stat(6)-armor());P.inv=t<35?.87:.67;shake=6;stop=.052;FX.emit('hurt',P.x,P.y,'#ff4734');if(P.hp<=0)end(false)}
function tick(dt){
if(stop>0){stop-=dt;return}
t+=dt;ttl-=dt;shake=max(0,shake-dt*20);FX.update(dt)
P.orbs=[];P.hp=min(P.max,P.hp+.22*dt*stat(7));P.ready-=dt;P.inv-=dt;P.dash-=dt
let x=+(keys.KeyD||keys.ArrowRight||0)-(keys.KeyA||keys.ArrowLeft||0),y=+(keys.KeyS||keys.ArrowDown||0)-(keys.KeyW||keys.ArrowUp||0)
if(joy&&hypot(joy.u,joy.v)>4){x=joy.u;y=joy.v}
let len=hypot(x,y);P.moving=!!len
if(len&&P.dash<=0){P.dx=x/len;P.dy=y/len;P.face=floor((atan2(y,x)+TAU+PI/8)/(PI/4))%8}
if(len||P.dash>0){let step=(P.dash>0?800:178*(1+stat(1)*.06+.04*P.boots))*dt;P.x+=P.dx*step;P.y+=P.dy*step}
let k=min(1,t/limit)
siege()
if(stage<rounds&&!boss&&t>=next){enemy(route()[2],P.cage?aim(P,P.cage):random()*TAU,P.cage?P.cage.r*.75:295,true);next+=period}
P.awake-=dt;gatherFood();ripTick();if(!P.rip){seaEvent();reefHazards()}
if(P.pulse&&P.dash<=0){P.pulse=false;wave(136,45*P.relics[0])}
if(t>=P.surge&&!boss&&next-t>7){
 let gap=random()*TAU,count=(hard?19:13)+floor(10*k)
 for(let j=1;j<=count;j++)enemy(j%5===0?5:j%3===0?3:0,gap+.45+j*(TAU-.9)/(count+1),min(355,min(W,H)*.53))
 P.surge=Infinity;say('포위망 돌파! 열린 틈을 찾으세요',1.15)
}
if(t>=P.eliteAt&&P.eliteAt<limit&&!boss){
 enemy(4,random()*TAU,265);let e=E[E.length-1];e.elite=true;e.r=35;e.speed=150;e.hp=e.max=(205+k*(full?2700:950)+k*k*(full?4600:850))*(hard?1.3:1);P.eliteAt=t+(full?60:36);say('정예 상어 · 쓰러뜨리면 금빛 상자',1.4)}
spawn-=dt
if(spawn<=0&&E.length<175){
 let a=random()*TAU,u=random(),i=u<.35?0:u<.53&&t>19?3:u<.63&&t>34?5:u<.72&&t>35?7:u<.88&&k>.22?4:t>24?1:0
 if(random()<.35)i=[0,1,2,7,3,5][coastId()];if(random()<.27)a=atan2(P.dy,P.dx)+random()*1.3-.65
 enemy(i,a,min(W/absCos(a),H/absCos(a-PI/2))/2+30)
 spawn=(boss||next-t<5?1.63:1)/(min(2.6,1.05+t*.04)+(full?8.2:6.9)*k)/(hard?1.24:1)}
let near=null,best=555
for(let e of E){e.flash-=dt;e.block-=dt;e.fire-=dt;let a=aim(e,P),d=distance(e,P)
if(e.reef){if(e.hp>0&&d<100&&d-e.r<best){near=e;best=d-e.r}continue}
if(!e.runUntil&&d>max(W,H)*.85&&!e.big&&!(e.sweep&&t<e.until)){e.x=P.x+cos(a)*(W/2+60);e.y=P.y+sin(a)*(H/2+60);continue}
if(!steer(e,dt,a,d)&&d>e.r*.8){let v=dt*(e.slow>t?.48:1)*(e.big&&d>300?max(e.speed,min(380,d*.83)):e.speed)*(e.flash>0&&!e.big?.45:1);e.x+=v*cos(a);e.y+=v*sin(a)}
if(d-e.r<best){best=d-e.r;near=e}
if(!e.big&&(e.i===7||e.elite)&&e.fire<=0&&d<450){
 e.fire=e.elite?3.8:7;dangerZone(P.x,P.y,38,1.15)
}
}
// Separate neighbours without pushing the player.
for(let i=0;i<E.length;i++){let a=E[i];if(a.reef)continue;for(let j=0;j<i;j++){let b=E[j];if(b.reef)continue;let x=a.x-b.x,y=a.y-b.y,r=(a.r+b.r)*.81;if(x*x+y*y>=r*r)continue;let d=hypot(x,y)||1,q=(r-d)*.32/d;if(!a.big){a.x+=q*x;a.y+=q*y}if(!b.big){b.x-=q*x;b.y-=q*y}}}
combat(dt,near)
for(let e of E){if(!e.reef&&e.hp>0&&distance(e,P)<e.r+12){hurt(e.big?24:e.rip?22:t<20?6:t<35?9:14,e.big?e.name:e.rip||'적과 충돌');if(mode!=='run')return}}
E=E.filter(e=>e.hp>0)
if(stage===rounds){end(true);return}
if(P.landfall){landfall();return}
for(let d of D){d.time-=dt;if(d.vx!=null){d.x+=dt*d.vx;d.y+=dt*d.vy;if(distance(P,d)<20){hurt(12,'붉은 탄환');d.time=0}}else if(d.time<=0){FX.emit('boom',d.x,d.y,'#ff5544',0,d.r);if(distance(P,d)<d.r)hurt(20,'폭발 범위 안에 머묾')}if(mode!=='run')return}
D=D.filter(d=>d.time>0)
for(let g of G){let d=distance(g,P);if(d<84+28*stat(0))g.pull=true
if(g.pull){let q=min(1,dt*490/(d||1));g.x+=(P.x-g.x)*q;g.y+=(P.y-g.y)*q}
if(d<23){xp+=g.v*(1+.10*stat(12));g.used=true;FX.emit('pick',P.x,P.y,'#38ffcc');if(++P.charge>=surgeCost()){P.charge=0;wave(248+24*(P.relics[1]||0),40+min(lv,60)*1.8);shake=4;say('만조!　해일 발동',1)}}}
G=G.filter(g=>!g.used)
if(G.length>240){let first=G.shift();G[0].v+=first.v}
E=E.filter(e=>e.hp>0)
if(stage===rounds){end(true);return}
if(P.landfall){landfall();return}
if(lootTick(dt))return
if(xp>=need){report.first||=t;xp-=need;lv++;if(lv%10===0&&lv<=30)say('뚝배기 갑옷 · 피해 −'+armor(),2);need=floor(4+lv*(full?2.65:1.25));offer()}
}
function absCos(a){return Math.abs(cos(a))||.001}
// Rendering
function sea(x,y,w,h){
for(let i=0;i<w;i+=300)for(let j=0;j<h;j+=300)sprite(11,6,x+i+150,y+j+150,301)
}
function title(){
let tall=W/H<.8,px=tall?W*.5:W*.748,py=tall?H*.793:H*.53,S=min(W*(tall?.53:.29),H*(tall?.31:.52))
sea(0,0,W,H)
let grad=c.createLinearGradient(0,0,tall?0:W,tall?H:0);grad.addColorStop(0,'#032947f5');grad.addColorStop(.5,'#00587bdc');grad.addColorStop(1,'#22dddc44');c.fillStyle=grad;c.fillRect(0,0,W,H)
for(let j=0;j<42;j++){let x=j*177%W,y=(j*173+clock*12)%H;ring(x,y,2+j%7,'#c3ffff55',1.5)}
for(let i=0;i<3;i++){dot(px,py+S*.28,S*(.97-i*.08)+5*sin(clock+i),'#aaffff55',S*(.44-i*.04))}
c.save();c.beginPath();c.ellipse(px,py+S*.28,S*.76,S*.34,0,0,TAU);c.clip();sprite(11,0,px,py,S*2);c.restore()
sprite(9,5,px+S*.43,py-S*.16,S*.74,S*.74,.14)
sprite(9,6,px+S*.52,py+S*.29,S*.42)
dot(px,py+S*.39,S*.36,'#68423266',S*.085)
sprite(10,0,px,py-S*.046+sin(clock*2.7)*4,S,S,-.052)
sprite(6,0,px-S*.53,py+S*.33,S*.33,S*.33,.12,true)
sprite(7,2,px-S*.5,py-S*.36+sin(clock*2)*8,S*.32,S*.32,-.28)
sprite(0,1,px+S*.25,py+S*.49,S*.18,S*.18,.35)
}
function ground(){
let x0=P.x-W/2-8,y0=P.y-H/2-8
for(let x=floor(x0/280)*280;x<x0+W+17;x+=280)for(let y=floor(y0/280)*280;y<y0+H+17;y+=280){
sprite(11,route()[3],x+140,y+140,281)
let seed=Math.abs(x*31+y*13)/280
coastDecor(x,y,seed)
}
c.fillStyle=['#9554241c','#4f50482c','#04372047','#06194485','#12477255','#07143791'][coastId()]||'#07143791';c.fillRect(x0,y0,W+16,H+16)
if(coastId()>=4)return
for(let k=floor((y0-300)/1080);k<=Math.ceil((y0+H+300)/1080);k++){
let y=215+k*1080;if(y>y0+H+75||y<y0-300)continue
c.save();c.beginPath()
for(let x=x0-10;x<x0+W+40;x+=10)c.lineTo(x,y+sin(x*.015+t)*10+sin(x*.005)*24)
for(let x=x0+W+40;x>=x0-10;x-=10)c.lineTo(x,y+210+cos(x*.014+t)*11+sin(x*.005)*24)
c.closePath();c.lineWidth=13;c.strokeStyle='#fff6ce99';c.stroke();c.lineWidth=6;c.strokeStyle='#fffdec';c.stroke();c.clip()
for(let x=floor(x0/300)*300;x<x0+W+17;x+=300)sprite(11,7,x+150,y+105,301,301,0,!!((x/300)%2))
c.restore()
}
}
function battle(){
let X=W/2-P.x,Y=H/2-P.y
c.save();c.translate(X+(low?0:shake*(random()-.5)),Y+(low?0:shake*(random()-.5)))
ground();ambientLight();slashTrail();warnCaptain()
for(let g of G){dot(g.x,g.y+3,7,'#60452755',4);dot(g.x,g.y,6,'#124967');dot(g.x,g.y,4.7,g.v>1?'#65ffac':'#22deff');dot(g.x-1.5,g.y-1.5,2,'#fff')}
for(let e of E){
if(Math.abs(e.x-P.x)>W/2+80||Math.abs(e.y-P.y)>H/2+80)continue
if(e.reef){if(e.hp>0)drawReef(e);continue}
let w=e.r*2.6,a=sin(t*9+e.x*.01)
dot(e.x,e.y+e.r*.85,e.r,'#60372055',e.r*.4)
if(e.root)ring(e.x,e.y,e.r+4,"#89e150",3);if(e.elite){ring(e.x,e.y,42,'#724200',5);ring(e.x,e.y,42,'#ffd842',3);label('✦ 정예',e.x,e.y-52,14,'#ffd561')}

sprite(e.i<5?6:7,e.i<5?e.i:e.i-5,e.x,e.y+a*2,w,w,a*.075,e.x<P.x)
if(e.flash>0&&!low){c.globalAlpha=e.flash*6;dot(e.x,e.y,e.r,'#fffecc');c.globalAlpha=1}
if(e.hp<e.max&&!e.big&&e.max>60){box(e.x-15,e.y-e.r-6,30,4,'#662f38');box(e.x-15,e.y-e.r-6,30*e.hp/e.max,4,'#ff6545')}}
drawSkills();awakening();FX.draw(c);drawLoot();supplies();showBreaches();ripGuide()
dot(P.x,P.y+21,25,'#54321966',9)
if(P.inv>0){ring(P.x,P.y,34,'#fff',4);dot(P.x,P.y,32,'#75eaff77')}
sprite(10,[6,7,0,1,2,3,4,5][P.face],P.x,P.y-(P.moving?Math.abs(sin(t*12))*4:0),63,63,P.moving?sin(t*12)*.08:0)
box(P.x-28,P.y+32,56,7,'#153248');box(P.x-26,P.y+34,52*max(0,P.hp/P.max),3,'#52f89a')
for(let d of D){if(d.vx!=null){dot(d.x,d.y,10,'#651336');dot(d.x,d.y,8,'#ff2844');dot(d.x,d.y,4,'#fffbdc')}else{dot(d.x,d.y,d.r,'#fc103036');ring(d.x,d.y,d.r,'#a71935',3);ring(d.x,d.y,d.r*max(.01,1-d.time/(d.total||1.15)),'#ff3825',5);label('!',d.x,d.y-31,25,'#fff')}}
if(boss&&(Math.abs(boss.x-P.x)>W/2-40||Math.abs(boss.y-P.y)>H/2-40)){
let a=aim(P,boss),d=min((W/2-30)/absCos(a),(H/2-90)/absCos(a-PI/2));c.save();c.translate(P.x+d*cos(a),P.y+d*sin(a));c.rotate(a);label('▶',0,0,25,'#ff4838');c.restore()}
c.restore()
if(joy){let q=min(1,38/(hypot(joy.u,joy.v)||1));dot(joy.x,joy.y,43,'#13334a55');dot(joy.x+joy.u*q,joy.y+joy.v*q,21,'#ffffffaa')}
hud()
$('dash').disabled=P.ready>0;$('dash').textContent=P.ready>0?P.ready.toFixed(1):'대시'
}
let last=0
function frame(ms){let dt=min(.08,(ms-last)/1000);last=ms;clock+=dt
if(mode==='book')previewSkill();else if(mode==='home')title();else if(mode==='run'){while(dt>0&&mode==='run'){let step=min(dt,1/60);tick(step);dt-=step}battle()}
requestAnimationFrame(frame)}
Promise.all(Object.keys(cols).map(i=>{let m=art[i]=new Image();m.src='art/'+i+'.webp';return m.decode()})).then(()=>{setupSprites();initMarks();prefs();home();requestAnimationFrame(frame);notifyHost('ready')}).catch(e=>{notifyHost('error');ui.textContent='불러오기 실패 · '+e.message;console.error(e)})
