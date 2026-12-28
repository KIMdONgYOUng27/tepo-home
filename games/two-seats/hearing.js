// A cited field opens a conversation. Only a signed ruling settles the case.
const grounds=['등록 번호 불일치','기한 만료','미인증 인장','가족 번호 불일치','격리 대상','수배 부호 일치','수하물 초과','우선권 없음']
const questions=['신청 번호를 어디서 받으셨죠?','부두에 몇 시에 도착하셨죠?','어느 창구에서 발급받았죠?','동반인과의 관계는요?','마지막 검사는 언제였죠?','식별띠를 확인하겠습니다.','짐을 다시 달아 보죠.','우선 배정 근거가 있습니까?']
function evidence(c,i){
 const [value,ref]=c.data[i],serial=g.day*7+g.k
 const genuine=g.day===1?g.k!==2:c.id===9||(!c.id&&(serial+g.seed)%3!==0)
 const owner=c.data[0][1],seal=genuine?owner:'B-'+(+owner.slice(2)+10)
 const docs=[
 ['발급기 원본','물에 번져서 끝자리를 다시 썼어요. 발급기에서 뽑은 종이는 남아 있어요.',ref],
 ['대기표','밤새 줄을 지켰어요. 여기, 줄에 설 때 받은 표예요.',date(g.day-1)+' 23:47'],
 ['이관 통지','남항이 잠기던 날 북항으로 넘겼대요. 이 문자를 보세요.','북항 인수'],
 ['보호소 인계증','대피소에서 따로 등록했어요. 합칠 때 받은 종이예요.',ref+' 동반'],
 ['병동 재검지','병동에서 한 번 더 검사했어요.','재검 음성'],
 ['수배 해제 전문','동명이인이라더군요. 이게 경찰정에서 온 마지막 무전이에요.',value+' 해제'],
 ['재계량표','여기서 내려놓을게요. 아버지 공구만 챙기면 돼요.','4 kg'],
 ['의료선 호출','들것을 옮길 사람이 모자란대요. 이 호출을 받았어요.','우선 배정']]
 const [title,line,record]=docs[i]
 const first=g.day===1&&g.k===0
 return {title,line:first?'어제 자정 전에 표부터 받고 고등어를 날랐어. 봐, 뒷면에 시간 찍혀 있지?':line,record,seal,valid:seal===owner}
}
function paper(c,side,order,title){
 return '<article class="slip"><div class="grip">⠿　'+title+'</div>'+order.filter(i=>c.pool.includes(i)).map(i=>
 '<button id="v'+i+side+'" aria-pressed="false" onclick="selectFact('+i+','+side+')"><small>'+laws[i][2+side]+'</small><b>'+c.data[i][side]+'</b></button>').join('')+'</article>'
}
function arrange(){
 const area=by('papers')
 area.querySelectorAll('.grip').forEach(grip=>{
  const sheet=grip.parentElement
  let start
  grip.onpointerdown=e=>{
   if(e.button||!e.isPrimary)return
   grip.setPointerCapture(e.pointerId)
   start={x:e.clientX-sheet.offsetLeft,y:e.clientY-sheet.offsetTop,baseX:sheet.offsetLeft-parseFloat(sheet.style.left||0),baseY:sheet.offsetTop-parseFloat(sheet.style.top||0)}
   area.querySelectorAll('article').forEach(s=>s.style.zIndex=0)
   sheet.style.zIndex=1
  }
  grip.onpointermove=e=>{
   if(!start)return
   const x=Math.max(0,Math.min(area.clientWidth-sheet.offsetWidth,e.clientX-start.x))
   const y=Math.max(0,Math.min(area.clientHeight-sheet.offsetHeight,e.clientY-start.y))
   sheet.style.left=(x-start.baseX)+'px';sheet.style.top=(y-start.baseY)+'px';sheet.style.right='auto'
  }
  grip.onlostpointercapture=()=>start=null
 })
}
function tidy(){by('papers').querySelectorAll('article').forEach(s=>s.removeAttribute('style'))}
function connect(){
 if(!by('desk'))return
 g.called=true;save()
 const c=resident()
 by('desk').innerHTML='<aside>'+c.pic+'<div><small>'+c.job+'　·　'+(g.k+1)+' / 7</small><h2>'+c.name+'</h2><p>'+c.saying+'</p><p id="reply"></p></div></aside><section class="records"><div class="channel">무전 재심 '+(g.radio===g.day?'0':'1')+'/1　·　감사 '+g.audit+'/8'+btn('서류 정돈','tidy()')+'</div><div id="papers">'+
 paper(c,0,[0,2,1,3,5,7,4,6],'승선증 · '+c.name)+paper(c,1,[1,0,5,3,2],'북항 원장')+
 (g.day>=6?paper(c,1,[7,6,4],'출항 지침'):'')+
 '</div><div id="hint" aria-live="polite"></div><div id="extra"></div><nav>'+btn('질문 1회','ask()')+btn('반려','judge(0)','rust')+btn('승인','judge(1)','mint')+'</nav></section>'
 by("papers").insertAdjacentHTML("beforebegin",timePanel());counter(c);attachOrder(c);arrange();refreshFacts();sound('bell')
}
function refreshFacts(){
 const c=resident()
 document.querySelectorAll('.slip button').forEach(b=>b.setAttribute('aria-pressed',String(picks.includes(b.id))))
 const selected=picks.map(key=>by(key).innerText.replace(/\s+/g,' ')).join('　↔　')
 by('hint').textContent=selected?(selected+(picks.length===1?'　/　다른 자료에서 근거 하나를 더 선택하세요.':'　/　질문으로 확인')):order()?'임시 지시는 승선증 아래 별첨과 비교하세요. 위반하면 반려 사유 마지막 항목을 선택합니다.':g.day===1?'재심 무전은 하루 한 번. 번호가 원장과 같고 심사일까지 유효하면 승인. 의심되면 서로 다른 서류에서 두 항목을 짚고 질문하세요.':'의심되는 두 항목을 짚고 질문하거나 바로 판정하세요. 오늘의 규정은 수첩에 있습니다.'
 if(g.statement){
  by('reply').textContent='“'+g.statement+'”'
  const call=document.querySelector('[onclick="ask()"]')
  call.textContent='통화 종료';call.disabled=true
 }
 if(g.proof!=null){
  const e=evidence(c,g.proof)
  by('extra').innerHTML='<b>'+e.title+'　'+e.seal+'　/　'+e.record+'</b><br>원장 번호와 같아야 효력 발생. 대기표는 기한 내 접수만 인정.'+(g.radio===g.day?' 오늘의 무전 종료':btn('재심 승인 · 무전 1회','judge(2)'))
 }
}
function selectFact(i,side){
 const key='v'+i+side
 if(picks.includes(key))picks=picks.filter(x=>x!==key)
 else picks=[...picks.filter(x=>x[2]!==String(side)),key]
 sound('pick');refreshFacts()
}
function ask(){
 if(g.statement)return
 if(picks.length!==2||picks[0][1]!==picks[1][1]){
  by('hint').textContent='질문할 근거가 필요합니다. 예를 들어 승선증의 유효 기한과 원장의 심사일을 선택하세요.'
  return
 }
 const c=resident(),i=+picks[0][1]
 const issue=c.faults.includes(i)&&c.id!==18
 const reply=c.id===18&&i===4?'아직 재검은 못 받았어요. 저쪽 병동으로 보내 주세요.':issue?evidence(c,i).line:['발급기에서 직접 뽑았습니다.','오늘 아침 첫 배가 들어올 때요.',c.data[2][0]+' 창구요.',c.data[3][0]==='단독'?'저 혼자입니다.':'같은 보호소에 등록했어요.','오늘 아침이요.','여기요. '+c.data[5][0]+'입니다.','저울에 '+c.data[6][0]+' 나왔어요.','우선 명단에 올랐습니다.'][i]
 if(issue)g.proof=i
 spendTime();g.statement=reply;save();picks=[];refreshFacts()
 by('hint').textContent='테포　“'+questions[i]+'”'
 sound('bell')
}
function judge(y,reason){
 const c=resident()
 if(!y&&reason==null)return modal('<h2>반려 사유</h2><p>위반한 규정 하나를 기록하세요. 잘못 기재하면 감사 대상입니다.</p><nav>'+[...c.pool,...(order()?[8]:[])].map(i=>btn(i===8?order().o[5]:grounds[i],'judge(0,'+i+')')).join('')+'</nav>')
 if(y===2&&(g.radio===g.day||g.proof==null))return
 pop.close()
 const note=(c.aside&&!(g.day===1&&!g.k)?c.aside+' ':'')+(y===2?'오늘 한 번뿐인 재심입니다. 증빙 한 건만 인정하며 잘못 승인하면 감사가 붙습니다.':y?'제출된 승선증 그대로 출항을 허가합니다.':reason===8?order().o[5]:grounds[reason])
 pressDialog(y,y===2?'재심':mark(y),c.name,note,()=>commit(+!!y,reason,y===2))
}
