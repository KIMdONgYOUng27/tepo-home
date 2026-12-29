const actions=(...a)=>'<nav>'+a.join('')+'</nav>'
function popup(name,body){
 dlg.innerHTML='<div class="dh"><h2>'+name+'</h2>'+b('닫기 ×','closeDlg()')+'</div>'+body+'<p id="warning"></p>'
 if(!dlg.open)dlg.showModal();dlg.scrollTop=0
}
function closeDlg(){dlg.close();render()}
function inform(s){if(dlg.open)get('warning').textContent=s;else popup('테포의 메모','<p>'+s+'</p>')}
const menuNames={stock:'재고',shop:'성장',staff:'직원',bank:'은행',book:'장부',guide:'도움말'}
function manage(t){
 tab=t
 let body='<p>보유 '+won(g.cash)+'　·　'+shops[g.lv]+'　·　평판 '+g.rep+'</p>'
 if(t==='stock')body+='<p>보관 '+g.stock.length+' / '+cap()+'　·　우선 판매로 다음 구매자에게 보여 줄 물건을 고르세요. 전시는 판매 대상에서 빠집니다. 도매상은 즉시 매입합니다.</p>'+(g.stock.map((i,j)=>'<article class="row">'+sprite(i.id)+'<div><b>'+title(i)+'</b><p>'+condition[i.c]+' · 원가 '+won(i.cost)+'<br>'+quote(i)+'</p>'+
 (i.returnDay>g.day&&i.story!==1?'<p>약속 D'+i.returnDay+(i.story===2?' 가족 회수':' 전시 의뢰')+'</p>'+actions(b(i.show?'전시 해제':'전시','stockAction('+j+',2)','',locked(i)),b('도매 처분','stockAction('+j+',3)','',locked(i))):i.due?'담보 만기 D'+i.due:i.ready?'수리 완료 예정 D'+i.ready:locked(i)?'상담·경매 중':actions(b(g.featured===i.uid?'우선 판매 해제':'우선 판매','stockAction('+j+',5)','',i.show),b('감정','stockAction('+j+',0)'),b('수리 '+won(cost(i,6)),'stockAction('+j+',1)','',i.c>=4||g.cash<cost(i,6)),b(i.show?'전시 해제':'전시','stockAction('+j+',2)'),b('도매 처분','stockAction('+j+',3)'),g.screen==='evening'&&!g.auctioned?b('경매 출품','stockAction('+j+',4)','gold'):''))+'</div></article>').join('')||'<p>비어 있습니다.</p>')
 if(t==='shop'){
 const price=growth()[g.lv]
 body+='<p>점포 '+(g.lv+1)+'/6　·　재고 '+cap()+'칸　·　직원 '+(g.lv+1)+'명　·　주간 고정비 '+won(fee())+'</p>'+(price?b(shops[g.lv+1]+' 확장 '+won(price),'upgrade(4)','gold',price>g.cash):'최종 매장 달성')+'<h3>하루 한 과목 · 최대 4단계</h3>'+skills.map((v,k)=>'<p>'+v+' '+g.sk[k]+'　'+['추정 오차 축소','기질·인내심 파악 및 단계당 가품 간파 15%','거래 허용 범위 확대','주간 단골 보너스'][k]+'</p>'+b('교육 '+won(75*(1+g.sk[k])),'upgrade('+k+')','',g.lesson||g.sk[k]>=4||g.cash<75*(1+g.sk[k]))).join('')
 }
 if(t==='staff')body+='<p>고용 '+g.staff.length+' / '+(1+g.lv)+'　·　계약금은 일당 두 배. 근무일별 급여를 쌓아 7일마다 정산합니다. 당일 해지 불가.</p>'+team.map(([n,p,d],i)=>'<div class="row">'+sprite(i+25,true)+'<div>'+n+' · 일당 '+won(p)+'<p>'+d+'</p>'+b(has(i)?'계약 해지':'고용','hire('+i+')',has(i)?'':'gold',!has(i)&&(g.cash<p*2||g.staff.length>g.lv)||has(i)&&i===5&&g.stock.length>cap()-4)+'</div></div>').join('')
 if(t==='bank')body+='<p>긴급 대출은 일주일 뒤 '+won(has(7)?350:395)+' 상환. 공동 구매는 나흘 뒤 6만~16만 원을 돌려받습니다. 전단지는 다음 날 손님 두 명을 더 부릅니다.</p>'+actions(g.debt?b('D'+g.payday+' 만기 · 상환 '+won(g.debt),'bank(3)','',g.cash<g.debt):b('35만 원 대출','bank(0)'),b('10만 원 공동 구매','bank(1)','',g.cash<100||g.investDay>g.day),b('전단지 38,000원','bank(2)','',g.nextAd||g.cash<38))
 if(t==='book')body+=goals()+'<details><summary>상설 전시 · 유물과 장신구 기증</summary><p>감정을 마친 진품을 기증하면 평판 +2, 기록 +1. 한 세트를 완성하면 95만 원과 기록 +3을 추가로 받습니다.</p>'+museum()+'</details>'+medals()+'<h3>27호의 기록 '+g.files+'　/　거래 '+g.done+'건</h3><p>매입 '+g.stats[0]+'　판매 '+g.stats[1]+'　상환 '+g.stats[2]+'　경매 '+g.stats[3]+'</p>'+[7,30,120].map(n=>'최근 '+n+'일 '+won(g.history.slice(-n).reduce((s,a)=>s+a,0))).join(' / ')+'<details><summary>감정 도감 '+Object.keys(g.found).length+' / 840</summary><div class="catalog">'+Object.keys(g.found).map(k=>'<div>'+sprite(k%84)+title({id:k%84,v:Math.floor(k/84)})+'</div>').join('')+'</div></details><details><summary>장부 사건 다시 읽기</summary>'+chapters().filter(x=>g.flags[x[0]]!=null).map(x=>'<p>'+x[0]+'일 '+x[2]+' · '+x[4+g.flags[x[0]]][3+1]+'</p>').join('')+'</details>'+g.log.map(x=>'<p>'+x+'</p>').join('')
 if(t==='guide')body+='<h3>먼저 손님이 부른 가격을 보세요.</h3><p>매입할 때는 시세보다 싸게, 팔 때는 원가보다 높게 부르세요. 천 원 단위 숫자를 넣고 제안하면 손님도 가격을 바꿉니다. 무리한 제안을 하면 떠납니다.</p><p>시세는 진품 기준입니다. 물건을 눌러 확대경을 움직이고 각인을 찾으세요. 이상을 찾으면 흠 지적으로 재협상할 수 있습니다. 근거가 없으면 평판이 떨어집니다. 직접 검사는 무료입니다. 각인·봉인·무게·자성·연대 중 하나를 확인한 뒤 일련번호부에서 같은 번호를 찾으세요. 일치하면 도난 신고, 없으면 실물 검사 결과로 진품 또는 모조품을 선택하세요. 오판하면 평판이 1 떨어지고 감정사만 확정할 수 있습니다. 가품과 도난품은 가격이 급락합니다. 정밀 감정은 감정가의 약 6.5%에 3천 원을 더해 받습니다.</p><p>담보는 3일간 재판매가 금지됩니다. 상환되면 원금과 17%를 받고, 기한을 넘기면 가게 재고가 됩니다. 매주 정산 전까지 현금을 남기세요. 현금과 순자산이 모두 음수면 폐업합니다.</p><p>가품을 진품으로 파는 경우 손님의 안목과 제안 횟수에 따라 들킬 수 있고 판매 후에도 항의가 들어옵니다. 가품으로 판정한 뒤 첫 제안 전에 사실대로 밝히면 안전하게 복제품 값으로 거래합니다.</p><p>2일째부터 사흘마다 저녁에 창고 물건 세 점을 한꺼번에 입찰할 수 있습니다. 장부에서 유물을 기증해 상설 전시를 완성해 보세요. 마감 후 경매는 하루 한 번입니다. 재고에서 출품하거나 경매 물건을 입찰하세요. 장부에서 결말 조건을 확인할 수 있습니다.</p>'
 popup(menuNames[t],actions(...Object.keys(menuNames).map(k=>b(menuNames[k],"manage('"+k+"')",k===t?'gold':'')))+body)
}
function hud(){
 return '<header>'+tepo+'<strong>국제전당포</strong><span>'+(g.endless?'자유 ':'')+g.day+'일'+(g.endless?'':' / '+days())+'</span><b>'+won(g.cash)+'</b><span>평판 '+g.rep+'</span><span>손님 '+g.visits+'/'+(g.limit||4)+'</span>'+actions(...Object.keys(menuNames).map(k=>b(menuNames[k],"manage('"+k+"')")))+b(muted?'음소거':'소리','toggle()')+'</header>'
}
function toggle(){muted=!muted;localStorage.setItem(local+'mute',+muted);render()}
function landing(){
 root.innerHTML='<section class="start"><div>'+tepo+'<small>1998　 부산 중구 · 국제시장</small><h1>테포의<br>국제전당포</h1><p>할머니의 가게를 물려받은 첫날.<br>계약 만료까지 22일. 사라진 물건의 주인을 찾아라.</p>'+actions(g?b(g.day+'일 차 이어하기','render()','gold'):'',b(g?'새로 시작':'가게 문 열기','start(1)',g?'':'gold'),b('난이도 선택','levels()'))+'</div></section>'
}
function levels(){popup('첫 영업 준비','<p>초기 현금과 위조품 빈도, 협상 난도가 달라집니다.</p>'+actions(...['여유 · 130만','보통 · 85만','고수 · 57만'].map((t,i)=>b(t,'dlg.close();start('+i+')',i===1?'gold':''))))}
function scene(who,kicker,name,text,buttons,side=''){
 return '<section class="scene">'+(who===-1?'':sprite(who,true))+'<article><small>'+kicker+'</small><h2>'+name+'</h2><p>'+text+'</p>'+buttons+'</article>'+side+'</section>'
}
function adjust(n){
 let e=get('offer');e.value=clamp(+e.value+n,1,999999);updateBid()
}
function updateBid(){
 let n=+get('offer').value
 if(Number.isSafeInteger(n)&&n>0&&n<=999999){g.c.bid=n;get('amount').textContent=won(n);save()}
}
function trade(){
 if(g.c.witness)return witnessScene()
 let c=g.c,i=c.i,n=c.who,kind=c.sale?'판매':c.loan?'담보 대출':'매입'
 let talk=c.said||(c.memory?memories[i.id]:(c.rel>0?'지난번엔 고마웠어요. ':c.rel<0?'오늘은 말이 통하면 좋겠네요. ':'')+(c.sale?'저 '+names[i.id]+', 제가 사고 싶습니다.':c.loan?'사흘 뒤 찾으러 올게요. 이걸 맡기면 얼마나 주실래요?':pickLine(i))+' '+voices[c.t])
 let person='<div class="talk"><small>'+kind+' 상담　/　'+(g.visits+1)+'번째</small><h2>'+people[n]+'</h2><p>'+talk+'</p><small>'+(g.sk[1]?temp[c.t]:'')+'　'+(g.sk[1]>=2?'인내 '+c.left:c.left<=1?'문 쪽을 힐끗 본다':c.turn?'대답을 기다린다':'')+'</small></div>'
 let board='<div class="board"><small>'+categories[cat(i)]+' / '+rare[i.r]+' / '+condition[i.c]+'</small><h2>'+title(i)+'</h2><p>'+(i.cert?'감정 결과':'진품 추정 시세')+'<br><b>'+quote(i)+'</b></p>'+(c.sale?'<p>원가 '+won(i.cost)+'</p>':'')+'<p>손님의 '+(c.sale?'매수':'희망')+'가 <strong>'+won(c.price)+'</strong></p>'+buyerNote(c)+(c.memory?'<small>'+promiseText(c)+'</small>':'')+'</div>'
 const lesson=g.day===1&&!g.visits&&!i.cert&&!c.skip
 const stage='<section class="counter '+(c.memory?'promise':'')+'">'+sprite(n,true)+person+board+'<button class="mat" aria-label="물건 살펴보기" onclick="exam()">'+sprite(i.id)+'<span>'+(i.cert?'검사 기록 보기':'물건 살펴보기　↗')+'</span></button></section>'
 if(lesson)return stage+'<footer><span>먼저 카메라에 새겨진 번호를 확인하세요.</span>'+b('감정대 열기 · 무료','exam()','gold')+b('검사 없이 흥정','g.c.skip=true;render()')+'</footer>'
 let step=Math.max(1,Math.round(c.price*.05))
 return stage+'<footer>'+b('감정대','exam()')+(g.day===1&&!g.visits&&i.cert?'<small>시세보다 낮게 제안하세요.</small>':'')+(i.mark&&!c.sale&&!c.used&&!(i.cert&&i.stolen)?b('흠 지적','leverage()','red'):'')+b('−'+step,'adjust(-'+step+')')+'<label><input type="number" min="1" max="999999" id="offer" value="'+c.bid+'" oninput="updateBid()" onkeydown="if(event.key===\'Enter\')offered()">천 원<span id="amount">'+won(c.bid)+'</span></label>'+b('+'+step,'adjust('+step+')')+b('가격 제안','offered()','gold')+b('그대로 수락','bargain(g.c.price)','mint')+b('돌려보내기','leave()','red')+'</footer>'
}
function pickLine(i){return ['집 정리하다 나온 물건입니다.','부평동에서 여기까지 들고 왔어요.','새 주인한테 보내고 싶어요.','보수동 가게에서 샀어요.','누가 이걸 알아볼까 싶었는데.','제법 귀한 물건이라 들었어요.','이사 전에 팔고 싶어요.'][i.serial%7]}

let lastVisit='',lastLine=''
function counterEffects(){
 const area=root.querySelector('.counter')
 if(!area){lastVisit=lastLine='';return}
 const id=[g.day,g.visits,g.c.who,g.c.i.uid].join('-')
 const line=area.querySelector('.talk p')
 const copy=line.textContent
 const fresh=lastVisit!==id
 area.classList.toggle('arrival',fresh)
 area.classList.toggle('answer',!fresh&&lastLine!==copy)
 if(g.c.last!=null){
  const tag=document.createElement('div')
  tag.className='historyTag'
  tag.textContent='내 제안　'+won(g.c.last)
  area.querySelector('.talk').append(tag)
 }
 if((fresh||copy!==lastLine)&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  line.setAttribute('aria-label',copy)
  const words=copy.split(' ')
  line.replaceChildren()
  words.forEach((word,index)=>{
   const part=document.createElement('span')
   part.textContent=word+' ';part.setAttribute('aria-hidden','true')
   part.style.animationDelay=Math.min(index*50,540)+'ms'
   line.append(part)
  })
 }
 lastVisit=id;lastLine=copy
}
function render(){
 save();if(dlg.open)dlg.close()
 let html='',next=chapter()?b('금자 이모를 부른다','openDay()','gold'):b('다음 손님','customer()','gold')
 switch(g.screen){
 case 'intro':html=scene(0,'1998년 늦여름　/　부산 국제시장','금자 이모','“테포야, 네 할매가 남긴 열쇠다. 안에 사람이 있거든 놀라지 마라.”<br><br>문을 열자 거울 속에서 뚝배기를 쓴 내가 먼저 웃었다. 바닥에 전당표 한 장이 떨어졌다.<br><br>제27호　·　맡긴 물건　가게 열쇠',b('장부를 편다','morning()','gold'));break
 case 'morning':html=scene(-1,'아침 소식　/　'+shops[g.lv],g.day+'일째 영업',goals()+g.news.join('<br>')+'<br>수요 증가　'+categories[g.hot]+' +30%<br>수요 감소　'+categories[g.cold]+' −22%<br>이번 주 고정비 '+won(fee())+' · '+(7-(g.day-1)%7)+'일 뒤 정산<br><br>'+(chapter()?'편지 도착 · '+chapter()[2]:g.day%3===0?'상인회 소식이 있습니다.':'오늘 방문 예정 '+g.limit+'명'),actions(b('셔터 올리기','openDay()','gold'),b('경영 준비',"manage('shop')")));break
 case 'chapter':{let a=chapter();html=scene(people.indexOf(a[1]),a[1]+'　/　장부 '+g.files,a[2],followUp()+a[3],actions(...a.slice(4).map(([l,p],i)=>b(l+(p?'　'+(p>0?'+':'')+won(p):''),'choose('+i+')',i===0?'gold':'',g.cash+p<0&&p<0))));break}
 case 'event':{let a=happenings[g.event];html=scene(g.host,'골목 소식　/　'+people[g.host],a[0],a[1],actions(b(a[2]+' '+won(a[3]),'choose(0)','gold',g.cash+a[3]<0||a[5]==='box'&&g.stock.length>=cap()),b('거절한다','choose(1)')));break}
 case 'reply':html=scene(-1,'전당표 뒷면','테포의 기록',g.response+goals(),b('카운터로','openDay()','gold'));break
 case 'trade':html=trade();break
 case 'result':html=scene(g.c.who,title(g.c.i),g.receipt[0]+'　'+g.receipt[1],g.receipt[2],g.visits>=g.limit?b('정산하기','customer()','gold'):next);break
 case 'evening':html=scene(-1,'저녁 결산　/　'+g.day+'일','오늘의 현금 흐름',won(g.cash-g.opening)+'<br>재고 '+g.stock.length+'칸 · 보유 현금 '+won(g.cash)+'<br>장부 기록 '+g.files+' · 거래 누적 '+g.done+'건<br>'+(g.day%7===0?'임대료와 급여를 정산했습니다.':'다음 정산까지 '+(7-g.day%7)+'일')+'<br>'+(g.cash<0?'자금 부족 · 재고 또는 은행을 확인하세요.':''),actions(g.day%3===2?b('창고 일괄 입찰','warehouse()','gold',g.auctioned||g.stock.length+3>cap()):'',b('입찰 경매','auction()','',g.auctioned||g.stock.length>=cap()),b('재고 · 출품',"manage('stock')"),b(g.day===days()?'계약 결과':'다음 날','sleep()','gold'),g.cash<0?b('폐업','finish(5)','red'):''));break
 case 'auction':{const a=g.lot;html=scene(a.other,a.j<0?'입찰 경매':'위탁 경매 · 더 부르면 유찰 위험',title(a.i),'<div class="lot">'+sprite(a.i.id)+'</div>시세 '+quote(a.i)+'<br>현재 '+won(a.p)+' · 호가 '+won(a.step),actions(b(a.j<0?'응찰':'더 부르기','bid(false)','gold',a.j<0&&g.cash<a.p+a.step),b(a.j<0?'포기':'낙찰 확정','bid(true)')));break}
 case 'end':html=scene(-1,'결말 '+(g.end+1)+' / 6',endings[g.end][0],endings[g.end][1]+'<br><br>거래 '+g.done+'건 · 기록 '+g.files+' · 평판 '+g.rep,actions(g.end===5?'':b('무한 영업','g.endless=true;g.day++;morning()','gold'),b('처음으로','landing()')));break
 }
 root.className='lv'+g.lv;root.innerHTML=hud()+html+(!storageOK?'<div>저장 공간이 부족합니다.</div>':'')
 counterEffects()
}
document.addEventListener('click',e=>{if(e.target.closest('button'))fx('tap')},true)
landing()
