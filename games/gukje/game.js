'use strict'
const names='회중시계 필름카메라 진공관라디오 다이얼전화 축음기 타자기 루비반지 진주목걸이 사파이어브로치 금장시계 왕관 향수병 청화백자 주전자 자개함 합죽선 금동불상 석유램프 바이올린 통기타 트럼펫 아코디언 음반 마이크 양장본 풍경화 모형범선 나침반 쌍안경 잠수모 여행가방 태엽자동차 곰인형 휴대용게임기 재봉틀 만년필 브라운관TV 카세트라디오 호출기 카세트테이프 개인용컴퓨터 영사기 기념금화 황금열쇠 티아라 훈장 진주귀걸이 하트펜던트 달항아리 괘종시계 장구 양산 손거울 병풍 농구공 야구글러브 사인볼 권투장갑 축구공 우승컵 로봇 기관차 모형비행기 킥보드 오리인형 소방차 핸드백 운동화 모자 선글라스 가죽재킷 벨트 금동향로 옥룡패 청동거울 철제투구 토기말 청자주자 금관장식 범종 산호비녀 청옥귀걸이 나비칠보 노리개'.split(' ')
const series='영도 남포 초량 동광 보수 광복 송도 동래 해운대 부산항'.split(' ')
const categories='골동품 보석 공예 음악 항해 생활 전자 금은 전통 스포츠 완구 패션 고대유물 장식품'.split(' ')
const condition=['파손','사용감','양호','최상','미개봉'],rare=['일반','귀한 물건','희귀','박물관급']
const people='금자 이모,해진,도일,미순,석주,박 실장,동수,나리,경자,조 선장,정희,기철,옥분,상훈,태양,민영,오 반장,희진,대수,박 여사,윤 영감,순자,강 부장,영순,정 교수,연지,진우,김 작가,현호,수경,봉수,경위 서,마 대표,지은,보석상 민,명희,조엘,유 감독,철민,명자,은선,민혁,최 사장,영화,구 선생,하준,혜령,준석,태식,수빈'.split(',')
const temp=['다급함','흥정꾼','소심함','자존심','시세통','수집가','낙천적','냉정함','수다쟁이','의심 많음','단호함','큰손']
const voices=['버스 오기 전에 끝냅시다.','몇 군데 더 돌아볼 수도 있어요.','제 값은 받겠죠?','싸구려 취급은 사절입니다.','어제 경매 가격은 보고 왔어요.','이 물건은 사연이 중요해요.','서로 기분 좋게 갑시다.','숫자부터 봅시다.','내 얘기 좀 들어 볼래요?','영수증은 꼭 써 주세요.','빈말은 안 합니다.','마음에 들면 돈이야 뭐.']
const team=[['감정사',14,'정밀 감정 무료'],['수리공',10,'수리비 절반'],['변호사',12,'도난품 손실 보상'],['상담사',9,'협상 기회 +1'],['홍보원',12,'방문객 +1'],['창고지기',6,'재고 한도 +4'],['중개인',11,'도매 처분가 +15%p'],['은행원',9,'긴급 대출 이자 면제'],['경매사',13,'위탁 경매 수수료 면제'],['기록원',8,'매주 기록 +1'],['보안원',7,'도난 이력 즉시 확인'],['판매원',12,'구매자 예산 +12%']]
const skills=['감정','통찰','설득','명성'],shops=['골목 단칸방','시장 안쪽','모퉁이 가게','아케이드 본점','수집가 살롱','국제 경매관']
const tools=['돋보기','자외선등','저울','자석','일련번호부','연대 검사','수리대','정밀 감정']
const local='tepo.gukje.1',root=document.querySelector('main'),dlg=document.querySelector('dialog')
const get=id=>document.getElementById(id),won=n=>(Math.round(n)*1000).toLocaleString('ko-KR')+'원',clamp=(n,a,b)=>Math.max(a,Math.min(n,b)),rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)]
let g,muted=localStorage.getItem(local+'mute')==='1',ac,tab='stock',view=0,storageOK=true
try{g=JSON.parse(localStorage.getItem(local))
 if(g&&!g.catalog84){
 g.found=Object.fromEntries(Object.keys(g.found).map(k=>[Math.floor(k/72)*84+k%72,true]));g.catalog84=true
 }
}catch{}
if(g&&!g.catalog120){g.found=Object.fromEntries(Object.keys(g.found).map(k=>[Math.floor(k/84)*120+k%84,true]));g.catalog120=true}
if(g?.c?.sale&&['trade','decision'].includes(g.screen))g.c.i=g.stock.find(x=>x.uid===g.c.i.uid)||g.c.i
const save=()=>{try{localStorage.setItem(local,JSON.stringify(g))}catch{storageOK=false}}
function fx(kind){
 if(muted||!window.AudioContext)return
 ac??=new AudioContext()
 if(ac.state==='suspended')ac.resume()
 const tones={coin:[1340,1920,1230],bell:[860,1220],fail:[170,102],paper:[340,260],tap:[480],bid:[610,820],tool:[1150,740]}[kind]||[420]
 tones.forEach((f,i)=>{let o=ac.createOscillator(),v=ac.createGain(),t=ac.currentTime+i*.065
 o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*.83,t+.06);v.gain.setValueAtTime(.0001,t);v.gain.exponentialRampToValueAtTime(.04,t+.004);v.gain.exponentialRampToValueAtTime(.0001,t+(kind==='tap'?.05:.21));o.connect(v);v.connect(ac.destination);o.start(t);o.stop(t+.23)})
}
const b=(label,action,cls='',disable=false)=>'<button '+(disable?'disabled':'')+' class="'+cls+'" onclick="'+action+'">'+label+'</button>'
const sprite=(id,face=false)=>{if(!face&&id>=84)return '<i class="icon import" style="background-position:'+((id-84)%6)*20+'% '+Math.floor((id-84)/6)*20+'%"></i>';if(!face&&id>=72)return '<i class="icon antique" style="background-position:'+(id%4)*100/3+'% '+Math.floor((id-72)/4)*50+'%"></i>';if(!face&&id===1)return '<i aria-hidden="true" class="icon camera"></i>';if(!face&&(id===46||id===47))id=93-id;const n=face?5:6,k=id%(n*n);return '<i aria-hidden="true" class="'+(face?'face':'icon')+'" style="background-image:url('+(face?'clients':'objects')+(id>=n*n?'2':'')+'.webp'+');background-position:'+k%n*100/(n-1)+'% '+Math.floor(k/n)*100/(n-1)+'%"></i>'}
const tepo='<img class="tepo" src="mascot.webp" alt="테포">'
const has=i=>g.staff.includes(i),cap=()=>8+g.lv*3+4*has(5),visits=()=>4+(g.short?Math.floor(g.lv/2):g.lv)+has(4)+(g.ad?2:0),fee=()=>45+g.lv*28+(g.wages||0)+g.staff.reduce((s,i)=>s+team[i][1],0)*(g.screen==='evening'||g.screen==='auction'?((7-g.day%7)%7):7-(g.day-1)%7)
function log(msg){g.log.unshift('D'+g.day+'　'+msg);g.log.length=Math.min(150,g.log.length)}
function cash(delta,why){post(delta,why);g.cash+=delta;log(why+' '+(delta>0?'+':'')+won(delta))}
function rep(n){g.rep=clamp(g.rep+n,0,100)}
const title=i=>series[i.v]+' '+names[i.id]+' · '+(i.v+1)+'호'
const code=i=>i.v*120+i.id,cat=i=>Math.floor(i.id/6)
const base=i=>Math.round((52+(i.id*37%140))*(1+i.v*.43)*[1,1.4,2,2.9,4.3,6][i.r]*(i.id>=84&&i.id<=87?4:1)*[.38,.64,.88,1.05,1.28][i.c])
const market=i=>Math.round(base(i)*(g.hot===cat(i)?1.3:g.cold===cat(i)?.78:1))
const value=i=>Math.max(1,Math.round(market(i)*(i.fake?.12:i.stolen?.03:1)))
const worth=()=>g.cash+g.stock.reduce((a,i)=>a+(i.due?i.cost:value(i)),0)-g.debt
function item(id=rnd(120),v=rnd(Math.min(10,3+g.lv+Math.floor(g.day/(g.short?4:20))))){
 const r=rnd(100)
 return {uid:g.uid=(g.uid||0)+1,id,v,c:rnd(5),r:r<45?0:r<72?1:r<88?2:r<96?3:r<99?4:5,fake:rnd(100)<[8,16,23][g.mode],stolen:rnd(100)<6,err:rnd(41)-20,serial:rnd(8900)+1100,checked:[],cost:0}
}
function identify(i){i.cert=true;g.found[code(i)]=true}
function quote(i){
 if(i.cert)return won(value(i))+' · '+(i.stolen?'도난 신고':i.fake?'모조품':'진품')
 const spread=.29-.045*g.sk[0],mid=market(i)*(1+i.err*.01*(1-g.sk[0]*.18))
 return won(mid*(1-spread))+' ~ '+won(mid*(1+spread))
}
function start(mode){
 if(g&&!confirm('이전 영업 기록을 지우고 새로 시작할까요?'))return
 const seed=[1300,850,570][mode]
 g={day:1,short:true,catalog120:true,catalog84:true,mode,cash:seed,opening:seed,stock:[],staff:[],sk:[0,0,0,0],rep:50,lv:0,files:0,done:0,visits:0,log:[],found:{},friends:{},history:[],debt:0,ad:false,stats:[0,0,0,0],hot:2,cold:11,screen:'intro',beat:0,flags:{},bank:0,news:[],repairs:0}
 const i=Object.assign(item(2,0),{c:2,fake:false,stolen:false,cost:40});identify(i);g.stock.push(i);morning(true);customer()
}
function morning(silent=false){
 g.screen='morning';g.visits=0;g.spent={};g.hot=rnd(20);g.cold=(g.hot+1+rnd(19))%20;delete g.crate;g.news=[];g.opening=g.cash
 for(const i of [...g.stock]){
  if(i.due===g.day){
   if(i.redeem){const amount=Math.ceil(i.cost*1.17);cash(amount,'담보 상환');g.stock.splice(g.stock.indexOf(i),1);g.news.push(people[i.owner]+'의 '+names[i.id]+' 반환 · +'+won(amount));rep(1);g.stats[2]++;if(i.story===1)rep(2)}
   else{delete i.due;delete i.story;g.news.push('전당표 만료 · '+people[i.owner]+' 님이 '+title(i)+' 대출금을 상환하지 않았습니다. 이제 가게 소유이며 판매할 수 있습니다.')}
  }
  if(i.ready===g.day)complete(i)
 }
 complaints();returnsToday();if(g.payday===g.day){cash(-g.debt,'대출 상환');g.debt=0;g.news.push('대출 자동 상환')}
 if(g.investDay===g.day){let a=pick([60,105,130,160]);cash(a,'공동 구매 정산');g.news.push('공동 구매 회수 '+won(a))}
 g.ad=g.nextAd;g.nextAd=false
 g.limit=visits();g.auctioned=false;g.lesson=false;g.submitted=false
 if(g.day%7===1&&g.day>1&&has(9))g.files++
 if(!silent)render()
}
const chapter=()=>chapters().find(e=>e[0]===g.day&&g.storyDay!==g.day)
function openDay(){
 if(chapter()){g.screen='chapter';return render()}
 if(g.day%3===0&&g.marketDay!==g.day){g.screen='event';g.host=rnd(50);g.event=marketEvent();return render()}
 customer()
}
function choose(n){
 if(g.screen==='chapter'){
 const [label,p,r,f,reply]=chapter()[4+n];if(g.cash+p<0&&p<0)return
 if(g.short&&g.day===22&&n===0&&g.proofs?.length>=4)cash(300,"상인회 보증금 지원");cash(p,label);rep(r);g.files=Math.max(0,g.files+f);g.flags[g.day]=n;g.storyDay=g.day
 g.response=reply+'　'+(p?won(p)+' · ':'')+'평판 '+(r>0?'+':'')+r+' · 기록 '+g.files;g.screen='reply';render()
 }else resolveEvent(n)
}
function customer(){
 if(g.visits>=g.limit)return evening()
 lineUp();if(witness())return
 const stock=g.stock.filter(i=>!i.due&&!i.ready&&!i.show&&!i.keep)
 const first=g.day===1&&g.visits===0
 const memory=specialLot();const sale=stock.length&&(!memory||g.stock.length>=cap())&&!first&&(g.cash<130||g.stock.length>=cap()||g.visits===1||rnd(100)<42)
 const i=memory&&!sale?item(memory.id):first?Object.assign(item(1,0),{fake:false,stolen:false,c:2,r:1,err:0}):sale?(stock.find(x=>x.uid===g.featured)||pick(stock)):item()
 const who=g.line[g.visits],t=first?0:(who*7+Math.floor(who/4))%12
 const loan=!sale&&!first&&(memory?memory.type===0:rnd(5)===0)
 const fair=market(i),real=value(i),rel=g.friends[who]||0
 const wiggle=g.sk[2]*.018+clamp(rel,-4,5)*.012+(1-g.mode)*.05
 const rate=[.60,.84,.67,.8,.91,.84,.71,.84,.7,.78,.85,.69][t]
 const walk=Math.max(1,Math.round(sale?real*(1.03+rnd(23)/100+wiggle+(t===5?.25:0)+.12*has(11)+g.rep/850):fair*(rate-wiggle)*(loan?.64:1)))
 const price=Math.max(1,Math.round(walk*(sale?.62+rnd(18)/100:1.19+rnd(30)/100)))
 if(loan)i.redeem=!!memory||!i.fake&&!i.stolen&&rnd(10)<7
 if(has(10)&&i.stolen)identify(i)
 if(!sale&&i.fake&&rnd(100)<g.sk[1]*15){identify(i);i.mark=true}
 g.c={memory:sale?null:memory,who,t,i,sale:!!sale,loan:!!loan,walk,price,turn:0,left:2+rnd(3)+has(3)+(t===8?2:0)+(g.mode===0?1:0),seen:false,said:'',rel,bid:price}
 g.c.patience=g.c.left;g.c.readings=Array.from({length:4},()=>rnd(100))
 if(sale&&i.uid===g.featured)delete g.featured;prepareBuyer(g.c);if(first)g.c.said='아버지가 여기서 사신 카메라예요. 몸체에 새긴 번호가 남아 있을 텐데… 얼마에 사 주실래요?'
 g.screen='trade';fx('bell');render()
}

function bargain(a){
 const c=g.c,i=c.i
 if(!c.sale&&a>c.price||c.sale&&a<c.price)return inform('이미 손님이 더 유리한 가격을 제안했습니다. 상대 가격으로 돌리거나 금액판을 수정하세요.')
 if(!c.sale&&(g.cash<a||g.stock.length>=cap()))return inform(g.cash<a?'현금이 부족합니다.':'진열장이 가득 찼습니다. 재고를 먼저 정리하세요.')
 if(a!==c.price&&(c.sale&&a>=c.price&&c.last!=null&&a>=c.last||!c.sale&&a<=c.price&&c.last!=null&&a<=c.last))return inform('같은 조건입니다. 한 발 양보하거나 손님의 제안을 받으세요.')
 c.last=a;c.turn++;if(detect(c,a))return
 const diff=c.sale?a-c.walk:c.walk-a
 if(diff<=0||a===c.price){if(!mediate('agree',a))deal(a);return}
 c.left-=1+(diff>c.walk*.45?1:0)
 if(c.left<=0||diff>c.walk*(c.t===3?.42:1.1))return leave(true)
 c.price=Math.round(c.price+(c.walk-c.price)*((firm(c.t)==='강함'?.14:firm(c.t)==='유연'?.38:.26)+rnd(24)/100));c.bid=c.price
 c.said=(c.left<=1?'이번이 마지막이에요. ':replies[c.t]+' ')+won(c.price)+' 어때요?'
 fx('bid');render()
}
function deal(a){
 const c=g.c,i=c.i
 if(c.sale){
 const j=g.stock.findIndex(x=>x.uid===i.uid)
 if(j<0)return inform('이미 처분된 물건입니다.')
 g.stock.splice(j,1);cash(a,'판매 '+title(i));g.stats[1]++;identify(i)
 if(i.stolen)rep(-6);else if(i.fake&&!c.openCopy)rep(-2)
 }else{
 cash(-a,(c.loan?'담보 ':'매입 ')+title(i));i.cost=a
 if(c.loan){i.due=g.day+3;i.owner=c.who}
 remember(c,i);g.stock.push(i);g.stats[0]++
 }
 g.friends[c.who]=c.rel+1;g.done++;rep(1)
 result(c.sale?'판매 완료':c.loan?'사흘간 보관':'매입 완료',(c.sale?'+':'−')+won(a),c.sale?'매입 원가 대비 '+won(a-i.cost)+saleNote(c,a):c.loan?'3일 뒤 원금과 수수료를 받거나 물건이 내 재고가 됩니다.':'다음 손님에게 되팔거나 재고에서 감정·수리할 수 있어요.');fx('coin')
}
function leave(angry=false){
 if(angry&&mediate('walk'))return
 if(angry){rep(-2);g.friends[g.c.who]=g.c.rel-1;fx('fail')}
 result(angry?'협상 결렬':'거래 보류','',angry?'“이렇게까지 할 줄은 몰랐네요.”':'다음 손님을 기다립니다.')
}
function result(head,amount,note){g.visits++;g.receipt=[head,amount,note];g.screen='result';render()}
function evening(){
 g.staff.forEach(earn);g.wages=(g.wages||0)+g.staff.reduce((n,i)=>n+team[i][1],0)
 const cost=g.day%7===0?45+g.lv*28+g.wages:0
 if(cost)g.wages=0
 if(cost&&g.sk[3])cash(g.sk[3]*35,'단골 보너스');if(cost)cash(-cost,'주간 임대료·급여')
 g.history.push(g.cash-g.opening);g.screen='evening'
 if(g.cash<0&&worth()<0)finish(5)
 else render()
}
function sleep(){
 if(g.cash<0)return inform('적자입니다. 재고를 처분하거나 은행에서 대출을 신청하세요.')
 if(g.day===days()&&!g.endless){
 const teamEnd=g.flags[days()]===0
 return finish(teamEnd&&g.rep>=65&&g.files>=15&&g.cash-g.debt>=rentGoal()?0:!teamEnd&&g.lv===5&&g.cash-g.debt>=soloGoal()?1:g.rep>=65?2:worth()>4000?3:4)
 }
 g.day++;morning()
}
function finish(id){g.end=id;g.screen='end';render()}
