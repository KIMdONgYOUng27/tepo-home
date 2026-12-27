'use strict'
const $=q=>document.querySelector(q),main=$('main'),dlg=$('dialog'),key='tepo2091-flood-1'
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
const button=(label,fn,cls='')=>'<button class="'+cls+'" onclick="'+fn+'">'+label+'</button>'
const wait=ms=>new Promise(r=>setTimeout(r,reduced?0:ms))
let s=null,readOnly=false,selected=[],z=10,run=0
try{s=JSON.parse(localStorage.getItem(key))}catch{}
function save(){try{localStorage.setItem(key,JSON.stringify(s))}catch{readOnly=true}}
$('#mute').onclick=()=>{setVolume(volume?0:18);sound('inspect')}
function modal(msg,actions=''){dlg.innerHTML=msg+'<div class="actions">'+actions+button('닫기','dlg.close()')+'</div>';dlg.showModal();dlg.scrollTop=0}
function title(){
 run++
 document.body.className='home'
 main.innerHTML='<article><div class="eyebrow">부산 해상구　/　2091. 08. 17</div><h1>죽은 자의<br>배급표</h1><p>내가 사망 처리한 사람이<br>아홉 해 만에 줄을 섰다.</p><div class="actions">'+(s?button(s.page==='ending'?'결말 보기':(night()+1)+'일 차 계속','render()','amber'):'')+button(s?'새 이야기':'첫 번째 밀물','start()',s?'':'amber')+'<a href="../">이전 이야기</a></div><small>테포　·　기후 재난 픽션　·　5일간의 기록</small></article>'
}
function start(){
 if(s&&s.page!=='ending'&&!confirm('2091년의 기록을 처음부터 다시 쓸까요?'))return
 s={i:0,beat:0,history:[],water:3,audit:0,ev:[],mistakes:0,route:'',flags:{},found:false,asked:false}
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
 panel(['cover','scene10','scene15','scene0'][s.beat],tag,t,'<p>'+p+'</p>',button(b,'s.beat++;sound(\'page_turn\');go(s.beat===4?\'brief\':\'intro\')','amber'))
}
function brief(){
 const [t,date,line]=cycles[night()]
 panel('flood',date,t,'<p>'+line+'</p><div class="memo">오늘 대기자　'+names([s.i,s.i+1,s.i+2])+'<br>구조선 두 자리 · 미등록 승선은 하루 한 번<br>공동 식수 '+s.water+'병　/　감사 '+s.audit+'회</div><p>'+['사망자 번호와 손목띠를 맞대 보자. 서류 머리띠를 끌어 펼치고 두 줄을 고른 뒤 질문한다.','교대 시간과 발급 기관을 살핀다. 감사가 3회 쌓이면 미등록 승선이 차단된다.','높이와 단위를 확인한다. 밸브를 고칠 사람이 타면 물이 돌아온다.','무전 녹음과 신호를 받았던 시각을 찾는다. 오늘은 내 이름이 나온다.','승객 두 자리 외에 내 자리가 하나 있다. 구조선이 떠나기 전에 한 사람에게 넘길 수 있다.'][night()]+'</p>',button('잔교 열기','go(\'desk\')','amber'))
}
const color=['#ff892e','#88d4cc','#e04f41','#c1abc9','#81aacf','#edba67','#fcb757','#f6dc50','#c17869','#ed5932','#f6efdc','#77a7c5','#abb3c0','#d2b586','#ffd839']
async function dock(mode){
 const serial=run,cv=$('#pier'),ctx=cv.getContext('2d'),start=performance.now(),k=s.i%3
 const w=cv.width=Math.round(cv.clientWidth*110/cv.clientHeight)
 ctx.scale(w/720,1)
 const duration=reduced?0:mode==='in'?950:1200
 const signed=mode==='out'&&row(s.i)?.mode
 return new Promise(resolve=>{
 function draw(now){
 if(run!==serial||!cv.isConnected){resolve();return}
 const p=duration?Math.min(1,(now-start)/duration):1
 ctx.clearRect(0,0,721,110)
 const pedestrian=(n,x,c)=>{ctx.save();ctx.translate(x,0);ctx.scale(720/w,1);drawDock(ctx,n,0,54,2,c);ctx.restore()}
 for(let j=k+1;j<3;j++)pedestrian(3,Math.round(95-Math.max(45,28*720/w)*(j-k-1)),color[s.i+j-k])
 const x=Math.round(mode==='in'?123+223*p:346+(signed?305:-325)*p)
 ctx.save()
 if(mode==='out'&&!signed){ctx.translate(2*x+24,0);ctx.scale(-1,1)}
 if(mode==='in'||p<1)pedestrian(p===1?3:[0,1,2,1][Math.floor((now-start)/108)%4],x,color[s.i])
 ctx.restore()
 if(p===1)resolve();else requestAnimationFrame(draw)
 }
 requestAnimationFrame(draw)
 })
}
function note(){
 if(s.i===10)return !on(0)?'아버지가 방파제 쪽으로 걸어갔다는 사람을 만났어.':row(0).mode===1?'아버지가 돌아온 날 수도가 끊겼어. 열한 아이한테 내가 무슨 말을 해?':'아버지가 살아 있는데 아직도 사망자 물이 나와. 넌 두 번째로 거짓말을 한 거지?'
 if(s.i===9&&on(8))return '박 반장이 먼저 배에 올랐죠? 벌써 외벽에 불이 들어왔어요.'
 if(s.i===13)return flash(11,'경민 씨가 예비선 열쇠를 남겼어요. 저도 태우면 한 번 더 갈 수 있어요.','경민 씨가 열쇠를 가져오지 못했어요. 다른 방법을 찾아야 합니다.')
 if(s.i===14&&s.water<=0)return '물이 없어서 배를 종이로 접었어. 이번엔 바다가 우릴 데리러 온대.'
 return who()[2]
}
function header(){
 return '<header><b><img src="../pixel/tepo.png" alt="테포">제4수문　'+(night()+1)+'/5일</b><span>구조선 '+seats()+'석</span><span>식수 '+s.water+'</span><span>감사 '+s.audit+'/3</span>'+button('기록','logbook()')+button('메뉴','title()')+'</header>'
}
function scene(){
 return '<div class="dock"><canvas id="pier" width="720" height="110"></canvas><small>대기　'+(2-s.i%3)+'</small></div>'
}
async function desk(){
 const serial=run
 selected=[]
 main.innerHTML=header()+scene()+'<section class="visitor"><div class="voice"></div></section><div id="rack"></div><div id="table"></div><footer><div id="tip" aria-live="polite"></div><div class="controls">'+button('진술','talk()')+button('대조','correlate()','compare')+button('잔류','decide(0)','red')+button('미등록','decide(2)')+button('승선','decide(1)','amber')+'</div></footer>'
 $('.controls').inert=true
 $('.voice').textContent='제'+(s.i%3+1)+'번 대기자　·　잔교에서 이동 중'
 await dock('in');if(run!==serial)return
 $('.visitor').style.setProperty('--scene','url(scene'+s.i+'.webp)')
 speak(s.found?who()[6]:note())
 $('.controls').inert=false
 papers()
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
 board.append(card)
 const tab=document.createElement('button');tab.textContent=title
 tab.onclick=()=>{raise(card);place(card,Math.min(i%2*(board.clientWidth-card.offsetWidth),board.clientWidth-card.offsetWidth),4)}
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
 const cols=b.clientWidth<810?2:4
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
 sound('inspect')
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
 0:['001이라는 숫자만으로는 부족하다. 손목띠의 주인을 입증할 기록은?',['맥박 61회','가람 001 = 강동백','조난 시각 03:10'],1,'번호는 다시 쓸 수 있지만 원각인 대조표는 남는다.'],
 2:['저울의 봉인값으로 계산한 통 속 물의 무게는?',['420 g','1,420 g','1,000 g'],2,'전체 무게에서 빈 통의 무게를 빼야 한다.'],
 3:['당직 연장 공문을 적용하면 복순이 일할 수 있는 마지막 시각은?',['18일 06시','17일 24시','18일 07시'],0,'자정부터 여섯 시간은 연장 근무다.'],
 6:['설비 대장에 적힌 연결부에 이 밸브를 쓸 수 있을까?',['10배 크다','지름이 일치한다','10배 작다'],1,'센티미터 한 칸은 밀리미터 열 칸이다.'],
 8:['가림막을 터뜨리면 물은 어디로 움직일까?',['내항에서 바다로','그대로 멈춘다','외해에서 도시로'],2,'내항이 외해보다 5미터 낮다.'],
 11:['두 번째 시동 직후 버스에 탄 사람을 특정할 자료는?',['추가 운행 지시','첫 운행의 환자 수','남은 연료량'],0,'승객이 누구인지는 배차 명령에 남아 있다.'],
 13:['탱크를 채우지 않고 구조 02호가 잔교를 한 번 왕복하면?',['8 L 남음','8 L 부족','연료 소진'],0,'출항 장부 대신 실제 탱크를 확인한다.'],
 14:['테포의 진술에서 빠진 1분. 어떤 순서였나?',['문을 닫고 신호를 들었다','신호를 듣고 문을 닫았다','신호가 없었다'],1,'수신은 09분, 조작은 10분이었다.']
}
function confirmLink(){
 const f=followups[s.i]
 if(!f||s.found){record();return}
 const extra={0:7,2:6,3:4,6:7,8:0,11:6,13:7,14:3}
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
 s.found=true;save();sound('page_turn');speak(p[6])
 tip('기록 보관　/　'+p[8]+' 증언 · '+p[7])
}

function logbook(){
 modal('<h2>테포의 근무 기록</h2><p>네 자료의 제목을 끌어 옮기세요. 관련된 두 줄을 고른 뒤 대조하면 그 사람의 증언이 보관됩니다. 같은 자료 안에서도 대조할 수 있습니다.</p><p>공식 승선에 증언이 없으면 감사 1회. 미등록은 하루 한 번, 감사 1회와 식수 1병이 필요합니다. 잘못된 대조 세 번마다 감사가 한 번 더 쌓입니다. 감사 3회부터 우회가 막힙니다. 잔류자는 밀물에 고립됩니다.</p><p>송신하려면 시간·배급·명령·책임 네 종류의 증언이 필요합니다. 마지막 날 내 자리를 넘길 수도 있습니다.</p><h3>보관한 증언</h3>'+s.ev.concat(s.found&&!s.ev.includes(s.i)?[s.i]:[]).map(i=>'<p>'+people[i][8]+'　'+people[i][0]+' · '+people[i][7]+'</p>').join('')+'<h3>승선 기록</h3>'+s.history.map((r,i)=>'<p>'+people[i][0]+'　'+modeNames[r.mode]+' · '+r.result+'</p>').join(''))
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
 if(i===11&&yes)result='예비선 시동 열쇠 확보. 내일 정비사가 필요하다.'
 if(i===12&&mode===1)result='해솔이 송신소 전원을 차단한다. 우회 송신 수단이 필요하다.'
 if(i===13&&yes)result=on(11)?'예비선이 잔류자들을 데리러 간다.':'열쇠가 없어 예비선은 출항하지 못한다.'
 if(i===14&&yes)result='소라가 어머니의 마지막 목소리를 실어 간다.'
 return {mode,water,audit,result}
}
function decide(mode){
 if(mode&&!seats()){tip('이번 배는 만석입니다. 잔류를 기록하세요.');return}
 if(mode===2&&(s.history.slice(night()*3).some(r=>r.mode===2)||s.audit>=3||s.water<1)){tip('미등록은 하루 한 번 · 식수 1병 필요 · 감사 3회부터 봉쇄');return}
 const h=impact(mode)
 modal('<div class="eyebrow">'+who()[0]+' · 최종 확인</div><h2>'+modeNames[mode]+'</h2><p>'+h.result+'</p><div class="memo">남을 좌석　'+(seats()-Number(!!mode))+'석　/　남을 식수 '+Math.max(0,s.water+h.water)+'병<br>감사 +'+h.audit+'　·　'+(s.found?'증언 확보':'증언 미확보')+'</div><p>'+(s.found?who()[7]:'지금 확정하면 이 사람의 증언을 남길 수 없다.')+'</p>',button('확정 도장','stamp('+mode+')',mode?'amber':'red'))
}
async function stamp(mode){
 if(s.history.length!==s.i||s.page!=='desk')return
 const h=impact(mode)
 if(s.found)s.ev.push(s.i)
 s.history.push(h);s.water=Math.max(0,s.water+h.water);s.audit+=h.audit;s.page='receipt';save()
 dlg.close();sound('bag_collect')
 main.inert=true
 speak(who()[mode?9:10])
 tip(modeNames[mode]+'　·　'+h.result)
 await dock('out')
 main.inert=false
 render()
}
function receipt(){
 const h=row(s.i)
 panel('scene'+s.i,modeNames[h.mode]+'　/　'+who()[0],who()[1],'<p>'+who()[h.mode?9:10]+'</p><div class="memo">'+h.result+'</div><p>식수 '+s.water+'병　·　감사 '+s.audit+'회　·　남은 자리 '+seats()+'석</p>',button(s.i%3===2?'출항 기록':'다음 사람','advance()','amber'))
}
function advance(){
 if(s.i%3===2){s.water=Math.max(0,s.water-1);if(!s.water)s.flags.dry=(s.flags.dry||0)+1;go('nightEnd')}
 else next()
}
function next(){s.i++;s.found=s.asked=false;go(s.i%3===0?'brief':'desk')}
function nightEnd(){
 const d=night(),[title,line]=aftermath[d]
 const report=[
 on(0)?row(0).mode===1?'미자네 수도에서 공기가 새는 소리가 난다.':'유령 선객 한 명. 미자의 그릇에는 물이 고였다.':'사망자 명단은 달라지지 않았다. 그게 내 두 번째 확인이었다.',
 flash(3,'복순이 환자들의 손등에 찬 수건을 댔다.','아무도 야간 병동에 오지 않았다.')+flash(5,' 은경이 송신소에 전지를 숨겼다.',' 사진으로 남은 건 없다.'),
 flash(8,'폭파가 시작됐다. 도윤을 찾지 않으면 아래 잔교 사람들은 고립된다.','폭파 지시는 실행되지 않았다.')+flash(6,' 펌프에 물이 찬다.',' 펌프의 모터가 타 버렸다.'),
 flash(11,'열쇠가 있다. 내일 정비사에게 자리를 남겨야 한다.','운전사가 열쇠를 갖고 남았다. 예비선은 쓸 수 없다.'),
 on(13)&&on(11)?'예비선의 경적이 돌아왔다.':'예비선의 시동은 끝내 걸리지 않았다.'
 ][d]
 panel('scene'+[10,3,15,11,16][d],'출항　/　'+(d+1)+'일 차',title,'<p>'+line+'</p><p>'+report+'</p><div class="memo">잔류　'+names([s.i-2,s.i-1,s.i].filter(i=>!on(i)))+'<br>공동 취사 후 식수 '+s.water+'병　·　증언 '+s.ev.length+'건</div>',button(d===4?'면책서를 읽는다':'다음 밀물',d===4?'go(\'finale\')':'next()','amber')+button('기록','logbook()'))
}
function remaining(){
 return s.history.map((h,i)=>i).filter(i=>!on(i)&&!(on(11)&&on(13)&&(i>=9||!on(8)||on(9))))
}
function finale(){
 const missing=['시간','배급','명령','책임'].filter(t=>!s.ev.some(i=>people[i][8]===t))
 const blocked=row(12).mode===1&&!on(5)&&!on(7)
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
 panel(s.gift<0?'scene17':'scene15','마지막 송신　/　2091. 08. 22',title,'<p>'+text+'</p><p>'+(s.gift<0?'나는 구조선에 올랐다. 창구에 두고 온 뚝배기가 파도에 떠내려갔다.':people[s.gift][0]+'에게 구명조끼를 건넸다. 물이 차오르는 창구에서 나는 국자로 세 번 대답했다.')+'</p><p>'+(s.flags.dry?'취사장이 '+s.flags.dry+'번 물 없이 밤을 보냈다.':'아이들은 닷새 내내 따뜻한 국을 먹었다.')+'</p><div class="memo">구조된 방문객 '+(15-list.length)+' / 15　·　증언 '+s.ev.length+'건<br>생사 미확인　'+names(list)+'</div>',button('기록 읽기','logbook()')+button('다른 선택','start()','amber'))
}
title()
