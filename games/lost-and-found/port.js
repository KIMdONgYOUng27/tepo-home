'use strict'
const days=window.PORT_DAYS,main=document.querySelector('main'),book=document.querySelector('#log')
const $=sel=>document.querySelector(sel)
const act=(name,js,cls='',off=false)=>`<button class="${cls}" onclick="${js}" ${off?'disabled':''}>${name}</button>`
const key='gwangan-87-1'
// Legacy saves keep their balance in 500-won units. Round small purchases to whole won.
const won=value=>Math.round(value*500).toLocaleString('ko-KR')
const copyCost=0.2, mealCost=2
let s=null,menu=true,busy=false
try{s=JSON.parse(localStorage.getItem(key))}catch{}
function save(){try{localStorage.setItem(key,JSON.stringify(s))}catch{$('#warning').hidden=false}}
function show(page){s.page=page;save();render()}
function title(){
 menu=true
 document.body.className='cover'
 main.innerHTML=`<section class="splash"><div class="date">1987　 /　 광안항 제3부두</div><h1>테포네<br>분실물 센터</h1><h2>사라진 92분</h2><p>장부에는 아무도 없었다.<br>막차에는 열두 명이 타고 있었다.</p><div class="buttons">${s?act(s.page==='end'?'결말 보기':(s.day+1)+'일 차 이어하기','render()','gold'):''}${act(s?'새 근무':'야간 근무 시작','newRun()',s?'':'gold')}<a href="pixel/">픽셀판 092 체험</a><a href="../../">부산 지도</a></div><small>일곱 번의 밤　·　자동 저장　·　가상의 광안항</small></section>`
}
function newRun(){
 if(s&&s.page!=='end'&&!confirm('진행 중인 야간 근무를 처음부터 시작할까요?'))return
 s={day:0,i:0,money:5,trust:3,history:[],meals:0,copies:[],errors:0,checked:[],time:0}
 show('intro')
}
const cur=()=>days[s.day].cases[s.queue?.[s.i]??s.i]
const level=()=>Math.min(3,s.day+1)
const rules=()=>['보관번호','발견 부두','비밀 특징'].slice(0,level()).join(' · ')+(s.day>=3?' / 3부두는 항무실 확인 필수':'')+(s.day>=4?' / 오늘의 유효 인장만 인계':'')
const marks=['갈매기','닻','등대']
const legalSeal=()=>marks[(s.day+1)%3]
const seal=()=>marks[(s.day+1+(s.day>=4&&s.queue[s.i]===[2,0,2][s.day-4]?1:0))%3]
const radioNeeded=()=>s.day>=3&&cur().record[1]==='3부두'
const heading=()=>`<header><b>제3부두　/　${s.day+1}일 차</b><span>운영비 ${won(s.money)}원　신뢰 ${s.trust}</span>${act('기록철','journal()')}${act('메뉴','title()')}</header>`
function paper(tag,head,body,buttons){
 main.innerHTML=heading()+`<article class="sheet"><div class="date">${tag}</div><h2>${head}</h2>${body}<div class="buttons">${buttons}</div></article>`
}
function render(){
 busy=false;menu=false;document.body.className=s.page
 window.scrollTo(0,0)
 const day=days[s.day]
 switch(s.page){
 case 'intro':
 return paper('태풍이 지나간 밤　 /　 19:40','보호자 연락표',`<p>“테포야, 소라 할머니랑 연락됐어. 여기에 확인 도장 좀.”</p><p>해솔 소장이 종이를 받쳐 줬다. 도장을 찍고 나니 종이 한 귀퉁이가 손에 걸렸다. 창문 아래에서 노란 우산 끝이 한 번, 두 번 바닥을 쳤다.</p><div class="stub">3부두 대기실　 ·　 <strong>보호자 연락 완료</strong><br>확인자　테포　　19시 40분</div>`,act('먹물이 번진 모서리를 접어 둔다','sign(true)','red')+act('우산 소리를 쫓아 나간다','sign(false)'))
 case 'bus':
 paper('같은 밤　 /　 21:12','마지막 버스',`<p>${s.signed?'접힌 종이 밑에 푸른 얼룩이 묻었다. 난 밥풀인 줄 알았다.':'우산을 두드린 건 소라였다. “테포야, 할머니 오실 때까지 같이 있어 줄래요?”'}</p>${lastBus()}<p>“테포야, 이 사람들 명부엔 왜 아무도 없어?”</p>`,act('명부를 펼친다',"show('brief')",'gold'))
 return runBus()
 case 'brief':
 return paper('광안항 야간 공보　/　철거까지 '+(7-s.day)+'일',day.title,`<p>${day.news}</p><div class="stub"><strong>오늘의 대조 항목</strong><br>${rules()}${s.day>=4?'<br>유효 인장　【'+legalSeal()+'】':''}</div><p>${day.rule}</p>${s.day===0?'<p>왼쪽 인수증과 오른쪽 보관표에서 같은 항목을 차례로 눌러 보자. 규정이 모두 맞으면 인계, 하나라도 다르면 보류한다. 노란 실이 달린 물건은 100원을 들여 먹지 사본을 남길 수 있다.</p><p>정시 처리 +1,000원, 오판 −1,000원. 매일 운영비 3,000원. 손님 4명이 시간을 나눠 쓴다. 인수증을 받은 뒤부터 도장을 찍을 때까지 시간이 흐른다.</p>':'<p>오늘도 미자가 국밥을 끓인다. 어제까지 남겨 둔 자리 '+s.meals+'개 · 확보한 사본 '+s.copies.length+'장.</p>'}`,act('창구 열기　'+(s.relaxed?'시간 제한 없음':'제한 '+limit()+'초'),'begin()','gold')+act(s.relaxed?'시간 제한 켜기':'시간 제한 끄기','s.relaxed=!s.relaxed;show(\'brief\')'))
 case 'work':return work()
 case 'receipt':return receipt()
 case 'night':return settlement()
 case 'final':return final()
 case 'end':return ending()
 }
}
function sign(v){s.signed=v;sound('bag_collect');show('bus')}
function limit(){return [180,165,190,185,180,165,150][s.day]}
function begin(){
 s.queue=[0,1,2,3]
 const end=s.day===6||s.day===0?2:3
 for(let i=end;i>0;i--){let j=Math.floor(Math.random()*(i+1));[s.queue[i],s.queue[j]]=[s.queue[j],s.queue[i]]}
 if(!s.day&&s.queue[0]===1)[s.queue[0],s.queue[1]]=[s.queue[1],s.queue[0]]
 s.time=limit();s.i=0;s.startMoney=s.money;s.daily=0;clearCase();show('work')}
function clearCase(){
 s.found=false;s.checked=[];s.asked=s.opened=s.radio=s.copied=s.fed=false
}
function face(id){return '<div class="face" style="background-position:'+id%6*20+'% '+Math.floor(id/6)*100/3+'%"></div>'}
function prior(){
 const prev=s.history.filter(h=>h.name===cur().name).at(-1)
 return !prev?'':prev.fed?'지난번 국밥값이라며 빈 그릇을 조심스레 내려놓는다.':prev.release?'지난 인수증을 반듯하게 접어 내민다.':'지난번 보류표를 쥔 손이 한동안 펴지지 않는다.'
}
const exhibits=[
 '미자네 열두 자리 · 아홉 시가 넘어도 불 켜 둘 것.',
 '20시 03분 · 대기실 창가에 놓인 그릇 열둘.',
 '19시 40분 보호자 연락 · 19시 43분 차량 요청 재송신.',
 '토끼 왼발의 먹지 · 아래 종이에도 같은 자국이 남았다.',
 '712호 배차 수첩 · 병원행 뒤에 한 줄 더 그어진 운행란.',
 '712호 · 21시 12분, 3부두 열두 분 모두 탑승.',
 '병원 먼저. 3부두는 내가 돌아올 것. 해솔. / 돌아오면 같이 밥 먹자. 테포.'
]
let deskReady=false
function work(){
 deskReady=false
 main.innerHTML='<iframe title="광안항 조사 창구" src="pixel/?shift=2"></iframe>'
 const frame=$('iframe')
 const current=()=>frame.isConnected&&!menu&&s.page==='work'&&!busy
 window.counter={
  s,c:cur(),level:level(),prior:prior(),radio:radioNeeded(),seal:seal(),legal:legalSeal(),
  exhibit:exhibits[s.day],art:()=>objectArt(cur().item,0,cur().label,'',s.opened?cur().record[2]:''),
  ready(){if(current()){deskReady=true;tick()}},
  check(j){if(current()&&!s.checked.includes(j)){s.checked.push(j);save()}},
  tool(k){if(current())tool(k)},
  stamp(v){if(current()&&s.checked.length===level())return stamp(v)},
  journal,title,save,won,advance,sound,volume,setVolume
 }
}
function tool(k){
 if(s[k]||busy)return
 if(k==='fed'||k==='copied'){
 const cost=k==='copied'?copyCost:mealCost
 if(s.money<cost)return
 s.money=Math.round((s.money-cost)*500)/500
 if(k==='copied')s.copies.push(s.day)
 else{s.meals++;s.trust++}

 }
 if(k==='radio')s.time=Math.max(0,s.time-5)
 s[k]=true;if(k!=='asked')sound('page_turn')
 save();tick()
}
function tick(){
 const clock=$('iframe')?.contentDocument?.querySelector('.time')
 if(clock)clock.textContent=s.relaxed?'자율 근무':s.time?s.time+'초':'연장 · 무급'
}
setInterval(()=>{

 if(deskReady&&!menu&&s.page==='work'&&!busy&&!s.relaxed&&!document.hidden&&!book.open&&s.time>0){s.time--;tick();save()}
},1000)
function violations(){
 const c=cur(),list=['보관번호','발견 부두','비밀 특징'].slice(0,level()).filter((_,j)=>c.claim[j]!==c.record[j])
 if(s.day>=4&&seal()!==legalSeal())list.push('폐기된 인장 '+seal())
 return list
}
function stamp(release){
 if(busy||s.page!=='work')return
 const c=cur(),bad=violations()
 if(release&&radioNeeded()&&!s.radio)bad.push('항무실 확인 누락')
 const correct=release===!bad.length
 const delta=correct?(s.time||s.relaxed?2:0):-2
 s.money=Math.round((s.money+delta)*500)/500
 if(!correct){s.errors++;s.daily++;s.trust=Math.max(0,s.trust-1)}
 s.history.push({day:s.day,i:s.queue[s.i],name:c.name,release,correct,delta,bad,fed:s.fed,copied:s.copied})
 busy=true;s.page='receipt';save()
 sound('bag_collect')
 return s.history.at(-1)
}
function receipt(){
 const h=s.history.at(-1),c=cur()
 paper('처리표　/　'+(h.release?'인계':'보류')+'　·　'+(h.correct?'적정':'감사 지적'),c.name,`<div class="quote">${face(c.id)}<p>${h.release?c.after:c.hold}</p></div>
 <div class="meter"><span>${h.delta>0?'+':''}${won(h.delta)}원　${h.correct?'':'신뢰 −1'}</span><span>${h.copied?'사본 확보':c.story?'사본 없음':''} ${h.fed?'· 국밥 전달':''}</span></div>
 ${!h.correct?'<small>감사 사유　'+(h.bad.join(' · ')||'인계 가능한 물건 보류')+'</small>':''}`,act(s.i===3?'마감 정산':'다음 손님','advance()','gold'))
}
function advance(){
 if(s.i===3){s.money=Math.round((s.money-6)*500)/500;show('night')}
 else{s.i++;clearCase();show('work')}
}
function settlement(){
 const d=days[s.day]
 paper('정산서　 /　 '+(s.day+1)+'일 차','창구의 불을 끄고',`<p>${s.day===0&&s.history.at(-1).release?d.night.replace('내 뚝배기 안에 소라가 접은 종이배가 떠 있다.','소라가 우산을 가져간 자리, 창틀에 종이배가 끼어 있다.'):d.night}</p><div class="stub">시작 ${won(s.startMoney)}원　·　지적 ${s.daily}건　·　운영비 −3,000원<br>남은 돈 ${won(s.money)}원　/　증거 사본 ${s.copies.length}장</div>
 <p>${s.money<0?'전기료가 밀려 미자가 외상 장부를 꺼냈다. 적자를 안고 공청회에 가면 센터를 지킬 수 없다.':'쌀 한 되를 사면 내일도 식탁에 한 자리를 더 낼 수 있다. 돈을 남기면 사본을 뜰 여유가 생긴다.'}</p>`,act('쌀 사기　−1,000원 · 신뢰 +2','nextDay(true)','gold',s.money<2)+act(s.day===6?'공청회로':'장부를 닫는다','nextDay(false)'))
}
function nextDay(rice){
 if(rice&&s.money>=2){s.money=Math.round((s.money-2)*500)/500;s.meals++;s.trust+=2}
 if(s.day===6){s.order=[];show('final');return}
 s.day++;show('brief')
}
const puzzle=['19:40　빈자리 확인서','19:43　차량 요청 재송신','21:12　마지막 승차권']
function final(){
 const ok=s.order.join()==='0,1,2'
 paper('철거 공청회　 /　 입증 자료 '+s.copies.length+'장','사라진 92분',`<p>“이 세 장의 순서대로 증언해 주세요.” 소라가 내 앞으로 종이를 밀었다. “그리고 그날 도장이 왜 찍혔는지도요.”</p>
 <div class="stub">${s.order.map(i=>puzzle[i]).join('<br>')||'이른 시각부터 기록을 배열하세요.'}</div><div class="buttons">${[2,0,1].filter(i=>!s.order.includes(i)).map(i=>act(puzzle[i],'s.order.push('+i+');show("final")'.replaceAll('"',"'"))).join('')}${act('다시 배열',"s.order=[];show('final')")}</div>
 <p>${ok?'내 이름이 찍힌 확인서도 공개 자료에 포함된다. 경민의 이름을 가리려면 사본 6장과 1,000원이 필요하다. 실명 공개 시 경민의 면허가 회수된다.':s.order.length===3?'증언의 시간이 뒤섞였다. 다시 배열하자.':'사본 네 장 이상과 신뢰 5 이상, 미납금이 없으면 주민들이 함께 증언할 수 있다.'}</p>`,act('실명 공개','finish(true)','gold',!ok)+act('기사 익명 처리 후 공개','finish(true,true)','',!ok||s.copies.length<6||s.money<2)+act('봉인하고 인계','finish(false)','',!ok))
}
function finish(publish,protect=false){
 s.protect=protect;s.publish=publish
 if(protect)s.money=Math.round((s.money-2)*500)/500
 s.ending=!publish?0:s.copies.length<4?1:s.money<0||s.trust<5?2:3
 show('end')
}
function ending(){
 const [name,body]=[
 ['봉인된 상자','철거는 예정대로 시작됐다. 역 뒤편에 작은 국밥집을 열었다. 손님은 열두 명. 소라는 끝내 수저를 들지 않았다. “다음에는 우리한테도 물어봐 줘요.”'],
 ['증언 한 사람','내 이름이 신문에 실렸다. 증거가 모자라 명부는 바뀌지 않았다. 첫차를 타고 옛 손님들을 찾아 나섰다. 이번에는 내 쪽이 문을 두드릴 차례였다.'],
 ['열두 개의 이름','명부가 정정됐다. 하지만 센터의 불은 꺼졌다. 광안항에서 마지막으로 떠나는 배 위에서 소라가 종이컵 두 개에 국밥을 나눠 담았다. 내 몫이 더 많았다.'],
 ['열세 번째 의자','주민들이 의자를 들고 공청회장에 왔다. 열두 명의 거처가 돌아왔고, 낡은 대기실은 주민 식당이 됐다. 소라가 의자 하나를 더 꺼냈다. “그건 누구 거야?” “다음에 올 사람. 우리처럼 숫자에서 빠질까 봐.”']
 ][s.ending]
 paper('광안항　 /　 결말 '+(s.ending+1)+' · 4',name,`<p>${s.signed?'접어 둔 모서리의 먹지를 내밀었다. 한 번 찍은 도장으로 두 장의 문서가 만들어졌다.':'나는 소라의 손을 잡고 나갔던 일을 말했다. 연락을 확인한 내 도장이 왜 폐쇄표에 찍혔는지, 이제야 알았다.'}</p><p>${body}</p><p>${s.publish?(s.protect?'경민의 이름을 가리고 사본을 교차 검증했다. 다음 아침, 712호가 같은 정류장에 섰다.':'명단을 실은 신문 옆에 경민의 면허 회수 통지서가 놓여 있었다. “내 딸 살려 준 사람 얘기도 했지?”'):'경민은 면허를 지켰지만 해솔이 병원으로 보낸 첫차의 진실도 묻혔다.'}</p><div class="stub">사본 ${s.copies.length}장　·　국밥 ${s.meals}그릇　·　신뢰 ${s.trust}<br>감사 지적 ${s.errors}건　·　운영비 ${won(s.money)}원</div>`,act('다른 선택으로 시작','newRun()','gold')+act('기록철','journal()'))
}
function journal(){
 book.innerHTML=act('닫기','book.close()')+'<h2>야간 기록철</h2><p>'+rules()+(s.day>=4?' · 유효 인장 '+legalSeal():'')+'</p><p>현재 대조 항목이 모두 같으면 인계합니다. 다른 항목이 있거나 인장이 무효면 보류합니다. 4일 차부터 3부두 물건은 인계 전 항무실에 확인하세요.</p><p>정시 적정 +1,000원 · 오판 −1,000원과 신뢰 −1 · 마감 −3,000원. 국밥 1,000원 · 신뢰 +1. 사본 100원. 노란 실 사본 4장과 신뢰 5 이상, 잔액 0원 이상을 확보하세요.</p><h3>공청회 사본　'+s.copies.length+' / 7</h3>'+s.history.filter(h=>h.copied).map(h=>{const c=days[h.day].cases[h.i];return '<p>'+c.label+' · '+c.name+'<br>'+exhibits[h.day]+'</p>'}).join('')+'<h3>근무 기록</h3>'+s.history.slice().reverse().map(h=>'<p>'+(h.day+1)+'일　'+h.name+'　'+(h.release?'인계':'보류')+'　'+(h.correct?'적정':'지적')+'<br>'+(h.bad.join(' · ')||'모든 항목 일치')+'<br>'+days[h.day].cases[h.i].label+' · '+(h.release?'인계':'보관함')+'</p>').join('')
 book.showModal();book.scrollTop=0
}
title()
