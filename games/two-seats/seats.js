'use strict'
const root=document.querySelector('main'),pop=document.querySelector('dialog'),key='tepo.two.v1',money=x=>x.toLocaleString('ko-KR')+'원',by=id=>document.getElementById(id)
const btn=(label,code,cls='')=>'<button class="'+cls+'" onclick="'+code+'">'+label+'</button>'
const person=(n,minor=false)=>'<div class="face '+(minor?'local':'')+'" style="--x:'+((n%(minor?10:4))*100/(minor?9:3))+'%;--y:'+((minor?[0,130,260,391,522,652,783,908,1024,1139][Math.floor(n/10)]/1140:Math.floor(n/4)/3)*100)+'%"></div>'
const mascot='<img class="tepo" src="tepo.webp" alt="테포">'
const card=(bg,inner)=>'<div class="stage '+bg+'">'+inner+'</div>'
const box=(name,text,buttons,portrait='')=>'<section class="line">'+portrait+'<div><b>'+name+'</b><p>'+text+'</p><nav>'+buttons+'</nav></div></section>'
let g,ac,epoch=0,picks=[],quiet=false
try{g=JSON.parse(localStorage.getItem(key));quiet=localStorage.getItem(key+'audio')==='off'}catch{}
function save(){try{localStorage.setItem(key,JSON.stringify(g))}catch{by('status').textContent='저장 불가'}}
// Short synthesized contact sounds. One voice per interaction; no audio files.
const clips=new Map(),playing=new Set()
function sample(name,rate){
 const length={reject:.35,accept:.34,seal:.28,check:.14,error:.18,off:.28,sea:.43,bell:.48,buy:.24,back:.13,page:.19,pick:.09}[name]||.09
 const out=ac.createBuffer(1,Math.ceil(rate*length),rate),data=out.getChannelData(0)
 let low=0,mid=0
 for(let i=0;i<data.length;i++){
  const t=i/rate,n=Math.random()*2-1
  low+=.065*(n-low);mid+=.32*(n-mid)
  const hit=(start,decay,hz=0,fall=0)=>{
   const x=t-start
   if(x<0)return 0
   return Math.min(x*1800,1)*Math.exp(-x/decay)*(hz?Math.sin(6.28318*(hz*x+fall*(1-Math.exp(-x*85))/85)):1)
  }
  let y
  switch(name){
   case 'reject':case 'accept':case 'seal':{
    const hard=name==='reject',base=hard?83:121
    y=.16*hit(0,.046,base,104)+.44*mid*hit(0,.011)+.08*hit(.004,.025,base*2.6)+.28*low*hit(.008,.055)
    y+=hard?.08*hit(.081,.026,113,40)+.12*mid*hit(.081,.014):.033*hit(.069,.074,760)+.10*mid*hit(.052,.016)
    break
   }
   case 'bell':y=.034*hit(0,.118,736)+.013*hit(0,.08,1510)+.06*mid*hit(0,.008);break
   case 'buy':y=.046*hit(0,.041,843)+.03*hit(.054,.047,1190)+.12*mid*hit(0,.015);break
   case 'check':y=.055*hit(0,.028,636,130)+.06*mid*hit(0,.014);break
   case 'error':y=.062*hit(0,.036,174,88)+.045*hit(.056,.03,150);break
   case 'off':y=.09*hit(0,.042,88,180)+.23*mid*hit(0,.015);break
   case 'page':case 'sea':y=.24*low*Math.sin(Math.PI*t/length)**2+.06*(mid-low)*hit(.014,.065);break
   case 'back':y=.055*hit(0,.027,231,116)+.09*mid*hit(0,.021);break
   case 'pick':y=.043*hit(0,.021,510)+.07*mid*hit(0,.007);break
   default:y=.065*hit(0,.016,309,93)+.18*mid*hit(0,.009)+.024*hit(.021,.01,215)
  }
  data[i]=y*Math.min(1,(data.length-i)/160)
 }
 return out
}
function sound(name,delay=0){
 if(quiet||!window.AudioContext)return
 try{
  ac??=new AudioContext()
  if(ac.state==='suspended')ac.resume().catch(()=>{})
  if(!clips.has(name))clips.set(name,sample(name,ac.sampleRate))
  const voice=ac.createBufferSource()
  voice.buffer=clips.get(name);voice.connect(ac.destination)
  voice.onended=()=>{playing.delete(voice);voice.disconnect()}
  playing.add(voice);voice.start(ac.currentTime+delay)
 }catch{}
}
function volume(){
 quiet=!quiet
 by('vol').textContent=quiet?'소리 끔':'소리 켬'
 try{localStorage.setItem(key+'audio',quiet?'off':'on')}catch{}
 if(quiet){for(const v of playing)v.stop()}else sound('check')
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(!b||b.disabled||b.id==='vol'||b.closest('.mat')||b.onclick&&b.getAttribute('onclick')==='strike()')return
 const code=b.getAttribute('onclick')||''
 if(/^(commit|selectFact|beat|connect|shop|eventAtHome)\(/.test(code))return
 sound(b.classList.contains('back')||b.id==='home'?'back':/^(journal|ask|judge)\(/.test(code)?'page':'tap')
},true)
function modal(html){pop.className=html.includes('수첩')?'ledger':'phoneCall';pop.innerHTML=html+btn('돌아가기','pop.close()','back');if(!pop.open)pop.showModal();pop.scrollTop=0}
function show(html){root.innerHTML=html}
function go(view){g.view=view;save();draw()}
function draw(){
 epoch++;picks=[];pop.close();window.scrollTo(0,0)
 by('vol').textContent=quiet?'소리 끔':'소리 켬'
 by('home').hidden=!g
 ;({prologue,roll,office,supper,last,ending,after}[g?.view]||cover)()
}
function cover(){
 epoch++;pop.close();by('home').hidden=true
 show(card('kitchen cover','<article><small>부산항　/　2091년 9월</small><h1>두 자리</h1><p>식당을 닫고 열닷새를 일하면<br>소라와 함께 떠날 수 있다고 했다.</p><nav>'+(g?btn(g.view==='ending'?'결말 보기':'이어서 · '+g.day+'일 차','draw()','gold'):'')+btn(g?'처음부터':'식당 문 열기','begin()',g?'':'gold')+'</nav><div class="tag">'+mascot+' 테포의 마지막 식당</div></article>'))
}
function begin(){
 if(g&&g.view!=='ending'&&!confirm('이야기를 처음부터 시작하면 이전 근무 기록을 덮어씁니다.'))return
 g={day:1,k:0,beat:0,money:8000,food:3,power:3,med:1,hp:5,state:6,town:3,audit:0,book:[],flags:{},grade:0,seed:Math.floor(Math.random()*1000)}
 go('prologue')
}
function beat(){if(g.beat===4){pressDialog(1,'지원','테포','임시 심사관 · 근무 기간 15일',()=>{g.beat++;go('prologue')});return}sound(['tap','bell','off','page','seal','sea','tap'][g.beat]);g.beat++;go(g.beat>6?'roll':'prologue')}
function prologue(){
 const s=g.beat
 const frames=[
 ['kitchen','새벽 04:50　·　영도','손님이 오기도 전에 숟가락을 두 개 꺼냈다. 하나는 손잡이에 별이 긁혀 있다.','국 한 그릇 담기',mascot],
 ['kitchen','소라','테포야, 오늘도 외상 돼? 내일은 진짜로 갚을게. 조개를 주워서라도.','별이 그려진 숟가락 건네기',person(0)],
 ['kitchen dark','소라','잠깐, 불이 꺼졌어. 저 밖에 봐. 오늘은 배가 한 척도 안 들어왔어.','비상 라디오 켜기',person(0)],
 ['kitchen red','재난방송　·　제31호','해수면 상승으로 부산 방조구역을 포기합니다. 9월 15일 자정 펌프 정지. 대피 가능 인원은 주민의 30퍼센트입니다.','문틈에 끼인 통지서 확인',''],
 ['kitchen','테포','소라가 내 손을 잡았다. “두 명이면 우리 둘 맞지?” 나는 대답 대신 인주 뚜껑을 열었다.','지원 도장 찍기',mascot],
 ['bus','통근차 07호','가게 열쇠는 소라에게 맡겼다. 돌아올 때까지 아무한테도 문을 열지 말라고 했다. 잠시 뒤 문자가 왔다. “배고픈 사람도?”','북항에서 내리기',''],
 ['queue','임시 심사관 교육','창구 밖으로 식당 단골들이 줄을 섰다. 관리관이 내 목에 사원증을 걸었다. “자네 식당 손님이라도 규정은 같아.”','첫 근무 시작',person(11)]
 ][s]
 const [bg,n,t,b,face]=frames
 const hotspot=s===0||s===2?btn(s===0?'국 담기':'전원', 'beat()',s===0?'hot soup':'hot radio'):''
 const letter=s===4?'<div class="contract"><small>부산 해상 이주국　/　긴급</small><h2>임시 심사관 모집</h2>근무 기간　9월 1일 ~ 15일<hr>기본 수당　하루 4,000원<br>적정 심사 건당 1,000원<br><strong>근무 완료 시 승선 2인 보장*</strong><br><small>* 동반 기준은 인사과 별첨에 따름</small></div>':''
 show(card(bg,(s<2?'<div class="steam"><i></i><i></i><i></i></div>':s===3?'<div class="onair">●　비상 방송　▂▅▇▃▆</div>':'')+'<div class="weather"></div>'+hotspot+letter+box(n,t,btn(b,'beat()','gold'),face)))
}
const allowed=(id,day=16)=>g.book.some(r=>r.id===id&&r.yes&&r.day<=day)
const known=id=>g.book.find(r=>r.id===id)
const date=d=>d===0?'08.31':'09.'+String(d).padStart(2,'0')
const mark=v=>v?'승인':'반려'
function resident(){
 const d=g.day,k=g.k,serial=(d-1)*7+k,special=scenes.find(a=>a[0]===d&&a[1]===k)
 const id=special?.[2]||0
 const citizen=serial-scenes.filter(a=>a[0]<d||a[0]===d&&a[1]<k).length
 const code=(serial*73+g.seed)%999
 const pool=startDays.flatMap((v,i)=>v<=d?[i]:[])
 const bad=special?special[3]:((serial*5+g.seed)%11<6?-1:pool[((serial*43+Math.floor(serial/4)*7+d+g.seed)%101)%pool.length])
 const family=120+code,no='B-'+(1000+code),single=bad!==3&&code%2===0
 const data=[
 [no,bad===0?'B-'+(1001+code):no],
 [date(bad===1?d-1:d+code%5),date(d)],
 [bad===2?'남항':code%2?'시청':'북항','북항 / 시청'],
 [single?'단독':family+'번',single?'없음':(family+(bad===3?1:0))+'번'],
 [bad===4?'격리':'음성','음성'],
 ['T'+family,'T'+(bad===5?family:family+2)],
 [bad===6?'8 kg':(code%5+1)+' kg','5 kg 이하'],
 [bad===7?'일반':'우선','우선만 허용']]
 const surname='김이최정한문도박윤오신유장서배'[citizen%15],given=['하람','도경','수안','해준','선우','가온','지수','민재','이안','시온','태연','수현','재영','정민','유진'][Math.floor(citizen/15)+citizen%10]
 let saying=special?.[4]||voices[citizen]
 const prior=id&&known(id)
 if(prior){
  const back={
   2:['약은 받으셨어요?','그때 돌아간 덕분에 약을 조금 구했어요.'],
   3:['지난번 뱃길 값은 받았소?','문 앞에서 막히면 옆문을 찾아야지.'],
   4:['교대는 못 했어.','그날 부두를 지키던 동료들도 다 떠났어.'],
   7:['건너편에 가서 직접 확인했어요.','문 밖에서 무전을 가로챘어요.'],
   9:['변압기는 살렸어.','변압기는 늦었어.'],
   8:['건너간 사람들한테서 받아 왔다.','그날 가게에 들렀더니 소라가 이걸 주더라.'],
   12:['제가 접수처를 열었어요.','이쪽에 임시 창구라도 차렸어요.'],
   13:['답장을 가져왔어요.','지난번에도 날 못 찾았잖아요.'],
   11:['오늘은 제대로 준비했지.','내 얼굴은 기억하겠지?'],
   10:['같이 간 동료가 신호를 보냈어요.','우리가 남아서 밧줄을 걸었어요.'],
   14:['내가 타고 간 비행기가 돌아왔소.','정비소에서 기체를 한 대 찾았어요.'],
   6:['반대편에서 돌아왔어요.','기다리면서 이름을 다 외웠어요.'],
   15:['물길을 살피고 왔어.','밤새 바다를 봤어.']
  }
  if(back[id])saying=back[id][prior.yes?0:1]+' '+saying
 }
 if(id===1&&d===5)saying=(prior.yes?'그날 네가 도장 찍어 줘서 해송호를 찾았어. ':'그날 반려돼서 창고에서 잤다. 덕분에 도둑을 막았지. ')+special[4]
 if(id===6&&d===11)saying=allowed(5)?'엄마가 건너편에 있대요. 제 머리띠를 알아보실까요?':'엄마가 못 탔다고 들었어요. 우리 둘 다 여기 있어야 하나요?'
 if(id===5&&d===15)saying=allowed(6)?'별이가 건너편에서 기다려요. 제 이름도 불러 주시면 안 될까요?':'별이가 여기 남았어요. 우선권이 없는 우리 둘은 이제 어디로 가죠?'
 return {id,name:id?cast[id]:surname+given,job:id?work[id]:['부두 주민','정비공','시장 상인','북항 주민','대피 신청자'][citizen%5],pic:id? (id<16?person(id):person([72,74,76,81][id-16],true)):person(citizen,true),bad,pool,data,saying,aside:special?.[5]}
}
function head(){return '<header>'+mascot+'<strong>'+g.day+'일 차</strong><span>'+money(g.money)+'</span><span>본부 '+g.state+'　주민 '+g.town+'</span>'+btn('수첩','journal()')+'</header>'}
function journal(){
 modal('<h2>테포의 수첩</h2><p>규정에 맞으면 승인, 어긋나면 반려. 확인하고 싶은 항목의 좌우 값을 누르면 두 자료를 대조한다. 규정을 어겨서라도 도울지는 내 선택이다.</p><p>규정대로 처리하면 건당 1,000원. 오판이나 예외 승인은 2,000원 차감, 본부 신뢰 −1, 감사 +1. 허가가 없는 사람을 태우면 주민 신뢰 +1. 하루 다섯 건 이상 올바르게 처리하면 본부 신뢰 +1.</p><p>하루에 식량과 전력 한 칸씩 필요하다. 부족할 때마다 건강 −1. 남은 약은 질병을 막는다. 건강 0이면 생활이 무너진다. 감사 8건 또는 본부 신뢰 0이면 체포된다.</p><h3>오늘의 규정</h3>'+laws.filter((_,i)=>startDays[i]<=g.day).map(x=>'<p>'+x[1]+'</p>').join('')+'<hr>감사 '+g.audit+'/8　·　건강 '+g.hp+'/5<p>'+paths()+'</p>'+g.book.slice().reverse().map(r=>'<p>'+r.day+'일　'+r.name+' · '+mark(r.yes)+'<br>'+r.note+'</p>').join(''))
}
function roll(){
 const [title,story]=days[g.day-1],law=laws.filter((_,i)=>startDays[i]===g.day).map(x=>x[1]).join('<br>')
 show(card(g.day===15?'wall':g.day%2?'queue':'bus',head()+box('9월 '+g.day+'일　/　'+title,story+'<br><em>'+(law||'전일 규정 유지 · 수첩에서 전체 규정 확인')+'</em>',btn('창구 열기','go("office")'.replaceAll('"',"'"),'gold')+btn('규정 확인','journal()'),mascot)))
}
const coats=['coat','stride'].map(src=>{const img=new Image();img.src=src+'.webp';return img})
const frames=[[0,5,480],[0,490,845],[0,870,1340],[0,1370,1710],[1,25,414],[1,417,912],[1,922,1350]]
function pier(){
 const canvas=by('crowd'),pen=canvas.getContext('2d'),start=performance.now()
 let last=-100
 function paint(now){
  if(!canvas.isConnected)return
  requestAnimationFrame(paint)
  if(now-last<35)return
  last=now
  const w=canvas.width=canvas.clientWidth,h=canvas.height=canvas.clientHeight,t=Math.max(0,now-start)
  const walk=(x,f,id,dir=1)=>{
   const [which,a,b]=frames[f],img=coats[which]
   if(!img.naturalWidth)return
   let height=Math.min(h*.44,w*.128)*(1+(id%3)*.045),width=height*(b-a)/800
   pen.save();pen.translate(x,h*.89);pen.scale(dir,1)
   pen.filter='hue-rotate('+((id*47)%300)+'deg)'
   pen.drawImage(img,a,30,b-a,800,-width/2,-height,width,height)
   pen.restore()
  }
  const arrival=g.view==='office'&&!g.called,out=g.view==='after',pos=Math.min(1,t/(out?1450:1100))
  const phase=[0,2,1,4,5,6,1,4][Math.floor(t/110)%8]
  for(let i=6-g.k;i>=1;i--){
   const v=arrival?Math.max(0,1-(t-i*85)/800):0
   walk(w*(.36-.051*i-.07*v),v?phase:3,g.k+i)
  }
  const pass=g.book.at(-1)?.yes
  if(!out||pos<1)walk(w*(out?.465+(pass?.44:-.51)*pos:arrival?.30+.165*pos:.465),out||arrival&&pos<1?phase:3,g.k,out&&!pass?-1:1)
  pen.fillStyle='rgba(31,135,162,.43)'
  if(g.day>=9)pen.fillRect(0,h*(.98-.018*(g.day-9)),w,h)
  pen.fillStyle='rgba(176,214,241,.45)'
  for(let j=0;j<w*(g.day>9?.24:.10);j++)pen.fillRect((j*457-t*.09+w*20000)%w,(t*.28+j*311)%h,1,7)
 }
 requestAnimationFrame(paint)
}
function port(){
 return '<div class="bay '+(g.day>=11?'blackout':'')+'"><canvas id="crowd"></canvas><small>북항　'+date(g.day)+'　　'+['주의보','호우','부두 통제','시위 발생','침수','정전','비상 개방','붕괴 임박'][Math.floor((g.day-1)/2)]+'</small></div>'
}
function office(){
 const newcomer=!g.called,token=epoch
 show('<div class="shift">'+head()+port()+'<div id="desk"><div class="enter">접수 '+(g.k+1)+' / 7　'+btn('창구 연결','connect()')+'</div></div></div>')
 if(newcomer)setTimeout(()=>{if(token===epoch&&!g.called)connect()},1150)
 else connect()
 pier()
}
function connect(){
 if(!by('desk'))return
 g.called=true;save()
 const c=resident()
 const details=c.pool.map(i=>'<div class="pair"><label>'+laws[i][0]+'</label>'+c.data[i].map((v,side)=>'<button id="v'+i+side+'" onclick="selectFact('+i+','+side+')" aria-label="'+laws[i][2+side]+' '+v+'">'+v+'</button>').join('')+'</div>').join('')
 by('desk').innerHTML='<aside>'+c.pic+'<div><small>'+c.job+'　·　'+(g.k+1)+' / 7</small><h2>'+c.name+'</h2><p>'+c.saying+'</p></div></aside><section class="records"><div class="channel">▥　이주 심사　/　'+date(g.day)+'<span>감사 '+g.audit+'/8</span></div><div class="pair labels"><label>검사항목</label><b>승선 신청</b><b>본부 조회</b></div>'+details+'<div id="hint" aria-live="polite">'+(g.day===1&&g.k===0?'만료 행의 두 날짜를 눌러 비교하세요. 오늘은 9월 1일입니다.':g.day===1?'오늘까지 유효하며 등록 번호가 맞으면 승인하세요.':'같은 행의 두 값을 누르면 규정을 확인합니다.')+'</div><nav>'+btn('문의','ask()')+btn('반려','judge(0)','rust')+btn('승인','judge(1)','mint')+'</nav></section>'
 if(g.day===1&&!g.k)by('v10').classList.add('focus')
 sound('bell')
}
function selectFact(i,j){
 const left=by('v'+i+'0'),right=by('v'+i+'1')
 document.querySelectorAll('.pair .active').forEach(el=>el.classList.remove('active'))
 if(picks[0]===i&&picks[1]!==j){
  const problem=resident().bad===i
  const row=left.parentNode
  row.classList.remove('scanned');void row.offsetWidth;row.classList.add('scanned')
  row.querySelector('label').dataset.status=problem?'×':'✓'
  sound(problem?'error':'check')
  ;[left,right].forEach(el=>el.className=problem?'fail':'pass')
  by('hint').textContent=(problem?'불일치 · ':'적합 · ')+laws[i][1];picks=[]
 }else{
  sound('pick');picks=[i,j];by('v'+i+j).classList.add('active');by('hint').textContent=laws[i][1]+' 같은 행의 반대편을 누르세요.'
 }
}
function ask(){
 const c=resident()
 modal('<small>●　창구 통화　▁▅▂▇▅▂▃</small><h2>'+c.name+'</h2><p>'+c.saying+'</p><p>'+(c.aside||'추가 증빙 없음. 오늘 기준은 수첩에서 확인할 수 있다.')+'</p>')
}
const lowMotion=()=>matchMedia('(prefers-reduced-motion: reduce)').matches
let pressing=false
pop.addEventListener('cancel',e=>{if(pressing)e.preventDefault()})
function toolGraphic(){
 return `<svg class="carving" viewBox="0 0 72 78" aria-hidden="true" shape-rendering="crispEdges">
 <path fill="#170f17" d="M24 1H48V4H53V8H56V22H53V26H49V30H45V42H49V46H58V49H66V53H70V73H65V77H7V73H2V53H6V49H14V46H23V42H27V30H23V26H19V22H16V8H19V4H24Z"/>
 <path fill="#753321" d="M25 4H47V7H52V11H53V20H50V24H46V27H42V43H46V48H26V43H30V27H26V24H22V20H19V10H22V7H25Z"/>
 <path fill="#a94c28" d="M26 5H43V8H48V19H44V24H40V43H42V46H30V42H32V26H28V23H23V18H21V10H26Z"/>
 <path fill="#ee9652" d="M26 6H43V8H29V10H25V16H22V10H26ZM32 27H35V42H32Z"/>
 <path fill="#ffde9f" d="M25 10H30V13H25ZM29 7H36V9H29Z"/>
 <path fill="#4a1f20" d="M49 9H52V20H49V23H44V26H29V24H41V22H46V18H49ZM38 29H41V42H38Z"/>
 <path fill="#311f1d" d="M24 42H48V50H24Z"/><path fill="#ba792d" d="M26 43H46V48H26Z"/><path fill="#ffe198" d="M28 43H35V47H28ZM37 43H40V47H37Z"/>
 <path fill="#91542d" d="M15 49H57V52H65V55H7V52H15Z"/><path fill="#ffce82" d="M15 50H56V52H15Z"/>
 <path fill="#442825" d="M5 55H67V67H5Z"/><path fill="#ae6637" d="M6 55H64V63H6Z"/><path fill="#ecab62" d="M6 55H65V57H6ZM9 57H13V63H9Z"/>
 <path fill="#542619" d="M18 59H26V60H18ZM40 62H55V63H40ZM56 59H62V60H56Z"/>
 <path fill="#7b7771" d="M5 66H67V69H5Z"/><path fill="#eece98" d="M8 66H32V68H8Z"/>
 <path fill="currentColor" d="M8 70H64V74H8ZM28 14H44V21H28Z"/><path fill="#ffe6b4" d="M31 16H41V18H31Z"/></svg>`
}
function judge(y){
 const c=resident()
 pressDialog(y,mark(y),c.name,c.aside||'규정 위반 시 감사가 누적됩니다.',()=>commit(y))
}
function pressDialog(y,label,name,note,done){
 if(pressing)return
 pop.className='stampDesk '+(y?'allow':'deny')
 pop.innerHTML='<small>북항 이주국　 /　 '+date(g.day)+'</small><h2>'+label+' 도장</h2><p>'+note+'</p>'+
 '<div class="mat"><article class="permit"><small>북항　/　'+(label==='지원'?'근무 신청':'승선 결정')+'</small><h3>'+name+'</h3><button id="target" aria-label="'+label+' 인장 찍기"><span>날인</span><strong>'+label+'</strong></button></article>'+
 '<div class="pad"><button id="handle" aria-label="'+label+' 도장 손잡이">'+toolGraphic()+'</button><span>'+label+'</span></div></div>'+
 '<p id="guide">도장을 날인칸으로 끌거나 한 번 누르세요.</p><nav>'+btn(label+' 도장 찍기','strike()',y?'mint':'rust')+btn('돌아가기','pop.close()','back')+'</nav>'
 pop.showModal();pop.scrollTop=0
 const handle=by('handle'),target=by('target')
 let drag=null,skip=false
 function reset(){handle.style.transform='';drag=null}
 handle.onpointerdown=e=>{
  if(pressing||e.button!==0||!e.isPrimary)return
  handle.setPointerCapture(e.pointerId)
  drag={x:e.clientX,y:e.clientY};skip=false
  sound('pick')
 }
 handle.onpointermove=e=>{
  if(!drag||pressing)return
  const x=e.clientX-drag.x,y=e.clientY-drag.y
  if(Math.hypot(x,y)>6)skip=true
  if(skip)handle.style.transform='translate('+x+'px,'+(y-9)+'px) rotate(-6deg)'
 }
 handle.onpointercancel=reset
 handle.onpointerup=e=>{
  if(!drag||pressing)return
  const t=target.getBoundingClientRect(),h=handle.getBoundingClientRect()
  if(!skip)return reset()
  drag=null
  if((e.clientX>=t.left-14&&e.clientX<=t.right+14&&e.clientY>t.top-22&&e.clientY<t.bottom+22)||
     (Math.abs(h.x+h.width/2-t.x-t.width/2)<t.width*.7&&Math.abs(h.bottom-t.y-t.height/2)<76))strike()
  else{reset();sound('back');by('guide').textContent='날인칸 밖입니다. 아직 확정되지 않았습니다.'}
 }
 handle.onclick=e=>{if(!skip||e.detail===0)strike();skip=false}
 target.onclick=()=>strike()
 window.strike=()=>{
  if(pressing||!pop.open)return
  pressing=true
  const base=handle.style.transform||'none'
  reset()
  const home=handle.getBoundingClientRect(),slot=target.getBoundingClientRect()
  const x=slot.left+slot.width/2-home.left-home.width/2,dy=slot.top+slot.height*.62-home.bottom
  const pose=(a,b)=>'translate('+a+'px,'+b+'px) rotate(-7deg)'
  const speed=lowMotion()?0:1
  pop.classList.add('pressing');pop.querySelectorAll('button').forEach(b=>b.disabled=true)
  by('guide').textContent='결재 중…'
  if(speed&&handle.animate)handle.animate([
   {transform:base},{transform:pose(x,dy-40),offset:.32},{transform:pose(x,dy),offset:.43},
   {transform:pose(x,dy+2),offset:.49},{transform:pose(x,dy-34),offset:.67},{transform:'none'}],
   {duration:740,easing:'linear'})
  const hit=318*speed
  sound(label==='지원'?'seal':y?'accept':'reject',hit/1000)
  setTimeout(()=>{
   target.classList.add('printed')
   by('guide').textContent=label+' · 날인 완료'
   if(speed&&target.parentNode.animate)target.parentNode.animate([{translate:'0 3px'},{translate:'0 -2px'},{translate:'0 0'}],{duration:125})
  },hit)
  setTimeout(()=>{pressing=false;pop.close();done()},speed?900:220)
 }
}
function commit(yes){
 if(g.view!=='office'||!g.called)return
 const c=resident(),ok=Boolean(yes)===(c.bad<0)
 let note=ok?'규정 준수 · +1,000원':(c.bad<0?'정상 신청 반려':laws[c.bad][0]+' 위반')+' · 감사 +1'
 if(ok){g.grade++;g.money+=1000}else{g.audit++;g.state--;g.money=Math.max(0,g.money-2000);g.town+=yes?1:-1}
 if(yes&&c.id){
  const effect=(msg)=>note+=' · '+msg
  if(c.id===17){g.food+=2;effect('식권 두 장')}
  if(c.id===19&&allowed(13)){g.flags.tape=true;effect('병상 명부 복구')}
  if(c.id===8&&g.day===1){g.food++;effect('쌀 +1')}
  if(c.id===2){g.med++;effect('약 +1')}
  if(c.id===9){g.power+=3;effect('전력 +3')}
  if(c.id===3&&g.day===6){g.money+=8000;g.audit++;effect('봉투 +8,000원 · 추가 감사 +1')}
  if(c.id===1&&g.day===5){g.flags.boat=true;effect('해송호 열쇠')}
  if(c.id===7&&g.day===9){g.flags.tape=true;effect('빈 병상 녹음 확보')}
  if(c.id===12&&g.day===12){g.flags.lawyer=true;effect('오늘 밤 방문 예약')}
 }
 if(!yes&&c.id===18){g.food++;note+=' · 급수 수리로 식량 한 칸 절약'}
 g.book.push({day:g.day,id:c.id,name:c.name,yes,note,ok})
 go('after')
}
function after(){
 const h=g.book.at(-1),serial=String(g.book.length).padStart(3,'0')
 show('<div class="shift">'+head()+port()+'<section class="result"><article class="permit ticket '+(h.yes?'allow':'deny')+'"><small>북항 이주국　/　승선 심사</small><div class="serial">NO. '+serial+'　·　2091.'+date(h.day)+'</div><h2>'+h.name+'</h2><div class="barcode"></div><strong class="imprint">'+mark(h.yes)+'</strong></article><p role="status">'+h.note+'</p>'+btn(g.k===6?'식당으로':'다음 사람','forward()','gold')+'</section></div>')
 pier()
}
function forward(){
 if(g.audit>=8||g.state<=0){finish(6);return}
 g.called=false
 if(++g.k<7){go('office');return}
 g.money+=4000
 if(g.grade>=5)g.state=Math.min(10,g.state+1)
 g.k=0;g.flags.gave=false
 go('supper')
}
const words=[
 ['모범 심사관','내 번호만 불렸다. 소라가 유리창 너머에서 두 손을 흔들었다. 상층 식당은 매일 두 사람 몫을 차렸다. 나는 한 번도 두 번째 그릇을 치우지 못했다.','bus'],
 ['두 자리','소라가 내 이름 옆에 자기 이름을 썼다. 배가 출발한 뒤에도 아이는 승선권을 꼭 쥐고 있었다. “이제 외상이라고 쓰지 않아도 되지?”','sun'],
 ['등화관제','두 번 깜박인 뒤 모든 불을 껐다. 동백은 소라를 뱃머리에 앉혔다. 첫 끼는 식은 고등어와 주먹밥이었다. 멀리서 가게 간판이 잠겼다.','sun'],
 ['열린 부두','마이크 너머로 이백 개의 빈자리 번호가 흘렀다. 주민들이 철문을 밀어젖혔다. 맨 앞에서 소라가 한 명씩 이름을 읽었다.','queue'],
 ['마지막 식당','계단 꼭대기에 작은 화로를 놓았다. 피난민들이 젖은 나무 의자를 들고 왔다. 손바닥만 한 가게가 다시 문을 열었다.','kitchen'],
 ['내 이름을 줄게','승선권을 소라의 주머니에 넣었다. 배에서 돌아온 것은 별이 긁힌 숟가락 하나였다. 손잡이 뒤에 아이가 글씨를 새겨 두었다. 다음엔 내가 살게.','sun'],
 ['압수된 도장','손목에 찬 쇠가 도장보다 차가웠다. 이주국은 임시 심사관 승선권을 회수했다. 식당에서 혼자 문을 잠글 소라에게 열쇠를 맡긴 게 다행이었다.','queue'],
 ['불이 꺼진 부엌','마지막 연료가 떨어졌다. 찬물에 불린 쌀도 더는 넘길 수 없었다. 통근차는 빈 정류장을 지나갔다.','wall']
]
function paths(){
 return '가족 등록　'+(g.flags.family?'완료':'12일 밤 상담원과 주민 증언 필요')+'<br>해송호　'+(g.flags.boat?'열쇠 있음':'열쇠 없음')+' · '+(allowed(3)||allowed(15)?'항로 있음':'항로 없음')+'<br>비상 방송　'+(g.flags.air?'송출 완료':g.flags.tape?'녹음 보관':'녹음 없음')
}
function supper(){
 const d=g.day,f=g.flags
 const note={1:allowed(1)?'동백이 보낸 쪽지　“오늘 일을 잊지 않을게.”':'문 앞에 동백의 생선 상자가 남았다. 얼음이 다 녹았다.',4:'소라가 가족 번호 칸에 연필로 작은 별을 두 개 그렸다.',5:f.boat?'서랍에 해송호 열쇠가 있다. 항로를 아는 사람이 필요하다.':'부두 쪽에서 낡은 배의 시동 소리가 난다.',7:allowed(2)?'유진이 보낸 약봉지에 소라 이름이 적혀 있다.':'소라가 열이 난다. 오늘 밤 약 한 칸이 필요하다.',9:f.tape?'시언이 건넨 녹음기에서 관리관의 목소리가 흘러나온다.':'방송국이 침묵했다.',11:'계약서 뒷장　“동반자 범위는 등록 가족으로 한정함.” 내일이 등록 마감이다.',12:f.family?'가족란에 소라의 이름이 들어갔다.':!f.lawyer?'상담원이 들어오지 못했다.':allowed(8)||g.town>=5?'복례의 장부 또는 주민 증언이 있다. 지금 등록할 수 있다.':'주민 신뢰 5 또는 복례의 증언이 필요하다.',14:f.air?'라디오가 빈자리 번호를 읽는다.':f.tape?'송출에 전력 한 칸이 필요하다.':'시언의 녹음이 없다.'}[d]||'오늘의 공기는 눅눅하고, 국에서는 아직 바다 냄새가 난다.'
 const can=d===12&&f.lawyer&&(allowed(8)||g.town>=5)&&!f.family
 show(card('kitchen night',head()+'<div class="homegrid"><aside>'+person(0)+'<h2>소라</h2><p>“'+days[d-1][2]+'”</p></aside><article><small>영업 종료　/　심사 '+g.grade+'건 적정 · 기본급 4,000원 수령</small><h2>'+days[d-1][0]+'</h2><p>'+note+'</p><div class="stock">건강 '+g.hp+'/5　식량 '+g.food+'　전력 '+g.power+'　약 '+g.med+'</div><p>밤마다 식량과 전력 각 1 소모. 부족한 만큼 건강이 줄어듭니다.'+([7,13].includes(d)?' 오늘은 약도 1 필요합니다.':'')+'</p><nav>'+['쌀 +2 · 6천','전력 +2 · 5천','약 +1 · 4천','건강 +1 · 약 1','이웃과 나눔'].map((a,i)=>btn(a,'shop('+i+')')).join('')+'</nav><p id="response" role="status"></p><nav>'+(can?btn('소라를 가족으로 등록','eventAtHome(1)','mint'):'')+(d===14&&f.tape&&!f.air?btn('명단 방송','eventAtHome(2)','rust'):'')+btn(d===15?'마지막 배로':'불 끄고 잠들기','sleepNow()','gold')+'</nav></article></div>'))
}
function shop(i){
 const price=[6000,5000,4000,0,0][i]
 if(price>g.money||i===3&&(!g.med||g.hp===5)||i===4&&(!g.food||g.flags.gave)){sound('error');by('response').textContent=['잔액 부족','잔액 부족','잔액 부족','약이 없거나 건강이 가득 찼다.','나눔은 하루 한 번, 식량 한 칸이 필요하다.'][i];return}
 g.money-=price
 if(i===0)g.food+=2
 if(i===1)g.power+=2
 if(i===2)g.med++
 if(i===3){g.med--;g.hp++}
 if(i===4){g.food--;g.flags.gave=true;g.town++}
 save();supper();sound(i<=2?'buy':'check')
 const receipt=['쌀 두 봉지 입고 · 식량 +2','축전지 연결 · 전력 +2','구급상자 보충 · 약 +1','약 복용 · 건강 +1','옆집에 국을 나눴다. 주민 신뢰 +1']
 by('response').textContent=receipt[i]+(price?'　−'+money(price):'')
 document.querySelector('.stock').classList.add('filled')
}
function eventAtHome(i,signed=false){
 if(i===1&&!signed){pressDialog(1,'등록','테포 · 소라','보호자 동거 확인서',()=>eventAtHome(1,true));return}
 if(i===1)g.flags.family=true
 else{if(!g.power){sound('error');by('response').textContent='전력이 부족합니다.';return}g.power--;g.flags.air=true}
 if(i===2)sound('bell');save();supper()
}
function sleepNow(){
 if(g.view!=='supper')return
 for(const item of ['food','power',...([7,13].includes(g.day)?['med']:[])]){if(g[item])g[item]--;else g.hp--}
 if(g.hp<=0){finish(7);return}
 if(g.day===15){go('last');return}
 g.grade=0;g.day++;go('roll')
}
function routes(){
 const arr=[0,4,5]
 if(g.flags.family)arr.push(1)
 if(g.flags.boat&&(allowed(3)||allowed(15)))arr.push(2)
 if(g.flags.air&&g.town>=6&&(allowed(4)||allowed(10)))arr.push(3)
 return arr
}
function last(){
 const choices=['혼자 정규선에 오른다','소라와 정규선에 오른다','해송호를 탄다','주민들과 부두를 연다','식당에 남는다','소라에게 내 자리를 준다']
 show(card('wall',box('마지막 호출　·　23:58','“테포, 탑승하세요.” 소라는 내 손을 놓았다.<br>'+paths()+'<br>부두 개방에는 방송과 주민 신뢰 6, 경비나 잠수사의 도움이 필요하다.',routes().map(i=>btn(choices[i],'finish('+i+')',i===1?'gold':'')).join(''),person(0))))
}
function finish(i){g.end=i;go('ending')}
function ending(){
 const [n,t,b]=words[g.end]
 show(card(b,box('결말 '+(g.end+1)+' / 8　·　'+n,t+'<br><em>심사 '+g.book.length+'건　승인 '+g.book.filter(a=>a.yes).length+'명　감사 '+g.audit+'회</em>',btn('장부 펼치기','journal()')+btn('시작 화면','cover()','gold'),mascot)))
}
draw()
