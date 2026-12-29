// The dates of the original long campaign remain available to existing saves.
const days=()=>g.short?story.length:120
const chapters=()=>g.short?story.map((a,n)=>[n+1,...a.slice(1)]):story
const rentGoal=()=>g.short?900:1500
const soloGoal=()=>g.short?2200:4000
const growth=()=>g.short?[140,270,440,680,950]:[190,460,950,1860,3400]
function goals(){
 const cashLeft=g.cash-g.debt
 return '<div class="goal"><b>27호 계약까지 '+Math.max(0,days()-g.day)+'일 · '+(g.day<6?'사라진 물건':g.day<12?'두 개의 직인':g.day<18?'누가 팔았나':'열쇠의 주인')+'</b><br>공동 임차　기록 '+g.files+'/15 · 평판 '+g.rep+'/65 · 순현금 '+won(cashLeft)+' / '+won(rentGoal())+'<br>단독 계약　점포 '+g.lv+'/5 · 순현금 목표 '+won(soloGoal())+'</div>'
}
const eye=['처음 사는 손님','시세를 아는 손님','감별에 능한 손님']
function prepareBuyer(c){
 if(!c.sale)return
 const i=c.i
 c.eye=[4,5,9].includes(c.t)?2:[0,2,6,8].includes(c.t)?0:1
 c.risk=[12,39,77][c.eye]
 c.roll=rnd(100)
 c.later=rnd(100)
 if(!i.fake||i.stolen)return
 c.copy=[c.walk,c.price]
 c.walk=Math.max(1,Math.round(c.walk*market(i)/value(i)))
 c.price=c.bid=Math.max(1,Math.round(c.price*market(i)/value(i)))
}
function disclose(){
 const c=g.c
 if(!c.i.cert||!c.copy||c.turn||c.openCopy)return
 c.openCopy=true
 ;[c.walk,c.price]=c.copy
 c.bid=c.price;c.said='그럼 장식용으로 살게요. 복제품 값으로 다시 얘기하죠.';render()
}
function detect(c,a){
 if(!c.copy||c.openCopy)return false
 const chance=Math.min(96,c.risk+Math.max(0,c.turn-1)*9+(a>market(c.i)*1.15?15:0))
 if(c.roll>=chance)return false
 identify(c.i);rep(-6);g.friends[c.who]=c.rel-2;fx('fail')
 result('가품 적발','평판 −6','“잠깐만요. 이건 복제품이잖아요.” 손님이 돌아섰다. 물건은 재고에 남았다.')
 return true
}
function saleNote(c,a){
 if(!c.copy)return ''
 if(c.openCopy)return ' · 복제품임을 밝히고 판매했습니다.'
 if(c.later<30+c.eye*12)(g.claims??=[]).push({day:g.day+2,who:c.who,name:title(c.i),amount:a})
 return ' · 손님은 진품으로 알고 갔습니다. 이틀 뒤 항의할 수 있습니다.'
}
function complaints(){
 for(const n of g.claims||[])if(n.day===g.day){
 const loss=has(2)?Math.round(n.amount*.25):Math.round(n.amount*.65)
 cash(-loss,'가품 항의 보상');rep(-5);g.friends[n.who]=-3
 g.news.push(people[n.who]+'의 항의 “'+n.name+' 감정서를 받아 보니 가짜던데요.” 보상 −'+won(loss)+' · 평판 −5')
 }
 g.claims=(g.claims||[]).filter(n=>n.day>g.day)
}
function buyerNote(c){
 if(!c.sale||c.eye==null)return ''
 return '<p>'+eye[c.eye]+(c.copy&&c.i.cert&&!c.openCopy?' · 진품으로 생각 중<br>기본 적발 위험 '+c.risk+'% · 고가·재협상 시 상승<br>'+b('모조품이라고 밝히기','disclose()','',!!c.turn):'')+'</p>'
}
// Three themed sets with a choice of sponsor and an opportunity cost.
const sets27=['부산항 해저 유물','옛 공방의 보물','혼례 장신구']
function museum(){
 return sets27.map((name,n)=>'<div class="exhibit"><h3>'+name+'</h3>'+Array.from({length:4},(_,k)=>{
 const id=72+n*4+k
 const j=g.stock.findIndex(i=>i.id===id&&i.cert&&!i.fake&&!i.stolen&&!locked(i)&&!i.due&&!i.ready&&!i.story&&!i.show)
 return '<div>'+sprite(id)+names[id]+(g.gifts?.includes(id)?' ✓':b('기증','donate('+j+')','',j<0))+'</div>'
 }).join('')+'</div>').join('')
}
function donate(j){
 const i=g.stock[j]
 if(!i||i.id<72||!i.cert||i.fake||i.stolen||locked(i)||i.due||i.ready||i.story||i.show||g.gifts?.includes(i.id))return
 if(!confirm(title(i)+'을 영구 기증할까요? 재고에서 빠집니다.'))return
 g.stock.splice(j,1);(g.gifts??=[]).push(i.id);g.files++;rep(2)
 const full=g.gifts.filter(k=>Math.floor(k/4)===Math.floor(i.id/4)).length===4
 if(full){cash(950,'상설 전시 후원');g.files+=3}
 save();manage('book');inform(full?'전시 완성 · 후원금 95만 원, 기록 +4':'기증 완료 · 기록 +1, 평판 +2')
}
function warehouse(){
 if(g.screen!=='evening'||g.auctioned||g.stock.length+3>cap())return
 if(!g.crate){
 const items=[item(72+(g.day*5)%12,1),item(undefined,0),item(undefined,1)]
 const estimate=items.reduce((n,i)=>n+market(i),0)
 g.crate={items,min:Math.ceil(estimate*.22),rival:Math.ceil(estimate*(.26+rnd(36)/100))}
 save()
 }
 const {items,min}=g.crate
 popup('부산항 · 창고 봉인 입찰','<p>세 점을 한꺼번에 삽니다. 안쪽 한 점은 낙찰 후에만 보입니다. 가품 위험이 있고, 지면 오늘의 경매 기회만 사라집니다.</p>'+items.slice(0,2).map(i=>'<div class="row">'+sprite(i.id)+'<div>'+title(i)+' · '+condition[i.c]+'<br>진품 추정 '+quote(i)+'</div></div>').join('')+'<p>봉인 상자 × 1　·　시작가 '+won(min)+'　·　보유 '+won(g.cash)+'</p><input id="sealed" type="number" min="'+min+'" value="'+min+'"> 천 원 '+b('한 번만 입찰','resolveBox()','gold'))
}
function resolveBox(){
 const a=+get('sealed').value,{items,min,rival}=g.crate
 if(!Number.isSafeInteger(a)||a<min||a>g.cash)return inform('시작가 이상, 보유 현금 안에서 입력하세요.')
 g.auctioned=true;g.stats[3]++
 if(a>rival){
 cash(-a,'부산항 일괄 낙찰')
 items.forEach((i,n)=>{i.cost=Math.floor(a/3)+(n<a%3?1:0);g.stock.push(i)})
 }
 render();inform('상대 입찰가 '+won(rival)+' · '+(a>rival?'낙찰! 봉인 상자에는 '+title(items[2])+'이 있었습니다. 재고에서 확인하세요.':'패찰 · 지출 없음'))
}

// Evidence brought to the counter can be archived without buying the object.
const evidence={
 2:[1,1,'아버지 사진 속 카메라와 같은 번호예요. 분실 신고가 남아 있을까요?', '해진 아버지가 남긴 접수 기록에서 27호의 옛 주소를 찾았다.',2],
 5:[4,43,'공장 금고 열쇠예요. 누가 본을 떠서 하나 더 만들었다던데.', '복제 열쇠를 맡긴 인쇄소가 두 번째 직인도 주문했다.',1],
 8:[0,34,'할매 재봉틀이다. 내가 돌려주지 못한 그 물건인지 확인해 줘.', '기계 밑에 미순의 첫 월급 봉투가 끼어 있었다.',0],
 13:[1,6,'사진 속 반지예요. 실장님이 돌려주신 게 원래 물건인지 봐주세요.', '돌려준 반지는 모조품이었다. 원본을 감춘 사람은 박 실장이다.',1],
 16:[6,26,'귀국한 선원이 이걸 맡겼어요. 돛대 밑에 배 이름이 있어요.', '분실 선박의 화물 대장에 전당표 주인들의 이름이 줄지어 있다.',2],
 20:[1,43,'할머니가 맡긴 가게 열쇠예요. 지금 자물쇠와 맞을까요?', '열쇠가 돌아갔다. 서랍 가득 원래 주인들의 서명이 있었다.',0]
}
function witness(){
 if(!g.short||g.endless||g.visits!==0||!evidence[g.day])return false
 const [who,id,said,note,type]=evidence[g.day]
 const i=Object.assign(item(id,0),{fake:type===1,stolen:type===2,c:2})
 g.c={who,i,said,note,t:9,left:1,witness:true}
 g.screen='trade';fx('bell');render();return true
}
function witnessScene(){
 const c=g.c,i=c.i
 return '<section class="counter">'+sprite(c.who,true)+'<div class="talk"><small>27호 증언 · 거래 없음</small><h2>'+people[c.who]+'</h2><p>'+c.said+'</p></div><div class="board"><small>증거 '+((g.proofs||[]).length+1)+' · 기록 +2</small><h2>'+names[i.id]+'</h2><p>'+(i.cert?quote(i):'실물과 신고부를 확인한 뒤 판정하세요. 매입비가 들지 않습니다.')+'</p></div><button class="mat" onclick="exam()">'+sprite(i.id)+'<span>증거 검사</span></button></section><footer>'+b(i.cert?'장부에 증거 첨부':'감정대 열기',i.cert?'archiveProof(true)':'exam()','gold')+b('기록하지 않고 반환','archiveProof(false)')+'</footer>'
}
function archiveProof(ok){
 if(!g.c.witness||g.screen!=='trade'||ok&&!g.c.i.cert)return
 if(ok){(g.proofs??=[]).push(g.day);g.files+=2;rep(2)}
 result(ok?'증거 봉인':'증언 보류',ok?'기록 +2 · 평판 +2':'',ok?g.c.note:'증거를 남기지 못했다. 물건은 주인에게 돌아갔다.')
}
function followUp(){
 if(!g.short||g.endless)return ''
 if(g.day===22)return '확보한 증거 '+(g.proofs||[]).length+'/6 · '+((g.proofs||[]).length>=4?'네 건 이상의 증거로 상인회가 공동 보증금 30만 원을 지원합니다.':'공동 보증금 지원에는 증거 네 건이 필요합니다.')+'<br>'
 if(evidence[g.day-1])return (g.proofs?.includes(g.day-1)?'어제의 증거 · '+evidence[g.day-1][3]:'어제 증언은 기록에 남지 않았다. 증인 없이 협상해야 한다.')+'<br>'
 return ''
}
