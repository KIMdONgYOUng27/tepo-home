const actions=(...a)=>'<nav>'+a.join('')+'</nav>'
function popup(name,body){
 dlg.innerHTML='<div class="dh"><h2>'+name+'</h2>'+b('닫기 ×','closeDlg()')+'</div>'+body+'<p id="warning"></p>'
 if(Object.values(menuNames).includes(name)||/^(인력 사무소|재고 ·|현금 흐름|오늘의 소식|진열장$)/.test(name))dlg.querySelector('.dh').insertAdjacentHTML('afterbegin',b('‹ 수첩','hub()','backHome'))
 if(!dlg.open)dlg.showModal();dlg.scrollTop=0
}
function closeDlg(){if(g?.screen==='morning'&&g.news.length)g.seenDay=g.day;dlg.close();render()}
function inform(s){if(dlg.open)get('warning').textContent=s;else popup('테포의 메모','<p>'+s+'</p>')}
const menuNames={stock:'재고',shop:'성장',staff:'직원',bank:'은행',book:'장부',guide:'도움말',stats:'통계',news:'신문'}
function manage(t){
 if(t==='stock')return shelve()
 if(t==='staff')return crew()
 if(t==='stats')return report()
 if(t==='news')return paper()
 tab=t
 let body='<p>보유 '+won(g.cash)+'　·　'+shops[g.lv]+'　·　평판 '+g.rep+'</p>'

 if(t==='shop'){
 const price=growth()[g.lv]
 body+='<p>점포 '+(g.lv+1)+'/6　·　재고 '+cap()+'칸　·　직원 '+(g.lv+1)+'명　·　주간 고정비 '+won(fee())+'</p>'+(price?b(shops[g.lv+1]+' 확장 '+won(price),'upgrade(4)','gold',price>g.cash):'최종 매장 달성')+'<h3>하루 한 과목 · 최대 4단계</h3>'+skills.map((v,k)=>'<div class="lesson"><p><b>'+v+' '+g.sk[k]+' / 4</b>'+['추정 오차 축소','손님 특성 공개 확률 상승 및 단계당 가품 간파 15%','거래 허용 범위 확대','주간 단골 보너스'][k]+'</p>'+b('교육 '+won(75*(1+g.sk[k])),'upgrade('+k+')','',g.lesson||g.sk[k]>=4||g.cash<75*(1+g.sk[k]))+'</div>').join('')
 }

 if(t==='bank')body+='<p>긴급 대출은 일주일 뒤 '+won(has(7)?350:395)+' 상환. 공동 구매는 나흘 뒤 6만~16만 원을 돌려받습니다. 전단지는 다음 날 손님 두 명을 더 부릅니다.</p>'+actions(g.debt?b('D'+g.payday+' 만기 · 상환 '+won(g.debt),'bank(3)','',g.cash<g.debt):b('35만 원 대출','bank(0)'),b('10만 원 공동 구매','bank(1)','',g.cash<100||g.investDay>g.day),b('전단지 38,000원','bank(2)','',g.nextAd||g.cash<38))
 if(t==='book')body+=goals()+radioMemo()+'<details><summary>상설 전시 · 유물과 장신구 기증</summary><p>감정을 마친 진품을 기증하면 평판 +2, 기록 +1. 한 세트를 완성하면 95만 원과 기록 +3을 추가로 받습니다.</p>'+museum()+'</details>'+medals()+'<h3>27호의 기록 '+g.files+'　/　거래 '+g.done+'건</h3><p>매입 '+g.stats[0]+'　판매 '+g.stats[1]+'　상환 '+g.stats[2]+'　경매 '+g.stats[3]+'</p>'+[7,30,120].map(n=>'최근 '+n+'일 '+won(g.history.slice(-n).reduce((s,a)=>s+a,0))).join(' / ')+'<details><summary>감정 도감 '+Object.keys(g.found).length+' / 1200</summary><div class="catalog">'+Object.keys(g.found).map(k=>'<div>'+sprite(k%120)+title({id:k%120,v:Math.floor(k/120)})+'</div>').join('')+'</div></details><details><summary>장부 사건 다시 읽기</summary>'+chapters().filter(x=>g.flags[x[0]]!=null).map(x=>'<p>'+x[0]+'일 '+x[2]+' · '+x[4+g.flags[x[0]]][3+1]+'</p>').join('')+'</details>'+g.log.map(x=>'<p>'+x+'</p>').join('')
 if(t==='guide')body+='<h3>먼저 손님이 부른 가격을 보세요.</h3><p>매입할 때는 시세보다 싸게, 팔 때는 원가보다 높게 부르세요. 금액판을 눌러 원하는 원화 금액을 천 원 단위로 적고 ✓를 누르면 손님도 가격을 바꿉니다. 손님의 가격과 같으면 ✓가 바로 수락합니다. ✕로 거래를 거절합니다.</p><p>물건이나 현금을 누르면 진품 기준의 추정가를 봅니다. 통찰이 한 단계 오를 때마다 매입·담보 상담에서 모조품을 간파할 확률이 15%p 오릅니다. 간파하지 못해도 진품이라는 뜻은 아닙니다.</p><p>감정사의 빠른 감정은 1성 하루 1회(55%), 2성 2회(80%), 3성 3회(100%)입니다. 판정 보류도 1회를 쓰며 같은 상담에서는 재시도할 수 없습니다. 현장 감정 등급은 첫 사용 후 다음 날 갱신됩니다. 미감정 재고는 감정사에게 정밀 분석을 맡기면 다음 날 확정됩니다.</p><p>직접 검사는 증언·유품 검증 의뢰와 희귀 이상 유물, 장식품, 한국 공예, 전통 예술, 해외 수집품에서만 가능합니다. 실물 단서 하나와 일련번호부를 대조하세요. 오판하면 평판이 1 떨어지고 전문가만 확정할 수 있습니다.</p><p>담보는 3일간 재판매가 금지됩니다. 상환되면 원금과 17%를 받고, 기한을 넘기면 가게 재고가 됩니다. 매주 정산 전까지 현금을 남기세요. 현금과 순자산이 모두 음수면 폐업합니다.</p><p>가품을 진품으로 파는 경우 손님의 안목과 제안 횟수에 따라 들킬 수 있고 판매 후에도 항의가 들어옵니다. 가품으로 판정한 뒤 첫 제안 전에 사실대로 밝히면 안전하게 복제품 값으로 거래합니다.</p><p>2일째부터 사흘마다 아침 또는 마감에 창고 물건 세 점을 한꺼번에 입찰할 수 있습니다. 장부에서 유물을 기증해 상설 전시를 완성해 보세요. 경매는 하루 한 번입니다. 신문의 경매 품목을 클릭하면 자세히 볼 수 있습니다. 재고에서 출품하거나 경매 물건을 입찰하세요. 장부에서 결말 조건을 확인할 수 있습니다.</p>'
 popup(menuNames[t],t==='guide'?b('금자 이모의 장사 수첩','auntTips()','gold')+body:body)
}
function toggle(){muted=!muted;localStorage.setItem(local+'mute',+muted);render()}
function landing(){
 root.className='front'
 root.innerHTML='<section class="start"><div>'+tepo+'<small>1998　 부산 중구 · 국제시장</small><h1><span>테포의</span>국제전당포</h1><p>할머니의 가게를 물려받은 첫날.<br>사라진 물건의 주인을 찾거나, 가게를 키워 27호를 인수하세요.</p>'+actions(g?b(g.day+'일 차 이어하기','render()','gold'):'',b(g?'새로 시작':'가게 문 열기','start(1)',g?'':'gold'),b('난이도 선택','levels()'))+'</div></section>'
}
function levels(){popup('첫 영업 준비','<p>초기 현금과 위조품 빈도, 협상 난도가 달라집니다.</p>'+actions(...['여유 · 130만','보통 · 85만','고수 · 57만'].map((t,i)=>b(t,'dlg.close();start('+i+')',i===1?'gold':''))))}
function scene(who,kicker,name,text,buttons,side=''){
 return '<section class="scene">'+(who===-1?'':guest(who))+'<article><small>'+kicker+'</small><h2>'+name+'</h2><p>'+text+'</p>'+buttons+'</article>'+side+'</section>'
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
dlg.oncancel=e=>{e.preventDefault();closeDlg()}
function render(){
 save();if(dlg.open)dlg.close()
 let html='',next=chapter()?b('금자 이모를 부른다','openDay()','gold'):b('다음 손님','customer()','gold')
 switch(g.screen){
 case 'intro':html=welcome();break;
 case 'aunt':html=auntVisit();break;
 case 'morning':html=morningPage();break
 case 'chapter':{let a=chapter();html=scene(people.indexOf(a[1]),a[1]+'　/　장부 '+g.files,a[2],followUp()+(g.day===1?(g.firstCamera?'카메라를 '+won(g.firstCamera)+'에 들였구나. ':'해진이가 카메라를 도로 가져갔네. 다행히 내가 번호는 베껴 뒀다. '):'')+a[3],actions(...a.slice(4).map(([l,p],i)=>b(l+(p?'　'+(p>0?'+':'')+won(p):''),'choose('+i+')',i===0?'gold':'',g.cash+p<0&&p<0))));break}
 case 'event':{let a=happenings[g.event];html=scene(g.host,'골목 소식　/　'+people[g.host],a[0],a[1],actions(b(a[2]+' '+won(a[3]),'choose(0)','gold',g.cash+a[3]<0||a[5]==='box'&&g.stock.length>=cap()),b('거절한다','choose(1)')));break}
 case 'reply':html=scene(-1,'전당표 뒷면','테포의 기록',g.response+goals(),b('카운터로','openDay()','gold'));break
 case 'decision':html=scene(g.c.who,'중재인 · 오늘 '+quota(12)+'회 가능',g.c.pending.reason==='agree'?'합의 '+won(g.c.pending.a):g.c.pending.reason==='caught'?'가품을 눈치챘습니다':'손님이 일어섭니다','중재인을 쓰면 이번 상담에서 한 번 더 제안할 수 있습니다.',actions(b('그대로 진행','decide(false)'),b('중재인 부르기','decide(true)','gold')));break
 case 'trade':html=trade();break
 case 'result':html=scene(g.c.who,title(g.c.i),g.receipt[0]+'　'+g.receipt[1],g.receipt[2],g.visits>=g.limit?b('정산하기','customer()','gold'):next);break
 case 'evening':html=scene(-1,'저녁 결산　/　'+g.day+'일','오늘의 현금 흐름',won(g.cash-g.opening)+'<br>재고 '+g.stock.length+'칸 · 보유 현금 '+won(g.cash)+'<br>장부 기록 '+g.files+' · 거래 누적 '+g.done+'건<br>'+(g.day%7===0?'임대료와 급여를 정산했습니다.':'다음 정산까지 '+(7-g.day%7)+'일')+'<br>'+(g.cash<0?'자금 부족 · 재고 또는 은행을 확인하세요.':'')+goals(),actions(b('경매 도록','saleRoom()','',g.auctioned),b('통계','report()'),b('재고 · 출품',"manage('stock')"),g.endless?'':b(contractState().common||contractState().solo?'계약 가능 · 결말 보기':'계약 조건','contracts()','gold'),b('다음 날','sleep()','gold'),g.cash<0?b('폐업','finish(5)','red'):''));break
 case 'auction':{if(g.lot.live){html=rostrum();break}const a=g.lot;html=scene(a.other,a.j<0?'입찰 경매':'위탁 경매 · 더 부르면 유찰 위험',title(a.i),'<div class="lot">'+sprite(a.i.id)+'</div>시세 '+quote(a.i)+'<br>현재 '+won(a.p)+' · 호가 '+won(a.step),actions(b(a.j<0?'응찰':'더 부르기','bid(false)','gold',a.j<0&&g.cash<a.p+a.step),b(a.j<0?'포기':'낙찰 확정','bid(true)')));break}
 case 'end':html=scene(-1,'결말 '+(g.end+1)+' / 6',endings[g.end][0],endings[g.end][1]+'<br><br>거래 '+g.done+'건 · 기록 '+g.files+' · 평판 '+g.rep,actions(g.end===5?'':b('무한 영업','g.endless=true;g.day++;morning()','gold'),b('처음으로','landing()')));break
 }
 root.className='lv'+g.lv+(['intro','aunt','trade'].includes(g.screen)?' shopfront':'')+(g.screen==='auction'?' hall':'');root.innerHTML=(g.screen==='intro'?'':hud())+html+(!storageOK?'<div>저장 공간이 부족합니다.</div>':'')
 counterEffects();bulletin()
 if(g.screen==='auction'&&g.lot.live){paintLot();if(g.lot.started)strike(true)}
}
document.addEventListener('click',e=>{if(e.target.closest('button'))fx('tap')},true)
landing()
