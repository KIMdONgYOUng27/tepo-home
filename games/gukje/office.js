team[0][2]='현장 감정 1·2·3성 기준 하루 1·2·3회, 확정률 55·80·100%. 재고 정밀 분석은 다음 날 확정.'
team[1][0]='복원사';team[1][2]='복원비 절반 · 숙련도에 따라 상태 추가 개선'
team.push(['협상 중재인',23,'거래 결렬·가품 적발·합의 시 재협상'],['위조꾼',20,'가짜 내력을 붙여 호가 상승 · 적발 위험'])
const workers='윤수경 박동수 민태준 오혜란 이태광 최영식 김정호 서은채 하민준 조희연 강동철 이예나 오정길 구태식'.split(' ')
const stars=k=>Math.min(3,1+Math.floor((g.xp?.[k]||0)/4))
function earn(k){if(has(k)){g.xp??={};g.xp[k]=(g.xp[k]||0)+1}}
function quota(k){return has(k)?Math.max(0,(k===0?fieldRank():stars(k))-(g.spent?.[k]||0)):0}
function consume(k){g.spent??={};g.spent[k]=(g.spent[k]||0)+1;earn(k)}

function crew(k=0){
 const [name,wage,skill]=team[k],on=has(k)
 popup('인력 사무소 · '+g.staff.length+' / '+(1+g.lv),'<div class="duo"><div class="shelf crew">'+team.map(([t],n)=>b(sprite(n+25,true)+'<span>'+t+(has(n)?' ✓':'')+'</span>','crew('+n+')',n===k?'chosen':'')).join('')+'</div><div>'+sprite(k+25,true)+'<h2>'+workers[k]+' · '+name+'</h2><p class="stars">'+'★'.repeat(stars(k))+'☆'.repeat(3-stars(k))+'　경험 '+(g.xp?.[k]||0)+'</p><p>'+skill+'</p><p>일급 '+won(wage)+' · 7일 급여 '+won(wage*7)+'<br>계약금 '+won(wage*2)+'</p>'+b(on?'계약 해지':'고용하기','hire('+k+')','gold',on?g.joined?.[k]===g.day||k===5&&g.stock.length>cap()-4:g.staff.length>g.lv||g.cash<wage*2)+'<p>영업일마다 경험 +1 · 4점마다 승급. 당일 해지 불가.</p></div></div>')
}
function hub(){
 popup(shops[g.lv]+' · 운영 수첩','<div class="tiles">'+Object.entries(menuNames).map(([k,t])=>b('<i class="ledgerPic '+k+'"></i>'+t+'<small>'+({stock:g.stock.length+' / '+cap(),staff:g.staff.length+' / '+(g.lv+1),bank:won(g.cash),shop:shops[g.lv],book:'기록 '+g.files,stats:'일 · 주 · 월',news:g.day+'일자',guide:'이용 안내'})[k]+'</small>',"manage('"+k+"')")).join('')+'</div>')
}
function hud(){
 if(g.screen==='auction'&&g.lot.live)return '<header>부산항 경매장　·　보유 '+won(g.cash)+'</header>'
 return '<header>'+tepo+'<strong>'+shops[g.lv]+'</strong>'+b('운영 수첩','hub()')+b('재고 '+g.stock.length+'/'+cap(),"manage('stock')")+b('신문','paper()')+'<span>평판 '+g.rep+'</span><b>'+won(g.cash)+'</b><span>'+g.day+'일 차</span>'+b(muted?'음소거':'소리','toggle()')+'</header>'
}
function post(delta,reason){
 const kind=/대출|상환|공동 구매/.test(reason)&&!reason.includes('담보')?'은행':/담보|도매|매입|판매|낙찰|반환|가족 회수/.test(reason)?'거래':/복원|감정|수리|분석|위조/.test(reason)?'작업':/증설|계약금|임대료|급여|전단지|교육/.test(reason)?'운영':'사건'
 const d=(g.ledger??={})[g.day]??={}
 const line=d[kind]??=[0,0]
 line[delta<0?1:0]+=Math.abs(delta)
}
function report(n=1){
 const from=n?Math.max(1,g.day-n+1):1
 let income=0,out=0
 const rows=['거래','작업','운영','은행','사건'].map(k=>{
 let a=0,z=0
 for(const [day,lines] of Object.entries(g.ledger||{}))if(+day>=from&&lines[k]){a+=lines[k][0];z+=lines[k][1]}
 income+=a;out+=z
 return '<tr><th>'+k+'</th><td>'+won(a)+'</td><td>'+won(z)+'</td></tr>'
 })
 popup('현금 흐름 · '+from+'~'+g.day+'일',actions(...[1,7,30,0].map((v,j)=>b(['일간','주간','월간','전체'][j],'report('+v+')',n===v?'gold':'')))+'<table><tr><th>항목</th><th>수입</th><th>지출</th></tr>'+rows.join('')+'<tr><th>합계</th><td>'+won(income)+'</td><td>'+won(out)+'</td></tr></table><h2>순증감 '+won(income-out)+'</h2><p>누적 거래 '+g.done+'건 · 상환 '+g.stats[2]+'건 · 경매 '+g.stats[3]+'건 · 복원 '+g.repairs+'건</p><small>최근 영업일 기준 · 이전 버전의 세부 내역은 제외</small>')
}
function stateOf(i){
 return i.due?'담보 D'+i.due:i.ready?'작업 D'+i.ready:i.keep?'잠금':i.show?'전시':g.featured===i.uid?'우선 판매':i.cert?i.stolen?'신고품':i.fake?'모조품':'진품':'미감정'
}
function shelve(j=0){
 if(!g.stock.length)return popup('진열장','<div class="emptyRack">'+ledgerIcon('stock')+'<b>진열장이 비어 있습니다</b><p>매입하거나 낙찰받은 물건이 이곳에 놓입니다.</p></div>')
 j=clamp(j,0,g.stock.length-1)
 const i=g.stock[j],busy=locked(i)||i.ready||i.due,guard=busy||i.keep||i.show
 const op=(label,k,no)=>b(label,'stockAction('+j+','+k+')','',no)
 const icons=[['🔒',i.keep?'잠금 해제':'잠금','keepItem('+j+')',busy],['⌕','감정','study('+j+')',busy||i.cert],['⚒','복원','job('+j+',6)',busy||i.c>=4],['◈','위조','job('+j+',9)',guard||!has(13)||i.fake||i.stolen||!i.cert],['♜',i.show?'전시 해제':'전시','stockAction('+j+',2)',busy]]
 popup('재고 · '+g.stock.length+' / '+cap(),'<div class="duo"><div class="shelf">'+g.stock.map((x,n)=>b(sprite(x.id)+'<span>'+stateOf(x)+'</span>','shelve('+n+')',n===j?'chosen':'')).join('')+'</div><div>'+facts(i)+'<strong>'+stateOf(i)+'</strong>'+ (i.ready?' · '+(i.job===8?'분석':i.job===9?'위조':'복원')+' 중':'')+
 actions(...icons.map(([icon,t,a,no],n)=>b(symbol98(n)+'<br>'+t,a,'tool',!!no)),b('?','stockHelp()'))+
 actions(op(g.featured===i.uid?'우선 해제':'우선 판매',5,guard),op('도매',3,guard),op('경매 출품',4,guard||g.auctioned||g.screen!=='evening'),b('확대','stockZoom('+j+')'))+
 '<small>'+(i.returnDay>g.day?'약속 D'+i.returnDay+' · '+(i.story===3?'전시 유지':'가족 회수 예정')+'<br>':'')+(busy?'거래·담보·작업 중인 물건은 조작이 제한됩니다.':guard?'잠금·전시 중에는 판매할 수 없습니다.':'경매 출품은 저녁에 열립니다.')+'</small></div></div>')
}
function stockZoom(j){popup('확대 보기',attention(g.stock[j])+facts(g.stock[j])+b('진열장','shelve('+j+')'))}
function stockHelp(){
 popup('진열장 사용법','<p>잠금 · 판매와 출품을 막습니다.<br>돋보기 · 감정사에게 정밀 분석을 맡깁니다. 희귀 유물은 직접 검사할 수 있습니다. 이미 확인한 물품은 비활성입니다.<br>공구 · 보존 특급 미만만 복원합니다.<br>가면 공방 · 위조꾼이 확인된 진품에 거짓 내력을 붙여 모조품으로 바꿉니다. 평판 손실 위험이 있습니다.<br>전시 · 가게에 남겨 두고 전시 의뢰를 수행합니다. 장부에서 영구 기증도 가능합니다.<br>우선 판매 · 다음 구매자에게 보여 줍니다.</p>'+b('진열장','shelve()'))
}
function keepItem(j){const i=g.stock[j];i.keep=!i.keep;if(g.featured===i.uid)delete g.featured;save();shelve(j)}
function study(j){popup('감정 방식',facts(g.stock[j])+'<p>정밀 분석은 현장 감정 횟수를 쓰지 않습니다. 분석 중인 물건은 내일까지 판매할 수 없습니다.</p>'+actions(canExamine(g.stock[j],j)&&!g.stock[j].missed?b('직접 검사','exam('+j+')'):'',!has(0)?b('감정사 고용','crew(0)'):'',b(has(0)?'감정사 분석 · 내일 완료':'분석은 감정사 필요','job('+j+',8)','gold',!has(0)),b('뒤로','shelve('+j+')')))}
function job(j,k,confirm=false){
 const i=g.stock[j]
 if(!i||locked(i)||i.due||i.ready)return
 const role=k===6?1:k===8?0:13
 if(k===6&&i.c>=4||k===8&&(!has(0)||i.cert)||k===9&&(!has(13)||!i.cert||i.fake||i.stolen||i.keep||i.show))return
 const price=k===6?cost(i,6):k===8?0:18
 const target=Math.min(4,i.c+(has(1)?stars(1)+1:1))
 const name=k===6?'복원':k===8?'정밀 분석':'내력 위조'
 const before=base(i),after=base({...i,c:target})
 if(!confirm)return popup(name+' 의뢰',facts(i)+'<p>'+(k===6?condition[i.c]+' → '+condition[target]+' · 기본가 상승 +'+won(after-before)+' (진품 기준)':k===8?'직원의 다음 날 분석 보고서에서 확인합니다.':'진품을 모조품으로 바꿉니다. 호가는 올라가지만 실제 가치는 떨어집니다.')+'</p>'+actions(b('내일 완료 · '+won(price),'job('+j+','+k+',true)','gold',g.cash<price),b('취소','shelve('+j+')')))
 if(g.cash<price)return
 cash(-price,name);i.cost+=price;i.ready=g.day+1;i.job=k;i.target=target;i.artisan=has(role)?workers[role]:'외부 공방'
 earn(role);save();shelve(j)
}
function complete(i){
 delete i.ready
 const a=value(i)
 if(i.job===8){identify(i);i.source='정밀 분석';g.news.push('감정사 '+workers[0]+'의 분석 완료 · '+title(i)+' · '+quote(i))}
 else if(i.job===9){i.fake=true;i.r=Math.min(5,i.r+2);i.forged=true;i.source='위조';i.readings=[];g.news.push('위조 완료 · '+title(i)+' · 진품 호가 '+won(market(i))+' · 모조품으로 취급')}
 else{i.c=i.target??Math.min(4,i.c+1);g.repairs++;g.news.push((i.artisan||'외부 공방')+' 복원 완료 · '+title(i)+' · '+condition[i.c]+' · '+won(a)+' → '+won(value(i))+' (+'+won(value(i)-a)+')')}
 delete i.job;delete i.target
}
function bulletin(){
 if(g.screen!=='morning'||!g.news?.length||g.seenDay===g.day)return
 popup('영업 전 전달 사항',g.news.map(t=>'<p class="goal">'+t+'</p>').join('')+b('확인 · 신문 보기','g.seenDay=g.day;closeDlg()','gold'))
}
function mediate(reason,a){
 const c=g.c
 if(c.witness||!quota(12)||c.mediated||c.resolved)return false
 c.pending={reason,a};g.screen='decision';render();return true
}
function decide(again){
 if(g.screen!=='decision')return
 const c=g.c,{reason,a}=c.pending
 if(!again&&reason==='agree'&&!c.sale&&(g.cash<a||g.stock.length>=cap()))return inform('현금과 재고 여유를 확인하세요.')
 g.screen='trade';delete c.pending
 if(again){
 consume(12);c.mediated=true;c.left=2;c.turn=0;c.bid=c.price;delete c.last
 if(reason==='caught'){identify(c.i);c.roll=rnd(100)}
 c.said='좋아요. 처음부터 다시 얘기합시다.';return render()
 }
 c.resolved=true
 if(reason==='caught')return detect(c,a)
 if(reason==='walk')return leave(true)
 deal(a)
}

function symbol98(k){
 const paths=['M5 10h14v11H5z M8 10V7a4 4 0 0 1 8 0v3 M12 14v3','M16 16l6 6 M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0','M20 3l-4 4-3-3 3-3a6 6 0 0 0-7 8L2 17l4 4 8-8a6 6 0 0 0 6-10Z','M2 5q10 4 20 0v7q-2 10-10 5-8 5-10-5z M6 11l3 1 M18 11l-3 1','M6 3h12v4q0 8-6 8T6 7z M6 5H2q0 7 6 7 M18 5h4q0 7-6 7 M12 15v6 M7 21h10']
 return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+paths[k]+'"/></svg>'
}
function ledgerIcon(key){
 const d={
 stock:'M3 7 12 3 21 7 12 11Z M3 7V17L12 21 21 17V7M12 11V21M8 5L16 9V13',
 shop:'M3 10 5 4H19L21 10Q19 14 15 11Q12 14 9 11Q5 14 3 10ZM5 13V21H19V13M9 21V15H14V21M10 4 9 10M14 4 15 10',
 staff:'M16 21V19Q16 14 9 14T2 19V21ZM13 7A4 4 0 1 1 5 7A4 4 0 1 1 13 7M16 4Q22 7 16 11M18 14Q22 15 22 20',
 bank:'M2 9 12 3 22 9ZM5 12V18M10 12V18M14 12V18M19 12V18M2 21H22',
 book:'M6 3H20V21H6Q3 21 3 18V6Q3 3 6 3ZM3 18Q3 16 6 16H20M9 3V12L12 10L15 12V3',
 guide:'M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12M9 9C9 5 16 5 16 9C16 12 12 11 12 14M12 17V17.4',
 stats:'M3 3V21H22M7 17V13M13 17V9M19 17V5',
 news:'M3 4H18V18Q18 21 20 21H6Q3 21 3 18ZM18 8H22V18Q22 21 20 21M6 8H15M6 12H10V17H6ZM13 12H15M13 16H15'}
 return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><path d="'+d[key]+'"/></svg>'
}
