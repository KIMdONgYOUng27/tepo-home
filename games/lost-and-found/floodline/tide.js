'use strict'
const $=q=>document.querySelector(q),main=$('main'),dlg=$('dialog'),key='tepo2091-rescue-1'
function playCue(name){try{sound(name)}catch{}}
function showDock(){try{pier()}catch{}}
let reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
const button=(label,fn,cls='')=>'<button class="'+cls+'" onclick="'+fn+'">'+label+'</button>'
const wait=ms=>new Promise(r=>setTimeout(r,reduced?0:ms))
let s=null,readOnly=false,selected=[],z=10,run=0
try{
 s=JSON.parse(localStorage.getItem(key))
 if(s?.found&&!s.checked&&s.page==='desk')s.found=false
}catch{}
function save(){try{localStorage.setItem(key,JSON.stringify(s))}catch{readOnly=true}}
$('#mute').onclick=()=>{setVolume(volume?0:18);playCue('inspect')}
function modal(msg,actions=''){dlg.innerHTML=msg+'<div class="actions">'+actions+button('닫기','dlg.close()')+'</div>';dlg.showModal();dlg.scrollTop=0}
function title(){
 main.className=''
 run++
 document.body.className='home'
 main.innerHTML='<article><div class="eyebrow">부산 해상구　/　2091. 08. 17</div><h1>마지막<br>구조선</h1><p>세 사람이 줄을 섰다.<br>오늘 배에는 두 자리만 남았다.</p><div class="actions">'+(s?button(s.page==='ending'?'결말 보기':(night()+1)+'일 차 계속','render()','amber'):'')+button(s?'새 이야기':'근무 시작','start()',s?'':'amber')+(reduced?button('행렬 움직임 켜기','reduced=false;title()'):'')+'<a href="../">이전 이야기</a></div><small>테포　·　기후 재난 픽션　·　12일간의 기록</small></article>'+scene();phase='preview';showDock()
}
function start(){
 if(s&&s.page!=='ending'&&!confirm('2091년의 기록을 처음부터 다시 쓸까요?'))return
 s={raids:0,strict:false,i:0,beat:0,history:[],water:3,audit:0,ev:[],mistakes:0,route:'',flags:{},found:false,asked:false}
 go('brief')
}
const night=()=>Math.floor(s.i/3),who=()=>people[s.i],row=i=>s.history[i],on=i=>!!row(i)&&row(i).mode!==0
const seats=()=>2-s.history.slice(night()*3).filter(r=>r.mode).length
const flash=(i,a,b)=>on(i)?a:b
const names=list=>list.map(i=>people[i][0]).join(' · ')||'없음'
function go(page){s.page=page;save();render()}
function render(){
 main.className=''
 if(dlg.open)dlg.close()
 run++;window.scrollTo(0,0)
 document.body.className=s.page
 ;({inspection,brief,desk,receipt,nightEnd,finale,ending})[s.page]()
}
function panel(art,tag,title,copy,options){
 main.innerHTML='<article class="story"><div class="photo" style="background-image:url('+art+'.webp)"></div><section><div class="eyebrow">'+tag+'</div><h2>'+title+'</h2>'+copy+'<div class="actions">'+options+'</div>'+button('처음 화면','title()','quiet')+'</section></article>'
}
function brief(){
 const [t,line,rule]=cycles[night()]
 panel(search()?'pier6':'night6','2091. 08. '+(17+night())+'　·　'+(night()+1)+'일 / 12일',t,'<p>'+line+'</p><div class="memo">'+(search()?'무전 3건 · 출동 2회':'대기 3명 · 좌석 2개')+'<br>'+names([s.i,s.i+1,s.i+2])+'</div><p>'+rule+'</p>',button(search()?'무전 켜기':'잔교 열기',"go('desk')",'amber'))
}
function note(){
 if(s.i===22&&on(17))return '제독이 기름을 가져갔어요. 장부를 고쳐도 예비선은 못 떠요.'
 if(s.i===23&&on(20))return '갑판에 빨간 목도리가 보여요! 할머니한테 저 불빛 좀 보시라고 해 주세요.'
 return who()[2]
}
const color=['#ff892e','#88d4cc','#e04f41','#c1abc9','#81aacf','#edba67','#fcb757','#f6dc50','#c17869','#ed5932','#f6efdc','#77a7c5','#abb3c0','#d2b586','#ffd839']
function header(){
 return '<header><b><img src="../pixel/tepo.png" alt="테포">제4수문　'+(night()+1)+'/12일</b><span>'+(search()?'출동 '+seats()+'회':'좌석 '+seats())+'</span><span>식수 '+s.water+'</span><span>'+(s.strict?'대조 필수':'감사 '+s.audit+'/3')+'</span>'+button('기록','logbook()')+button('메뉴','title()')+'</header>'
}
let phase='',since=0
const actorArt=i=>i>=24?'pier6':i<12?'scene'+i:i<21?'case'+i:'scene'+(i-9)
const storm=()=>s&&[1,3,5,7].includes(night())
function pier(){
 const cv=$('#pier')
 if(!cv)return
 const ctx=cv.getContext('2d')
 if(!ctx)return
 const start=performance.now()
 let last=0
 function paint(now){
  if(!cv.isConnected)return
  requestAnimationFrame(paint)
  if(now-last<50)return
  last=now
  const W=Math.max(320,cv.clientWidth),H=Math.max(90,cv.clientHeight)
  if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}
  ctx.clearRect(0,0,W,H)
  const t=Math.max(0,now-start),elapsed=Math.max(0,now-since)
  const p=reduced?1:Math.min(1,elapsed/(phase==='enter'?1350:1650))
  const step=Math.max(1,Math.min(H/53,W/315)),floor=Math.round(H*.80)
  const moving=phase==='enter'||phase==='leave',joining=phase==='idle'||phase==='preview'
  const at=phase==='preview'?0:(s?.i??0)
  function person(i,x,y,walking,reverse=false,scale=1){
   const unit=step*scale
   ctx.save();ctx.translate(Math.round(x),Math.round(y));ctx.scale(reverse?-1:1,1)
   ctx.fillStyle='#07121d77';ctx.fillRect(-unit*5,-1,unit*11,3)
   ctx.scale(unit,unit)
   const stride=walking&&!reduced?[0,1,2,1][Math.floor((t+i*87)/124)%4]:3
   drawDock(ctx,stride,-6,-16,1,color[i%color.length]);ctx.restore()
  }
  const gap=step*11.3
  const count=Math.min(13,Math.floor(W*.33/gap),Math.max(0,24-at-(joining?0:1)))
  for(let i=count-1;i>=0;i--){
   const stepIn=phase==='enter'?Math.min(1,Math.max(0,(elapsed-i*57)/470)):1
   const drift=joining&&!reduced?Math.max(0,1-t/1150)*gap*2.7:0
   const x=W*.35-(i+1-stepIn)*gap-drift
   person(at+i+(joining?0:1),x,floor-i%2*4,!!drift||stepIn<1||(!reduced&&Math.floor((t+i*417)/380)%13===1),false,.9)
  }
  if(phase==='preview')person(1,W*(.55+.34*(t%5800)/5800),floor,!reduced)
  if(at<24&&(phase==='enter'||phase==='investigate'||phase==='leave')){
   const out=phase==='leave',pass=out&&row(at)?.mode
   const x=out?W*(.5+p*(pass?.42:-.53)):W*(.35+.15*(phase==='enter'?p:1))
   if(!out||p<1)person(at,x,floor+(out&&!pass?10:0),moving&&p<1,out&&!pass,1.13)
  }
  const gateX=W*.545
  const lift=phase==='leave'&&row(at)?.mode?Math.min(1,p*9,(1-p)*6):0
  ctx.save();ctx.translate(gateX,floor-step*7);ctx.rotate(-1.42*lift)
  for(let k=0;k<8;k++){
   ctx.fillStyle=k%2?'#fa622f':'#ffeabe';ctx.fillRect(k*step*1.55,0,step*1.6,step*1.5)
  }
  ctx.restore()
  ctx.fillStyle='#182330';ctx.fillRect(gateX-step,floor-step*9,step*2,step*9)
  ctx.fillStyle=lift?'#5dfdac':'#ff4f27';ctx.fillRect(gateX-step,floor-step*10,step*2,step*2)
  if(!reduced){
   ctx.fillStyle='rgba(255,121,57,'+(.55+.4*Math.sin(t/220))+')'
   ctx.fillRect(W*.486,H*.23,W*.028,3)
   if(storm()){ctx.strokeStyle='#abd1e550';ctx.beginPath();for(let n=0;n<W/9;n++){
    const x=n*167%W,y=(n*91+t*.38)%H;ctx.moveTo(x,y);ctx.lineTo(x-3,y+9)
   }ctx.stroke()}
  }
 }
 requestAnimationFrame(paint)
}
function scene(){
 return '<div class="dock '+(storm()?'storm':'')+'"><canvas id="pier" aria-label="수문 대기 행렬"></canvas><small>04　/　외벽 대기선</small><small>구조선　→</small></div>'
}
function desk(){
 fuelCheck(on(17))
 selected=[];phase='idle';z=10
 main.innerHTML=header()+scene()+'<aside id="booth"><section class="visitor"></section><div class="voice"></div><div id="radio"></div></aside><section class="counter"><div id="rack"></div><div id="table"></div><footer><div id="tip" aria-live="polite"></div><div class="controls"></div></footer></section>'
 if(search()){
 $('.dock small').textContent='수색 본부　/　CH 04'
 $('.dock small:last-child').textContent='무전 대기'
 }
 const portrait=new Image();portrait.src=actorArt(s.i)+'.webp'
 $('#radio').textContent=cycles[night()][2]
 $('.voice').innerHTML='<b>'+(search()?'무전':'대기')+' '+(s.i+1)+'</b>'+who()[0]+' · '+who()[1]
 $('#rack').textContent=search()?'수색 본부 · 무전 접수':'제4수문 · 승선 심사'
 $('#table').innerHTML='<div class="idle"><strong>호출 대기</strong><p>오늘 '+(s.i%3+1)+'번째　·　남은 '+(search()?'출동 ':'좌석 ')+''+seats()+'</p>'+button(search()?'다음 무전 수신':'다음 사람 호출　▶','callNext()','amber')+'</div>'
 tip(search()?'신고자와 함께 구조할 수 있는 사람은 출동 전에 표시됩니다.':'호출하면 대기열 맨 앞 사람이 수문으로 이동합니다.')
 showDock()
 if(s.entered)admit()
}
function callNext(){
 if(phase!=='idle')return
 const serial=run
 phase='enter';since=performance.now()
 $('.idle').innerHTML=search()?'<strong>무전 연결 중</strong>':'<strong>입장 중</strong><p>'+who()[0]+' 님, 노란 선 안으로 들어오세요.</p>'+button('바로 심사','admit()')
 tip(search()?'주파수 맞추는 중':'대기열 이동 중')
 playCue('inspect')
 setTimeout(()=>{if(serial===run&&phase==='enter')admit()},reduced?120:1390)
}
function admit(){
 if(phase!=='enter'&&phase!=='idle')return
 phase='investigate';s.entered=true;save()
 if(search())$('.visitor').innerHTML='<div class="receiver">◉　CH 04　/　'+who()[1]+'<br><span>▂▅▁▃▇▂▆▃▆▅▂▇▃▁</span></div>'
 else{
 $('.visitor').className='visitor occupied'+(s.i>=12&&s.i<21?' square':'')
 $('.visitor').style.backgroundImage='url('+actorArt(s.i)+'.webp)'
 }
 speak(s.found?who()[6]:note())
 if(search()&&neighbors().length)$('.voice').innerHTML+='<br>함께 구조 가능　'+names(neighbors())
 $('.controls').innerHTML=button('힌트','talk()')+button('대조','correlate()','compare')+button(action(0),'decide(0)','red')+button(action(1),'decide(1)','amber')
 $('#table').innerHTML=''
 papers();playCue('page_turn')
}
function speak(line){$('.voice').innerHTML='<b>'+who()[0]+'　/　'+who()[1]+'</b>'+line}
function tip(line){$('#tip').textContent=line}
const search=()=>s.i>=24
const action=m=>search()?(m?'출동':'보류'):(m?'승선':'잔류')
const field=n=>who()[3][n].split('|')[0]
function tasks(){return inquiries[s.i]}
function checked(){return s.checked||(s.checked={})}
function pending(){return tasks().findIndex((_,i)=>!checked()[i])}
function follow(){
 return search()||!!interpretations[s.i]
}
function guide(){
 const n=pending(),final=s.found,ready=n<0&&!final
 const pairs=tasks().map((t,i)=>checked()[i]||'')
 const pair=n<0?'':tasks()[n][0].split(' ')[0]
 $('#radio').innerHTML=final?'<b>✓ 심사 완료</b>'+who()[7]:'<b>'+(s.strict?'특별 감사 · ':'')+'근거 '+pairs.filter(Boolean).length+'/'+tasks().length+(n>=0?' · 다음 확인':' · 확인 끝')+'</b>'+(ready?(search()?'근거 확보 · 구조 지시를 선택하세요.':'근거 확보 · 기록으로 알 수 있는 사실을 고르세요.'):tasks()[n][1]+' · '+[...new Set(tasks()[n][0].split(' ').map(k=>k.length))].join('~')+'줄')
 document.querySelectorAll('[data-n]').forEach(b=>{
  const num=b.dataset.n
  b.classList.toggle('hinted',!ready&&!final&&(s.asked||s.i===0)&&pair.includes(num))
  b.classList.toggle('lit',selected.includes(b))
  b.classList.toggle('filed',pairs.some(x=>x.includes(num)))
  b.disabled=ready||final
  b.setAttribute('aria-pressed',String(selected.includes(b)))
 })
 document.querySelectorAll('.slip').forEach(card=>card.classList.toggle('verified',final&&!!card.querySelector('.filed')))
 document.querySelectorAll('.slip').forEach(card=>{
  const live=!!card.querySelector('.lit'),filed=!!card.querySelector('.filed')
  card.classList.toggle('linked',live)
  card.querySelector('.portmark').textContent=live?'연결 중':filed?card.querySelectorAll('.filed').length+'/2줄 확인':'수신 완료'
 })
 main.classList.add('exam')
 main.classList.toggle('complete',final)
 const c=$('.compare')
 c.textContent=final?'확인됨':ready?(search()?'구조 지시':'사실 확인'):'대조'+(selected.length?' '+selected.length:'')
 c.disabled=final
 c.classList.toggle('ready',ready||selected.length>=2)
}
function talk(){
 if(s.found){tip(who()[7]);return}
 if(pending()<0){question();return}
 const pair=tasks()[pending()][0].split(' ')[0]
 selected=selected.filter(b=>pair.includes(b.dataset.n));s.asked=true;save();layout();guide()
 tip([...pair].map(field).join(' + ')+'　→ 대조')
}
function pick(line){
 if(s.found||pending()<0)return
 raise(line.parentNode)
 if(selected.includes(line))selected.splice(selected.indexOf(line),1)
 else{if(selected.length===3)selected.shift();selected.push(line)}
 playCue('inspect');guide()
 tip(selected.length?selected.map(x=>field(x.dataset.n)).join(' + ')+(selected.length>=2?'　→ 대조':'　· 더 선택'):'관련된 두세 줄을 고르세요.')
}
function correlate(){
 if(s.found)return
 if(pending()<0){question();return}
 if(selected.length<2){tip('두 줄 이상 선택하세요. 막히면 힌트를 누르세요.');return}
 const key=selected.map(b=>b.dataset.n).sort().join('')
 const idx=tasks().findIndex(t=>t[0].split(' ').includes(key))
 if(idx>=0&&!checked()[idx]){
  checked()[idx]=key;selected=[];s.asked=false;save();guide();playCue('inspect')
  if(pending()<0){
   if(follow()){question();return}
   finishCheck();return
  }
  tip('근거 기록 · 체크한 줄도 다시 선택할 수 있습니다.')
  return
 }
 const more=tasks().some((t,i)=>!checked()[i]&&t[0].split(' ').some(k=>[...key].every(n=>k.includes(n))))
 if(!more)selected=[]
 guide()
 tip(more?'이 조합에 한 줄 더 필요합니다. 힌트로 항목을 확인하세요.':idx>=0?'이미 확인한 근거입니다. 다른 질문을 확인하세요.':'판단에 필요한 항목이 다릅니다. 힌트를 눌러 확인하세요.')
}
function question(){
 const report=[...new Set(Object.values(checked()).join('')+tasks().map(t=>t[0].split(' ')[0]).join(''))].sort().map(n=>who()[3][n].replace('|','　')).join('<br>')
 const answers=search()?dispatch[s.i-24]:interpretations[s.i]
 const index=[2,1,0,2,0,1,1,0,2,1,2,0,2,1,0,2,1,0,1,2,1,0,2,1,0,2,1,2,1,0,1,2,0,0,2,1][s.i]
 const choices=[0,1,2].map(n=>button(answers[(n+3-index)%3],'reason('+n+')')).join('')
 modal('<div class="eyebrow">'+who()[0]+' · '+who()[1]+'</div><h2>'+(search()?'어떻게 접근할까요?':'기록에서 확인되는 사실은?')+'</h2><div class="memo">'+report+'</div><div class="reason">'+choices+'</div><p id="answer" role="status">위 근거를 모두 만족하는 항목을 고르세요.</p>')
 dlg.querySelector('.reason').dataset.correct=index
}
function reason(i){
 const group=dlg.querySelector('.reason')
 if(i!==Number(group.dataset.correct)){
  group.children[i].disabled=true
  $('#answer').textContent=(search()?dispatch[s.i-24]:interpretations[s.i])[3]
  return
 }
 if(search()){finishCheck();return}
 modal('<h2>'+who()[0]+'의 답변</h2><p>“'+who()[6]+'”</p><div class="memo">'+who()[7]+'</div>',button('진술 기록','finishCheck()','amber'))
}
function finishCheck(){
 if(dlg.open)dlg.close()
 s.found=true;save();playCue('page_turn');speak(search()?dispatch[s.i-24][0]+' 계획을 접수했습니다.':who()[6]);guide()
 tip('✓ '+(seats()?action(1)+' 또는 '+action(0)+' 선택':action(0)+'만 가능'))
}
function logbook(){
 modal('<h2>심사 방법</h2><p>① 확인할 질문을 읽으세요.<br>② 서류에서 관련된 두세 줄을 선택하세요. 같은 서류도 됩니다. 다시 누르면 선택이 풀립니다.<br>③ 질문마다 대조해 모든 근거를 확인합니다. 같은 줄을 다시 써도 됩니다. 근거에서 확인되는 사실을 고르거나 구조 지시를 고르세요.<br>④ 결과를 보고 직접 결정하세요. 하루 세 건 중 두 건만 보낼 수 있습니다.</p><div class="memo">대조 실수에는 벌점이 없습니다. 대조를 생략한 채 도장을 찍으면 감사 +1입니다. 세 번이면 식수 한 병을 압수하고 다음 한 건은 반드시 대조합니다. 매일 출항 때 식수 한 병이 필요합니다.</div><p>특별 감사 '+s.raids+'회 · 식수 부족 '+(s.flags.dry||0)+'일</p>'+s.history.map((h,i)=>'<p>'+people[i][0]+' · '+h.label+rescueText(i)+'　'+(h.audit?'미확인':people[i][7])+'<br>'+h.result+'</p>').reverse().join(''))
}
function rescueList(){
 const rescued={}
 let ids=s.history.map((_,i)=>i).filter(i=>i<24&&!on(i))
 const safe=i=>i>=9||!on(8)||on(9)
 function take(n,day,via,filter=()=>true){
  for(const i of ids.filter(safe).filter(filter).slice(0,n))rescued[i]={day,via}
  ids=ids.filter(i=>!rescued[i])
 }
 if(on(18))take(2,7,'연화의 연락선',i=>i<18)
 if(on(11)&&on(22)&&!on(17))take(5,8,'현수의 예비선',i=>i<22)
 for(let j=24;j<s.history.length;j++)if(on(j))take(2,1+Math.floor(j/3),people[j][1]+' 수색',i=>Math.floor(i/2)===j-24)
 return {ids,rescued}
}
function available(){return rescueList().ids}
function rescueText(i){
 if(s.page==='ending'&&s.gift===i)return ' → 테포의 자리로 구조'
 const r=rescueList().rescued[i]
 return r?' → '+r.day+'일 차 '+r.via+' 구조':''
}
function dispatchReport(d){
 const lines=Object.entries(rescueList().rescued).filter(([,r])=>r.day===d+1).map(([i,r])=>people[i][0]+' · '+r.via)
 return lines.length?'<p>추가 구조　'+lines.join(' / ')+'</p>':''
}
function neighbors(){return available().filter(i=>Math.floor(i/2)===s.i-24&&(i>=9||!on(8)||on(9)))}
function impact(mode){
 let water=0
 if(mode)water=({1:2,2:-1,6:3,10:-1,13:2,16:1,24:2})[s.i]||0
 else if(s.i===3)water=-1
 const effects={1:'병동 정수막으로 식수 두 병을 얻는다.',2:'재호가 동생에게 식수 한 병을 넘긴다.',5:'옥상 환자 사진을 구조대에 보낸다.',6:'급수 복구로 식수 세 병을 얻는다.',8:'제방이 터진다. 도윤이 못 타면 저지대 구조가 막힌다.',9:'도윤이 저지대 사람들을 옥상으로 옮긴다.',10:'취사장에 식수 한 병을 준다.',11:'예비선 열쇠를 얻는다.',13:'얼음을 녹여 식수 두 병을 얻는다.',16:'병동에서 식수 한 병을 받는다.',17:'누적 감사를 지우지만 예비선 기름을 잃는다.',18:'이전에 남겨 둔 사람을 최대 두 명 구한다.',22:on(11)&&!on(17)?'예비선이 최대 다섯 명을 구한다.':'열쇠나 연료가 없어 예비선은 못 뜬다.'}
 let result=mode?effects[s.i]||who()[0]+'에게 한 자리를 내준다.':s.i===3?'병동에 식수 한 병을 보낸다.':who()[0]+'은 부두에 남아 수색을 기다린다.'
 if(search())result=mode?who()[0]+' 구조'+(neighbors().length?' · 동행 '+names(neighbors()):''):'이번 수색에서 '+who()[1]+'을 건너뛴다.'
 if(s.i===24&&mode)result+=' · 식수 두 병 확보'
 if(s.found&&search()&&mode)result+=' · '+dispatch[s.i-24][0]
 return {mode,label:action(mode),water,audit:Number(!s.found),result}
}
function decide(mode){
 if(!s.found&&pending()<0){question();return}
 if(s.strict&&!s.found){talk();tip('특별 감사 중입니다. 모든 근거를 확인하세요.');return}
 if(mode&&!seats()){tip('오늘은 '+action(0)+'만 가능합니다.');return}
 const h=impact(mode)
 modal('<div class="eyebrow">'+who()[0]+' · '+who()[1]+'</div><h2>'+h.label+'</h2><p>'+h.result+'</p><div class="memo">'+(search()?'남은 출동 ':'남은 좌석 ')+(seats()-mode)+'　·　식수 '+Math.max(0,s.water+h.water)+'병 / 오늘 포함 '+(12-night())+'일</div><p>'+(s.found?'✓ '+who()[7]:'대조 생략 · 감사 +1'+(s.audit===2&&!(s.i===17&&mode)?'　특별 감사가 시작됩니다.':''))+'</p>',button(h.audit?'미확인 도장 (+1)':'확정 도장','stamp('+mode+')',mode?'amber':'red')+(!s.found?button('대조하러 가기','dlg.close();talk()'):''))
}
function inspection(){
 panel('night6','항만 감사실　/　3회 누적','특별 감사 발동','<p>대조하지 않은 심사 세 건이 발견됐습니다. '+(s.water?'공동 식수 한 병을 압수합니다.':'압수할 식수가 없습니다.')+'</p><div class="memo">'+(s.i<35?'다음 한 건은 대조를 끝내야 도장을 찍을 수 있습니다.':'마지막 출동 기록에 감사 처분을 남깁니다.')+'<br>감사 3 → 0　·　식수 '+s.water+' → '+Math.max(0,s.water-1)+'</div>',button('처분 확인','penalty()','amber'))
}
function penalty(){
 if(s.page!=='inspection')return
 s.water=Math.max(0,s.water-1);s.audit=0;s.raids++;s.strict=s.i<35;go('receipt')
}
function papers(){
 const sources=search()?['접수 기록','현장 무전','수색 자료','관제 센터']:['승선 신청서','현장 검사표','항만 대장','당직 무전지']
 const rack=$('#rack'),board=$('#table')
 board.innerHTML='';rack.innerHTML='<span>◉　통신망</span>'
 sources.forEach((title,i)=>{
 const card=document.createElement('article')
 card.className='slip type'+i
 const wave=['M0 10H9V4H16V10H21V6H26V10H35V3H39V10H53V6H60V10H72','M0 9H17L21 7 24 10 27 1 31 16 34 8 37 10 41 6 45 9H72','M0 13H6V7H13V13H18V4H25V13H32V9H39V13H44V2H51V13H58V5H62V13H72','M0 9H4L6 7 9 11 11 5 13 14 16 2 19 16 22 4 24 13 27 8 32 10 35 6 37 13 40 3 42 16 45 0 48 17 51 5 53 11 56 6 59 12 62 8 65 10 69 9H72'][i]
 card.innerHTML='<div class="grip"><small>0'+(i+1)+'</small><span>'+title+'</span><svg aria-hidden="true" viewBox="0 0 72 18"><path d="'+wave+'"/></svg></div>'
 for(let n=i*2;n<i*2+2;n++){
 const [label,value]=who()[3][n].split('|')
 const line=document.createElement('button')
 line.innerHTML='<small>'+label+'</small>'+value
 line.dataset.n=n
 line.onclick=()=>pick(line)
 card.append(line)
 }
 const meta=document.createElement('div');meta.className='meta'
 meta.innerHTML='<span class="portmark">수신 완료</span><span>'+['REQ-'+String(s.i+1).padStart(3,'0'),'SCAN / 04','91.08.'+(17+night()),'VHF · 04'][i]+'</span>'
 card.append(meta)
 board.append(card)
 const tab=document.createElement('button');tab.textContent=title
 tab.onclick=()=>{raise(card);place(card,i%2*(board.clientWidth-card.offsetWidth),i>1?board.clientHeight-card.offsetHeight:4)}
 rack.append(tab)
 const handle=card.firstChild
 handle.onpointerdown=e=>{
 if(e.button!==0)return
 raise(card);handle.setPointerCapture(e.pointerId)
 const x=e.clientX-card.offsetLeft,y=e.clientY-card.offsetTop
 handle.onpointermove=v=>{if(handle.hasPointerCapture(v.pointerId))place(card,v.clientX-x,v.clientY-y)}
 handle.onlostpointercapture=()=>handle.onpointermove=null
 }
 card.addEventListener('pointerdown',()=>raise(card))
 })
 rack.insertAdjacentHTML('beforeend',button('정돈','layout()'))
 layout();guide();tip(s.found?who()[7]:s.i===0?'노란 줄 선택 → 대조 · 두 가지 근거를 확인하세요.':s.strict?'특별 감사 · 이번에는 대조가 필수입니다.':'두세 줄 선택 → 대조 · 심사 생략 시 감사 +1')
}
function raise(card){card.style.zIndex=++z}
function place(card,x,y){
 const b=card.parentNode
 card.style.left=Math.max(0,Math.min(x,b.clientWidth-card.offsetWidth))+'px'
 card.style.top=Math.max(0,Math.min(y,b.clientHeight-card.offsetHeight))+'px'
}
function layout(){
 const b=$('#table');if(!b)return
 const cols=2
 ;[...b.children].forEach((card,i)=>{
 place(card,(i%cols+.5)*b.clientWidth/cols-card.offsetWidth/2,(Math.floor(i/cols)+.5)*b.clientHeight/(4/cols)-card.offsetHeight/2)
 })
}
window.addEventListener('resize',layout)
function standby(){
 const h=row(s.i)
 if(!h)return
 main.className='';phase='done'
 const last=s.i%3===2
 $('#table').innerHTML='<div class="idle"><strong>'+h.label+'　/　'+who()[0]+'</strong><p>'+h.result+'</p>'+button(last?'출항 기록':search()?'다음 무전 수신':'다음 사람 호출　▶','continueShift()','amber')+'</div>'
 $('.controls').innerHTML=''
 tip('식수 '+s.water+'병　·　감사 '+s.audit+'회　·　'+(last?'출항 대기':'다음 심사 대기'))
}
function continueShift(){
 const more=s.i%3!==2
 advance()
 if(more)callNext()
}
async function stamp(mode){
 if(s.history.length!==s.i||s.page!=='desk')return
 const h=impact(mode), serial=run
 if(s.found)s.ev.push(s.i)
 s.history.push(h)
 if(mode&&(s.i===18||s.i===22)){
  const saved=Object.entries(rescueList().rescued).filter(([,r])=>r.day===night()+1).map(([i])=>+i)
  if(saved.length)h.result=(s.i===18?'연락선':'예비선')+' 구조 완료 · '+names(saved)
 }
 s.water=Math.max(0,s.water+h.water);s.strict=false;s.audit=(s.i===17&&mode?0:s.audit)+h.audit;s.page=s.audit>=3?'inspection':'receipt';save()
 dlg.close()
 phase='leave';since=performance.now()
 $('header').outerHTML=header()
 speak(search()?(mode?who()[9]:'…응답을 기다릴게요.'):mode?'제 이름을 불러 주셔서 고맙습니다.':'다음 배가 오면 제 이름도 기억해 주세요.');tip(h.label+'　·　'+h.result)
 $('.controls').innerHTML=''
 $('#rack').textContent=search()?h.label:mode?'승선로 개방　→':'←　잔류 구역으로 이동'
 $('#table').insertAdjacentHTML('beforeend','<div class="ink '+(mode?'go':'')+'">'+h.label+'</div>')
 $('#table').inert=true
 playCue('bag_collect')
 await wait(1750)
 if(serial!==run)return
 if(s.page==='inspection'){render();return}
 $('#table').inert=false
 $('.visitor').style.backgroundImage='';$('.visitor').className='visitor'
 standby()
}
function receipt(){
 const h=row(s.i)
 panel(actorArt(s.i),h.label+'　/　'+who()[0],who()[1],'<p>'+who()[2]+'</p><div class="memo">'+h.result+'</div><p>식수 '+s.water+'병　·　감사 '+s.audit+'회　·　'+(search()?'남은 출동 ':'남은 자리 ')+seats()+(search()?'회':'석')+'</p>',button(s.i%3===2?'출항 기록':search()?'다음 무전':'다음 사람','advance()','amber'))
}
function advance(){
 if(s.i%3===2){if(s.water)s.water--;else s.flags.dry=(s.flags.dry||0)+1;go('nightEnd')}
 else next()
}
function next(){s.checked={};s.entered=false;s.i++;s.found=s.asked=false;go(s.i%3===0?'brief':'desk')}
function nightEnd(){
 const d=night(),r=reports[d]
 const summary=r?flash(r[3],r[1],r[2]):s.history.slice(-3).map((h,k)=>h.mode?people[s.i-2+k][9]:people[s.i-2+k][1]+' 무전이 끊겼다.').join(' ')
 panel('scene'+[10,3,15,11,15,16,17,16,15,10,16,17][d],'출항 기록　/　'+(d+1)+'일 차',r?r[0]:cycles[d][0],'<p>'+summary+'</p>'+dispatchReport(d)+'<div class="memo">'+(search()?'출동 보류':'잔류')+'　'+names([s.i-2,s.i-1,s.i].filter(i=>!on(i)))+'<br>식수 '+s.water+'병 / 남은 '+(11-d)+'일　·　누적 구조 '+(s.history.length-remaining().length)+'명</div>',button(d===11?'마지막 자리':'다음 날',d===11?"go('finale')":"next()", 'amber')+button('기록','logbook()'))
}
function remaining(){return available().concat(s.history.map((_,i)=>i).filter(i=>i>=24&&!on(i)))}
function finale(){
 const list=remaining().filter(i=>i>=9||!on(8)||on(9))
 panel('night6','8월 29일　/　철수 명령','테포의 자리','<p>식당 간판까지 물이 찼다. 마지막 고무보트가 테포를 데리러 왔다. 한 명만 더 탈 수 있다.</p><div class="memo">구조 '+(36-remaining().length)+'명　·　자리를 양보하면 테포는 식당에 남는다.</div><select aria-label="마지막 좌석" id="last"><option value="-1">테포가 탄다</option>'+list.map(i=>'<option value="'+i+'">'+people[i][0]+'에게 양도</option>').join('')+'</select>',button('배를 보낸다','end()','amber')+button('기록','logbook()'))
}
function end(){s.gift=Number($('#last').value);go('ending')}
function ending(){
 const list=remaining().filter(i=>i!==s.gift),left=s.gift>=0
 panel(left?'scene15':'scene17','부산 해상구　/　12일의 기록',left?'불이 켜진 식당':list.length<=4?'다시 차린 밥상':'빈 의자들','<p>'+(left?people[s.gift][0]+'에게 조끼를 채워 줬다. 보트가 멀어지자 테포는 식당 불을 세 번 깜박였다. 건너편에서 불빛 하나가 답했다.':'테포는 새 부두에서 첫 국을 끓였다. 몇 그릇이냐는 말에, 오지 못한 사람들 몫까지 세었다.')+'</p><p>'+(s.flags.dry?'식수가 모자란 '+s.flags.dry+'일 동안은 국을 끓이지 못했다.':'열이틀 동안 따뜻한 국이 끊기지 않았다.')+'</p><div class="memo">구조 '+(36-list.length)+' / 36명　·　특별 감사 '+s.raids+'회<br>연락 두절　'+names(list)+'</div>',button('기록 읽기','logbook()')+button('다시 시작','start()','amber'))
}
title()
