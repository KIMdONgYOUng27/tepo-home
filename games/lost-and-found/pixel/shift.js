'use strict'
const api=parent.counter,{s,c,level,radio}=api
const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)]
const main=$('main'),pop=$('#pop'),sora=c.claim[0]==='092'
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
const pause=ms=>new Promise(resolve=>setTimeout(resolve,reduced?0:ms))
const style=document.createElement('link')
style.rel='stylesheet';style.href='shift.css?v=2';document.head.append(style)
let active=false,locked=false,selected=null
const portrait='<div class="portrait" style="background-position:'+c.id%6*20+'% '+Math.floor(c.id/6)*100/3+'%"></div>'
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
for(const file of sora?['poses.png','beats.png']:[]){const img=new Image();img.src=file}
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
 if(!sora)$('.evidence').innerHTML=api.art()+'<span class="tag">'+c.label+'</span><span class="focus">+</span>'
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
 const bad=s.checked.filter(i=>c.claim[i]!==c.record[i])
 const missing=labels.slice(0,level).filter((_,j)=>!s.checked.includes(j))
 hint(missing.length?(missing[0]==='특징'&&(!s.asked||!s.opened)?'다시 묻기와 물건 조사로 특징 확인':'양쪽 '+missing[0]+' 칸을 눌러 대조하세요'):bad.length?bad.map(i=>labels[i]).join(' · ')+' 불일치':c.story&&!s.found?'대조 완료 · 노란 실을 조사해 보세요':'대조 완료 · 판정할 도장을 고르세요')
}
function pick(row){
 if(locked||$('#seal')||row.disabled)return
 const [side,j]=row.dataset.id.split('-').map(Number)
 if(s.checked.includes(j))return
 sound('inspect')
 if(selected?.dataset.id===(1-side)+'-'+j){api.check(j);docs();return}
 selected?.classList.remove('chosen')
 selected=row;row.classList.add('chosen')
 hint((side?'인수증':'보관표')+'의 '+labels[j]+' 칸을 눌러 주세요')
}
$('#ask').onclick=()=>{api.tool('asked');docs();say(c.reply);hint(c.risk)}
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
dial((sora?'<div class="still" style="margin:auto;background-position:0 0"></div>':portrait)+'<h2>'+c.name+'</h2><p>'+(api.prior||'')+' “'+(sora?'이거요. 할머니가 손등에도 번호를 써 주셨어요.':c.line)+'”</p><div class="fees">'+c.label+'　/　'+(s.i+1)+'번째 손님</div><button id="take" class="highlight">인수증 받기</button>')
pop.oncancel=e=>{if(!active)e.preventDefault()}
$('#take').onclick=()=>{
 pop.close();active=true;api.ready();sound('page_turn')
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
function inspect(){
 api.tool('opened');docs()
 if(!c.story){
  dial('<h2>'+c.label+'</h2>'+api.art()+'<p class="detail">'+c.record[2]+'</p><button id="shut">책상으로</button>')
  $('#shut').onclick=()=>pop.close()
  return
 }
 const [title,target,guide]=tasks[s.day]
 dial('<h2>'+title+'</h2><div class="under clue'+s.day+'">'+(sora?'':api.art())+'<div id="note">'+api.exhibit+'<div id="carbon"></div></div></div><p id="guide"></p><input id="light" type="range" min="0" max="100" value="'+(s.found?target:0)+'" aria-label="'+title+'"><div id="choice"></div><button id="shut">책상으로</button>')
 $('#shut').onclick=()=>pop.close()
 const slider=$('#light'),choice=$('#choice')
 function reveal(){
  const d=slider.value-target,ok=Math.abs(d)<=6
  $('#note').style.opacity=Math.max(.02,1-Math.abs(d)/30)
  $('.under').style.setProperty('--pos',slider.value+'%')
  $('.under').style.setProperty('--blur',Math.min(8,Math.abs(d)/5)+'px')
  $('#guide').textContent=ok?'기록을 찾았다. '+c.record[2]:guide+(d<0?' →':' ←')
  if(ok&&!s.found){s.found=true;api.save();sound('inspect');progress()}
  choice.innerHTML=!ok?'':s.copied?'사본 보관 완료':s.money<.2?'운영비 부족 · 복사비 100원':'<button id="copy" class="highlight">먹지 맞추기</button>'
  if($('#copy'))$('#copy').onclick=copy
 }
 function copy(){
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
function choose(release){
 if(locked||$('#seal'))return
 if(s.checked.length!==level){progress();return}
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
  }
  $('#recap').innerHTML='<h2>'+(release?'인계':'보류')+' · '+(h.correct?'적정':'감사 지적')+'</h2><p>'+(release?c.after:c.hold)+'</p><div class="fees">'+(h.correct?'':(h.bad.join(' · ')||'인계 가능한 물건 보류')+' · 신뢰 −1<br>')+(h.delta>0?'+':'')+api.won(h.delta)+'원'+(h.copied?' · 사본 확보':c.story?' · 사본 없음':'')+'</div><button id="next">'+(s.i===3?'마감 정산':'다음 손님')+'</button>'+(sora?' <button id="play">장면 다시 보기</button>':'')
  $('#next').onclick=api.advance
  if(sora)$('#play').onclick=recap
 }
 window.scrollTo(0,0);await recap()
}
