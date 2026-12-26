'use strict'
const main=document.querySelector('main')
const journal=document.querySelector('#journal')
const storeKey='tepo-lost-center-1'
const stages=[3,7,12,17,23,29,35]
const chapters=['손잡이 안쪽','작은 꽃','축제의 밤','다시 만난 손님','한 그릇의 기억','비가 그치면','다음 손님']
const tracks=['hi','yes','ok','sad','eat','sleep','tired','no']
const endings=['풍성한 국밥 한 그릇','다시 만나요, 테포','돌아오지 않은 물건','잃어버린 건 누구였을까']
const epilogues=[
 '마지막 급여는 고기가 두 배다. 일주일 동안 처음 보는 손님들한테 내 이름을 몇 번이나 들었는지. 내일은 손님으로 한번 들러 볼까?',
 '문에 새 명패가 걸렸다. 「센터장 테포」. 문을 열자 단골들이 들이닥쳤다. 오늘은 잃어버린 게 없대. 그냥 아침을 같이 먹으러 왔단다.',
 '마지막 버스가 떠났다. 주인을 기다리는 물건 몇 개가 아직 선반에 남았다. 영업일지에 다시 살펴볼 단서들을 적고 불을 껐다.',
 '잃어버렸던 건 내 약속이었다. 축제 날 길을 잃은 소라와 국밥을 나눠 먹으며, 다음 사람에게도 따뜻한 자리를 내주기로 했다. 소라가 빚은 그릇에 국밥을 담는 순간 문이 열렸다. “저기… 길을 잃었어요.” 나는 빈 의자를 당겨 주었다. “잘 왔어. 일단 한 숟갈 먹자.”'
]
let archive={seen:[],awards:[],best:0,collection:[]}
try{Object.assign(archive,JSON.parse(localStorage.getItem(storeKey)))}catch{}
let state=archive.run
const sound=name=>window.TEPO_AUDIO?.play(name)
const buddy=mood=>'<div class="tepo"><img alt="테포" src="'+mood+'.gif"></div>'
const btn=(label,action,primary=false)=>`<button class="${primary?'primary':''}" onclick="${action}">${label}</button>`
const mapLink='<a href="../../index.html">부산 지도</a>'
function save(){
 archive.run=state
 try{localStorage.setItem(storeKey,JSON.stringify(archive))}catch{document.querySelector('#saveError').hidden=false}
}
function panel(mood,heading,text,actions){
 main.innerHTML=`<article class="paper result">${buddy(mood)}<h2>${heading}</h2>${text}<div class="row">${actions}</div></article>`
 window.scrollTo(0,0)
}
function home(){
 document.querySelector('#room').style.filter=''
 const resume=state&&state.page!=='end'
 main.innerHTML=`<article class="paper title">${buddy('hi')}<h1><span>테포네</span>분실물 센터</h1>
 <p>광안리에서 잃어버린 것들</p>
 <div class="row">${btn(resume?(state.practice?'연습 계속하기':(state.day+1)+'일 차 이어하기'):'첫 출근하기',resume?'render()':'start()',true)}
 ${btn('수첩','notes()')}${mapLink}</div>
 <small>일주일의 영업 · 35개의 사연 · 자동 저장</small>
 ${resume?btn('처음부터','restart()'):''}
 ${archive.seen.length&&!resume?btn('무한 영업','start(true)'):''}</article>`
}
function restart(){if(confirm('이번 근무를 처음부터 시작할까요? 수집 기록은 남아요.'))start()}
function start(practice=false){
 state={practice,day:0,index:0,trust:70,bonds:0,history:[],page:'intro',streak:0}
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
 state.page=page;save();render()
}
function award(name){if(!archive.awards.includes(name))archive.awards.push(name)}
function fragments(){return state.history.filter((h,i)=>h.ok&&cases[i].memory).length}
function render(){
 const s=state,x=cases[s.index]
 const room=document.querySelector('#room')
 room.style.filter=['','sepia(.12)','saturate(.86)','sepia(.3)','sepia(.43)','brightness(.68) saturate(.65)','saturate(1.2)'][s.day]
 if(s.page==='intro')return panel('yes',s.practice?'무한 영업':'직원 모집 · 일당 국밥 한 그릇',s.practice?'<p>사건과 물건의 순서가 바뀌어요. 연속으로 정답을 맞혀 기록을 세워 보세요.</p>':'<p>태풍이 지나간 광안리. 나는 국밥 한 그릇에 일주일 동안 분실물 센터를 맡았다.</p><p>첫날부터 내 것과 똑같이 생긴 뚝배기가 와 있었다. 안에는 쪽지 한 장.</p><h2>“꼭 테포에게 돌려주세요.”</h2><p>누가 보낸 거지?</p>',btn('문 열기',"go('play')",true))
 if(s.page==='end')return panel(s.ending===2?'sad':'eat',endings[s.ending],`<p>${epilogues[s.ending]}</p><small>신뢰 ${s.trust} · 인연 ${s.bonds} · 기억 ${fragments()}/7</small>`,btn('수첩','notes()')+btn('다시 출근','start()')+btn('무한 영업','start(true)',true)+mapLink)
 if(s.page==='fail')return panel('tired','오늘은 잠깐 쉬자','<p>신뢰가 바닥났어요. 접수 기록을 살펴보고 오늘 아침부터 다시 도전하세요.</p>',btn('수첩','notes()')+btn('오늘 다시 시작','retry()',true))
 if(s.page==='night')return panel('eat',`${s.day+1}일 차 · 영업 종료`,`<p>${s.history.at(-1).ok?x.memory:'오늘의 기억 조각은 놓쳤다. 오늘 아침으로 돌아가 다시 조사할 수 있다.'}</p><small>국밥 한 그릇 수령 · 기억 ${fragments()}/7</small>`,btn('오늘 다시 하기','retry()')+btn('수첩','notes()')+btn(s.day===6?'마지막 쪽지':'다음 날','tomorrow()',true))
 if(s.page==='result'){
 const h=s.last
 return panel(h.ok?'ok':'sad',h.ok?(h.pick===-1?'보류가 맞았어!':'주인을 찾았어!'):'다시 살펴볼 걸…',`<p>${h.ok?x.after:'접수 기록을 다시 확인해 보니 증언과 다른 부분이 있었어.'}</p><p>${x.why}</p><small>${s.practice?'현재 '+s.streak+'연속 · 최고 '+archive.best:'신뢰 '+s.trust+' ('+(h.delta>=0?'+':'')+h.delta+') · 인연 '+s.bonds}</small>`,btn('수첩','notes()')+btn('다음','advance()',true)+(s.practice?btn('영업 끝내기','leavePractice()'):''))
 }
 desk()
}
function leavePractice(){state=null;save();home()}
function desk(){
 const s=state,x=cases[s.index],shown=s.shown||[],order=s.order||[0,1,2]
 const progress=s.practice?'연속 '+s.streak:(s.index+1-(stages[s.day-1]||0))+' / '+(stages[s.day]-(stages[s.day-1]||0))
 const selected=s.selected!=null,ready=s.asked&&selected
 const cards=order.map((j,k)=>{
 const [name,face,hidden]=x.options[j]
 return `<button class="${s.selected===j?'active':''}" onclick="inspect(${j})" aria-pressed="${s.selected===j}"><em>${'ABC'[k]}</em>${objectArt(x.item,j,name,face,shown.includes(j)?hidden:"")}<strong>${name}</strong><small>${face}</small><div class="clue">${shown.includes(j)?hidden:'＋ 자세히 보기'}</div></button>`
 }).join('')
 main.innerHTML=`<nav><span>${s.practice?'무한 영업':(s.day+1)+'일 차 · '+chapters[s.day]}　${progress}</span><b>${s.practice?'최고 '+archive.best:'신뢰 '+s.trust+'　기억 '+fragments()+'/7'}</b><div class="row">${btn('수첩','notes()')}${btn('메뉴','home()')}</div></nav>
 <div class="scene">${guestArt(x.guest)}<div class="bubble"><strong>${x.guest}</strong><p>${x.intro}</p>
 ${s.asked?'<div class="answer">'+x.reply+'</div>':btn('질문 · '+x.question,'ask()',true)}</div>${buddy(s.asked?'yes':'sleep')}</div>
 <div class="desk"><div class="hint">${!s.asked?'손님에게 질문해 특징을 알아내세요.':shown.length<3?'물건을 눌러 단서를 비교하세요.':'해당하는 물건이 없으면 보류하세요.'}</div><div class="tray">${cards}</div><div class="row">
 ${ready?btn('보류하기','judge(-1)')+btn('선택한 '+ 'ABC'[order.indexOf(s.selected)]+' 전달하기','judge(state.selected)',true):'<span class="hint">질문과 물건 조사를 마치면 판정할 수 있어요.</span>'}</div></div>`
}
function ask(){state.asked=true;sound('radio_send');save();desk()}
function inspect(j){
 state.selected=j
 state.shown??=[]
 if(!state.shown.includes(j))state.shown.push(j)
 const key=cases[state.index].item
 sound(({우산:'paper_open',모자:'bag_close',장갑:'bag_close',사진:'card_slide',지갑:'wallet_open',열쇠:'lock_tap',안경:'frame_tap',수첩:'page_turn',가방:'bag_open',무전기:'radio_on',카메라:'computer_off',뚝배기:'pottery',시계:'ui_click',인형:'wallet_close',편지:'cash_rustle'})[key])
 save();desk()
}
function judge(pick){
 const s=state,x=cases[s.index]
 if(s.page!=='play'||!s.asked||s.selected==null)return
 const ok=x.correct===pick
 sound(ok?'bag_collect':'error')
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
 s.index=stages[s.day-1]||0;s.history.length=s.index
 ;[s.trust,s.bonds]=s.checkpoint
 go('play')
}
function tomorrow(){
 const s=state
 if(s.day<6){
 s.day++;s.index++;s.checkpoint=[s.trust,s.bonds];go('play');return
 }
 s.ending=fragments()===7&&s.trust>=50?3:s.trust<50||!s.last.ok?2:s.trust>=85&&s.bonds>=15?1:0
 if(!archive.seen.includes(s.ending))archive.seen.push(s.ending)
 if(s.ending===3)award('한 그릇 더')
 if(archive.seen.length===4)award('네 가지 결말')
 go('end')
}
function notes(){
 sound('page_turn')
 const logs=state&&!state.practice?state.history.map((h,i)=>'<section><b>'+ (i+1)+'. '+cases[i].guest+' · '+cases[i].item+' · '+(h.ok?'해결':'미해결')+'</b><br>'+cases[i].why+(h.ok&&cases[i].memory?'<p class="answer">'+cases[i].memory+'</p>':'')+'</section>').reverse().join(''):''
 journal.innerHTML=`<h2>테포의 수첩</h2><p>맞히면 신뢰 +3, 올바른 보류 +1, 실수 −10.<br>세 개 모두 조사하고 맞히면 인연 +1.<br>매일 마지막 사건을 해결하면 기억 한 조각!</p><details><summary>도감 ${archive.collection.length}/15 · 업적 ${archive.awards.length}/15 · 엔딩 ${archive.seen.length}/4</summary>
 ${archive.collection.map(i=>objectArt(i,0)).join('')}<p>${archive.awards.join(' · ')}</p>${endings.map((e,i)=>archive.seen.includes(i)?e:'???').join(' / ')}</details>${logs}${btn('수첩 닫기','journal.close()',true)}`
 journal.showModal();journal.scrollTop=0
}
home()
