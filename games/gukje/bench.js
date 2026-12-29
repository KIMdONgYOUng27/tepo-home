// Direct measurements are free. A reading is recorded only after operating a tool.
let bench
function exam(j=-1){
 if(j<0&&g.c.sale)g.c.i=g.stock.find(x=>x.uid===g.c.i.uid)||g.c.i
 const i=j<0?g.c.i:g.stock[j]
 if(!i)return
 bench={i,j,k:-1}
 if(!i.readings)i.readings=[]
 popup('감정대 · '+title(i),
 '<div class="lab"><div class="rack">'+tools.slice(0,6).map((t,k)=>b(t,'selectKit('+k+')','kit')).join('')+'</div>'+
 '<div id="station"></div><div id="reading" role="status"></div><div id="notes"></div><nav id="submit"></nav></div>')
 selectKit(i.readings.some((v,k)=>v&&k!==4)&&!i.readings[4]?4:0)
}
function selectKit(k){
 const {i}=bench
 bench.k=k
 document.querySelectorAll('.kit').forEach((el,n)=>el.setAttribute('aria-pressed',String(n===k)))
 get('warning').textContent=''
 get('reading').textContent=''
 const stage=get('station')
 if(k===0||k===1||k===3)scan(stage,i,k)
 if(k===2)weigh(stage,i)
 if(k===4)ledgerScan(stage,i)
 if(k===5)dateScan(stage,i)
 labFooter()
}
function labFooter(){
 const {i,j}=bench
 const done=i.readings
 document.querySelectorAll('.kit').forEach((el,n)=>el.classList.toggle('tested',!!done[n]))
 get('notes').innerHTML='<small>검사 기록　·　직접 검사 무료</small><div>'+done.map((v,k)=>v?'<span>'+tools[k]+'　'+v+'</span>':'').join('')+'</div>'
 const ready=done[4]&&done.some((v,k)=>k!==4&&v)
 get('submit').innerHTML=i.cert?'<b>'+(i.selfAppraised?'직접 판정 · ':i.checked.includes(7)?'전문가 확인 · ':'')+quote(i)+'</b>'+(i.stolen&&j<0&&!g.c.sale&&!g.c.witness?b('신고품 돌려보내기','dlg.close();leave()','red'):b(j<0?g.c.witness?'증거 제출로':'가격 협상으로':'돌아가기','closeDlg()','mint')):
 (i.missed?'<b>오판 · 재감정은 의뢰만 가능</b>':ready?b('③ 직접 판정','judgeItem()','gold'):done.some((v,k)=>k!==4&&v)?b('② 분실 기록 대조하기','selectKit(4)','gold'):b('① 각인 찾기','selectKit(0)','gold'))+b('빠른 감정 '+won(cost(i,7)),'expertConfirm()')+
 '<small>'+(ready?'실물과 분실 기록을 종합해 판정하세요.':done[4]?'실물 검사 한 가지를 마치세요.':'실물 검사 1가지 + 일련번호부 대조 후 직접 판정')+'</small>'
}
function record(k,text){
 const {i}=bench
 if(i.readings[k]===text)return
 if(!i.readings[k])fx('tool')
 i.readings[k]=text
 if(!i.checked.includes(k))i.checked.push(k)
 if(k!==4)i.mark=true
 save();labFooter()
}
function pad(title,html,tip){
 return '<div class="method">'+title+'</div><div class="worktop">'+html+'</div><div class="rule">'+tip+'</div>'
}
function follow(el,move,x,y){
 const point=e=>{
  const r=el.getBoundingClientRect()
  x=clamp((e.clientX-r.left)*100/r.width,0,100)
  y=clamp((e.clientY-r.top)*100/r.height,0,100)
  move(x,y)
 }
 el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);point(e)}
 el.onpointermove=e=>{if(el.hasPointerCapture(e.pointerId))point(e)}
 el.onkeydown=e=>{
  if(!e.key.startsWith('Arrow'))return
  e.preventDefault()
  x=clamp(x+(e.key==='ArrowRight'?4:e.key==='ArrowLeft'?-4:0),0,100)
  y=clamp(y+(e.key==='ArrowDown'?4:e.key==='ArrowUp'?-4:0),0,100)
  move(x,y)
 }
}
function scan(stage,i,k){
 const uv=k===1,mag=k===3
 const metal=[1,7].includes(cat(i))||[78,80,81,82].includes(i.id)
 const posX=28+(i.serial*7+k*19)%45,posY=29+(Math.floor(i.serial/7)+k*17)%43
 const title=mag?'자석을 표식 위로 끌어 반응을 보세요.':uv?'보랏빛을 끌어 숨은 봉인을 찾으세요.':'돋보기를 금빛 표식까지 끌어 보세요.'
 const rule=mag?(metal?'이 물품의 표준 재질은 자석에 붙지 않습니다.':'혼합 재질은 자성으로 진위를 판정할 수 없습니다. 다른 도구를 쓰세요.'):uv?'정품 봉인　◆ 한 개　 /　재접착　◆ ◆ 두 개':'각인 한 줄은 진품, 두 줄은 모조품입니다.'
 stage.innerHTML=pad(title,'<div id="probe" tabindex="0" aria-label="'+title+' 방향키로도 이동"><div class="specimen">'+sprite(i.id)+'</div><i class="trace" style="left:'+posX+'%;top:'+posY+'%"></i><div id="head" class="'+(uv?'uv':mag?'mag':'optics')+'">'+(mag?'<b>U</b>':sprite(i.id))+'<strong></strong></div></div>',rule)
 const area=get('probe'),head=get('head'),read=get('reading')
 const mark=head.querySelector('strong')
 read.textContent='표식을 찾아 보세요　·　드래그 또는 방향키'
 follow(area,(x,y)=>{
  let d=Math.hypot(x-posX,y-posY),found=d<=9
  const pull=mag&&metal&&i.fake&&found
  head.style.left=(pull?posX:x)+'%';head.style.top=(pull?posY:y)+'%'
  head.style.setProperty('--lx',x*4+'px');head.style.setProperty('--ly',y*4+'px')
  head.classList.toggle('near',d<22)
  head.classList.toggle('hit',found)
  if(!found){
   mark.textContent=''
   read.textContent=d<22?'표식이 가까워집니다.':i.readings[k]||'손잡이를 끌어 물건을 훑으세요.'
   return
  }
  const sig=mag?(pull?'착!':'↔'):uv?(i.fake?'◆ ◆':'◆'):(i.fake?'═':'─')+' '+i.serial
  mark.textContent=sig
  let v=mag?(metal?pull?'강한 끌림':'반응 없음':'혼합 재질'):uv?(i.fake?'◆ ◆':'◆'):(i.fake?'두 줄':'한 줄')+' №'+i.serial+(i.c<2?' · 찍힌 흠':'')
  read.textContent=v
  if(!mag||metal)record(k,v)
 },12,82)
}
function weigh(stage,i){
 if(cat(i)===14){stage.innerHTML=pad('차량 검사',sprite(i.id),'차량은 접시저울에 올릴 수 없습니다. 차대 각인 또는 연대를 검사하세요.');return}
 const baseWeight=[420,25,680,1500,800,340,2100,35,1300,410,260,520,740,36,2400,760,860,370,1950,370][cat(i)]+(i.id*13+i.v*17)%83
 const mass=baseWeight+(i.fake?12:0)+i.serial%5
 let on=false,weight=baseWeight-20
 stage.innerHTML=pad('물건을 왼쪽 접시에 올리고 추를 움직여 수평을 맞추세요.',
 '<div id="scales"><div class="beam"><div class="pan left"></div><div class="pan right"><strong></strong></div></div><div class="pivot">▲</div><button id="load" aria-label="저울에 물건 올리기">'+sprite(i.id)+'</button></div><div class="weights">'+b('−','shiftGram(-1)')+'<input aria-label="추 무게" type="range" min="'+(baseWeight-20)+'" max="'+(baseWeight+20)+'" value="'+weight+'" disabled>'+b('+','shiftGram(1)')+'</div>',
 '기준 '+baseWeight+' g　·　정상 허용 오차 ±5 g')
 const btn=get('load'),slider=stage.querySelector('input'),pan=stage.querySelector('.left')
 function balance(){
  stage.querySelector('.right strong').textContent=weight+' g'
  stage.querySelector('.beam').style.rotate=clamp((weight-(on?mass:0))*.6,-10,10)+'deg'
  get('reading').textContent=!on?'물건을 끌거나 눌러 올리세요.':weight===mass?'수평　·　실측 '+mass+' g':weight<mass?'물건이 무겁습니다.':'추가 무겁습니다.'
  if(on&&weight===mass)record(2,mass+' g / 기준 '+baseWeight+' g')
 }
 function load(){
  if(on)return
  on=true;pan.append(btn);btn.style.transform='';btn.classList.add('loaded');slider.disabled=false;fx('tap');balance()
 }
 let start
 btn.onpointerdown=e=>{btn.setPointerCapture(e.pointerId);start=[e.clientX,e.clientY]}
 btn.onpointermove=e=>{if(start&&!on)btn.style.transform='translate('+(e.clientX-start[0])+'px,'+(e.clientY-start[1])+'px)'}
 btn.onpointerup=e=>{
  if(!start)return
  const r=pan.getBoundingClientRect()
  if(Math.hypot(e.clientX-start[0],e.clientY-start[1])<6||e.clientX>=r.left-10&&e.clientX<=r.right+10&&e.clientY>=r.top-80&&e.clientY<=r.bottom+20)load()
  start=null;btn.style.transform=''
 }
 btn.onpointercancel=()=>{start=null;btn.style.transform=''}
 btn.onclick=e=>{if(!e.detail)load()}
 slider.oninput=()=>{weight=+slider.value;balance()}
 balance()
}
function shiftGram(n){
 const slider=get('station').querySelector('input')
 if(slider.disabled)return
 slider.value=+slider.value+n;slider.oninput()
}
function ledgerScan(stage,i){
 const ids=[1,10,100,1000].map(step=>i.serial+step*(i.serial+step>9999?-1:1))
 if(i.stolen)ids[i.serial%4]=i.serial
 stage.innerHTML=pad('금속판 번호와 일치하는 분실 기록을 짚으세요.',
 '<div class="plate">'+sprite(i.id)+'<b>№ '+i.serial+'</b></div><div class="register"><small>중구 분실 신고부</small>'+ids.map(n=>b('№ '+n,'compareNumber('+n+')')).join('')+b('같은 번호 없음','compareNumber(0)')+'</div>',
 '번호가 완전히 같을 때만 분실 신고된 물건입니다.')
}
function compareNumber(n){
 const i=bench.i
 const match=n===i.serial
 if((n!==0&&!match)||(!n&&i.stolen)){get('reading').textContent='금속판의 네 자리와 다시 비교하세요.';return}
 const text=match?'신고부에 № '+n:'일치 없음'
 record(4,text);get('reading').textContent='내 기록　·　'+text
}
function dateScan(stage,i){
 const year=yearOf(i),stamp=year+(i.fake?(year<=1992?6:-6):0)
 stage.innerHTML=pad('다이얼을 돌려 판독창의 두 눈금을 포개세요.',
 '<div class="dial">'+sprite(i.id)+'<i></i><b>????</b></div><input type="range" aria-label="초점 조절" min="0" max="100" value="0">',
 '제작 장부　'+year+'년　·　같은 해에 찍힌 생산인이어야 합니다.')
 const slider=stage.querySelector('input'),dial=stage.querySelector('.dial'),target=16+i.serial%70
 slider.oninput=()=>{
  const diff=slider.value-target
  dial.querySelector('i').style.left=clamp(50+diff,3,97)+'%'
  const hit=Math.abs(diff)<=2
  dial.querySelector('b').textContent=hit?stamp+'년':'????'
  get('reading').textContent=hit?'생산인　'+stamp+'년':'황동 눈금을 가운데로 이동하세요.'
  if(hit)record(5,stamp+'년 / 장부 '+year+'년')
 }
 slider.oninput()
}
function judgeItem(){
 const {i}=bench
 if(i.missed||i.cert||!i.readings[4]||!i.readings.some((v,k)=>k!==4&&v))return
 get('submit').innerHTML='<small>분실 신고를 우선합니다. 오판 시 평판 −1, 해당 물건은 이후 전문가만 확정할 수 있습니다.</small>'+['진품','모조품','도난 신고'].map((x,k)=>b(x,'fileVerdict('+k+')','gold')).join('')+b('재검사','labFooter()')
}
function fileVerdict(v){
 const {i}=bench
 if(i.cert||i.missed||!i.readings[4]||!i.readings.some((v,k)=>k!==4&&v))return
 if(v===(i.stolen?2:i.fake?1:0)){
  identify(i);i.selfAppraised=true;fx('coin');get('reading').textContent='판정 일치 · 도감에 등록했습니다.'
 }else{rep(-1);i.missed=true;fx('fail');get('reading').textContent='판정 오류 · 평판 −1. 재판정은 감정사에게 맡기세요.'}
 save();labFooter()
}
function expertConfirm(){
 const {i,j}=bench
 if(i.cert)return
 get('submit').innerHTML='<small>무료 감정 잔여 '+quota(0)+'회 · 소진 시 외부 의뢰비가 듭니다. 보유 '+won(g.cash)+'</small>'+b(won(cost(i,7))+' 의뢰 확정','inspect(7,'+j+')','gold',g.cash<cost(i,7))+b('취소','labFooter()')
}
