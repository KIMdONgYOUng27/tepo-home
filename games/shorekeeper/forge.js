let prior='home',focusSkill=0,page=0,previewing=false,limit=1200,rounds=10,period=120,showEvo=false
function eligible(i){return tepo.weapons.includes(i)&&P.s[i]===8&&P.s[partner[i]]>=1&&P.cores>=1}
function sigil(i){
 if(i<50)return `<i class="sigil illustration"><canvas class="emblem" data-id="${i}" width="92" height="92"></canvas></i>`
 const [a,k]=icon(i),n=cols[a],h=rows[a]
 return `<i class="sigil" style="background-image:url(art/${a}.webp);background-size:${n*100}% ${h*100}%;background-position:${k%n/(n-1)*100}% ${floor(k/n)/(h-1)*100}%"></i>`
}
function book(){
 if(mode==='book')return closeBook()
 if(!['run','pause','home','pick'].includes(mode))return
 prior=mode;showEvo=false
 focusSkill=prior==='home'?0:P.weapons.find(eligible)??P.weapons[0]
 openPage(prior==='home'?-2:-1)
}
function openPage(k){
 page=k
 let live=prior!=='home',list=k===-1?P.weapons:k===-2?tepo.weapons:Array.from({length:5},(_,j)=>5*k+j)
 if(!list.includes(focusSkill))focusSkill=list[0]
 let rows=list.map(i=>{
 let j=partner[i],v=live?P.s[i]:0,got=live&&P.s[j],done=v===9,ok=live&&eligible(i)
 return `<button class="recipe" data-i="${i}" style="--accent:${tones[i]}" onclick="inspectSkill(${i})">${sigil(i)}<div><b>${skills[i][0]} ${live&&v?done?'★':v+'/8':''}</b><span class="${got?'met':''}">${forms[family(i)].split(' ')[i%5]} · ${skills[j][0]}${got?' ✓':''}</span></div><strong>${done?'완료':ok?'진화':i===0?'시작':'›'}</strong></button>`
 }).join('')
 setMode('book',`<div class="veil"><section class="manual"><h2>${live?'진화 도감　✦ '+P.cores:k>=0?'전체 이펙트 도감':'테포 · 광안리 수호자'}</h2>
 <div class="cats">${live?'<button onclick="openPage(-1)">보유 장비</button>':''}<button onclick="openPage(-2)">테포 무기 12</button><button onclick="passiveList()">패시브 12</button>${live?'':'<button onclick="openPage(0)">전체 연출 보기</button>'}</div>
 ${k>=0?`<div class="cats">${families.map((n,j)=>`<button class="${j===k?'on':''}" onclick="openPage(${j})">${n}</button>`).join('')}</div>`:''}
 <div class="spread"><div class="recipes">${rows}</div><article id="detail"></article></div>
 <p>${k>=0?'전체 50종 미리보기 · 테포 전투에서는 전용 12종만 등장합니다.':live?'무기 Lv.8 + 짝 패시브 + 파도석 1개':'모래탄으로 출항 · 10레벨마다 받는 피해 1 감소 (최대 3)'}</p>
 <button onclick="closeBook()">돌아가기　Esc</button></section></div>`)
 inspectSkill(focusSkill)
}
function inspectSkill(i){
 focusSkill=i
 document.querySelectorAll('.recipe').forEach(el=>el.classList.toggle('selected',+el.dataset.i===i))
 let live=prior!=='home',v=live?P.s[i]:0,j=partner[i]
 let msg=v===9?'진화 완료':v<8?'무기 Lv.8 필요':!P.s[j]?skills[j][0]+' 필요':!P.cores?'파도석 필요':'✦ 1개로 진화'
 $('detail').innerHTML=`<canvas id="demo" width="640" height="310"></canvas><b style="color:${tones[i]}">${showEvo?skills[i][3]:skills[i][0]}</b>
 <p>${skills[i][2]} · ${tepo.weapons.includes(i)?'짝 장비 '+skills[j][0]:'연출 전용'}</p>
 <button class="toggle" onclick="showEvo=!showEvo;inspectSkill(focusSkill)">${showEvo?'기본형':'진화형'} 보기</button>
 ${live?`<button class="go" ${eligible(i)?'':'disabled'} onclick="evolveWeapon(${i})">${msg}</button>`:''}`
}
function previewSkill(){
 let demo=$('demo');if(!demo)return
 let ctx=demo.getContext('2d');ctx.clearRect(0,0,640,310)
 showAttack(ctx,focusSkill,showEvo,low?([.39,.19,.08,.36,.48,.32,focusSkill===34?.8:.37,focusSkill===38?.12:.38,.12,.22][family(focusSkill)]):clock*.73,640,310)
}
function showAttack(ctx,i,ev,seconds,w,h){
 const old=[P,E,B,R,c,t,previewing]
 try{
 previewing=true;c=ctx;c.save()
 let f=family(i),left=[0,1,4,11,35,36,38].includes(i),scale=min(w/640,h/310),size=i===11?.82:left?1.04:f===5?.68:f===3?.76:.83
 c.translate(w*(left?.17:.50),h/2);c.scale(scale*size,scale*size)
 P={x:0,y:0,dx:1,dy:0,s:Array(67).fill(0),cd:Array(50).fill(0),weapons:[i],orbs:[],zones:[]};P.s[i]=ev?9:1
 B=[];R=[];E=Array.from({length:6},(_,j)=>({x:cos(j)*(j?i===12?127:216:98),y:sin(j)*123,hp:99,r:15}))
 let span=[.86,i===7?.75:i===6?.52:.42,.19,1,.83,.64,i===34?1.04:.63,i===38?.27:1.16,i===41||i===43?.34:.25,.64][f],age=seconds%span
 t=seconds-age;combat(.001,E[0]);P.cd[i]=20;if([0,7,9].includes(f))for(let e of E)e.r=-80
 for(let j=0;j<age;j+=.025){let d=min(.025,age-j);t+=d;P.orbs=[];combat(d,E[0])}
 drawSkills();sprite(10,0,i===30||i===32?-80:0,0,66)
 }finally{ctx.restore();[P,E,B,R,c,t,previewing]=old}
}
function closeBook(){if(prior==='home')home();else if(prior==='pause'){setMode('run');pauseGame()}else if(prior==='pick')showChoices();else setMode('run')}
function evolveWeapon(i){
 if(mode!=='book'||prior==='home'||!eligible(i))return
 P.cores--;P.s[i]=9;P.inv=max(P.inv,1.1);P.awake=1.65;P.ultimate=i
 P.cd[i]=0
 FX.emit('win',P.x,P.y,tones[i]);FX.emit('boom',P.x,P.y,tones[i],0,140)
 shake=5;say(skills[i][3]+' 진화!',2)
 closeBook()
}
function forgeStatus(){
 let btn=$('forge'),ready=partner.some((_,i)=>eligible(i))
 let msg=ready?'✦ 진화 가능':'진화 도감　✦ '+P.cores
 if(btn.textContent!==msg||btn.classList.contains("available")!==ready){btn.textContent=msg;btn.classList.toggle('available',ready)}
}
function awakening(){
 if(!(P.awake>0))return
 let v=1-P.awake/1.65
 c.save();c.globalAlpha=min(1,P.awake*2)
 let color=tones[P.ultimate]
 if(!low)for(let i=0;i<26;i++){
 let a=i*2.399+v,r=38+v*(44+(i%6)*19),x=P.x+r*cos(a),y=P.y+r*sin(a)
 c.strokeStyle=color;c.lineWidth=2;c.beginPath();c.moveTo(x,y-6);c.lineTo(x,y+6);c.moveTo(x-4,y);c.lineTo(x+4,y);c.stroke()
 }
 ring(P.x,P.y,45+v*56,color,3);let y=P.y-62-39*v;aura(P.x,y,61,color,.68);motif(P.ultimate,P.x,y,76+15*sin(v*PI));c.restore()
}
$('forge').onclick=book

function chestReward(){
 P.cores++;P.bounty+=6;P.inv=max(P.inv,1.3)
 FX.emit('level',P.x,P.y,'#ffc020')
 let ready=partner.some((_,i)=>eligible(i))
 setMode('treasure',panel('파도 보물상자',`<div class="treasure"></div><h2>✦ 파도석 +1</h2><p>조개 코인 +6　 ·　 파도석 보유 ${P.cores}개</p><p>${ready?'지금 진화할 수 있는 무기가 있어요!':'파도석은 이번 항해가 끝날 때까지 보관됩니다.'}</p><div class="row"><button onclick="setMode('run')">보관하고 계속</button><button class="go" onclick="setMode('run');book()">${ready?'진화 선택':'조합 확인'}</button></div>`))
}
const perks=['튼튼한 뚝배기','파도 발걸음','행운의 진주'],bonuses=['시작 체력 +10','이동 속도 +4%','재추첨 +1회']
const rank=i=>min(3,max(0,read('perk'+i)))
function workshop(){
 setMode('shop',panel('항구 공방',`<p>조개 코인　${read('wallet')}개　·　다음 출항부터 적용</p><div class="cards">${perks.map((n,i)=>{
 let v=rank(i),price=10+10*v
 return `<button class="card" style="--tone:${tones[i]}" onclick="buy(${i})" ${v===3||read('wallet')<price?'disabled':''}>${sigil([52,51,50][i])}<small>Lv. ${v} / 3</small><strong>${n}</strong><span>${bonuses[i]}</span><em>${v===3?'강화 완료':price+' 코인'}</em></button>`}).join('')}</div><p>50마리 처치마다 1개 · 상자마다 6개 · 승리 시 12개</p><div class="row"><button onclick="refund()">전액 환불</button><button onclick="home()">항구로</button></div>`))
}
function buy(i){
 let v=rank(i),cost=10+10*v
 if(mode!=='shop'||v>=3||read('wallet')<cost)return
 save('wallet',read('wallet')-cost);save('perk'+i,v+1);workshop()
}
function refund(){
 if(mode!=='shop')return
 let credit=0
 for(let i=0;i<3;i++){credit+=5*rank(i)*(rank(i)+1);save('perk'+i,0)}
 save('wallet',read('wallet')+credit);workshop()
}
function dropLoot(e){
 P.loot.push({x:e.x,y:e.y,age:0})
}
function lootTick(dt){
 for(let q of P.loot){
 q.age+=dt
 if(q.age<.36)continue
 let d=distance(P,q),k=min(1,dt*640/(d||1))
 q.x+=(P.x-q.x)*k;q.y+=(P.y-q.y)*k
 if(d<30){P.loot.splice(P.loot.indexOf(q),1);chestReward();return true}
 }
 return false
}
function drawLoot(){
 for(let q of P.loot){
 ring(q.x,q.y,31+sin(t*10)*5,'#fff1a5',4);sprite(9,6,q.x,q.y,64)
 }
}
function hud(){
 const navy='#082740f5',gold='#ffdb73',ice='#71ffed'
 box(0,0,W,9,navy,0);box(0,1,min(W,W*xp/need),6,ice,1)
 box(11,18,171,66,'#18364755',16);box(10,15,171,66,navy,16)
 dot(38,45,22,'#ffce63');sprite(10,0,38,45,43)
 label('Lv. '+lv,66,32,15,gold,'left');label(kills+' 처치',169,32,13,'white','right')
 box(66,46,103,8,'#431d35');box(66,46,103*max(0,P.hp/P.max),8,'#ff6e71')
 label('♥ '+max(0,Math.ceil(P.hp)),66,66,12,'#ffaca6','left');label('해일 '+P.charge+'/'+(24-stat(13)),169,66,12,ice,'right')
 let y=W<660||innerWidth<780?102:42
 box(W/2-91,y-26,182,52,navy,20);label(fmt(t),W/2,y-8,23)
 label(boss?['집게 대장','번개 해파리','가시왕'][boss.i-6]:fmt(next)+' 대장 '+(stage+1)+'/'+rounds,W/2,y+13,13,gold)
 if(boss){box(W/2-116,y+32,232,13,navy);box(W/2-113,y+35,226*boss.hp/boss.max,7,'#ff5267')}
 if(ttl>0){let w=min(W-10,toast.length*17+48);box(W/2-w/2,y+53,w,32,'#092944dd',16);label(toast,W/2,y+69,16,gold)}
 for(let row=0;row<2;row++){
 let ids=row?owned(true):P.weapons
 let y=H-86+row*39
 for(let j=0;j<6;j++){
 let i=ids[j],x=10+j*36
 box(x,y,34,35,i==null?'#14324588':tones[i],row?6:12)
 box(x+2,y+2,30,31,navy,row?5:10)
 if(i==null)continue
 if(i<50)c.drawImage(emblems[i],x+2,y+2,29,29);else sprite(...icon(i),x+16,y+16,27);label(P.s[i]===9?'★':P.s[i],x+28,y+28,11,gold)
 }}
 forgeStatus()
}
function passiveList(){
 setMode('book',`<div class="veil"><section class="manual"><h2>테포 패시브 · 12종</h2>
 <p>최대 6칸　·　단계별 효과와 진화 가능한 무기</p>
 <div class="passlist">${passives.map(([n,d],j)=>!tepo.passives.includes(50+j)?'':`<div>${sigil(j+50)}<b>${n} ${prior!=='home'&&stat(j)?'Lv.'+stat(j):''}</b><span>${d}</span><small>${partner.map((p,i)=>p===j+50&&tepo.weapons.includes(i)?skills[i][0]:'').filter(Boolean).join(' · ')}</small></div>`).join('')}</div>
 <button onclick="openPage(page)">무기 보기</button>　<button onclick="closeBook()">돌아가기</button></section></div>`)
}



