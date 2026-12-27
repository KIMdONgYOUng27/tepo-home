'use strict'
const api=parent.counter,{s,c,level,radio}=api
const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)]
const main=$('main'),pop=$('#pop'),sora=c.claim[0]==='092'
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
const pause=ms=>new Promise(resolve=>setTimeout(resolve,reduced?0:ms))
const style=document.createElement('link')
style.rel='stylesheet';style.href='shift.css?v=4';document.head.append(style)
let active=false,locked=false,selected=null
const scenes=Object.fromEntries(`041|사진관 문 닫기 10분 전|유리창에 모자챙이 비쳤다.|딸이 먼저 사진관 문을 열었다.|flash|rain
064|골목 어귀에서 누군가 휘파람을 분다.|가방을 낚아챈 손이 골목으로 사라졌다.|구리 철사로 기운 가방이 또 들어왔다.|dark|stack
058|비를 맞은 국자가 아직 뜨겁다.|빈 공기 하나가 내 앞으로 왔다.|기다리던 아이들 쪽으로 국자가 향했다.|steam|steam
104|명부에서 손녀 이름을 찾는 중이다.|첫 줄에서 안경이 멈췄다.|소라가 할머니 옆에 섰다.|scan|fade
119|창고 안에서 문 두드리는 소리가 난다.|자물쇠 안에서 쇠가 걸리는 소리가 났다.|1부두에서 무전이 왔다.|shake|signal
127|인쇄소행 오토바이가 시동을 걸었다.|암실에서 네 번째 칸이 떠올랐다.|사진 한 칸이 검게 지워졌다.|develop|ink
138|문손잡이에 밀가루 자국이 남았다.|낯선 주소 위에 연필이 멈췄다.|전화벨이 세 번 울렸다.|scan|signal
204|청소반 호루라기가 들려온다.|가로등 아래 유리 조각이 반짝였다.|빗물이 소매 끝을 적셨다.|flash|rain
216|렌즈 안쪽까지 물이 찼다.|필름이 가로등 불빛에 노출됐다.|문밖에서 낮은 목소리가 들렸다.|develop|dark
221|끊긴 구조 신호가 다시 잡혔다.|먹지의 두 번째 시각이 드러났다.|창구 유리가 작게 울렸다.|signal|shake
239|합숙 버스가 출발을 알린다.|버스의 뒷불이 멀어졌다.|거꾸로 놓인 숫자가 바로 섰다.|dark|turn
302|봉투에서 마른 꽃잎이 떨어졌다.|집으로 가는 길이 종이에 그려져 있었다.|세 글자만이라도.|petal|ink
315|주소를 잃은 지갑이 우편낭에서 나왔다.|우표가 한 장 더 붙어 있었다.|골목마다 전단이 한 장씩 붙었다.|scan|stack
323|소라가 종이 두 장을 들고 왔다.|토끼 발자국이 두 번 찍혔다.|두 장의 모서리가 포개졌다.|ink|stack
344|가마에서 마지막 불씨가 꺼졌다.|작은 꽃잎 네 개가 빛을 받았다.|손바닥에서 다섯 번째 꽃잎이 태어났다.|flash|petal
407|등대의 불빛이 시계 유리에 걸렸다.|병원 쪽으로 불빛이 지나갔다.|벽시계의 초침이 한 칸 움직였다.|beam|scan
414|잠수선이 마지막 호출을 보낸다.|장부가 젖은 가방에서 쏟아졌다.|오늘의 잠수 신호가 끊겼다.|stack|signal
428|종점에 빈 버스가 한 대 남았다.|수첩 뒤표지가 뜯겨 나갔다.|외상 장부에 한 줄이 더 늘었다.|tear|ink
441|창고에 사람이 있다는 신고가 들어왔다.|기록실 불이 켜졌다.|도윤의 무전이 돌아왔다.|beam|signal
501|대피소 아이들이 공연을 기다린다.|난간에서 방울 두 개가 울렸다.|골목 끝에서 아이들이 따라 웃었다.|ring|ring
517|손수건 끝에 푸른 잉크가 번진다.|사진 속 얼굴이 드러났다.|빛에 비춘 번호가 바로 읽혔다.|develop|beam
533|수영장 대신 모래사장이 교실이 됐다.|렌즈 너머 빗줄기가 파랗게 빛났다.|칠판에 남은 이름들이 골목을 지나갔다.|rain|dark
546|복순이 그날의 시각을 기억해 냈다.|사진 뒷면에 막차 시간이 남았다.|유리 너머로 손목시계가 보였다.|turn|flash
601|식탁에는 밥그릇 대신 장부가 놓였다.|주소 한 줄이 먹물에 잠겼다.|김 서린 유리에 꽃이 피었다.|ink|petal
618|기록함을 인수할 차가 도착했다.|먹지 아래에서 내 이름이 비쳤다.|기록함 자물쇠가 다시 잠겼다.|beam|shake
632|경민이 조합에 가기 전 들렀다.|모자 안쪽에 딸의 사진이 있었다.|조합 사무실에 불이 켜졌다.|develop|flash
649|첫날의 종이배가 창구로 돌아왔다.|접힌 자리에 두 사람의 약속이 남았다.|창틀에 작은 배 한 척이 남았다.|tear|rain`.split('\n').map(row=>{const [id,...info]=row.split('|');return [id,info]}))
const id=c.claim[0],script=scenes[id]
const art=type=>'scenes/'+type+id+'.webp'
const portrait='<img class="portrait" src="'+art('guest')+'" alt="'+c.name+'">'
const closeUp='<img class="closeup" src="'+art('item')+'" alt="'+c.label+'">'
async function reaction(release){
 const [arrival,yes,no,pass,hold]=script
 const fx=release?pass:hold
 const visual=$('#verdict .portrait')
 const start=art('wait'),end=art(release?'pass':'hold')
 const caption=release?yes:no
 visual.src=start
 const old=$('.cutaway')
 old?.remove()
 const panel=document.createElement('div')
 panel.className='cutaway '+fx
 panel.innerHTML=closeUp+'<div class="motion"></div><div class="caption">'+caption+'</div>'
 if(!reduced){
  hint(arrival)
  await pause(290)
  visual.hidden=true
  visual.before(panel)
  hint(c.label+'　·　'+(release?'인계':'보류'))
  await pause(1340)
  panel.remove()
 }
 visual.hidden=false
 visual.src=end
 hint(caption)
}
function dial(body){pop.innerHTML=body;if(!pop.open)pop.showModal()}
function hint(msg){$('.tip').textContent=msg}
function say(line){$('.words').innerHTML='<b>'+c.name+'</b>'+line}
function balance(){return '운영비 '+api.won(s.money)+'원 · 신뢰 '+s.trust}
$('header').innerHTML='<div class="brand"><img src="tepo.png" alt="테포">'+(s.day+1)+'일　'+(s.i+1)+'/4</div><span class="time"></span><span id="cash"></span><button id="journal">기록철</button><button id="audio"></button><button id="menu">메뉴</button>'
$('#journal').onclick=api.journal
$('#menu').onclick=api.title
setVolume(api.volume)
function label(){$('#audio').textContent=volume?'소리 켬':'소리 끔'}
label()
$('#audio').onclick=()=>{setVolume(volume?0:18);api.setVolume(volume);label();sound('inspect')}
for(const file of sora?['poses.png','beats.png']:['wait','item','hold','pass'].map(art)){const img=new Image();img.src=file}
if(!sora){
 main.classList.add('guest')
 $('.sea').insertAdjacentHTML('afterbegin',portrait)
}
say(s.asked?c.reply:c.line)
$('.evidence').setAttribute('aria-label',c.label+' 조사')
$('#look').textContent=sora?'펼쳐 보기':'물건 조사'
$('.sea').insertAdjacentHTML('afterend','<div class="rule"></div>')
$('.tools').insertAdjacentHTML('afterbegin','<button class="key" id="meal">국밥</button>'+(radio?'<button class="key" id="call">호출</button>':''))
const labels=['번호','부두','특징']
function docs(){
 $('#cash').textContent=balance()
 $('.rule').textContent='대조　'+labels.slice(0,level).join(' · ')+(s.day>=4?'　유효 인장 【'+api.legal+'】':'')+(radio?(s.radio?'　항무실 확인 완료':'　인계 전 항무실 호출'):'')
 if(!sora)$('.evidence').innerHTML=closeUp+'<span class="tag">'+c.label+'</span><span class="focus">+</span>'
 $('.tag').dataset.story=c.story?(s.copied?'사본 확보':'노란 실'):''
 $('#meal').disabled=s.fed||s.money<2
 $('#meal').textContent=s.fed?'국밥 전달':'국밥'
 if(radio)$('#call').disabled=s.radio
 all('.paper').forEach((paper,side)=>{
  paper.querySelectorAll('.line').forEach(el=>el.remove())
  if(side&&s.day>=4)paper.querySelector('.chop').textContent=api.seal
  const values=side?c.record:c.claim
  for(let i=0;i<3;i++){
   const row=document.createElement(i<level?'button':'div')
   row.className='line'
   const hidden=i===2&&!(side?s.opened:s.asked)
   row.innerHTML=labels[i]+'<b>'+(hidden?(side?'조사 필요':'질문 필요'):values[i])+'</b>'
   if(i<level){
    row.classList.add('number','n'+i)
    row.dataset.id=side+'-'+i
    if(hidden)row.disabled=true
    if(s.checked.includes(i))row.classList.add(c.claim[i]===c.record[i]?'on':'bad')
    row.onclick=()=>pick(row)
    row.onpointerdown=e=>row.setPointerCapture(e.pointerId)
    row.onpointerup=e=>{
     const target=document.elementFromPoint(e.clientX,e.clientY)?.closest('.number')
     if(target&&row!==target){pick(row);pick(target)}
    }
   }
   paper.append(row)
  }
 })
 selected=null
 progress()
}
function progress(){
 const mismatch=s.checked.find(i=>c.claim[i]!==c.record[i])
 $('#ask').textContent=mismatch===undefined?'다시 묻기':'추궁'
 $('#file').textContent=(s.confronted?'진술 확인':fact[6]?'자격 확인':'자료 대조')+' · '+fact[0]
 hint(mismatch!==undefined&&!s.disputed?'두 기록이 다릅니다 · 추궁 가능':fact[6]&&!s.confronted?'수령 자격 확인 · 두 자료를 제시하세요':id==='041'?'두 번호를 짚어 보세요 · 일치하면 인계':c.story&&!s.found?'노란 실 · 실물에 남은 단서를 찾으세요':'의심스러운 두 항목을 짚거나 도장을 선택하세요')
}
function pick(row){
 if(locked||$('#seal')||row.disabled)return
 const [side,j]=row.dataset.id.split('-').map(Number)
 if(s.checked.includes(j))return
 sound('inspect')
 if(selected?.dataset.id===(1-side)+'-'+j){api.check(j);docs();if(c.claim[j]!==c.record[j])hint('모순 발견 · 추궁으로 진술 확인');return}
 selected?.classList.remove('chosen')
 selected=row;row.classList.add('chosen')
 hint((side?'인수증':'보관표')+'의 '+labels[j]+' 칸을 눌러 주세요')
}
const fact=api.fact
function compareFile(){
 const [topic,a,x,b,y,response,issue,proof]=fact
 const notes=[[a,x],[b,y],['기상 일지',c.record[1]+' · 태풍 경보'],['접수 대장',c.name+' · '+c.claim[0]]]
 const order=[[2,0,3,1],[1,3,0,2],[0,1,2,3],[3,1,2,0],[3,0,1,2]][Number(id)%5]
 dial('<h2>'+topic+'</h2><p>관련된 두 출처를 짚어 손님에게 제시하세요.</p><div class="proofgrid">'+order.map(i=>'<button data-proof="'+i+'"><b>'+notes[i][0]+'</b>'+notes[i][1]+'</button>').join('')+'</div><p id="answer" aria-live="polite"></p><button id="dismiss">책상으로</button><button class="highlight" id="press" disabled>두 단서 제시</button>')
 const selected=new Set(),press=$('#press')
 $('#dismiss').onclick=()=>pop.close()
 function show(){
  $('#answer').innerHTML='“'+response+'”'+(proof?'<br><b>추가 제출　'+proof+'</b>':'')
  press.hidden=true
  all('[data-proof]').forEach(el=>{el.disabled=true;el.classList.toggle('selected',+el.dataset.proof<2)})
 }
 if(s.confronted){show();return}
 all('[data-proof]').forEach(el=>el.onclick=()=>{
  if(selected.has(el))selected.delete(el)
  else{if(selected.size===2)selected.delete([...selected][0]);selected.add(el)}
  all('[data-proof]').forEach(x=>x.classList.toggle('selected',selected.has(x)))
  press.disabled=selected.size!==2
  sound('inspect')
 })
 press.onclick=()=>{
  if([...selected].some(el=>+el.dataset.proof>1)){$('#answer').textContent='이 두 기록만으로는 '+topic+' 문제를 확인할 수 없다.';return}
  api.tool('confronted');say(response);docs();show()
  if(!sora)$('.sea .portrait').src=art('guest')
 }
}
function question(){
 const j=s.checked.find(j=>c.claim[j]!==c.record[j])
 if(j!==undefined&&!s.disputed){
  api.tool('disputed')
  dial('<h2>'+labels[j]+' 대조</h2><div class="pair"><b>'+c.claim[j]+'</b> ↔ <b>'+c.record[j]+'</b></div><p>'+c.name+'　“'+fact[5]+'”</p><button id="dismiss">진술 기록</button>')
  $('#dismiss').onclick=()=>pop.close()
 }
 api.tool('asked');docs();say(j!==undefined?fact[5]:c.reply);hint(c.risk)
 if(!sora)$('.sea .portrait').src=art('guest')
}
function reason(){
 const options=['보관번호','발견 부두','비밀 특징','수령 자격','인장']
 dial('<h2>보류 근거</h2><p>기록에 남길 사유를 하나 선택하세요.</p><div class="pair">'+c.claim.map((v,i)=>i===2&&!s.asked?'미진술':v).join(' · ')+'<br>'+c.record.map((v,i)=>i===2&&!s.opened?'미조사':v).join(' · ')+'</div>'+options.map((o,i)=>'<button data-reason="'+i+'">'+o+'</button>').join('')+'<br><button id="dismiss">돌아가기</button>')
 $('#dismiss').onclick=()=>pop.close()
 all('[data-reason]').forEach(el=>el.onclick=()=>{s.reason=Number(el.dataset.reason);pop.close();choose(false,true)})
}

$('.sea').insertAdjacentHTML('beforeend','<button id="file"></button>')
$('#file').onclick=compareFile
$('#ask').onclick=question
$('#meal').onclick=()=>{
 dial('<h2>미자네 국밥</h2>'+apiDish()+'<p>'+c.name+'에게 한 그릇을 건넬까요?</p><p>−1,000원 · 신뢰 +1</p><button id="back">취소</button><button id="feed" class="highlight">건네기</button>')
 $('#back').onclick=()=>pop.close()
 $('#feed').onclick=()=>{api.tool('fed');pop.close();docs();hint('국밥 한 그릇을 건넸습니다 · 신뢰 +1')}
}
function apiDish(){return parent.objectArt('뚝배기',0,'국밥')}
if(radio)$('#call').onclick=()=>{
 api.tool('radio');docs();hint('항무실 · '+c.record[0]+'번 확인, 교신 종료'+(s.relaxed?'':' · −5초'))
}
docs()
dial((sora?'<div class="still" style="margin:auto;background-position:0 0"></div>':portrait)+'<h2>'+c.name+'</h2>'+(sora?'':'<div class="fees">'+script[0]+'</div>')+'<p>'+(api.prior||'')+' “'+(sora?'이거요. 할머니가 손등에도 번호를 써 주셨어요.':c.line)+'”</p><div class="fees">'+c.label+'　/　'+(s.i+1)+'번째 손님</div><button id="take" class="highlight">인수증 받기</button>')
pop.oncancel=e=>{if(!active)e.preventDefault()}
$('#take').onclick=()=>{
 pop.close();active=true;
 if(!sora)$('.sea .portrait').src=art(s.asked?'guest':'wait')
 api.ready();sound('page_turn')
 if(!reduced)$('.paper').animate([{opacity:0,translate:'0 -48px'},{opacity:1,translate:'0 0'}],330)
}

const tasks=[
 ['우산 안쪽 · 빛의 각도',69,'연필 자국을 비추세요'],
 ['밀착 인화지 · 확대경',87,'네 번째 사진에 초점을 맞추세요'],
 ['교신표 · 수신 주파수',38,'잡음 사이에서 신호를 잡으세요'],
 ['토끼 왼발 · 압력',56,'먹지에 발자국이 남도록 누르세요'],
 ['배차 수첩 · 페이지',74,'뜯긴 운행란을 찾으세요'],
 ['기념사진 · 초점',28,'시계의 분침이 보이도록 맞추세요'],
 ['종이배 · 접힌 각도',93,'겹친 종이를 펼쳐 보세요']
]
function examine(){
 const rigs={
  '119':['열쇠를 끼울 자물쇠를 고르세요.','황동 열쇠 끝의 두 갈래를 살피세요.',['Ⅰ　╹','Ⅳ　╹╹','Ⅱ　╹╹╹'],1,'4부두 창고 자물쇠에만 들어간다.'],
  '216':['빛을 들이지 않고 필름을 확인하세요.','어두운 곳에서 남은 장수를 확인할 수 있다.',['렌즈 덮개','필름 계수창','뒷판 열기'],1,'계수창　24 / 36 · 필름이 들어 있다.'],
  '441':['홈 본을 골라 열쇠에 대 보세요.','비상문 △　기록실 ○　창고 □',['△','□','○'],2,'둥근 본에만 빈틈이 없다. 기록실 열쇠다.'],
  '315':['우표를 한 장씩 세어 기록하세요.','그림 속 우표 중 겹친 것이 있는지 살핀다.',['2매','3매','4매','5매'],2,'두 줄에 두 장씩, 총 네 장이다.'],
  '517':['지갑 안에서 차표를 찾으세요.','주인이 말한 위치와 일치하는가?',['동전 주머니','사진 뒤','지폐 칸'],1,'승차권 571 · 인수증과 다른 번호다.'],
  '414':['가방 안에서 바닥까지 가라앉을 증거를 찾으세요.','무게가 나가는 부품을 찾는다.',['고무 끈','종이 장부','납판'],2,'납판이 박혀 있다. 조류에 떠내려갈 수 없다.']
 }
 const rig=rigs[id]
 if(!rig&&!['239','501'].includes(id))return false
 const done=text=>{
  api.tool('opened');docs()
  $('#probeGuide').textContent=text
  $('#probeBody').innerHTML='<div class="detail">'+c.record[2]+'</div>'
 }
 const title=rig?rig[0]:id==='239'?'밑줄이 아래로 오도록 가방을 돌리세요.':'두 방울을 각각 울려 보세요.'
 dial('<h2>'+title+'</h2>'+closeUp+'<div id="probeBody"></div><p id="probeGuide">'+(rig?rig[1]:'')+'</p><button id="shut">책상으로</button>')
 $('#shut').onclick=()=>pop.close()
 const body=$('#probeBody')
 if(rig){
  rig[2].forEach((label,i)=>{
   const btn=document.createElement('button');btn.textContent=label;btn.className='rig'
   btn.onclick=()=>{sound('inspect');if(i===rig[3])done(rig[4]);else{btn.disabled=true;$('#probeGuide').textContent='이쪽에서는 확인할 수 없다. 다른 곳을 살핀다.'}}
   body.append(btn)
  })
 }else if(id==='239'){
  body.innerHTML='<button id="rotate" aria-label="가방 번호 돌리기"><span>9</span></button><button id="readTag">번호 기록</button>'
  let angle=180
  $('#rotate').onclick=()=>{angle=(angle+90)%360;$('#rotate span').style.transform='rotate('+angle+'deg)';sound('page_turn')}
  $('#readTag').onclick=()=>{if(angle)$('#probeGuide').textContent='밑줄이 아래를 향해야 합니다.';else done('등번호 9 · 진의 가방은 6번이다.')}
 }else{
  body.innerHTML='<button class="bell">왼쪽 방울</button><button class="bell">오른쪽 방울</button>'
  all('.bell').forEach((btn,i)=>btn.onclick=()=>{
   btn.disabled=true;btn.textContent=i?'솜이 든 방울':'딸랑';if(!i)sound('inspect')
   if(all('.bell:disabled').length===2)done('방울은 둘, 소리는 한 번. 공연 대본과 같다.')
  })
 }
 return true
}
function inspect(){
 if(!s.opened&&examine())return
 api.tool('opened');docs()
 if(!c.story){
  dial('<h2>'+c.label+'</h2>'+closeUp+'<p class="detail">'+c.record[2]+'</p><button id="shut">책상으로</button>')
  $('#shut').onclick=()=>pop.close()
  return
 }
 const [title,target,guide]=tasks[s.day]
 dial('<h2>'+title+'</h2><div class="under clue'+s.day+'">'+(sora?'':closeUp)+'<div id="note">'+api.exhibit+'<div id="carbon"></div></div></div><p id="guide"></p><input id="light" type="range" min="0" max="100" value="'+(s.found?target:0)+'" aria-label="'+title+'"><div id="choice"></div><button id="shut">책상으로</button>')
 $('#shut').onclick=()=>pop.close()
 const slider=$('#light'),choice=$('#choice')
 function reveal(){
  const d=slider.value-target,ok=Math.abs(d)<=6
  $('#note').style.opacity=Math.max(.02,1-Math.abs(d)/30)
  $('.under').style.setProperty('--pos',slider.value+'%')
  $('.under').style.setProperty('--blur',Math.min(8,Math.abs(d)/5)+'px')
  $('#guide').textContent=ok?'기록을 찾았다. '+c.record[2]:guide+(d<0?' →':' ←')
  if(ok&&!s.found){s.found=true;api.save();sound('inspect');progress()}
  choice.innerHTML=!ok?'':s.copied?'사본 보관 완료':s.money<.2?'운영비 부족 · 복사비 100원':'<button id="copy" class="highlight">'+(s.day===3?'먹지 맞추기':'사본 보관 · −100원')+'</button>'
  if($('#copy'))$('#copy').onclick=copy
 }
 function copy(){
  if(s.day!==3){api.tool("copied");pop.close();docs();hint("기록철에 사본을 넣었습니다 · −100원");return}
  const carbon=$('#carbon')
  carbon.textContent=api.exhibit;slider.hidden=false;slider.value=0;slider.setAttribute('aria-label','먹지 정렬')
  slider.oninput=()=>{
   const d=slider.value-50,ok=Math.abs(d)<=3
   carbon.style.transform='translateX('+d+'%)'
   $('#guide').textContent=ok?'글씨가 겹쳤습니다':'먹지의 글씨를 원본과 겹치세요'
   choice.innerHTML=ok?'<button id="save" class="highlight">사본 보관 · −100원</button>':''
   if($('#save'))$('#save').onclick=()=>{api.tool('copied');pop.close();docs();hint('기록철에 사본을 넣었습니다 · −100원')}
  }
  slider.oninput()
 }
 slider.oninput=reveal;reveal()
 const searches={
  1:['확대경으로 살펴볼 인화 칸을 고르세요',['Ⅰ','Ⅱ','Ⅲ','Ⅳ'],3,['빈 매표소','부두의 계류줄','꺼진 가로등']],
  3:['먹지 위에 누를 곳을 고르세요',['왼쪽 귀','왼발','오른발'],1,['실밥만 찍혔다.','','발자국이 희미하다.']],
  4:['수첩을 넘겨 버스 번호를 찾으세요',['710호','721호','712호','702호'],2,['운휴 · 차고지','1부두 종점','','정비 중']],
  6:['어디부터 떼어 낼까요?',['뱃머리','밥풀 자국','접힌 돛'],1,['모서리가 찢어질 것 같다.','','아래 종이가 붙어 있다.']]
 }
 if(searches[s.day]&&!s.found){
  const [instruction,options,answer,miss]=searches[s.day]
  slider.hidden=true
  $('#guide').textContent=instruction
  options.forEach((text,i)=>{
   const key=document.createElement('button')
   key.className='probe';key.textContent=text
   key.onclick=()=>{
    sound('page_turn')
    if(i===answer){slider.value=target;reveal()}
    else{key.disabled=true;$('#guide').textContent=miss[i]+' · '+instruction}
   }
   choice.append(key)
  })
 }else if(searches[s.day])slider.hidden=true
}
$('.evidence').onclick=$('#look').onclick=inspect
function choose(release,chosen=false){
 if(locked||$('#seal'))return
 if(!release&&!chosen){reason();return}
 main.classList.add('stamping')
 const mark=document.createElement('button')
 mark.id='seal';mark.className=release?'pass':''
 mark.innerHTML='<span>여기에 찍기</span><b>'+(release?'인 계':'보 류')+'</b>'
 $('.paper').append(mark)
 mark.onclick=()=>finish(release);mark.focus()
 $('.evidence').disabled=true
 hint(release&&radio&&!s.radio?'항무실 미확인 · 인계 시 감사 지적':'인수증 위에 도장을 찍으면 확정됩니다')
}
$('.yes').onclick=()=>choose(true);$('.no').onclick=()=>choose(false)
$('#cancel').onclick=()=>{if(locked)return;$('#seal')?.remove();main.classList.remove('stamping');$('.evidence').disabled=false;progress()}
async function finish(release){
 if(locked)return
 locked=true
 const h=api.stamp(release)
 $('#seal').classList.add('done');$('#seal span').remove()
 $('#cash').textContent=balance()
 await pause(410)
 main.classList.add('finished')
 $('.rule').textContent='접수 '+id+'　/　'+(release?'인계':'보류')
 $('#verdict').innerHTML=(sora?'<div class="still"></div>':portrait)+'<div id="recap"></div>'
 hint(c.label+'　·　'+(release?'인계':'보관함 '+c.record[0]))
 async function recap(){
  $('#recap').innerHTML=''
  if(sora){
   for(const n of release?[1,4,5,2]:[1,6,7,3]){
    const box=$('.still')
    box.style.backgroundImage='url('+(n<4?'poses':'beats')+'.png)'
    box.style.backgroundPosition=(n%2?'100%':'0')+' '+(n%4>=2?'100%':'0')
    if(n!==2&&n!==3)await pause(n===1?470:355)
   }
  }else await reaction(release)
  $('#recap').innerHTML='<h2>'+(release?'인계':'보류')+' · '+(h.correct?'적정':'감사 지적')+'</h2><p>'+(release?c.after:c.hold)+'</p><div class="fees">'+(h.correct?'':(h.bad.join(' · ')||'인계 가능한 물건 보류')+' · 신뢰 −1<br>')+(h.delta>0?'+':'')+api.won(h.delta)+'원'+(h.copied?' · 사본 확보':c.story?' · 사본 없음':'')+'</div><button id="next">'+(s.i===3?'마감 정산':'다음 손님')+'</button>'+ ' <button id="play">장면 다시 보기</button>'
  $('#next').onclick=api.advance
  $('#play').onclick=recap
 }
 window.scrollTo(0,0);await recap()
}
