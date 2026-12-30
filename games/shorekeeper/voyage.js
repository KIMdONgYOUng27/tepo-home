// One coast per captain. Short voyages visit a subset of the same coast.
const coast=[
 ['모래사장','집게 대장',6,0,'붉은 길 옆으로 피하기','#ff9656',1],
 ['방파제','따개비 성채',1,4,'벽 사이 빈 통로로 이동','#ffc956',5],
 ['해초 숲','해초 군주',2,2,'뿌리가 닫히기 전에 탈출','#8aff8c',10],
 ['달빛 부두','번개 해파리',7,5,'번개 발자국을 두고 계속 이동','#bcb1ff',15],
 ['외해','백상아리',4,6,'지느러미를 보고 연속 돌진 회피','#88edff',27],
 ['심해','가시왕',8,7,'회전하는 가시 사이로 이동','#ff97ba',35]
]
let alternate=false
function switchCourse(){
 if(full){full=false;alternate=false}
 else if(!alternate&&read('wins'))alternate=true
 else{alternate=false;full=true}
 home()
}
function coastId(){return full?stage:(alternate?[1,2,4]:[0,3,5])[stage]}
function route(){return coast[coastId()]||coast[5]}
function unlocked(){return [0,...coast.filter((_,i)=>read('seal'+i)).map(a=>a[6])]}
function initVoyage(){
 P.food=[];P.famine=0;P.feasts=0;P.firstAid=false;P.reefAt=34;P.event=12;P.eventIndex=0;P.seals=[];P.relics=[];P.crates=[]
 P.surge=Infinity
 say(route()[0]+' · 나무 상자는 대시로 부수세요',3)
}
function foodAt(x,y,large=false){
 if(P.food.length>=14)P.food.shift()
 P.food.push({x,y,large,expires:t+32})
}
function killDrop(e){
 if(e.big||e.elite)return
 P.famine++
 if((!P.firstAid&&kills>=9)||P.famine>=(P.hp<P.max*.4?48:135)||random()<(P.hp<P.max*.5 ? .016 : .005)){
  foodAt(e.x,e.y,!P.firstAid||random()<.25);P.firstAid=true;P.famine=0
 }
}
function gatherFood(){
 for(const q of P.food){
  if(P.hp>=P.max||distance(q,P)>36)continue
  const heal=min(P.max-P.hp,q.large?30:15)
  P.hp+=heal;P.feasts++;q.expires=0
  FX.emit('pick',P.x,P.y,'#62ff88');say((q.large?'새우 버거':'새우 튀김')+'　♥ +'+Math.ceil(heal),1)
 }
 P.food=P.food.filter(q=>q.expires>t)
 for(const q of P.crates){
  if(distance(q,P)<54&&P.dash>0){
   q.time=0;FX.emit('boom',q.x,q.y,'#ffc369',0,65)
   foodAt(q.x,q.y,true);G.forEach(g=>g.pull=true);P.bounty+=2;say('보급품 · 진주 회수 / 버거 / 코인 +2')
  }
 }
 P.crates=P.crates.filter(q=>q.time>t)
}
function supplies(){
 for(const q of P.crates){
  dot(q.x,q.y+18,24,'#44201466',7)
  sprite(13,1,q.x,q.y,71)
  label('대시',q.x,q.y-34,13,'#ffea8c')
 }
 for(const q of P.food){
  const x=q.x,y=q.y+sin(t*4)*2
  dot(x,q.y+(q.large?17:11),q.large?20:14,'#44201455',5)
  if(q.large)sprite(13,0,x,y,62)
  else sprite(0,2,x,y,38)
  label('+'+(q.large?30:15),x,y-(q.large?33:25),14,'#99ffb2')
 }
}

function dissolveReef(){
 for(const e of E)if(e.reef)e.hp=0
 P.cage=null
}
function breach(e){
 e.hp=0
 FX.emit('boom',e.x,e.y,'#ffb44a',0,38)
}
function damageReef(e,value){
 e.hp-=min(e.max*.18,value)
 e.flash=.09
 if(e.hp<=0)breach(e)
}
function siege(){
 const id=coastId()
 if(!boss&&stage<rounds&&P.cageStage!==stage&&t>=next-1.6&&[1,3,5].includes(id)){
  P.cageStage=stage
  const r=max(178,min(248,min(W,H)*.39)),count=Math.round(TAU*r/42),angle=random()*TAU
  P.cage={x:P.x,y:P.y,r,until:next+18+2*id}
  const life=(full?190+stage*106:115+stage*93)*(hard?1.3:1)
  for(let i=0;i<count;i++){
   const a=angle+i*TAU/count,weak=i%Math.ceil(count/(id===5?2:3))===0
   E.push({reef:true,x:P.x+r*cos(a),y:P.y+r*sin(a),r:20,i:1,max:life,hp:weak?life*.32:life,flash:0,block:0,fire:Infinity})
  }
  say('암초 포위! 주황색 균열로 대시',1.6)
 }
 const q=P.cage
 if(!q)return
 if(t>=q.until||distance(q,P)>q.r+55||!E.some(e=>e.reef&&e.hp>0)){dissolveReef();return}
 for(const e of E){
  if(!e.reef||e.hp<=0||distance(P,e)>=32)continue
  if(P.dash>0&&e.hp<=e.max*.4){breach(e);continue}
  const a=aim(e,P)
  P.x=e.x+32*cos(a);P.y=e.y+32*sin(a)
 }
}
function showBreaches(){
 if(!P.cage)return
 for(const e of E){
  if(!e.reef||e.hp<=0||e.hp>e.max*.4)continue
  c.save()
  c.translate(e.x,e.y);c.rotate(aim(P.cage,e))
  c.translate(-38+(low?0:3*sin(6*t)),0)
  c.lineJoin='round';c.lineCap='round'
  c.beginPath()
  for(const x of [-8,1]){c.moveTo(x-5,-7);c.lineTo(x+2,0);c.lineTo(x-5,7)}
  c.lineWidth=8;c.strokeStyle='#44200e';c.stroke()
  c.lineWidth=4;c.strokeStyle='#ffae22';c.stroke()
  c.restore()
 }
}
function drawReef(e){
 const weak=e.hp<=e.max*.4
 dot(e.x,e.y+16,23,'#28192366',7)
 if(weak)dot(e.x,e.y,26+sin(t*6)*2,'#ff8e1544')
 sprite(13,weak?3:2,e.x,e.y,64)
 if(e.flash>0&&!low)dot(e.x,e.y,19,'#ffeda550')
 if(e.flash>0||distance(e,P)<76){
  box(e.x-14,e.y-25,28,4,'#402631')
  box(e.x-14,e.y-25,28*e.hp/e.max,4,weak?'#ff9228':'#ffe58e')
 }
}
// Three pressure windows, timed relative to the next captain so a late kill never skips recovery.
const ripNames=['집게 떼 역류','상어 협공','검은 대범람']
function ripTick(){
 const rank=full?[null,0,null,1,null,2][stage]:[null,0,2][stage]
 if(rank==null||boss)return
 const left=next-t,rest=full?16:9,duration=full?24+rank*3:15+rank
 if(left>rest+duration+4)return
 if(left<=rest){
  if(P.rip){
   for(const e of E)if(e.rip)e.hp=0
   P.rip=null;P.bounty+=4
   P.event=t+5;P.reefAt=next
   say('급류 돌파 · 조개 코인 +4',2)
  }
  return
 }
 const q=P.rip??={rank,start:next-rest-duration,end:next-rest,at:0,n:0,a:random()*TAU}
 if(t<q.start||t<q.at)return
 const n=q.n++,wall=rank>0&&n%3===2
 q.at=t+[1.18,1.03,.88][rank]*(hard?.88:1)
 const radius=min(375,max(280,min(W,H)*.52))
 const strength=(full?[150,455,685]:[118,0,220])[rank]*(hard?1.25:1)
 function send(i,x,y,heavy){
  if(E.length>=175)return
  enemy(i,0,0)
  const e=E.at(-1)
  Object.assign(e,{x:P.x+x,y:P.y+y,rip:ripNames[rank],speed:(heavy?142:168)+rank*13,hp:strength*(heavy?2:.65)})
  e.max=e.hp
  return e
 }
 if(wall){
  const a=q.a+PI/2,dx=cos(a),dy=sin(a)
  for(const side of [-1,1])for(let j=-8;j<=8;j++){
   if(Math.abs(j)<2)continue
   const e=send(4,dx*side*radius-dy*j*50,dy*side*radius+dx*j*50,true)
   if(e){
    e.runUntil=t+(radius+420)/295;e.vx=-side*dx*295;e.vy=-side*dy*295
   }
  }
 }else{
  q.gap=q.a;q.mark=t+.8
  const count=36+rank*6
  for(let j=0;j<count;j++){
   const a=q.a+.53+j*(TAU-1.06)/(count-1)
   send(j%5===0?1:rank===2?3:0,radius*cos(a),radius*sin(a),j%5===0)
  }
  q.a+=.55+rank*.08
 }
}
function ripGuide(){
 const q=P.rip
 if(!q||!(t<q.mark))return
 c.save()
 c.translate(P.x,P.y);c.rotate(q.gap)
 c.globalAlpha=min(1,(q.mark-t)*3)
 c.lineCap='round'
 for(const x of [68,79]){
  c.beginPath();c.moveTo(x,-7);c.lineTo(x+6,0);c.lineTo(x,7)
  c.lineWidth=7;c.strokeStyle='#103443';c.stroke()
  c.lineWidth=3;c.strokeStyle='#79ffed';c.stroke()
 }
 c.restore()
}
function ripHud(y){
 const q=P.rip,soon=t<q.start
 const s=ripNames[q.rank]+'  '+Math.ceil((soon?q.start:q.end)-t)+'초'+(soon?' 뒤 · 민트 화살표로':'')
 box(W/2-132,y+30,264,31,'#571727ed',12)
 label(s,W/2,y+45,16,'#ffe29a')
 box(W/2-116,y+60,232*(soon?(q.start-t)/4:(q.end-t)/(q.end-q.start)),3,'#ff7955')
}
function seaEvent(){
 if(t<P.event||boss||next-t<9)return
 const k=P.eventIndex++,id=k===0?0:(coastId()+k)%4
 P.event=t+(full?25:18)
 if(id===0||id===3){
  const a=atan2(P.dy,P.dx)+.52
  P.crates.push({x:P.x+cos(a)*159,y:P.y+sin(a)*159,time:t+24})
 }
 if(id===0){say('보급 상자 · 대시로 부수면 진주를 전부 회수해요');return}
 if(id===1){
  const side=random()<.5?-1:1,slot=floor(random()*5)-2
  for(let j=-5;j<=5;j++)if(Math.abs(j-slot)>1)for(let l=0;l<2;l++){
   enemy(5,0,0);const e=E.at(-1);e.x=P.x+side*(W/2+32+l*54);e.y=P.y+j*49;e.sweep=-side;e.until=t+W/175+1.6
  }
  say((side>0?'오른쪽':'왼쪽')+'에서 횡단 무리 · 빈 줄로 피하세요');return
 }
 if(id===2){P.surge=t;return}
 for(let j=0;j<8;j++)enemy(j%2?2:1,j*.785,240)
 say('보급 상자 쟁탈전 · 포위를 뚫으세요')
}
function captain(e){
 e.kind=coastId();e.name=route()[1];e.color=route()[5];e.phase=false;e.turn=0
 e.speed=[69,34,52,78,110,62][e.kind]*(hard?1.12:1)
 e.r=[43,52,52,44,48,54][e.kind]
 e.fire=.85;e.born=t
 say(e.name+' · '+route()[4],2.8);music('boss')
}
function rewardCaptain(e){
 dissolveReef()
 if(stage<rounds-1)P.landfall={name:e.name,kind:e.kind,first:!read('seal'+e.kind)}
 if(!read('seal'+e.kind))P.seals.push(skills[coast[e.kind][6]][0])
 save('seal'+e.kind,1);P.bounty+=8;P.event=t+10;P.surge=Infinity;P.reefAt=t+15
 P.hp=min(P.max,P.hp+10);P.inv=max(P.inv,1.4);D=[];G.forEach(g=>g.pull=true)
 if(stage<rounds-1)P.loot.push({x:e.x,y:e.y,age:0,captain:e.name})
 boss=null;report.bosses.push(e.name+' '+fmt(t));stage++;next=max(next,t+period*.65)
 shake=5;stop=.07;say(e.name+' 격파 · '+(stage<rounds?route()[0]+' 진입':'바다 수호 완료'),2.5)
 music(stage>=2?'late':'combat')
}
function dangerZone(x,y,r,delay){D.push({x,y,r,time:delay,total:delay})}
function spit(e,a,speed,life=4){D.push({x:e.x,y:e.y,vx:cos(a)*speed,vy:sin(a)*speed,time:life,r:8})}
function steer(e,dt,a,d){
 if(e.runUntil){if(t>=e.runUntil)e.hp=0;else{e.x+=dt*e.vx;e.y+=dt*e.vy}return true}
 if(e.sweep&&t<e.until){e.x+=e.sweep*dt*195;return true}
 if(e.root&&e.fire<=0){e.fire=2.8;spit(e,a,130)}
 if(!e.big)return false
 if(!e.phase&&e.hp<e.max*.5){e.phase=true;say(e.name+' 격앙 · '+route()[4],1.6)}
 const rage=e.phase,b=e.kind
 if(e.charge){
  const q=e.charge
  if(t>=q.start){const v=q.speed*dt;e.x+=v*cos(q.a);e.y+=v*sin(q.a)}
  if(t>=q.end){e.charge=null;e.fire=b===4&&e.turn%(rage?3:2)? .24:1.6}
  return true
 }
 if(e.fire<=0&&d<470){
  e.turn++;e.fire=(rage?2.55:3.55)*(hard ? .85 : 1)
  if(b===0||b===4){
   const start=t+(b===0?1.05:.72),speed=b===0?390:530
   e.charge={a,start,end:start+(d+92)/speed,speed,length:d+92}
   if(rage&&b===0)for(let side of [-1,1])spit(e,a+side*.56,135)
   return true
  }
  if(b===1){
   const vertical=e.turn%2,gap=floor(random()*5)-2
   for(let j=-6;j<=6;j++)if(Math.abs(j-gap)>1){
    const x=P.x+(vertical?j*46:-310),y=P.y+(vertical?-310:j*46)
    spit({x,y},vertical?PI/2:0,rage?165:130,5)
   }
  }
  if(b===2){
   for(let j=0;j<10;j++){let q=j*TAU/10+t;dangerZone(P.x+cos(q)*140,P.y+sin(q)*140,49,1.4)}
   if(rage)dangerZone(P.x,P.y,58,2.1)
   for(let j=0;j<4;j++)enemy(2,j*PI/2,244)
  }
  if(b===3){
   e.chain=rage?6:4;e.spark=t;e.fire=rage?3.5:4
  }
  if(b===5){
   e.volley=rage?7:5;e.spin=t;e.fire=rage?3.25:3.8
  }
 }
 if(e.chain&&t>=e.spark){dangerZone(P.x,P.y,56,.96);e.spark=t+.42;e.chain--}
 if(e.volley&&t>=e.spin){
  for(let j=0;j<5;j++)spit(e,j*TAU/5+e.volley*.24*(e.turn%2?1:-1),rage?149:118)
  e.volley--;e.spin=t+.25
 }
 if(d>320)return false
 const dir=b===3||b===5?a+(d<145?2.2:d<230?1.55:.8):a
 if(d>e.r){e.x+=cos(dir)*e.speed*dt;e.y+=sin(dir)*e.speed*dt}
 return true
}
function warnCaptain(){
 if(!boss)return
 const q=boss.charge
 if(q&&t<q.start){
  c.save();c.translate(boss.x,boss.y);c.rotate(q.a)
  const r=boss.r+12
  box(0,-r,q.length,r*2,'#bb143d50',3)
  for(let side of [-1,1])box(0,side*r,q.length,3,'#ffe596')
  for(let x=28;x<q.length;x+=42)label('❯',x,0,22,'#ffdf98')
  c.restore()
 }
 ring(boss.x,boss.y,boss.r+6,boss.phase?'#ff4d40':boss.color,4)
}
function coastDecor(x,y,seed){
 const id=coastId()
 if(id===0&&seed%4<1)sprite(9,5,x+54,y+58,73)
 else if(id===1)sprite(9,4,x+65,y+122,96)
 else if(id===2)sprite(9,seed%3<1?0:1,x+55,y+76,85)
 else if(id===3)sprite(9,seed%2<1?7:2,x+68,y+85,91)
 else if(id>=4){sprite(0,id===4?9:10,x+65,y+67,61,61,sin(t+seed)*.2);ring(x+90,y+86,22+sin(t)*3,'#d2fcff5c',2)}
 else sprite(0,1,x+180,y+120,25,25,x)
}

const relics=[
 ['쇄도','대시 끝에 충격파 · 단계당 피해 +45',60],
 ['큰물','해일에 필요한 진주 −3 · 범위 +24',50],
 ['구조선','즉시 체력 +25 · 최대 체력 +12',52]
]
function landfall(){
 const award=P.landfall
 P.landfall=null
 setMode('landfall',panel(award.name+' 격파',`<p>조개 코인 +8 · 체력 +10 · 진주 회수<br>${award.first?'새 시작 무기 해금 · '+skills[coast[award.kind][6]][0]:'다음 해역 · '+route()[0]}</p>
 <h2>이번 항해에 남길 힘</h2>
 <div class="cards">${relics.map(([name,desc,id],j)=>`<button class="card" style="--tone:${tones[id]}" onclick="takeRelic(${j})">${sigil(id)}<small>항해 특전 ${(P.relics[j]||0)+1}단계</small><strong>${name}</strong><span>${desc}</span></button>`).join('')}</div>
 <p>다음 대장 · ${route()[1]}　/　${route()[4]}</p>`))
}
function takeRelic(i){
 if(mode!=='landfall'||!relics[i])return
 P.relics[i]=(P.relics[i]||0)+1
 if(i===2){P.max+=12;P.hp=min(P.max,P.hp+25)}
 setMode('run');say(route()[0]+' · '+relics[i][0]+' 획득',2.2)
}
function surgeCost(){return 24-stat(13)-3*(P.relics[1]||0)}
function chooseStarter(){
 if(mode!=='home')return
 const list=[0,...coast.map(row=>row[6])]
 setMode('dock',panel('시작 무기 선택',`<p>각 대장을 처음 쓰러뜨리면 다음 출항부터 사용할 수 있어요.</p><div class="launch-list">${list.map((i,k)=>{
 const open=unlocked().includes(i)
 return `<button ${open?'':'disabled'} class="${i===tepo.starter?'go':''}" onclick="launchWith(${i})">${sigil(i)}<b>${skills[i][0]}</b><span>${open?'짝 · '+skills[partner[i]][0]:coast[k-1][1]+' 격파'}</span></button>`
 }).join('')}</div><button onclick="home()">항구로</button>`))
}
function launchWith(i){
 if(mode!=='dock'||!unlocked().includes(i))return
 tepo.starter=i;save('starter',i);home()
}

function reefHazards(){
 if(t<P.reefAt||boss||next-t<6)return
 const id=coastId()
 P.reefAt=t+(hard?10:15)-id
 if(id<1)return
 const a=atan2(P.dy,P.dx),cx=P.x+P.dx*65,cy=P.y+P.dy*65
 if(id===1||id===4){
  // A moving breakwater with a safe channel.
  const hole=random()<.5?1:-1
  for(let i=-4;i<=4;i++)if(i!==hole){
   const x=P.x-sin(a)*i*94,y=P.y+cos(a)*i*94
   dangerZone(x,y,50,1.23)
   if(id===4)dangerZone(x+cos(a)*110,y+sin(a)*110,54,1.88)
  }
 }else if(id===2){
  for(let i=0;i<6;i++){
   const angle=i*TAU/6
   enemy(2,angle,225)
   const e=E.at(-1);e.hp=e.max*=2;e.root=true;e.fire=1.35
  }
 }else if(id===3){
  for(let i=-2;i<=2;i++)dangerZone(cx+cos(a)*i*80,cy+sin(a)*i*80,57,1.55+i*.29)
 }else{
  for(let i=0;i<12;i++){
   const angle=a+i*TAU/12
   const e={x:P.x+cos(angle)*315,y:P.y+sin(angle)*315}
   spit(e,angle+PI+.21,127,4.6)
  }
  dangerZone(P.x,P.y,78,1.3)
 }
}
