const happenings=[
 ['상인회 야시장','빈 점포를 하루 빌려 진열해 달랍니다.','자릿세를 내고 홍보',-35,3,'ad'],
 ['사라진 전표','번호가 지워진 전표를 누군가 팔러 왔습니다.','개인 자료를 사들인다',-45,2,'file'],
 ['급매 제안','새벽 도매상이 출처를 묻지 않는 조건으로 선금을 제안합니다.','선금 받기',90,-6,'risk'],
 ['사진 복원','옛 가게 사진을 복구할 기술자를 찾았습니다.','필름 인화',-58,1,'file'],
 ['태풍 소식','낮은 진열장을 비워 이웃의 상자를 맡을까요?','창고 임차',-38,4,'friend'],
 ['철거 잔품','폐업한 상점의 봉인 상자를 열어 볼까요?','한 상자 인수',-75,0,'box'],
 ['상인회 공개 감정','무대에서 실력을 보여 줄 기회입니다.','공개 감정 도전',0,0,'test'],
 ['관광객 행사','가게를 촬영장으로 빌려 달랍니다. 단골은 불편해합니다.','촬영 허가',85,-3,'risk'],
 ['장인의 수업','고장난 물건 하나를 손보며 기술을 배웁니다.','공방 방문',-26,1,'fix'],
 ['분실 신고','신고된 장물의 주인을 찾아 달라는 부탁입니다.','장부 열람 허용',0,1,'police'],
 ['골목 기금','시장 공동 보험을 모집합니다.','보험 가입',-48,1,'shield'],
 ['광고 대행','유명인이 단골이라는 허위 기사를 내겠답니다.','광고 수락',65,-5,'ad'],
 ['학교 전시회','소장품을 아이들에게 공개합니다.','전시 참여',-20,1,'exhibit'],
 ['서류 거래','상가 계약서의 사본을 사겠다는 전화입니다.','사본을 넘긴다',130,-4,'lose'],
 ['새벽 물류','배로 들어온 수입품이 있습니다.','보따리 매입',-110,1,'box'],
 ['낙찰자의 부탁','마감 직전이라 경매 대행을 부탁합니다.','대리 입찰',0,1,'test']
]
function marketEvent(){return (Math.floor(g.day/3)-1)%happenings.length}
function resolveEvent(n){
 if(g.screen!=='event')return
 const [name,,label,p,r,key]=happenings[g.event]
 if(n===0&&p<0&&g.cash<-p)return
 let msg='제안을 거절했다. 문 앞에 다음 손님이 기다린다.'
 if(!n){
 cash(p,name);rep(r);msg=label+' · '+won(p)+' · 평판 '+(r>0?'+':'')+r
 if(key==='file'){g.files++;msg+=' · 기록 +1'}
 if(key==='lose'){g.files=Math.max(0,g.files-1);msg+=' · 기록 −1'}
 if(key==='ad'){g.limit+=2;msg+=' · 오늘 손님 2명 추가'}
 if(key==='box'){let i=item();g.stock.push(i);i.cost=-p;msg+=' · '+title(i)+' 입고'}
 if(key==='fix'){let i=g.stock.find(i=>!i.due&&!i.ready&&i.c<4);if(i){i.c++;msg+=' · '+title(i)+' 상태 개선'}else{g.files++;msg+=' · 수리 기록 +1'}}
 if(key==='police'){g.stock=g.stock.filter(i=>!i.stolen||i.due);msg+=' · 도난 재고를 모두 인계했다.'}
 if(key==='shield'){g.shield=true;msg+=' · 도난품 1개 보상'}
 if(key==='friend'||key==='risk'){g.friends[g.host]=(g.friends[g.host]||0)+(key==='friend'?3:-3)}
 if(key==='exhibit'){let count=g.stock.filter(i=>i.show).length;rep(count);msg+=' · 전시품 평판 +'+count}
 if(key==='test'){let ok=g.sk[0]+g.sk[1]>=2||has(0);rep(ok?3:-2);if(ok)cash(90,'감정 사례');msg+=ok?' · 성공 +90,000원':' · 기술 합계 2 또는 감정사가 필요했다.'}
 }
 g.marketDay=g.day;g.screen='reply';g.response=msg;render()
}
function cost(i,k){return k===7?has(0)?0:Math.ceil(market(i)*.065)+3:k===6?Math.ceil(base(i)*.09/(has(1)?2:1)):k<4?1:3}
function inspect(k,j=-1){
 const i=j<0?g.c.i:g.stock[j],price=cost(i,k)
 if(i.checked.includes(k)||i.due||i.ready)return
 if(g.cash<price)return inform('비용이 부족합니다.')
 cash(-price,tools[k]);fx('tool')
 if(k===6){i.ready=g.day+1;i.cost+=price;g.repairs++;save();return manage('stock')}
 i.checked.push(k)
 if(k===7)identify(i)
 save();if(j<0)render();exam(j)
}
function hint(i,k){
 const a=i.fake,z=i.stolen,p=i.serial
 return [a?'각인의 끝선이 두 겹이다.':'각인 깊이가 일정하다.',a?'상표 밑에 새 접착제가 빛난다.':'접합부까지 같은 빛이 돈다.',(a?12:0)+p%5+' g 차이 · 표준 오차 5 g',cat(i)===1||cat(i)===7?(a?'강한 자성 반응':'자성 반응 없음'):'재질이 혼합되어 판독 불가',z?'분실 목록에 등록된 번호':'분실 목록에 없는 번호',a?'연식보다 새 부품이 많다.':'제작 시기와 일치한다.','수리',quote(i)][k]
}
function exam(j=-1){
 const i=j<0?g.c.i:g.stock[j]
 popup('감정대　·　'+title(i),'<div class="lens"><div id="glass" tabindex="0" aria-label="확대경으로 각인 찾기">'+sprite(i.id)+'<div id="ring">'+sprite(i.id)+'</div></div><span id="hall"></span></div><p>'+condition[i.c]+' / '+quote(i)+'</p><div class="grid">'+tools.map((name,k)=>k===6?'':b(name+' · '+(i.checked.includes(k)?'확인':won(cost(i,k))),'inspect('+k+','+j+')','',i.checked.includes(k)||i.cert)).join('')+'</div>'+i.checked.map(k=>'<p>'+tools[k]+'　'+hint(i,k)+'</p>').join(''))
 loupe(j)
}
function locked(i){return g.screen==='auction'||g.screen==='trade'&&g.c.sale&&g.c.i.uid===i.uid}
const scrap=i=>Math.max(1,Math.round(value(i)*(.55+has(6)*.15)))
function stockAction(j,k){
 const i=g.stock[j]
 if(!i||i.ready||i.due||locked(i))return
 if(k===0)return exam(j)
 if(k===1)return inspect(6,j)
 if(k===2)i.show=!i.show
 if(k===3){
 return popup('도매 즉시 처분','<p>도매상은 진품 시세의 '+(has(6)?70:55)+'%를 지급합니다. 가품과 도난품은 크게 감가됩니다. '+(i.cert?'예상 '+won(scrap(i)):'감정 전입니다.')+'</p>'+b('처분 확정','payWholesale('+j+')','gold'))
 }
 if(k===4)return auction(j)
 save();manage('stock')
}
function payWholesale(j){
 const i=g.stock[j]
 if(!i||locked(i)||i.due||i.ready)return
 let p=scrap(i)
 if(i.stolen&&(has(2)||g.shield)){p=i.cost;g.shield=false}
 cash(p,'도매 정산 '+title(i));if(i.stolen)rep(-3)
 g.stock.splice(j,1);save();fx('coin');manage('stock')
}
function upgrade(k){
 const p=k===4?[190,460,950,1860,3400][g.lv]:75*(1+g.sk[k])
 if(g.cash<p||!p)return
 cash(-p,'증설·교육');if(k===4)g.lv++;else{g.sk[k]++;g.lesson=true}
 save();fx('coin');manage('shop')
}
function hire(i){
 if(has(i)){if(g.joined?.[i]===g.day)return inform('계약 당일은 해지가 불가능합니다.');g.staff=g.staff.filter(x=>x!==i)}
 else{if(g.staff.length>=g.lv+1||g.cash<team[i][1]*2)return
 cash(-team[i][1]*2,'계약금');g.staff.push(i);(g.joined??={})[i]=g.day}
 save();manage('staff')
}
function bank(k){
 if(k===0&&!g.debt){cash(350,'긴급 대출');g.debt=has(7)?350:395;g.payday=g.day+7}
 if(k===1&&g.cash>=100&&!(g.investDay>g.day)){cash(-100,'공동 구매');g.investDay=g.day+4}
 if(k===2&&g.cash>=38&&!g.nextAd){cash(-38,'전단지');g.nextAd=true}
 if(k===3&&g.cash>=g.debt&&g.debt){cash(-g.debt,'조기 상환');g.debt=0;g.payday=0}
 save();render();manage('bank')
}
function auction(j=-1){
 if(g.auctioned||g.screen!=='evening')return
 const i=j<0?item():g.stock[j],m=market(i)
 g.lot={i,j,p:Math.ceil(m*.42),step:Math.max(1,Math.ceil(m*.085)),max:Math.ceil(value(i)*(.64+rnd(76)/100)),other:rnd(50)}
 g.auctioned=true;g.screen='auction';dlg.close();render()
}
function bid(pass){
 const a=g.lot
 if(g.screen!=='auction')return
 if(a.j>=0){
 a.j=g.stock.findIndex(i=>i.uid===a.i.uid)
 if(a.j===-1){g.screen='evening';render();return inform('출품 취소 · 재고 없음')}
 if(a.p>a.max){g.screen='evening';render();return inform('유찰 · 응찰자가 물건의 진위를 의심했습니다.')}
 if(!pass&&a.p+a.step<=a.max){a.p+=a.step;a.other=(a.other+13)%50;fx('bid');return render()}
 if(!pass)g.response='더 높은 응찰자가 없어 유찰됐습니다. 물건을 돌려받았습니다.'
 else{let p=Math.floor(a.p*(has(8)?1:.9));cash(p,'위탁 낙찰');g.stock.splice(a.j,1);g.response='수수료 정산 후 '+won(p)+' 입금.'}
 }else{
 if(!pass&&g.cash<a.p+a.step)return
 if(!pass&&a.p+a.step*2<=a.max){a.p+=a.step*2;fx('bid');return render()}
 if(pass)g.response='다른 입찰자에게 넘어갔습니다.'
 else{a.i.cost=a.p+a.step;cash(-a.i.cost,'경매 매입');g.stock.push(a.i);g.response=title(a.i)+' 낙찰 · '+won(a.i.cost)}
 }
 g.stats[3]++;g.screen='evening';render();inform(g.response)
}
