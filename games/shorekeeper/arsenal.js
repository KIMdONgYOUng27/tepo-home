'use strict'
// Each row defines a weapon family. The five columns are separate attack patterns.
const families=['탄환','파동','연쇄','궤도','포격','관통광','지뢰','부메랑','참격','소환']
const names=[
'모래탄 진주포 노을탄 산호총 유리파편',
'소용돌이 밀물 파도북 해일종 역류',
'번개구름 전기뱀장어 자력사슬 푸른뇌전 폭풍고리',
'조개방패 소라칼 닻사슬 태양고리 달조각',
'불꽃탄 폭죽상자 낙석포 화산돌 유성우',
'등대광선 굴절거울 극광포 섬광렌즈 일출광',
'가시성게 모래덫 해파리덫 암초지뢰 심해폭탄',
'새우낫 갈매기깃 해풍고리 비취갈퀴 쌍월륜',
'산호검 닻도끼 청새치창 집게발 파도검',
'흰갈매기 검은갈매기 불가사리 바다정령 물총새']
const forms=['금빛산탄 묵직한관통 역방향사격 사방사격 유도파편','근접파동 전진해벽 삼중고동 원격폭발 흡인파동','연쇄번개 마비관통 자력결속 장거리전이 방사전격','회전방패 고속칼날 중량추 장거리궤도 교차쌍륜','집중포화 삼연폭죽 중량낙석 잔불지대 유성난사','등대회전 거울반사 극광장막 초점폭발 일출반원','발밑설치 후방덫 감속지대 전방매설 중폭발','왕복투척 곡선비행 나선투척 끌어당김 교차회수','전방베기 닻내리기 직선찌르기 협공포획 회전베기','근접호위 저격비행 삼각편대 빙결호위 속사편대']
const descriptors=[
['가까운 적에게 산탄','두꺼운 관통탄','앞뒤 동시 사격','사방으로 탄환 발사','가까운 적을 추적'],
['주변 적을 밀어냄','앞으로 밀고 가는 물벽','점점 넓어지는 세 박자','적을 중심으로 폭발','적을 끌어모음'],
['여러 적을 잇는 번개','일직선으로 훑어 감속','표적에 주변 적을 묶어 견인','먼 적부터 안쪽으로 전이','방사형 동시 감전'],
['몸 주위를 돌며 방어','세 갈래로 뻗는 회전날','좌우로 흔들리는 쇠닻','거리가 변하는 태양 궤도','8자 궤도로 교차'],
['적 위에 폭탄 낙하','가로로 이어 터지는 폭죽','체력 높은 적에게 낙석','타오르는 장판','무작위 적에게 낙하'],
['회전하며 적을 훑는 빛','적 사이를 튕기는 빛','하늘에서 내리는 극광막','표적에 빛을 모아 폭발','반원으로 번지는 햇살'],
['제자리 폭발 덫','뒤로 이어지는 모래띠','냉기 장판으로 감속','적 앞을 가로막는 암초 셋','표적 아래 지연 폭발'],
['나갔다가 돌아옴','휘어지며 왕복','나선으로 퍼지는 고리 셋','적을 끌며 귀환','교차하며 돌아오는 두 달'],
['가까운 적을 넓게 벰','적 위치에 닻을 내리침','좁고 긴 찌르기','집게로 적을 잡아당김','주변을 한 바퀴 벰'],
['호위하며 적을 공격','먼 적을 먼저 저격','세 방향에서 한 점에 사격','서리탄으로 둔화','상공에서 연속 급강하']]
const passives=[
['진주 자석','수집 반경 +28',25],['러닝화','이동 속도 +6%',13],['구명환','최대 체력 +18 · 18 회복',20],['태양석','공격력 +10%',26],['회중시계','공격 대기 시간 −6%',23],['파도병','공격 범위 +8%',14],['방탄 조끼','받는 피해 −2',18],['따뜻한 국물','초당 체력 +0.22',1],['산호','치명타 확률 +5%p',24],['물대포','탄속과 회전 속도 +12%',21],['오리발','대시 대기 시간 −9%',28],['보물 주머니','처치 코인 +20%',31],['경험 진주','경험치 +10%',5],['금빛 종','해일 필요 진주 −1',29],['강철 추','밀쳐내기 +20%',30],['행운 잎','재추첨 +1회',12],['비상식량','대장 격파 시 체력 +8',7]]
const familyColors=['#ffb135','#32deef','#bd86ff','#ff7693','#ff6242','#ffe86b','#80ed6c','#29e3b1','#7cafff','#ff9ae4']
const partner=Array.from({length:50},(_,i)=>50+([3,1,0,2,8,5,4,9,14,12][Math.floor(i/5)]+i%5*7)%17)
const skills=names.flatMap((row,f)=>row.split(' ').map((n,m)=>[n,0,descriptors[f][m],['일섬','심연','뇌광','월식','홍련','백야','침식','해풍','발도','비상'][f]+' · '+n])).concat(passives.map(([n,d])=>[n,0,d,'']))
const hues=[
 ['#ffb135','#ffd475','#ff9150','#ffad61','#ffc477'],['#32deef','#43e2b6','#4cbeff','#39d8fe','#7cd0ed'],
 ['#c885ff','#51f6c7','#ff80cf','#51bfff','#ad92ff'],['#ff7693','#ff99c4','#ff9067','#ffc366','#ffa4dc'],
 ['#ff7542','#ffa046','#ffbe6d','#ff7264','#ff9557'],['#ffb23c','#7ef2ff','#5feaff','#ff95d9','#ff8441'],
 ['#80ed6c','#b2f274','#80edb0','#a1d46b','#cdf084'],['#ff9839','#d9eeff','#35cde5','#67ebac','#b3afff'],
 ['#7cafff','#8e99ff','#68c8ff','#93c3fe','#87a1f8'],['#ff9ae4','#db93ff','#ffa0ca','#f1aeff','#ffbade']]
const tones=skills.map((_,i)=>i<50?hues[Math.floor(i/5)][i%5]:['#82ecc0','#92daff','#ffbd91'][i%3])
const pics=[[5,0],[0,12],[0,3],[0,1],[2,9],[5,15],[7,3],[0,2],[5,24],[0,6]]
const weaponCap=8, evolved=9
const owned=(isPassive=false)=>P.s.map((v,i)=>v&&(i>=50)===isPassive?i:-1).filter(i=>i>=0)
const stat=j=>P.s[50+j]
const cap=i=>i<50?8:3
const nameOf=i=>P.s[i]===9?skills[i][3]:skills[i][0]

function icon(i){
 if(i>=50)return [5,passives[i-50][2]]
 let f=Math.floor(i/5),m=i%5
 return m===0?pics[f]:[
 [[5,5],[0,5],[5,24],[5,25]],[[0,10],[5,1],[5,29],[0,12]],[[5,4],[0,0],[5,14],[0,12]],[[5,16],[0,10],[0,5],[0,8]],[[5,22],[0,4],[2,9],[2,15]],[[5,5],[5,25],[5,14],[0,5]],[[5,8],[5,14],[5,3],[0,4]],[[0,8],[0,12],[5,4],[0,8]],[[0,10],[5,28],[5,24],[0,10]],[[0,7],[2,15],[0,9],[0,6]]][f][m-1]
}
const tepo={starter:0,weapons:[0,1,5,6,10,15,17,27,30,35,36,45],passives:[53,50,51,55,58,52,64,54,56,59,60,62]}
tepo.weapons.forEach((id,j)=>partner[id]=tepo.passives[j])
const poolIds=tepo.weapons.concat(tepo.passives)
const armor=()=>min(3,floor(lv/10))
let full=true
'use strict'
const family=i=>floor(i/5)
const potency=(i,v)=>Math.round([20,32,22,21,40,29,46,23,35,19][family(i)]*[1,1.28,.85,1.04,.86][i%5]*(1+.19*(v-1))*(v===9?1.42:1))
const delay=(i,v)=>[.47,1.68,1.19,.39,1.8,1.28,1.54,1.4,.99,.79][family(i)]*[1,1.13,1.04,1.14,.91][i%5]*(1-.041*(v-1))*(v===9?.82:1)*([2,4,5,7,9].includes(family(i))?.83:1)
const angleDiff=(x,y)=>Math.abs(atan2(sin(x-y),cos(x-y)))
function mark(i,x,y,r,life,shape,a=0,width=0){
 R.push({i,x,y,r,life,time:life,shape,a,width})
}
function combat(dt,near){
 let area=1+.08*stat(5),speed=1+.12*stat(9)
 function damage(i,e,v,push=6,freeze=false){
 if(freeze)e.slow=t+.82
 hit(e,v,aim(P,e),push,random()<.055+stat(8)*.05,i)
 }
 for(let i of P.weapons){
 const v=P.s[i],f=family(i),m=i%5,ev=v===9,power=potency(i,v),a=near?aim(P,near):0,rad=area*(1+.035*v)*(ev?1.21:1)
 const count=1+floor(v/4)+(ev?1:0)
 if(f===3){
 for(let j=0;j<count+(m===4?1:0);j++){
 let n=count+(m===4?1:0),q=t*speed*[3.5,5.4,2.65,3.1,4][m]*(m===4&&j%2?-1:1)+TAU*j/n+(m===4?j*.32:0),r=[82,60,92,130,80][m]*rad
 if(m===1)r*=1+.42*sin(q*3)
 if(m===2){q=1.32*sin(t*speed*3+j)+TAU*j/n;r*=1-.31*cos(t*speed*6+2*j)}
 if(m===3)r*=1+.27*cos(t*speed*2)
 if(m===4){let u=cos(q)*1.52,w=sin(2*q)*.75;q=atan2(w,u);r*=hypot(u,w)}
 let x=P.x+cos(q)*r,y=P.y+sin(q)*r
 P.orbs.push({i,x,y,q,r,base:80*rad})
 for(let e of E)if(e.hp>0&&hypot(e.x-x,e.y-y)<e.r+18*rad&&!(e.blocks?.[i]>t)){
 ;(e.blocks??={})[i]=t+delay(i,v);damage(i,e,power*(m===2?1.45:1),m===2?32:15);if(!previewing)FX.cue('cut')}
 }
 continue}
 let pet
 if(f===9){
 let q=t*(1.6+.15*m)+i,r=64+10*m;pet={x:P.x+r*cos(q),y:P.y+.7*r*sin(q)}
 P.orbs.push({...pet,i,q,r})
 }
 P.cd[i]-=dt
 if(P.cd[i]>0||!near)continue
 let d=distance(P,near)-near.r
 if((f===1&&m!==3&&d>rad*[121,245,160,0,152][m])||(f===8&&d>rad*[132,148,202,118,105][m])||(f===6&&d>225))continue
 P.cd[i]=delay(i,v)*(1-.06*stat(4))
 function launch(q,scale=1,origin=P,travel=520){
 B.push({x:origin.x,y:origin.y,a:q,i,speed:travel*speed,time:f===7?1.15:.94,life:f===7?1.15:.94,r:7*rad,v:power*scale,pierce:f===7?99:(m===1?3:1)+(ev?2:0),seen:[]})}
 function zone(x,y,r,wait,linger=0,mult=1){P.zones.push({i,x,y,r,wait,linger,next:0,v:power*mult})}
 switch(f){
 case 0:case 7:case 9:castFlight(i,v,power,rad,near,launch,damage);break
 case 1:{
 let o=m===3?near:P,r=rad*[121,113,160,88,152][m]
 if(m===1){
 R.push({i,x:P.x,y:P.y,a,r:245*rad,width:92*rad,shape:'surf',life:.52,time:.52,last:0,power:power*1.4,seen:new Set()})
 if(!previewing)FX.cue('boom')
 }else if(m===2){
 for(let j=0;j<3;j++)zone(o.x,o.y,r*(.5+j*.25),.18*j,0,.58)
 }else{zone(o.x,o.y,r,0);if(ev)zone(o.x,o.y,r*.86,.32)}
 break}
 case 2:{
 let prev=P,seen=[];if(!previewing)FX.cue('volt')
 if(m===1){
 let length=390*rad
 R.push({i,x:P.x,y:P.y,u:P.x+length*cos(a),v:P.y+length*sin(a),time:.19,life:.19,shape:'bolt',first:true})
 for(let e of E){
 let dx=e.x-P.x,dy=e.y-P.y,l=dx*cos(a)+dy*sin(a)
 if(l>=0&&l<length+e.r&&Math.abs(dy*cos(a)-dx*sin(a))<e.r+24*rad)damage(i,e,power,4,true)
 }
 break}
 if(m===2){
 for(let e of E)if(e.hp>0&&distance(near,e)<152*rad){
 if(e!==near)R.push({i,x:near.x,y:near.y,u:e.x,v:e.y,time:.19,life:.19,shape:'bolt'})
 damage(i,e,power*(e===near?2.25:.7),0)
 if(!previewing&&!e.big&&!e.reef&&e!==near){e.x+=(near.x-e.x)*.32;e.y+=(near.y-e.y)*.32}
 }
 R.push({i,x:P.x,y:P.y,u:near.x,v:near.y,time:.19,life:.19,shape:'bolt',first:true})
 break}
 for(let j=0;j<2+count+(ev?4:0);j++){
 let target=null,best=j===0||m===4?500:m===3?315:190*area
 for(let e of E)if(e.hp>0&&!seen.includes(e)&&distance(prev,e)<best){target=e;best=distance(prev,e)}
 if(j===0&&m===3)for(let e of E)if(e.hp>0&&distance(P,e)<500&&distance(P,e)>best){target=e;best=distance(P,e)}
 if(!target)break
 R.push({i,x:prev.x,y:prev.y,u:target.x,v:target.y,time:.19,life:.19,shape:'bolt',first:j===0})
 damage(i,target,power,4);seen.push(target);prev=m===4?P:target}
 break}
 case 4:{
 if(m===1){
 for(let j=-1;j<=1;j++)zone(near.x-76*j*sin(a),near.y+76*j*cos(a),60*rad,.21+(j+1)*.15)
 break}
 if(m===2){
 let heavy=near
 for(let e of E)if(!e.reef&&e.hp>heavy.hp&&distance(P,e)<480)heavy=e
 zone(heavy.x,heavy.y,116*rad,.56);break}
 let n=(m===4?4:1)+(ev?1:0)
 for(let j=0;j<n;j++){let e=m===4?E[previewing?j%E.length:floor(random()*E.length)]:near
 zone(e.x+(j?cos(j*2.4)*52:0),e.y+(j?sin(j*2.4)*52:0),rad*[77,60,116,85,53][m],(m===2?.56:.29)+j*.09,m===3?1.35:0)}break}
 case 5:castLight(i,v,power,rad,near,damage);break
 case 6:{
 if(m===1||m===3){
 let u=m===1?atan2(P.dy,P.dx)+PI:a
 for(let j=-1;j<=1;j++){
 let x=m===1?64+j*56:94,y=m===1?0:j*78
 zone(P.x+x*cos(u)-y*sin(u),P.y+x*sin(u)+y*cos(u),rad*(m===1?51:49),.13+(j+1)*.12,m===1?1.1:0)
 }
 }else if(m===4){
 zone(near.x,near.y,147*rad,.61)
 }else if(m===2)zone(P.x,P.y,104*rad,.18,ev?2.4:1.8)
 else zone(P.x,P.y,93*rad,.15,ev?.92:0)
 break}
 case 8:{
 let r=[132,148,202,118,105][m]*rad,w=[1.18,1.68,.35,1.25,PI][m]+(ev?.48:0)
 if(!previewing)FX.cue('cut')
 if(m===1||m===3){
 let reach=min(distance(P,near),r*.78),x=P.x+cos(a)*reach,y=P.y+sin(a)*reach
 let radius=r*(m===1?.56:.52)
 mark(i,x,y,radius,.34,'slash',a,w)
 for(let e of E)if(distance(e,{x,y})<e.r+radius)damage(i,e,power*(m===3?1.65:1.3),m===3?-14:30)
 break}
 for(let q of [a]){
 mark(i,P.x,P.y,r,.25,'slash',q,w)
 for(let e of E)if(distance(P,e)<e.r+r&&angleDiff(aim(P,e),q)<w)damage(i,e,power*(m===2?1.6:1),m===1?26:12)}
 break}
 }
 }
 for(let b of B){
 let m=b.i%5,f=family(b.i);b.time-=dt
 advanceFlight(b,dt,near)
 for(let e of E)if(e.hp>0&&distance(e,b)<e.r+b.r&&!b.seen.includes(e)){
 damage(b.i,e,b.v,m===3&&f===7?-18:6,f===9&&m===3);b.seen.push(e);if(!--b.pierce)break}
 }
 B=B.filter(b=>b.time>0&&b.pierce)
 for(let q of P.zones){
 if((q.wait-=dt)>0)continue
 if((q.next-=dt)<=0){
 let f=family(q.i),m=q.i%5
 mark(q.i,q.x,q.y,q.r,.42,'ring')
 if(!q.fired)if(!previewing)FX.cue('boom')
 for(let e of E)if(e.hp>0&&distance(q,e)<q.r+e.r)damage(q.i,e,q.v*(q.fired?.33:1)*(f===4&&m===2?1.6:1),f===1&&m===4?-32:10,f===6&&m===2)
 q.next=.43;q.fired=true}
 q.linger-=dt}
 P.zones=P.zones.filter(q=>q.wait>0||q.linger>0)
 for(let r of R){
 if(r.shape==='beam')tickLight(r,dt,damage)
 if(r.shape==='surf'){
 let depth=(1-max(0,r.time-dt)/r.life)*r.r
 for(let e of E)if(e.hp>0&&!r.seen.has(e)){
 let dx=e.x-r.x,dy=e.y-r.y,u=dx*cos(r.a)+dy*sin(r.a),w=dy*cos(r.a)-dx*sin(r.a)
 if(u>=r.last-e.r&&u<=depth+e.r&&Math.abs(w)<r.width+e.r){damage(r.i,e,r.power,22);r.seen.add(e)}
 }
 r.last=depth
 }
 }
 R=R.filter(r=>(r.time-=dt)>0)
}

