'use strict'
const main=document.querySelector('main')
const journal=document.querySelector('#journal')
const storeKey='tepo-lost-center-1'
const stages=[3,7,12,17,23,29,35]
const chapters=evenings.map(e=>e[0])
const endings=['이어 붙인 일지','저녁 여섯 시의 당번','닫힌 창구','한 사람 더']
const epilogues=[
'역무원이 낡은 일지를 받아 들었다. 새 양식엔 연락한 시각과 만난 시각이 따로 있었다. 소라는 마지막 줄에 자기 이름을 썼다. “여긴 제가 직접 써야죠.”',
'다음 주, 포장마차 옆에 접이식 탁자가 생겼다. 첫 당번은 나와 미자다. 소라가 시계를 보더니 말했다. “여섯 시예요. 오늘은 테포가 먼저 와 있네요.”',
'빈 상자는 역으로 갔다. 주인을 찾지 못한 물건의 번호를 하나씩 옮겨 적었다. 소라가 떠난 뒤에도 나는 자리를 지켰다. 기다린다는 게 이렇게 긴 일인지 몰랐다.',
'일곱 조각을 붙인 일지 맨 뒤에 소라가 한 줄을 더 적었다. ‘그날 미자 아주머니는 내 국밥을 세 번 데워 줬다.’ 탁자 앞에 한 아이가 멈춰 섰다. “엄마한테 전화했는데, 아직 안 와요.” 나는 당번에게 전화를 맡기고 옆에 앉았다. “같이 기다리자. 국밥 먹을래?”'
]
let archive={seen:[],awards:[],best:0,collection:[]}
try{Object.assign(archive,JSON.parse(localStorage.getItem(storeKey)))}catch{}
let state=archive.run
if(state&&state.step==null)state.step=0
const btn=(label,action,primary=false)=>`<button class="${primary?'primary':''}" onclick="${action}">${label}</button>`
const mapLink='<a href="../../index.html">부산 지도</a>'
function save(){
 archive.run=state
 try{localStorage.setItem(storeKey,JSON.stringify(archive))}catch{document.querySelector('#saveError').hidden=false}
}
function panel(mood,heading,text,actions){
 main.innerHTML=`<article class="paper result"><small>광안리 분실물 센터</small><h2>${heading}</h2>${text}<div class="row">${actions}</div></article>`
 window.scrollTo(0,0)
}
function recap(){
 journal.innerHTML='<button class="close" onclick="journal.close()">닫기</button><h2>사라진 92분</h2>'+opening.map(([date,title,body])=>'<section><small>'+date+'</small><h3>'+title+'</h3><p>'+body+'</p></section>').join('')
 journal.showModal();journal.scrollTop=0
}
function home(){
 document.body.className='home'
 document.querySelector('#room').style.filter=''
 const resume=state&&state.page!=='end'
 main.innerHTML=`<article class="paper title"><small>부산 · 광안리　/　여름의 끝</small><h1><span>테포네</span>분실물 센터</h1>
 <p>한 시간 삼십이 분, 기록에서 사라진 아이</p>
 <div class="row">${btn(resume?(state.practice?'연습 계속하기':(state.day+1)+'일 차 이어하기'):'이야기 시작',resume?'render()':'start()',true)}
 ${btn('수첩','notes()')}${mapLink}</div>
 <small>7일간의 기록　 ·　 자동 저장</small>
 ${resume?'<div class="row">'+btn('프롤로그 읽기','recap()')+btn('처음부터','restart()')+'</div>':''}
 ${archive.seen.length&&!resume?btn('무한 영업','start(true)'):''}</article>`
}
function restart(){if(confirm('이번 근무를 처음부터 시작할까요? 수집 기록은 남아요.'))start()}
function start(practice=false){
 state={step:0,decisions:[],practice,day:0,index:0,trust:70,bonds:0,history:[],page:'intro',streak:0}
 state.checkpoint=[70,0]
 if(practice)nextPractice()
 save();render()
}
function nextPractice(){
 const pool=cases.map((x,i)=>i).filter(i=>!cases[i].memory&&i!==state.index)
 state.index=pool[Math.floor(Math.random()*pool.length)]
 state.order=[0,1,2]
 for(let j=2;j>0;j--){const k=Math.floor(Math.random()*(j+1));[state.order[j],state.order[k]]=[state.order[k],state.order[j]]}
}
function go(page){
 window.scrollTo(0,0);state.page=page;save();render()
}
function award(name){if(!archive.awards.includes(name))archive.awards.push(name)}
function fragments(){return state.history.filter((h,i)=>h.ok&&cases[i].memory).length}
function render(){
 const s=state,x=cases[s.index]
 document.body.className=(s.page==='intro'&&(s.step||0)<3||['night','reply'].includes(s.page))?'night':'light'
 if(['intro','night','reply'].includes(s.page)&&!s.practice)return storyScreen()
 if(s.page==='intro')return panel('','무한 영업','<p>순서가 바뀐 물건을 조사해 연속 해결 기록에 도전하세요.</p>',btn('문 열기',"go('play')",true))
 if(s.page==='end')return panel(s.ending===2?'sad':'eat',endings[s.ending],`<p>${epilogues[s.ending]}</p><p>${s.decisions?.[3]===0? "소라가 돌아보며 말했다. “그날 미안하다고 해 줘서 고마웠어요.”":"나는 소라에게 편지를 썼다. ‘그날 돌아오지 않아서 미안해.’"}</p><small>신뢰 ${s.trust} · 인연 ${s.bonds} · 기억 ${fragments()}/7</small>`,btn('수첩','notes()')+btn('다시 출근','start()')+btn('무한 영업','start(true)',true)+mapLink)
 if(s.page==='fail')return panel('tired','오늘은 잠깐 쉬자','<p>신뢰가 바닥났어요. 접수 기록을 살펴보고 오늘 아침부터 다시 도전하세요.</p>',btn('수첩','notes()')+btn('오늘 다시 시작','retry()',true))

 if(s.page==='result'){
 const h=s.last
 return panel(h.ok?'ok':'sad',h.ok?(h.pick===-1?'보류가 맞았어!':'주인을 찾았어!'):'다시 살펴볼 걸…',`<p>${h.ok?x.after:'접수 기록을 다시 확인해 보니 증언과 다른 부분이 있었어.'}</p><p>${x.why}</p><small>${s.practice?'현재 '+s.streak+'연속 · 최고 '+archive.best:'신뢰 '+s.trust+' ('+(h.delta>=0?'+':'')+h.delta+') · 인연 '+s.bonds}</small>`,btn('수첩','notes()')+btn('다음','advance()',true)+(s.practice?btn('영업 끝내기','leavePractice()'):''))
 }
 desk()
}
function leavePractice(){state=null;save();home()}
function portrait(i){
 const id=[0,1,2,3,4,5,6,7,8,9,10,11,5,12,3,0,2,13,14,1,15,16,10,17,18,4,19,20,2,9,21,5,22,0,23][i]
 const face=n=>'<span class="face" style="background-position:'+n%6*20+'% '+Math.floor(n/6)*100/3+'%"></span>'
 return '<div class="person">'+face(id)+(i===14?face(9):'')+'</div>'
}
function compare(){
 const s=state,x=cases[s.index]
 journal.innerHTML='<button class="close" onclick="journal.close()">닫기</button><h2>단서 대조</h2><p>'+x.intro+'</p><p class="answer">'+x.reply+'</p>'+(s.order||[0,1,2]).map((j,k)=>{
 const [name,face,detail]=x.options[j]
 return '<button class="compare" onclick="inspect('+j+');journal.close()">'+objectArt(x.item,j,name,face,detail)+'<span><strong>'+'ABC'[k]+'　'+name+' · '+face+'</strong><br>'+detail+'</span></button>'
 }).join('')
 journal.showModal();journal.scrollTop=0
}
function desk(){
 document.body.className="play"
 const s=state,x=cases[s.index],shown=s.shown||[],order=s.order||[0,1,2]
 const progress=s.practice?'연속 '+s.streak:(s.index+1-(stages[s.day-1]||0))+' / '+(stages[s.day]-(stages[s.day-1]||0))
 const selected=s.selected!=null,ready=s.asked&&selected&&shown.length===3
 const cards=order.map((j,k)=>{
 const [name,face,hidden]=x.options[j]
 const seen=shown.includes(j)
 return `<button class="${s.selected===j?'active':''}" onclick="inspect(${j})" aria-pressed="${s.selected===j}"><em>${'ABC'[k]}</em>${objectArt(x.item,j,name,face,seen?hidden:"")}<strong>${name}</strong><small>${face}</small><div class="clue">${seen?hidden:'＋ 조사하기'}</div></button>`
 }).join('')
 main.innerHTML=`<nav><span>${s.practice?'무한 영업':(s.day+1)+'일 차 · '+chapters[s.day]}　${progress}</span><b>${s.practice?'최고 '+archive.best:'신뢰 '+s.trust+'　기억 '+fragments()+'/7'}</b><div class="row">${btn('수첩','notes()')}${btn('메뉴','home()')}</div></nav>
 <div class="scene"><div class="bubble">${portrait(s.index)}<small>접수 No. ${String(s.index+1).padStart(2,'0')}　/　${x.guest}</small>
 ${!s.practice&&!s.asked&&contextLine(s.index)?'<aside>'+contextLine(s.index)+'</aside>':''}<p>“${x.intro}”</p>
 ${s.asked?'<div class="answer"><b>증언</b>　'+x.reply+'</div>':btn('묻기　'+x.question,'ask()',true)}</div></div>
 <div class="desk"><div class="hint">${!s.asked?'먼저 손님의 이야기를 들어 보세요':shown.length<3?'물건을 눌러 증언과 대조하세요　'+shown.length+' / 3':'전달할 물건을 선택하세요 · 모두 다르면 보류'}</div><div class="tray">${cards}</div><div class="row">
 ${ready?btn('단서 대조','compare()')+btn('보류하기','judge(-1)')+btn(''+ 'ABC'[order.indexOf(s.selected)]+' 전달하기','judge(state.selected)',true):'<span class="hint">조사한 물건의 단서는 계속 표시됩니다.</span>'}</div></div>`
}
function ask(){state.asked=true;save();desk()}
function inspect(j){
 state.selected=j
 state.shown??=[]
 if(!state.shown.includes(j)){state.shown.push(j);sound('inspect')}
 save();desk()
}
function judge(pick){
 const s=state,x=cases[s.index]
 if(s.page!=='play'||!s.asked||s.selected==null||s.shown.length<3)return
 const ok=x.correct===pick
 if(ok)sound('bag_collect')
 const previous=s.trust
 if(s.practice){
 s.streak=ok?s.streak+1:0;archive.best=Math.max(archive.best,s.streak)
 if(s.streak>=5)award('다섯 번 연속')
 }else{
 s.trust=Math.max(0,Math.min(100,s.trust+(ok?(pick===-1?1:3):-10)))
 if(ok&&s.shown.length===3)s.bonds++
 if(ok)award('첫 인계')
 if(ok&&pick===-1)award('신중한 보류')
 if(s.trust===100)award('믿음직한 테포')
 if(s.bonds>=10)award('꼼꼼한 조사원')
 if(ok&&!archive.collection.includes(x.item))archive.collection.push(x.item)
 }
 s.last={ok,pick,delta:s.trust-previous}
 if(!s.practice)s.history.push(s.last)
 s.asked=false;s.selected=null;s.shown=[]
 go('result')
}
function advance(){
 const s=state
 if(s.practice)nextPractice()
 else if(!s.trust)return go('fail')
 else if(s.index+1===stages[s.day]){
 award((s.day+1)+'일 차 퇴근')
 if(fragments()===7)award('일곱 조각')
 return go('night')
 }else s.index++
 go('play')
}
function retry(){
 const s=state
 if(s.decisions)s.decisions=s.decisions.slice(0,s.day)
 s.index=stages[s.day-1]||0;s.history.length=s.index
 ;[s.trust,s.bonds]=s.checkpoint
 go('play')
}
function tomorrow(){
 const s=state
 if(s.day<6){
 s.day++;s.index++;s.checkpoint=[s.trust,s.bonds];go('play');return
 }
 const table=s.decisions?.[6]===0
 s.ending=s.trust<50||!s.last.ok?2:table&&fragments()===7&&countCare()>=4?3:table?1:0
 if(!archive.seen.includes(s.ending))archive.seen.push(s.ending)
 if(s.ending===3)award('한 사람 더')
 if(archive.seen.length===4)award('네 가지 결말')
 go('end')
}
function notes(){
 sound('page_turn')
 const logs=state&&!state.practice?state.history.map((h,i)=>'<section><b>'+ (i+1)+'. '+cases[i].guest+' · '+cases[i].item+' · '+(h.ok?'해결':'미해결')+'</b><br>'+cases[i].why+(h.ok&&cases[i].memory?'<p class="answer">'+cases[i].memory+'</p>':'')+'</section>').reverse().join(''):''
 journal.innerHTML=`<button class="close" onclick="journal.close()">닫기</button><h2>테포의 수첩</h2><p>맞히면 신뢰 +3, 올바른 보류 +1, 실수 −10.<br>사건을 해결하면 인연 +1.<br>매일 마지막 사건을 해결하면 기억 한 조각!<br>매일 밤의 선택이 대화와 결말에 남아요.</p><details><summary>도감 ${archive.collection.length}/15 · 업적 ${archive.awards.length}/15 · 엔딩 ${archive.seen.length}/4</summary>
 ${archive.collection.map(i=>objectArt(i,0)).join('')}<p>${archive.awards.join(' · ')}</p>${endings.map((e,i)=>archive.seen.includes(i)?e:'???').join(' / ')}</details>${state&&!state.practice?(state.decisions||[]).map((n,i)=>n==null?'':'<section><b>'+(i+1)+'일 밤 · '+evenings[i][3+n]+'</b><p>'+responses[i][n]+'</p></section>').join(''):''}${logs}${btn('수첩 닫기','journal.close()',true)}`
 journal.showModal();journal.scrollTop=0
}
home()
