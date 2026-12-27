'use strict'
const $=q=>document.querySelector(q),main=$('main'),dlg=$('dialog'),key='tepo2091-flood-1'
function playCue(name){try{sound(name)}catch{}}
function showDock(){try{pier()}catch{}}
let reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
const button=(label,fn,cls='')=>'<button class="'+cls+'" onclick="'+fn+'">'+label+'</button>'
const wait=ms=>new Promise(r=>setTimeout(r,reduced?0:ms))
let s=null,readOnly=false,selected=[],z=10,run=0
try{
 s=JSON.parse(localStorage.getItem(key))
 if(s&&!s.edition){
  if(s.i>=12){s.i+=9;s.ev=s.ev.map(i=>i>=12?i+9:i);s.history.splice(12,0,...Array(9).fill({legacy:true,mode:0,result:'기존판 미수록'}));if(s.gift>=12)s.gift+=9}
  s.edition=2
 }
}catch{}
function save(){try{localStorage.setItem(key,JSON.stringify(s))}catch{readOnly=true}}
$('#mute').onclick=()=>{setVolume(volume?0:18);playCue('inspect')}
function modal(msg,actions=''){dlg.innerHTML=msg+'<div class="actions">'+actions+button('닫기','dlg.close()')+'</div>';dlg.showModal();dlg.scrollTop=0}
function title(){
 run++
 document.body.className='home'
 main.innerHTML='<article><div class="eyebrow">부산 해상구　/　2091. 08. 17</div><h1>죽은 자의<br>배급표</h1><p>내가 사망 처리한 사람이<br>아홉 해 만에 줄을 섰다.</p><div class="actions">'+(s?button(s.page==='ending'?'결말 보기':(night()+1)+'일 차 계속','render()','amber'):'')+button(s?'새 이야기':'첫 번째 밀물','start()',s?'':'amber')+(reduced?button('행렬 움직임 켜기','reduced=false;title()'):'')+'<a href="../">이전 이야기</a></div><small>테포　·　기후 재난 픽션　·　8일간의 기록</small></article>'+scene();phase='preview';showDock()
}
function start(){
 if(s&&s.page!=='ending'&&!confirm('2091년의 기록을 처음부터 다시 쓸까요?'))return
 s={edition:2,i:0,beat:0,history:[],water:3,audit:0,ev:[],mistakes:0,route:'',flags:{},found:false,asked:false}
 go('intro')
}
const night=()=>Math.floor(s.i/3),who=()=>people[s.i],row=i=>s.history[i],on=i=>!!row(i)&&row(i).mode!==0
const seats=()=>2-s.history.slice(night()*3).filter(r=>r.mode).length
const flash=(i,a,b)=>on(i)?a:b
const names=list=>list.map(i=>people[i][0]).join(' · ')||'없음'
function go(page){s.page=page;save();render()}
function render(){
 if(dlg.open)dlg.close()
 run++;window.scrollTo(0,0)
 document.body.className=s.page
 ;({intro,brief,desk,receipt,nightEnd,finale,ending})[s.page]()
}
function panel(art,tag,title,copy,options){
 main.innerHTML='<article class="story"><div class="photo" style="background-image:url('+art+'.webp)"></div><section><div class="eyebrow">'+tag+'</div><h2>'+title+'</h2>'+copy+'<div class="actions">'+options+'</div>'+button('처음 화면','title()','quiet')+'</section></article>'
}
function intro(){
 const [tag,t,p,b]=prologue[s.beat]
 panel(['pier6','scene10','scene15','scene0'][s.beat],tag,t,'<p>'+p+'</p>',button(b,'s.beat++;playCue(\'page_turn\');go(s.beat===4?\'brief\':\'intro\')','amber'))
}
function brief(){
 const [t,date,line]=cycles[night()]
 panel('night6',date,t,'<p>'+line+'</p><div class="memo">오늘 대기자　'+names([s.i,s.i+1,s.i+2])+'<br>구조선 두 자리 · 미등록 승선은 하루 한 번<br>공동 식수 '+s.water+'병　/　감사 '+s.audit+'회</div><p>'+['사망자 번호와 손목띠를 맞대 보자. 서류 머리띠를 끌어 펼치고 두 줄을 고른 뒤 질문한다.','교대 시간과 발급 기관을 살핀다. 감사가 3회 쌓이면 미등록 승선이 차단된다.','높이와 단위를 확인한다. 밸브를 고칠 사람이 타면 물이 돌아온다.','무전 녹음과 신호를 받았던 시각을 찾는다. 오늘은 내 이름이 나온다.',directives[4],directives[5],directives[6],'승객 두 자리 외에 내 자리가 하나 있다. 구조선이 떠나기 전에 한 사람에게 넘길 수 있다.'][night()]+'</p>',button('잔교 열기','go(\'desk\')','amber'))
}
const color=['#ff892e','#88d4cc','#e04f41','#c1abc9','#81aacf','#edba67','#fcb757','#f6dc50','#c17869','#ed5932','#f6efdc','#77a7c5','#abb3c0','#d2b586','#ffd839']
function note(){
 if(s.i===14&&s.ev.includes(12))return '이경 씨가 내 상자를 세어 보라고 했죠? 서른여섯 번째 고리에는 이유가 있어요.'
 if(s.i===10)return !on(0)?'아버지가 방파제 쪽으로 걸어갔다는 사람을 만났어.':row(0).mode===1?'아버지가 돌아온 날 수도가 끊겼어. 열한 아이한테 내가 무슨 말을 해?':'아버지가 살아 있는데 아직도 사망자 물이 나와. 넌 두 번째로 거짓말을 한 거지?'
 if(s.i===9&&on(8))return '박 반장이 먼저 배에 올랐죠? 벌써 외벽에 불이 들어왔어요.'
 if(s.i===23&&on(20))return '빨간 목도리가 보인다. 할머니가 저기 있어. 그런데 엄마 목소리도 가지고 갈 수 있어?'
 if(s.i===22&&on(17))return '제독이 예비선 연료를 빼 갔어요. 열쇠만 남았어요.'
 if(s.i===22)return flash(11,'경민 씨가 예비선 열쇠를 남겼어요. 저도 태우면 한 번 더 갈 수 있어요.','경민 씨가 열쇠를 가져오지 못했어요. 다른 방법을 찾아야 합니다.')
 if(s.i===23&&s.water<=0)return '물이 없어서 배를 종이로 접었어. 이번엔 바다가 우릴 데리러 온대.'
 return who()[2]
}
function header(){
 return '<header><b><img src="../pixel/tepo.png" alt="테포">제4수문　'+(night()+1)+'/8일</b><span>구조선 '+seats()+'석</span><span>식수 '+s.water+'</span><span>감사 '+s.audit+'/3</span>'+button('기록','logbook()')+button('메뉴','title()')+'</header>'
}
let phase='',since=0
const actorArt=i=>i<12?'scene'+i:i<21?'case'+i:'scene'+(i-9)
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
  const at=s?.i??0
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
  if(phase==='enter'||phase==='investigate'||phase==='leave'){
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
 selected=[];phase='idle';z=10
 main.innerHTML=header()+scene()+'<aside id="booth"><section class="visitor"></section><div class="voice"></div><div id="radio"></div></aside><section class="counter"><div id="rack"></div><div id="table"></div><footer><div id="tip" aria-live="polite"></div><div class="controls"></div></footer></section>'
 const portrait=new Image();portrait.src=actorArt(s.i)+'.webp'
 $('#radio').innerHTML='<b>오늘의 지침　/　0'+(night()+1)+'</b>'+directives[night()]
 $('.voice').innerHTML='<b>대기 번호 '+String(s.i+1).padStart(2,'0')+'</b>'+who()[0]+' · '+who()[1]
 $('#rack').textContent='제4수문　/　승선 심사'
 $('#table').innerHTML='<div class="idle"><strong>호출 대기</strong><p>오늘 '+(s.i%3+1)+'번째 심사　·　남은 좌석 '+seats()+'</p>'+button('다음 사람 호출　▶','callNext()','amber')+'</div>'
 tip('호출하면 대기열 맨 앞 사람이 수문으로 이동합니다.')
 showDock()
 if(s.entered)admit()
}
function callNext(){
 if(phase!=='idle')return
 const serial=run
 phase='enter';since=performance.now()
 $('.idle').innerHTML='<strong>입장 중</strong><p>'+who()[0]+' 님, 노란 선 안으로 들어오세요.</p>'+button('바로 심사','admit()')
 tip('대기열 이동 중')
 playCue('inspect')
 setTimeout(()=>{if(serial===run&&phase==='enter')admit()},reduced?120:1390)
}
function admit(){
 if(phase!=='enter'&&phase!=='idle')return
 phase='investigate';s.entered=true;save()
 $('.visitor').className='visitor occupied'+(s.i>=12&&s.i<21?' square':'')
 $('.visitor').style.backgroundImage='url('+actorArt(s.i)+'.webp)'
 speak(s.found?who()[6]:s.asked?who()[5]:note())
 $('.controls').innerHTML=button('진술','talk()')+button('대조','correlate()','compare')+button('잔류','decide(0)','red')+button('미등록','decide(2)')+button('승선','decide(1)','amber')
 $('#table').innerHTML=''
 papers();playCue('page_turn')
}
function speak(line){$('.voice').innerHTML='<b>'+who()[0]+'　/　'+who()[1]+'</b>'+line}
function tip(line){$('#tip').textContent=line}
function talk(){s.asked=true;save();speak(who()[5]);tip('관련된 두 줄을 선택하고 대조하세요. 같은 기록 안의 두 줄도 가능합니다.')}
function papers(){
 const sources=['승선 신청','현장 검사','시민 원장','당직 무전']
 const rack=$('#rack'),board=$('#table')
 board.innerHTML='';rack.innerHTML='<span>자료함</span>'
 sources.forEach((title,i)=>{
 const card=document.createElement('article')
 card.className='slip type'+i
 card.innerHTML='<div class="grip"><span>⠿　'+title+'</span><small>0'+(i+1)+'</small></div>'
 for(let n=i*2;n<i*2+2;n++){
 const [label,value]=who()[3][n].split('|')
 const line=document.createElement('button')
 line.innerHTML='<small>'+label+'</small>'+value
 line.dataset.n=n
 line.onclick=()=>pick(line)
 card.append(line)
 }
 const meta=document.createElement('div');meta.className='meta'
 meta.innerHTML=['<span class="barcode"></span> B-04 / '+String(s.i+1).padStart(3,'0'),'<span class="pulse">▂▃▂▅▇▃▂▃▆▃</span>　생체 판독','보관본　/　2091.08.'+(17+night()),'◉　수신　·　CH 04'][i]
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
 layout();tip(s.found?'증언 보관 완료 · 승선 여부를 결정하세요':'상단을 끌어 펼치고, 연결할 두 줄을 짚으세요.')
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
function pick(line){
 raise(line.parentNode)
 if(selected.includes(line))selected.splice(selected.indexOf(line),1)
 else{if(selected.length===2)selected.shift();selected.push(line)}
 document.querySelectorAll('.slip button').forEach(b=>b.classList.toggle('lit',selected.includes(b)))
 playCue('inspect')
 tip(selected.length?selected.map(x=>x.innerText.replaceAll('\n',' ')).join(' ↔ '):'대조할 두 줄을 고르세요.')
 $('.compare').classList.toggle('ready',selected.length===2)
}
function correlate(){
 if(selected.length!==2){tip('대조할 문서의 내용 두 줄을 먼저 선택하세요.');return}
 const pair=selected.map(x=>x.dataset.n).sort().join('')
 const p=who()
 if(pair!==p[4]){
  missed()
  tip('연결되지 않습니다. '+warning())
  speak(s.asked?p[5]:'그 얘기가 아니에요. 한 번만 더 물어봐 주세요.')
  return
 }
 confirmLink()
}
const followups={
 12:['결재서가 진짜라면 사망자는 언제 정해졌나?',['수문 폐쇄 다음 날','폐쇄 하루 전','폐쇄 당일'],1,'결재일과 사망일의 순서를 비교한다.'],
 13:['허가량을 뺀 초과분은?',['2 kg','4 kg','6.5 kg'],0,'함 무게와 허가된 얼음 무게를 차례로 뺀다.'],
 15:['87,900 kHz를 MHz로 바꾸면?',['879','8.79','87.9'],2,'1 MHz는 1,000 kHz이다.'],
 16:['녹음 시작 8분 뒤 울린 경보의 실제 시각은?',['18:13','18:08','18:05'],0,'시작 시각에 8분을 더한다.'],
 18:['면허 한도 안에서 어느 항로를 택할 수 있나?',['외해','내항','둘 다'],1,'파고 3 m 이하만 허용된다.'],
 20:['위탁을 신청한 사람이 사망했다는 날짜와 모순되는 기록은?',['목도리의 색','아동의 이름','제036호가 직접 인계'],2,'위탁일은 공식 사망일 다음 날이다.'],
 0:['001이라는 숫자만으로는 부족하다. 손목띠의 주인을 입증할 기록은?',['맥박 61회','가람 001 = 강동백','조난 시각 03:10'],1,'번호는 다시 쓸 수 있지만 원각인 대조표는 남는다.'],
 2:['저울의 봉인값으로 계산한 통 속 물의 무게는?',['420 g','1,420 g','1,000 g'],2,'전체 무게에서 빈 통의 무게를 빼야 한다.'],
 3:['당직 연장 공문을 적용하면 복순이 일할 수 있는 마지막 시각은?',['18일 06시','17일 24시','18일 07시'],0,'자정부터 여섯 시간은 연장 근무다.'],
 6:['설비 대장에 적힌 연결부에 이 밸브를 쓸 수 있을까?',['10배 크다','지름이 일치한다','10배 작다'],1,'센티미터 한 칸은 밀리미터 열 칸이다.'],
 8:['가림막을 터뜨리면 물은 어디로 움직일까?',['내항에서 바다로','그대로 멈춘다','외해에서 도시로'],2,'내항이 외해보다 5미터 낮다.'],
 11:['두 번째 시동 직후 버스에 탄 사람을 특정할 자료는?',['추가 운행 지시','첫 운행의 환자 수','남은 연료량'],0,'승객이 누구인지는 배차 명령에 남아 있다.'],
 22:['탱크를 채우지 않고 구조 02호가 잔교를 한 번 왕복하면?',['8 L 남음','8 L 부족','연료 소진'],0,'출항 장부 대신 실제 탱크를 확인한다.'],
 23:['테포의 진술에서 빠진 1분. 어떤 순서였나?',['문을 닫고 신호를 들었다','신호를 듣고 문을 닫았다','신호가 없었다'],1,'수신은 09분, 조작은 10분이었다.']
}
function confirmLink(){
 const f=followups[s.i]
 if(!f||s.found){record();return}
 const extra={12:3,13:4,15:6,16:2,18:5,20:6,0:7,2:6,3:4,6:7,8:0,11:6,22:7,23:3}
 const evidence=who()[3][extra[s.i]].split('|')
 const diagram=s.i===8?'<div class="level"><span>외해 41 m</span><i></i><span>내항 36 m</span></div>':''
 modal('<div class="eyebrow">교차 검증　/　'+who()[0]+'</div><p>'+f[0]+'</p>'+diagram+'<div class="memo">'+selected.map(el=>el.innerText.replaceAll('\n',' · ')).join('<br>')+'<br>'+evidence.join(' · ')+'</div><div class="actions">'+f[1].map((label,i)=>button(label,'checkLink('+i+')')).join('')+'</div><p id="signal"></p>')
}
function checkLink(n){
 const f=followups[s.i]
 if(n===f[2]){dlg.close();record();return}
 missed();$('#signal').textContent=f[3]+'　'+warning()
}
function warning(){return '잘못 짚은 기록 '+s.mistakes%3+'/3 · 세 번마다 감사 1회'}
function missed(){s.mistakes++;if(s.mistakes%3===0){s.audit++;$('header').outerHTML=header()}save()}
function record(){
 const p=who()
 s.found=true;save();playCue('page_turn');speak(p[6])
 tip('기록 보관　/　'+p[8]+' 증언 · '+p[7])
}

function logbook(){
 modal('<h2>테포의 근무 기록</h2><p>네 자료의 제목을 끌어 옮기세요. 관련된 두 줄을 고른 뒤 대조하면 그 사람의 증언이 보관됩니다. 같은 자료 안에서도 대조할 수 있습니다.</p><p>공식 승선에 증언이 없으면 감사 1회. 미등록은 하루 한 번, 감사 1회와 식수 1병이 필요합니다. 잘못된 대조 세 번마다 감사가 한 번 더 쌓입니다. 감사 3회부터 우회가 막힙니다. 잔류자는 밀물에 고립됩니다.</p><p>송신하려면 시간·배급·명령·책임 네 종류의 증언이 필요합니다. 마지막 날 내 자리를 넘길 수도 있습니다.</p><h3>보관한 증언</h3>'+s.ev.concat(s.found&&!s.ev.includes(s.i)?[s.i]:[]).map(i=>'<p>'+people[i][8]+'　'+people[i][0]+' · '+people[i][7]+'</p>').join('')+'<h3>승선 기록</h3>'+s.history.map((r,i)=>'<p>'+people[i][0]+'　'+(r.legacy?'기존판':modeNames[r.mode])+' · '+r.result+'</p>').join(''))
}
const modeNames=['잔류','승선','미등록 승선']
function impact(mode){
 const i=s.i,yes=mode>0
 let water=mode===2?-1:0,audit=mode===2||mode===1&&!s.found?1:0
 let result=yes?'구조선 좌석을 한 자리 사용한다.':'잔교에 남는다. 이 배로는 돌아올 수 없다.'
 if(i===0&&yes){if(mode===1){water-=2;result='동백의 사망 등록이 취소된다. 미자네 급수관이 잠긴다.'}else result='공식 기록에는 사망자로 남는다. 미자네 물은 계속 나온다.'}
 if(i===1&&yes){water+=2;result='정수막을 병동에 달아 두 병을 더 받는다.'}
 if(i===2&&yes){water--;result='배에 오르기 전 동생에게 물 한 병을 넘긴다.'}
 if(i===3&&yes)result='야간 병동에 간병인이 돌아간다.'
 if(i===4&&mode===1){audit++;result='준이 승선 기록을 감사실로 보낸다.'}
 if(i===5&&yes)result='은경이 송신용 예비 전지를 남긴다.'
 if(i===6&&yes){water+=3;result='역류 밸브 수리로 공동 급수가 일부 복구된다.'}
 if(i===7&&yes)result='외벽 우편망이 살아남는다. 두 번째 송신 경로가 열린다.'
 if(i===8&&yes)result='해체반이 수문을 폭파한다. 저지대 잔류자는 예비선으로도 구할 수 없다.'
 if(i===9&&yes)result='도윤이 저지대 잔류자들을 옥상으로 유도한다. 폭파 뒤에도 구조할 수 있다.'
 if(i===10&&yes){water--;result='공동 식수 한 병을 취사장에 넘긴다.'}
 if(i===11&&yes)result='예비선 시동 열쇠 확보. 마지막 날 정비사가 필요하다.'
 if(i===21&&mode===1)result='해솔이 송신소 전원을 차단한다. 우회 송신 수단이 필요하다.'
 if(i===22&&yes)result=on(11)?'예비선이 잔류자들을 데리러 간다.':'열쇠가 없어 예비선은 출항하지 못한다.'
 if(i===23&&yes)result='소라가 어머니의 마지막 목소리를 실어 간다.'
 return extraImpact(i,mode,{mode,water,audit,result})
}
function decide(mode){
 if(mode&&!seats()){tip('이번 배는 만석입니다. 잔류를 기록하세요.');return}
 if(mode===2&&(s.history.slice(night()*3).some(r=>r.mode===2)||s.audit>=3||s.water<1)){tip('미등록은 하루 한 번 · 식수 1병 필요 · 감사 3회부터 봉쇄');return}
 const h=impact(mode)
 modal('<div class="eyebrow">'+who()[0]+' · 최종 확인</div><h2>'+modeNames[mode]+'</h2><p>'+h.result+'</p><div class="memo">남을 좌석　'+(seats()-Number(!!mode))+'석　/　남을 식수 '+Math.max(0,s.water+h.water)+'병<br>감사 '+(h.audit>=0?'+':'')+h.audit+'　·　'+(s.found?'증언 확보':'증언 미확보')+'</div><p>'+(s.found?who()[7]:'지금 확정하면 이 사람의 증언을 남길 수 없다.')+'</p>',button('확정 도장','stamp('+mode+')',mode?'amber':'red'))
}
const directives=[
 '사망자도 생존 확인 시 승선 가능. 원장 복구 시 유족 급수 중단.',
 '병동 수송 우선. 간병인이 잔류하면 야간 급수 1병 추가 소모.',
 '폭파 장비 반입 금지. 해체반 공식 승선 시 감사 +1.',
 '외벽 구조사에게 저지대 대피를 맡길 수 있다. 예비선 열쇠도 확보하라.',
 '소각 명령 발효. 말소 심사관의 진술 확보 시 위조 감사 1건 취소.',
 '불법 방송인 공식 승선 시 감사 +1. 제독은 예비선 연료를 요구한다.',
 '파고 3m 이하 내항만 운항. 선장이 타면 잔류자 두 명을 우선 구조한다.',
 '송신소 폐쇄 전 마지막 배. 증언 네 종류와 송신 경로가 필요하다.'
]
function extraImpact(i,mode,h){
 const yes=mode>0
 if(i===3&&!yes){h.water--;h.result='병동의 야간 급수 인력이 없다. 비축수 한 병을 보낸다.'}
 if(i===8&&mode===1)h.audit++
 if(i===12&&s.found){h.audit--;h.result+=' 위조 감사 처분을 한 건 취소한다.'}
 if(i===13&&yes){h.water+=2;h.result='녹은 얼음을 정수해 두 병을 보탠다.'}
 if(i===14&&yes)h.result='지안이 소라의 인식표를 보관한다.'
 if(i===15&&yes){if(mode===1)h.audit++;h.result='외벽 중계기 확보. 송신소 폐쇄 시에도 방송이 가능하다.'}
 if(i===16&&yes){h.water++;h.result='병동에 남았던 식염수 대신 비상 음용수 한 병을 받는다.'}
 if(i===17&&yes){h.audit-=2;h.result='제독이 감사 두 건을 지우고 예비선 연료를 징발한다.'}
 if(i===18&&yes)h.result='내항 연락선으로 대기자 두 명을 먼저 구한다.'
 if(i===19&&yes)h.result='건우가 송신소 비상 전선을 복구한다.'
 if(i===20&&yes)h.result='옥분이 소라를 위해 갑판에 빨간 목도리를 건다.'
 if(i===22&&yes&&on(17))h.result='제독이 연료를 가져가 예비선을 띄울 수 없다.'
 h.audit=Math.max(-s.audit,h.audit)
 return h
}
function standby(){
 const h=row(s.i)
 if(!h)return
 phase='done'
 const last=s.i%3===2
 $('#table').innerHTML='<div class="idle"><strong>'+modeNames[h.mode]+'　/　'+who()[0]+'</strong><p>'+h.result+'</p>'+button(last?'출항 기록':'다음 사람 호출　▶','continueShift()','amber')+'</div>'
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
 s.history.push(h);s.water=Math.max(0,s.water+h.water);s.audit+=h.audit;s.page='receipt';save()
 dlg.close()
 phase='leave';since=performance.now()
 $('header').outerHTML=header()
 speak(who()[mode?9:10]);tip(modeNames[mode]+'　·　'+h.result)
 $('.controls').innerHTML=''
 $('#rack').textContent=mode?'승선로 개방　→':'←　잔류 구역으로 이동'
 $('#table').insertAdjacentHTML('beforeend','<div class="ink '+(mode?'go':'')+'">'+modeNames[mode]+'</div>')
 $('#table').inert=true
 playCue('bag_collect')
 await wait(1750)
 if(serial!==run)return
 $('#table').inert=false
 $('.visitor').style.backgroundImage='';$('.visitor').className='visitor'
 standby()
}
function receipt(){
 const h=row(s.i)
 panel(actorArt(s.i),modeNames[h.mode]+'　/　'+who()[0],who()[1],'<p>'+who()[h.mode?9:10]+'</p><div class="memo">'+h.result+'</div><p>식수 '+s.water+'병　·　감사 '+s.audit+'회　·　남은 자리 '+seats()+'석</p>',button(s.i%3===2?'출항 기록':'다음 사람','advance()','amber'))
}
function advance(){
 if(s.i%3===2){s.water=Math.max(0,s.water-1);if(!s.water)s.flags.dry=(s.flags.dry||0)+1;go('nightEnd')}
 else next()
}
function next(){s.entered=false;s.i++;s.found=s.asked=false;go(s.i%3===0?'brief':'desk')}
function nightEnd(){
 const d=night(),[title,line]=aftermath[d]
 const report=[
 on(0)?row(0).mode===1?'미자네 수도에서 공기가 새는 소리가 난다.':'유령 선객 한 명. 미자의 그릇에는 물이 고였다.':'사망자 명단은 달라지지 않았다. 그게 내 두 번째 확인이었다.',
 flash(3,'복순이 환자들의 손등에 찬 수건을 댔다.','아무도 야간 병동에 오지 않았다.')+flash(5,' 은경이 송신소에 전지를 숨겼다.',' 사진으로 남은 건 없다.'),
 flash(8,'폭파가 시작됐다. 도윤을 찾지 않으면 아래 잔교 사람들은 고립된다.','폭파 지시는 실행되지 않았다.')+flash(6,' 펌프에 물이 찬다.',' 펌프의 모터가 타 버렸다.'),
 flash(11,'열쇠가 있다. 마지막 날 정비사에게 자리를 남겨야 한다.','운전사가 열쇠를 갖고 남았다. 예비선은 쓸 수 없다.'),
 flash(14,'소라의 어머니가 남긴 빈 고리가 갑판에 보관됐다.','검안사의 빈 고리는 유리창 틈에 남아 있다.'),
 flash(17,'예비선의 연료가 사라졌다. 내항 선장을 찾아야 한다.','경비정이 물러났다. 예비선의 봉인이 남아 있다.'),
 flash(18,'연화가 예전 대기자 두 명을 데리러 갔다.','우회 항로를 아는 사람이 배에 없다.')+flash(20,' 소라를 부르는 목소리가 들린다.',' 빨간 목도리만 남았다.'),
 on(22)&&on(11)&&!on(17)?'예비선의 경적이 돌아왔다.':'예비선의 시동은 끝내 걸리지 않았다.'
 ][d]
 panel('scene'+[10,3,15,11,15,16,17,16][d],'출항　/　'+(d+1)+'일 차',title,'<p>'+line+'</p><p>'+report+'</p><div class="memo">잔류　'+names([s.i-2,s.i-1,s.i].filter(i=>!on(i)))+'<br>공동 취사 후 식수 '+s.water+'병　·　증언 '+s.ev.length+'건</div>',button(d===7?'면책서를 읽는다':'다음 밀물',d===7?'go(\'finale\')':'next()','amber')+button('기록','logbook()'))
}
function remaining(){
 let list=s.history.map((h,i)=>i).filter(i=>!on(i)&&!row(i).legacy)
 if(on(18)){
  const boat=list.filter(i=>i<18&&(i>=9||!on(8)||on(9))).slice(0,2)
  list=list.filter(i=>!boat.includes(i))
 }
 if(on(11)&&on(22)&&!on(17)){
 const rescued=list.filter(i=>i>=9||!on(8)||on(9)).slice(0,5)
 list=list.filter(i=>!rescued.includes(i))
 }
 return list
}
function finale(){
 const missing=['시간','배급','명령','책임'].filter(t=>!s.ev.some(i=>people[i][8]===t))
 const blocked=row(21).mode===1&&!on(5)&&!on(7)&&!on(15)&&!on(19)
 const list=remaining()
 panel('scene16','송신소　/　통제 종료 04:00','내 자리 한 칸','<p>“네가 한 일을 통신 두절로 처리하면 배를 탈 수 있다.” 서명하면 내 이름은 빠지고, 서른여섯 사람은 사망자로 남는다.</p><div class="memo">'+(missing.length?'빠진 증언　'+missing.join(' · '):'네 종류의 증언 확보')+'<br>'+(blocked?'해솔이 전원을 끊었다. 전지도 우편망도 없다.':'송신 가능 · 내 목소리도 함께 나간다.')+'</div><p>남은 사람에게 내 자리를 넘길 수 있다. 이름을 고르면 나는 이곳에 남는다.</p><select aria-label="마지막 좌석" id="last"><option value="-1">테포가 탄다</option>'+list.map(i=>'<option value="'+i+'">'+people[i][0]+'에게 양도</option>').join('')+'</select>',button('면책서 서명','end(0)')+button('내 책임만 녹음','end(1)')+(!blocked&&!missing.length?button('원본 전체 송신','end(2)','amber'):'')+button('기록','logbook()'))
}
function end(n){s.gift=Number($('#last').value);s.route=n;go('ending')}
function ending(){
 const list=remaining().filter(i=>i!==s.gift)
 const title=['살아남은 거짓말','세 번의 노크','서른일곱 번째 이름'][s.route]
 const text=[
 '면책서에 도장을 찍었다. 다음 배급일, 물통마다 내 서명이 박혀 있었다. 새 심사원이 물었다. “다음엔 몇 사람을 죽었다고 쓰면 됩니까?”',
 '나는 수문을 닫았다고 녹음했다. 본부는 내 목소리만 잘라 하루 종일 틀었다. 이제 사람들은 내 이름을 안다. 수문을 닫으라고 한 사람은 모른다.',
 '소라 어머니의 마지막 말과 내 거짓 진술이 동시에 흘러나갔다. 해상구 사람들은 서른여섯 이름을 되읽었다. 맨 끝에 내 이름도 넣었다. 이번에는 증인도, 사망자도 아닌 피고인으로.'
 ][s.route]
 panel(s.gift<0?'scene17':'scene15','마지막 송신　/　2091. 08. 25',title,'<p>'+text+'</p><p>'+(s.gift<0?'나는 구조선에 올랐다. 창구에 두고 온 뚝배기가 파도에 떠내려갔다.':people[s.gift][0]+'에게 구명조끼를 건넸다. 물이 차오르는 창구에서 나는 국자로 세 번 대답했다.')+'</p><p>'+(s.flags.dry?'취사장이 '+s.flags.dry+'번 물 없이 밤을 보냈다.':'아이들은 여드레 내내 따뜻한 국을 먹었다.')+'</p><div class="memo">구조된 방문객 '+(s.history.filter(r=>!r.legacy).length-list.length)+' / '+s.history.filter(r=>!r.legacy).length+'　·　증언 '+s.ev.length+'건<br>생사 미확인　'+names(list)+'</div>',button('기록 읽기','logbook()')+button('다른 선택','start()','amber'))
}
title()
