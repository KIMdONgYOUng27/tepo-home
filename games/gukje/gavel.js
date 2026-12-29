function dailyLots(){
 if(g.listing?.day===g.day)return g.listing
 const items=[item(g.hot*6+rnd(6),Math.min(g.lv,9)),item(84+rnd(36),Math.min(9,g.lv+1))]
 for(const i of items){i.fake=i.stolen=false;i.r=Math.max(2,i.r)}
 const box=g.day%3===2?[item(72+rnd(12),1),item(84+rnd(36),0),item(undefined,1)]:null
 g.listing={day:g.day,items,box}
 save();return g.listing
}
function paperHtml(){
 const {items,box}=dailyLots()
 return '<article class="paper"><small>1998년 · 부산 중구　제 '+g.day+' 호　|　'+shops[g.lv]+'</small><h1>국제시장 일보</h1>'+
 '<div class="columns"><div><h2>'+categories[g.hot]+' 매수세 ↑ 30%</h2><p>'+categories[g.cold]+' 재고 증가 · 시세 22% 하락</p><p>'+(chapter()?'장부 속 단서 · '+chapter()[2]:'오늘 방문 예정 '+g.limit+'명')+'</p>'+b('구인란 · '+team[g.day%team.length][0],'crew('+g.day%team.length+')')+'</div>'+
 '<div><h2>오늘의 경매</h2>'+items.map((i,n)=>b(sprite(i.id)+names[i.id],'preview('+n+')')).join('')+(box?b('창고 개방 · 3점','preview(2)'):'')+'</div></div>'+
 '<p>시장 한마디　'+['잠가 둔 재고는 구매자에게 보여 주지 않습니다.','창고의 마지막 물건은 낙찰 후 공개됩니다.','매입가에 복원비를 더해 차익을 계산하세요.','손님의 안목은 통찰 수첩에서 살펴보세요.','중재인은 결렬 직후에만 개입할 수 있습니다.'][g.day%5]+'</p>'+
 g.news.map(t=>'<p>'+t+'</p>').join('')+'</article>'
}
function paper(){popup('오늘의 소식',paperHtml())}
function morningPage(){
 return '<section class="gazette">'+paperHtml()+'<aside>'+goals()+'<p>다음 정산 '+(7-(g.day-1)%7)+'일 뒤 · 예상 '+won(fee())+'</p>'+actions(b('셔터 올리기','openDay()','gold'),b('경영 준비','hub()'))+'</aside></section>'
}
function preview(n){
 const l=dailyLots(),box=n===2,i=l.items[n]
 const ok=['morning','evening'].includes(g.screen)&&!g.auctioned
 const free=cap()-g.stock.length
 popup(box?'부산항 창고 경매':'경매 도록 · '+(n+1),box?'<p>부두에 남은 봉인 화물 세 점을 한 번에 인수합니다. 전체 견적은 없고 가품이 섞일 수 있습니다. 한 점은 낙찰 후 공개됩니다.</p><p>빈자리 '+free+'칸 / 필요 3칸</p>':
 '<div class="duo">'+attention(i)+'<div><h2>'+names[i.id]+'</h2>'+infoLines(i)+'<p>'+yearOf(i)+'년 · '+memories[i.id]+'</p><p>견적 '+(g.sk[0]>=2?quote(i):'미공개 · 감정 2단계 필요')+'</p></div></div>')
 get('warning').innerHTML=(ok?'아침과 마감 중 하루 한 번 · 첫 호가 이후 시간이 흐릅니다.':'아침 또는 마감에 하루 한 번 참가할 수 있습니다.')+actions(b('참가','startLot('+n+')','gold',!ok||free<(box?3:1)),b('취소','closeDlg()'))
}
function saleRoom(){
 const l=dailyLots()
 popup('부산항 경매 · 한 건 선택','<div class="stands">'+l.items.map((i,n)=>b(attention(i)+names[i.id]+' · '+rare[i.r],'preview('+n+')')).join('')+(l.box?b('봉인 창고 · 세 점','preview(2)'):'')+'</div>')
}
function startLot(n,j=-1){
 if(g.auctioned||!['morning','evening'].includes(g.screen))return
 const l=dailyLots(),items=j>=0?[g.stock[j]]:n===2?l.box:[l.items[n]]
 if(!items||j<0&&g.stock.length+items.length>cap())return
 const i=items[0]
 if(j>=0&&(i.keep||i.show||i.due||i.ready))return
 const basis=items.reduce((s,x)=>s+market(x),0),real=items.reduce((s,x)=>s+value(x),0)
 const opening=Math.max(1,Math.round(basis*(n===2?.21:.38)))
 g.lot={live:true,back:g.screen,items,j,i,step:Math.max(1,Math.ceil(basis*.065)),p:0,opening,leader:'',max:Math.round(real*(.65+rnd(65)/100)),crowd:[rnd(15),15+rnd(16),31+rnd(19)],round:0,ms:8000}
 g.auctioned=true;g.screen='auction';render()
}
const nextPrice=a=>a.p?a.p+a.step:a.opening
function rostrum(){
 const a=g.lot,i=a.i
 return '<section class="rostrum"><div class="call"><small>'+(a.j>=0?'위탁 판매':a.items.length>1?'창고 일괄':'공개 입찰')+'</small><h2>'+(a.items.length>1?'봉인 화물 3점':names[i.id])+'</h2>'+
 (a.items.length===1?infoLines(i):'총 견적 비공개')+'<p id="leader"></p><h2 id="price"></h2><progress max="8000" id="clock"></progress><p id="cue"></p></div>'+
 '<div class="pedestal">'+a.items.map((x,n)=>n===2?'<b>?</b>':sprite(x.id)).join('')+'</div></section><footer>'+b('경매 시작','strike()', 'gold')+b('참가 취소','finishLot(true)')+'</footer>'
}
let tickHandle
function paintLot(){
 const a=g.lot
 if(!get('clock'))return
 get('leader').textContent=a.leader?'최고 입찰 · '+a.leader:'첫 입찰을 기다립니다'
 get('price').textContent=(a.p?'현재 ':'시작 ')+won(a.p||a.opening)
 get('clock').value=a.ms
 get('cue').textContent=!a.started?'준비되면 시작하세요.':a.ms<1300?'마지막 호가!':a.ms<2600?'두 번!':'다음 호가 '+won(nextPrice(a))
 const btn=get('raise')
 if(btn){btn.textContent='응찰 + '+won(a.p?a.step:a.opening);btn.disabled=a.leader==='테포'||g.cash<nextPrice(a)}
}
function strike(){
 const a=g.lot
 clearInterval(tickHandle)
 if(!a.started){a.started=true;a.delay=2400;save()}
 root.querySelector('footer').innerHTML=(a.j<0?'<button id="raise" class="gold" onclick="raise()">응찰</button>':'위탁 수수료 '+(has(8)?0:10)+'%')+b('빠른 마감','finishLot(false)')+b('일시정지','pauseLot()')
 paintLot()
 let last=performance.now()
 tickHandle=setInterval(()=>{
 const now=performance.now(),elapsed=Math.min(now-last,500);last=now
 if(g.screen!=='auction'||g.lot!==a)return clearInterval(tickHandle)
 if(document.hidden||dlg.open)return
 const sec=Math.ceil(a.ms/1000);a.ms-=elapsed;a.delay-=elapsed;if(Math.ceil(a.ms/1000)!==sec)save()
 if(a.ms<=0)return finishLot(false)
 if(a.delay<=0&&nextPrice(a)<=a.max)placeBid(people[a.crowd[a.round++%3]])
 paintLot()
 },90)
}
function pauseLot(){popup('경매 일시정지','<p>현재 최고 입찰자가 낙찰받습니다. 빠른 마감 시 남은 경쟁자도 자동 응찰합니다.</p>'+b('재개','dlg.close()','gold'))}
function placeBid(who){
 const a=g.lot
 a.p=nextPrice(a);a.leader=who;a.ms=5200;a.delay=1100+rnd(1600);fx('bid');paintLot();save()
}
function raise(){
 const a=g.lot
 if(a.live&&a.j<0&&g.screen==='auction'&&a.started&&a.leader!=='테포'&&g.cash>=nextPrice(a))placeBid('테포')
}
function finishLot(cancel){
 if(g.screen!=='auction')return
 clearInterval(tickHandle)
 const a=g.lot
 if(!cancel)while(nextPrice(a)<=a.max){a.p=nextPrice(a);a.leader=people[a.crowd[a.round++%3]]}
 let msg='유찰 · 입찰자가 없습니다.'
 if(cancel){msg='입찰을 취소했습니다.';g.auctioned=false}
 else{
 g.stats[3]++
 if(a.j>=0&&a.p){
 const income=Math.floor(a.p*(has(8)?1:.9))
 g.stock.splice(a.j,1);cash(income,'위탁 낙찰');msg=a.leader+' 낙찰 · 수수료 정산 후 '+won(income)
 }else if(a.leader==='테포'){
 cash(-a.p,'경매 매입')
 a.items.forEach((x,k)=>{x.cost=Math.floor(a.p/a.items.length)+(k<a.p%a.items.length?1:0);g.stock.push(x)})
 msg=won(a.p)+'에 낙찰 · '+a.items.map(x=>names[x.id]).join(', ')
 }else if(a.p)msg=a.leader+' 낙찰 · '+won(a.p)+' · 지출 없음'
 }
 log(msg);g.screen=a.back;delete g.lot;render();inform(msg)
}
