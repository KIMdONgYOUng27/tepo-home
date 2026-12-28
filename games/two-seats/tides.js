// Northern Pier · events are keyed to the next arrival, not to wall-clock time.
const cleared=(day,id)=>g.book.some(r=>r.day===day&&r.id===id&&r.yes)
const ledgerHeld=()=>cleared(11,8)||g.flags.copy
const witness=()=>g.town>=6||cleared(1,8)&&g.flags.kitchen
const canFile=()=>g.day===12&&g.flags.lawyer&&!g.flags.family&&(ledgerHeld()||witness())
const hasPilot=()=>g.flags.buoy||cleared(3,3)||cleared(9,15)||cleared(15,15)
const hasCrew=()=>cleared(10,4)||cleared(13,10)||g.flags.rope
const nightLog=()=>g.flags.log||[]
function clue(){
 const f=g.flags
 if(g.day<3)return '소라와 떠날 표 두 장 · 동반 자격을 알아보자.'
 if(g.day<8)return '소라의 주소를 증명할 기록을 지키자. 복례가 외상 장부를 갖고 있다.'
 if(g.day<=12)return f.family?'동반 등록 완료 · 소라의 표를 받았다.':'12일 밤 접수 마감 · 상담원과 장부 또는 주민 증언 필요'
 if(g.day<=14)return (f.family?'소라 등록 완료':'정규선 한 자리')+' · 14일 밤, 빈 병상 명단을 방송할 마지막 기회'
 return '펌프 정지 임박 · '+(f.family?'정규선 두 자리 확보':'소라를 태울 길을 결정해야 한다')
}
function dossier(){
 return '<div class="logbook"><b>★　'+clue()+'</b><p>동거 기록　'+(ledgerHeld()?'장부 확보':witness()?'증언 확보':'장부 미확보 · 주민 신뢰 6 또는 급식소 증언')+'<br>해송호　'+(g.flags.boat?'열쇠 있음':'열쇠 없음')+' / '+(hasPilot()?'항로 있음':'항로 없음')+'<br>부두 개방　'+(g.flags.air?'송출':g.flags.tape?'명단 확보':'명단 없음')+' / '+(hasCrew()?'구조 인력 확보':'구조 인력 필요')+' / 신뢰 '+g.town+' (6 필요)</p>'+nightLog().map(r=>'<p>'+r.day+'일　'+r.text+'</p>').join('')+'</div>'
}
// slot, bulletin, speaker, dilemma, options [label, outcome, flag, cost]
const calls={
 1:[5,'식당에서 온 전화','소라','밖에 다섯 명이 서 있어. 내가 문 열어도 돼? 외상 장부에 내 이름 바로 밑에 다 적을게.',
 ['냄비를 내준다 · 식량 −1','다섯 사람이 소라와 밥을 먹었다. 복례에게 첫날 명단을 맡겼다. 주민 신뢰 +1','kitchen','food'],
 ['문을 잠그고 기다리게 한다','소라가 창에 영업 종료를 거꾸로 썼다. 냄비에는 두 그릇이 남았다.','shut']],
 2:[4,'병원선 무전','간호실','해열제 한 상자가 부두에 남았습니다. 가정용으로 돌리면 병동 대기자들은 내일 아침까지 기다려야 합니다.',
 ['병동으로 보낸다','밤에 병원선에서 빈 약상자가 돌아왔다. 뚜껑에 아이들이 이름을 써 놨다. 주민 신뢰 +1','clinic'],
 ['식당에 한 통 남긴다','소라의 숟가락 옆에 약통을 뒀다. 약 +1','reserve']],
 3:[4,'지하 서고 침수','복례','테포야, 식당 장부가 젖고 있어. 복사기를 돌리려면 냉동고 코드를 뽑아야 해. 원본은 내가 말려 볼게.',
 ['동거 기록을 복사한다 · 전력 −1','식당 주소와 소라 이름이 찍힌 12월 장부 사본을 건졌다.','copy','power'],
 ['급식 재료를 지킨다','냉동고는 살았다. 복례가 원본을 품고 대피했다. 식량 +1','ice']],
 4:[3,'제방 아래 두 사람','해상 구조대','밧줄을 걸 수 있는 시간이 한 번 남았다. 부표를 건지면 밤길이 보인다. 지붕 위의 두 사람은 다음 구조정까지 기다려야 한다.',
 ['사람부터 끌어 올린다','지붕 위 두 명이 경비용 밧줄을 들고 부두에 합류했다. 주민 신뢰 +1','rope'],
 ['항로 부표를 확보한다','부표에서 항로 표식을 건졌다. 옥상 사람들은 뒤늦게 다른 구조정에 실렸다.','buoy']],
 6:[4,'압수품 검사','이주국 감찰반','장부에 없는 돈을 전부 수거한다. 출처를 진술한 심사관은 감사 기록을 한 건 지운다.',
 ['봉투를 제출한다 · 8천 원 반환','경수의 봉투를 돌려줬다. 감사 한 건 취소.','returned'],
 ['서랍을 닫는다','복도에 구두 소리만 남았다. 경수는 아직 이 창구 번호를 안다.','kept']],
 7:[3,'식당 전력 차단','소라','테포야, 숨 쉴 때마다 목이 따가워. 창밖에 구급차가 왔는데 우리 집 주소를 몰라. 무전 좀 빌려줘.',
 ['응급실로 연결 · 오늘 재심 소진','구급차가 식당을 찾았다. 진료 키트가 도착했다. 약 +1','ambulance','radio'],
 ['이웃에게 부탁한다 · 식량 −1','죽을 가져간 이웃이 밤새 소라 곁을 지켰다. 약은 직접 구해야 한다. 주민 신뢰 +1','soup','food'],
 ['소라에게 길을 설명한다','소라는 비상 계단 수를 혼자 세었다. 오늘 밤 약이 필요하다.','alone']],
 9:[5,'녹음기에서 새어 나온 숫자','시언','지금 주파수를 맞춰 둬요. 내가 못 들어가면 신호가 끊기기 전에 직접 받아 적어야 해요.',
 ['주파수 고정','주파수를 기억했다. 기자가 반려돼도 병상 녹음이 남는다.','tuned','power'],
 ['전원을 아낀다','수신기를 껐다. 녹음 원본은 시언에게 있다.','silent']],
 11:[3,'세관 폐기 통지','화물 담당관','다음 배부터 초과 수하물은 소각한다. 업무용 보관함 하나를 비우면 장부를 따로 받을 수 있다. 대신 비상약은 반납해야 한다.',
 ['약품함을 비운다 · 약 −1','복례의 장부를 맡을 자리를 비웠다. 복례가 도착하면 짐을 분리할 수 있다.','locker','med'],
 ['비상약을 지킨다','보관함은 그대로다. 복례가 장부를 가져오려면 짐까지 통과해야 한다.','medicine']],
 13:[2,'국장의 개인 회선','문태석','내 가족 한 명만 명단에 끼워 줘. 그럼 네 감사 기록 두 건을 없애 주지. 녹음과 사본은 내게 넘겨.',
 ['명단을 넘긴다 · 방송 포기','명단에 한 줄을 더 썼다. 녹음과 사본은 회수됐다. 감사 최대 두 건 취소.','sold'],
 ['회선을 끊는다','국장은 전화를 끊기 전에 소라의 주소를 읽었다. 본부 신뢰 −1','refused']],
 15:[5,'마지막 배의 손전등','소라','테포야. 별이가 엄마를 찾고 있어. 배가 출발하기 전에 우리 이름도 불러 줄 거지?',
 ['같이 이름을 부른다','소라가 창구 앞에서 명단을 읽었다. 마지막 줄에서 누군가가 대답했다. 주민 신뢰 +1','rollcall'],
 ['우리 표를 먼저 챙긴다','소라는 두 장이 들어갈 종이 봉투를 접었다. 본부 신뢰 +1','tickets']]
}
function signal(){
 const a=calls[g.day]
 if(!a||a[0]!==g.k||nightLog().some(r=>r.day===g.day)||g.day===6&&!cleared(6,3))return
 if(g.day===13&&!g.flags.tape&&cleared(13,19)&&cleared(3,7))return [2,'국장의 개인 회선','문태석','네가 기다리던 녹음은 내 손에 있어. 감사 기록 두 건을 지워 줄 테니 원본도 여기서 태우자.', ['원본 폐기 동의 · 방송 포기','국장이 내 앞에서 원본을 태웠다. 감사 최대 두 건 취소.','sold'],['기록 보존사에게 넘긴다','보존사가 녹음을 복제했다. 본부 신뢰 −1','recover']]
 if(g.day===13&&!g.flags.tape)return [2,'국장의 개인 회선','문태석','기록소가 비었더군. 빈 병상을 본 적 없다고 서명해. 감사 기록 두 건은 지워 주지.', ['서명한다','빈 병상은 없었다고 적었다. 감사 최대 두 건 취소.','sold'],['서명 거부','감찰반이 내 명찰을 찍어 갔다. 본부 신뢰 −1','refused']]
 return a
}
function interruption(){
 const a=signal()
 if(!a)return go('office')

 const lead=({2:g.flags.kitchen?'어젯밤 식당에서 밥을 먹은 아이가 약을 나르는 걸 돕고 있다.':'',3:g.flags.kitchen?'어제까지 소라가 적은 명단이 맨 위에 있다.':'',7:g.flags.clinic?'병동에서 소라의 이름을 기억하고 있다.':'',11:g.flags.copy?'사본은 이미 식당에 있다.':'',13:g.flags.family?'소라의 동반 등록증이 방금 도착했다.':'아직 표가 한 장뿐이다.',15:cleared(11,6)?'별이는 승선교 건너편에 있다.':'별이가 창구 밖에 서 있다.'})[g.day]||''
 const dial=g.day===9
 show('<div class="shift">'+head()+port()+'<section class="intercept"><small>●　긴급 회선　 /　접수 중단　'+g.k+'명 처리</small><h2>'+a[1]+'</h2><div class="pulse"></div><p>'+lead+'</p><b>'+a[2]+'</b><p>“'+a[3]+'”</p>'+
 (dial?'<label>앞서 받은 주파수는 수첩에서 확인 · 전력 1 필요<br><input type="range" min="865" max="995" value="900" oninput="tune(this)" id="dial"><output id="freq">90.0 MHz</output></label>':'')+
 '<nav>'+a.slice(4).map(([label,,,cost],i)=>'<button onclick="respond('+i+')" '+(cost&&(cost==='radio'?g.radio===g.day:!g[cost])?'disabled':'')+'>'+label+'</button>').join('')+'</nav><p role="status" id="transmission">식량 '+g.food+'　전력 '+g.power+'　약 '+g.med+'</p></section></div>')
 sound('bell');pier()
}
function tune(el){by('freq').textContent=(+el.value/10).toFixed(1)+' MHz'}
function respond(i){
 const a=signal()
 if(!a||g.view!=='interruption')return
 const [,text,flag,cost]=a[i+4]
 if(cost==='radio'){if(g.radio===g.day)return;g.radio=g.day}
 else if(cost){
  if(!g[cost])return
  if(flag==='tuned'&&+by('dial').value!==band()){
   by('transmission').textContent='잡음만 들린다. 수첩의 주파수를 맞춰야 한다.';sound('error');return
  }
  g[cost]--
 }
 const f=g.flags
 f[flag]=true
 if(['kitchen','clinic','rope','soup','rollcall'].includes(flag))g.town++
 if(flag==='ice')g.food++
 if(flag==='reserve'||flag==='ambulance')g.med++
 if(flag==='returned'){g.money-=8000;g.audit=Math.max(0,g.audit-1)}
 if(flag==='sold'){f.tape=false;g.audit=Math.max(0,g.audit-2)}
 if(flag==='recover'){f.tape=true;g.state--}
 if(flag==='refused')g.state--
 if(flag==='tickets')g.state++
 if(flag==='tuned')f.tape=true
 ;(f.log??=[]).push({day:g.day,text})
 if(g.state<=0)return finish(6)
 go('office')
}
function band(){return 910+g.seed%71}

function dispatch(){
 const f=g.flags
 return ['','한 사람 몫의 표에는 이름이 찍혀 있다. 나머지 한 칸은 비어 있다.',
 f.kitchen?'무료 급식소가 소라의 식당 주소를 적어 갔다.':'어젯밤 문밖에 놓인 빈 그릇이 다섯 개였다.',
 '지하 서고 대피령. 복례가 가게 장부를 말리고 있다.',
 f.copy?'장부 사본 첫 줄에 소라가 식당에 온 날짜가 남아 있다.':'외상 장부가 든 복례의 짐은 아직 물 건너에 있다.',
 cleared(1,1)?'동백에게서 답신이 왔다. “해송호를 찾았다.”':'선창에 남은 동백이 폐선에서 무전을 보냈다.',
 '격리자를 돈 받고 태운 창구를 감찰반이 돌고 있다.',
 f.clinic?'병동으로 보낸 약 덕에 자리가 났다. 소라를 데려오라는 연락이 왔다.':'병원선에서 환자를 더 받지 않겠다고 통보했다.',
 '복례가 식당에 온 날을 기억하는 이웃을 찾고 있다. 오늘 상담원이 온다.',
 '시언의 수신표 · '+(band()/10).toFixed(1)+' MHz. 전력 한 칸으로 녹음을 복사할 수 있다.',
 f.tape?'녹음 속 병상 번호와 국장 명찰의 숫자가 같다.':'녹음을 놓쳤다. 겨울이의 명부 사본과 기록 보존사가 남았다.',
 '복례가 오늘 장부를 들고 온다. 보관함이 있으면 짐을 따로 맡길 수 있다.',
 ledgerHeld()||witness()?'증거 확보. 오늘 상담원을 들이고 밤에 소라의 서류를 접수하자.':'주민 신뢰 6이면 이웃이 증언한다. 오늘 상담원을 들이고 저녁에 증언을 구하자.',
 f.family?'동반 등록 완료. 소라 앞으로 승선권이 발급됐다.':'동반 등록이 마감됐다. 해송호와 부두 개방 가능성을 수첩에서 확인하자.',
 f.sold?'국장이 방송 채널을 봉인했다.':f.tape?'밤에 방송하려면 전력 한 칸을 남겨야 한다.':'병상 명단을 되찾지 못했다. 라디오에서는 파도 소리만 난다.',
 f.air?'주민들이 방송에 맞춰 부두의 쇠사슬을 당기고 있다.':'마지막 정규선이 접안했다. 승선까지 일곱 명 남았다.'][g.day]
}
// Field orders are independent of the eight standing rules.
const orders=[
 null,null,
 [2,'병원선 호출','호출 시각','마지막 접수','접수 마감 시각까지 도착한 환자만 탑승','늦은 접수','병원선이 저만 두고 떠난대요. 시계를 봐 주세요.'],
 [0,'침수 구역','거주지','폐쇄 구역','폐쇄 구역 거주자는 다른 부두로 이송','폐쇄 구역','집은 아직 바닷물 위에 있어요. 옥상도 집이잖아요.'],
 [6,'보호자 인계','동행 인원','남은 좌석','일행 전원이 탈 수 있어야 출항','좌석 부족','우리 셋을 떼어 놓지 말아 주세요.'],
 [4,'연안선 배차','표에 적힌 배','결항 선박','결항 선박의 표는 무효','결항 선박','먼바다 쪽은 아직 바람이 잔잔하대요.'],
 [1,'격리동 소독','소독 종료','출항 시각','출항 전에 소독이 끝나야 탑승','소독 미완료','소독실 안에 있느라 종소리를 못 들었어요.'],
 [5,'병원선 전원','호흡기 전력','여유 전력','호흡기 사용량이 여유 전력 이하여야 탑승','전력 부족','배에서 숨만 쉴 수 있으면 돼요.'],
 [2,'분실 팔찌','팔찌 각인','분실 목록','분실 목록에 있는 팔찌는 무효','분실 팔찌','팔찌를 주워 준 사람한테 돈도 드렸어요.'],
 [1,'상층 병상','병상 번호','비워 둔 구간','예약 구간 안의 번호는 본부가 회수','예약 병상','딸이 자리를 받았다고 해서 서둘러 왔어요.'],
 [6,'화물 리프트','두 상자','허용 합계','상자 두 개의 무게를 합쳐서 판단','리프트 초과','하나는 공구고, 하나는 동료가 남긴 신발이에요.'],
 [1,'거주 확인','첫 숙박일','등록 기준일','기준일 당일 또는 이전부터 살아야 등록','거주 기간 부족','식당 이층에서 잤어요. 소라도 절 알 거예요.'],
 [4,'기록소','제출 부수','요구 부수','원본은 한 부로 계산하며 사본은 제외','원본 부족','물에 번질까 봐 사본까지 다 가져왔어요.'],
 [4,'병동 호출','호출 순번','이송 범위','양 끝 번호를 포함한 범위만 승선','호출 범위 밖','같은 병실 사람들은 다 떠났어요.'],
 [0,'비상 방송','수신 주파수','시언의 채널','수첩에 기록된 주파수와 일치해야 탑승','사칭 무전','시언 씨가 이 주파수를 알려 주면 태워 준댔어요.'],
 [3,'방조문 통과','도보 시간','폐쇄까지','문이 닫히기 전에 도착해야 통과','이동 시간 초과','휠체어를 밀면 조금 더 걸려요. 그래도 가 볼게요.']
]
function order(){
 const d=g.day,o=orders[d]
 if(!o||g.k!==o[0])return null
 const n=(g.seed*17+d*31)%97,x=(n+d)%2
 const [left,right,blocked]=[null,null,
 [x?'08:43':'08:28','08:30',x],
 [x?'영도 3동':'영도 2동','영도 3동',x],
 ['3명',x?'3석':'2석',!x],
 [x?'은하호':'은파호','은파호',!x],
 [x?'13:20':'13:19','13:20',x],
 [x?'460 W':'640 W','510 W',!x],
 ['K-'+(740+n),'K-'+(740+n+x),!x],
 [201+n+'호','220 ~ 260',n>=19&&n<=59],
 ['2.8 + '+(x?'2.3':'2.1')+' kg','5 kg',x],
 [x?'08.30':'08.31','08.30',!x],
 [x?'원본 1 / 사본 2':'원본 2 / 사본 1','2부',x],
 [300+n+'번','325 ~ 375',n>=25&&n<=75],
 [((band()+x)/10).toFixed(1)+' MHz','수첩 참고',x],
 [x?'12분':'9분','12분',x]][d]
 return {o,left,right,blocked:!!blocked}
}
function adjustCase(c){
 const a=order()
 if(a){
  c.saying=a.o[6];c.data.push([a.left,a.right])
  if(a.blocked)c.faults.push(8)
 }
 if(g.day===11&&c.id===8&&g.flags.stored){
  c.data[6][0]='4 kg';c.faults=c.faults.filter(i=>i!==6)
  c.saying='가방은 보관함에 넣었다. 이 네 장만 들고 갈게. 마지막 장의 별 보이니? 소라가 그렸어.'
 }
 c.bad=c.faults[0]??-1
 return c
}
function putAway(){
 if(g.day!==11||resident().id!==8||!g.flags.locker||g.flags.stored)return
 g.flags.stored=true;g.flags.copy=true;picks=[];delete g.proof;save();sound('page');connect()
}
function counter(c){
 const a=order(),last=nightLog().at(-1),prev=g.book.at(-1)
 let html=''
 if(last?.day===g.day&&calls[g.day][0]===g.k)html+='<div class="wire">'+last.text+'</div>'
 if(prev&&!prev.ok&&prev.day===g.day)html+='<details class="citation"><summary>감사 통지　'+prev.name+' · 기록 열기</summary>'+prev.note+'</details>'
 if(a)html+='<div class="wire"><b>임시 지시　/　'+a.o[1]+'</b><br>'+a.o[4]+'<br>'+a.o[3]+'　'+a.right+'</div>'
 if(g.day===11&&c.id===8&&g.flags.locker&&!g.flags.stored)html+=btn('장부 가방 4 kg 따로 보관','putAway()','gold')
 if(g.day===9&&c.id===7&&g.flags.tuned)html+='<div class="wire">이미 녹음한 명단이 있다. 시언을 돌려보내도 사본은 남는다.</div>'
 by('papers').insertAdjacentHTML('beforebegin',html)
}
function attachOrder(c){
 const a=order()
 if(!a)return
 by('papers').querySelector('.slip').insertAdjacentHTML('beforeend','<div class="annex"><small>'+a.o[2]+'</small><b>'+a.left+'</b></div>')
}
function nightWarning(){
 if(g.view!=='supper')return
 const msg=g.day===12&&canFile()?'지금 잠들면 소라의 동반 등록을 할 수 없습니다.':g.day===14&&g.flags.tape&&!g.flags.air?'오늘이 명단을 방송할 마지막 밤입니다.':''
 if(msg)return modal('<h2>마감 직전</h2><p>'+msg+'</p>'+btn('그대로 마감','sleepNow()','rust'))
 sleepNow()
}
function report(){
 const f=g.flags
 const together=cleared(11,6)&&cleared(15,5)
 return (f.kitchen?'첫날 식당에 들인 다섯 사람이 빈 냄비를 돌려줬다. ':'')+
 (g.day===15&&g.book.length===105?(together?'별이와 선영은 같은 배에서 서로를 찾았다.':cleared(11,6)!==cleared(15,5)?'별이와 선영 사이에 철문이 닫혔다.':'별이와 선영은 부두에 남아 서로의 손을 잡았다.'):'')
}
function finalBoard(){
 const f=g.flags
 return '정규선　'+(f.family?'테포 · 소라':'테포 1인')+'<br>해송호　'+(!f.boat?'열쇠 없음':!hasPilot()?'항로 없음':'출항 가능')+'<br>부두 개방　'+(!f.air?'방송 없음':!hasCrew()?'경비·구조 인력 없음':g.town<6?'주민 신뢰 부족':'주민 대기 중')
}
function fileFamily(){
 modal('<small>북항 기록소　 /　9월 12일 23:50</small><h2>소라의 보호자 등록</h2><p>소라가 영수증을 펼쳤다. “여긴 손님이라고 찍혀 있어. 그럼 내가 집에 간 날은 언제야?”</p><p>영도 17번지에서 두 사람이 함께 살았다는 증거를 제출하세요. 식사 내역만으로는 부족합니다.</p><nav>'+
 btn('9월 급식 영수증 · 손님 소라','signFamily(0)')+
 (ledgerHeld()?btn('12월 숙박 장부 · 테포와 소라','signFamily(1)'):'')+
 (witness()?btn('이웃의 공동 거주 진술','signFamily(2)'):'')+'</nav><p id="fileNote" role="status"></p>')
}
function signFamily(i){
 if(!i){by('fileNote').textContent='상담원　“한 끼를 먹으러 온 손님인지, 그 집에 사는 아이인지 적힌 기록이어야 해요.”';return}
 if(!canFile()||(i===1?!ledgerHeld():!witness()))return
 pop.close()
 pressDialog(1,'등록','테포 · 소라',i===1?'외상 장부 뒷면에 쓰인 주소가 둘 다 같다.':'이웃들이 소라가 자라며 식당 문틀에 남긴 키 눈금을 증언했다.',()=>eventAtHome(1,true))
}

function overtime(){
 return g.day<5?0:Math.max(0,(g.minutes||0)-60)
}
function timePanel(){
 if(g.day<5)return ''
 const minutes=g.minutes||0
 return '<div class="tideclock"><span>야간 펌프　'+(minutes<=60?'여유 '+(60-minutes)+'분':'초과 '+(minutes-60)+'분 · −'+money(overtime()/30*1500))+'</span><meter min="0" max="60" value="'+Math.min(60,minutes)+'"></meter>질문·재심 각 30분 / 초과 30분당 1,500원</div>'
}
function spendTime(){
 if(g.day<5)return
 g.minutes=(g.minutes||0)+30
 const bar=document.querySelector('.tideclock')
 if(bar)bar.outerHTML=timePanel()
}
function aftermath(c,yes){
 const f=g.flags
 return ({
 '1/1':yes?'동백이 고등어 상자 안쪽에 배 이름을 썼다. 해송호.':'동백이 시계를 풀어 창구에 놓았다. “내일은 네 시계로 올게.”',
 '1/8':yes?'복례가 빈 쌀자루에 식당 주소를 적는다.':'복례가 소라 이름을 끝까지 부르며 돌아갔다.',
 '3/7':yes?'시언이 손바닥에 주파수를 적어 줬다.':'기자가 유리에 주파수를 썼다. 비에 지워지기 전에 받아 적었다.',
 '5/5':yes?'선영이 뱃전에 흰 머리띠를 매달았다.':'선영이 접수창 아래로 흰 머리띠를 밀어 넣었다.',
 '7/2':yes?'약 봉투에 소라의 이름이 적혀 있다.':'간호사는 약 봉투를 가방에 다시 넣었다.',
 '9/7':yes?'시언이 승선교에서 엄지를 세웠다.':f.tuned?'시언은 돌아갔지만 수신기 안에서 그의 목소리가 들린다.':'수신기가 조용해졌다. 전령이 사본을 가져올 수 있을까.',
 '11/8':ledgerHeld()||yes?'장부 마지막 장에는 “소라, 오늘부터 여기서 잠”이라고 쓰여 있었다.':'소라가 남긴 숙박 기록이 창구에서 멀어진다.',
 '12/12':yes?'상담원이 식당까지 가는 막차에 올랐다. 오늘 밤이 마감이다.':'상담원은 철수했다. 소라의 등록란은 비어 있다.',
 '15/5':yes?'선영이 머리띠를 흔들며 승선교로 뛰었다.':'선영은 차단봉 앞에서 딸의 이름을 한 번 더 불렀다.'
 })[g.day+'/'+c.id]||''
}
