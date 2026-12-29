function welcome(){
 const beats=[
 ['셔터를 올리기 전','테포야, 열쇠는 맞제? 이 셔터, 오른쪽을 발로 한번 차야 올라간다. 네 할매가 떠난 뒤로 내가 매일 아침 그렇게 열었다.','이모, 열쇠에 왜 전당표가 달렸어요?'],
 ['제27호 · 가게 열쇠','맡긴 사람은 할매고, 찾을 사람은 너다. 근데 여기 찍힌 도장이 두 개다. 하나는 내가 아는 도장이고… 다른 하나는 처음 본다.','가게를 찾으려면요?'],
 ['두 갈래의 계약','장부에서 사라진 물건을 찾아 상인들 보증을 받든지, 장사를 키워 네 힘으로 인수하든지. 서명은 저녁 결산 때 하면 된다.','장사는 처음인데요.'],
 ['유리 밑의 연필 자국','가격 옆에 작은 글씨 보이나? 할매가 사들인 값이다. 싸게 사도 임대료 내고 나면 남는 게 없을 때가 있어. 금액판에 네 가격을 쓰고 ✓를 눌러 봐. 그대로 누르면 손님 가격이다.','첫 손님은 누구예요?'],
 ['문밖의 빨간 리본','사진관 집 딸 해진이다. 저 카메라, 할매가 찾던 거랑 똑같이 생겼네. 물건을 눌러 시세부터 보래이. 감정사가 없으면 진짜인지 모른 채 값을 정해야 한다.','해진을 맞는다']
 ]
 const n=g.beat||0,[title,line,choice]=beats[n]
 return '<section class="arrivalStory">'+guest(0)+'<article><small>1998년 늦여름　·　국제시장 27호</small><h2>'+title+'</h2><b>금자 이모</b><p>'+line+'</p>'+actions(b(choice,n===4?'customer()':'g.beat++;render()','gold'),n===2?b('장사는 알아요','g.beat=4;render()'):'',n<4?b('설명 건너뛰기','customer()'):'')+'</article></section>'
}
function auntTips(){
 const c=g.screen==='trade'?g.c:null
 const cue=c?.witness?'증언은 매입이 아니다. 검사하고 장부에 봉인해야 공동 임차 증거가 된다.':c?.sale?'이 손님은 사러 왔다. 현금을 눌러 원가를 봐라. 네가 받을 값은 높게 불러야겠지?':c?.loan?'사흘간 돈이 묶인다. 주말에 낼 돈부터 빼두고 빌려줘라.':c?'미감정 물건의 시세는 진품 기준이다. 감정사를 고용하면 거래 전에 확인을 부탁할 수 있다. 금액판을 고쳐 ✓로 흥정하고, 마음이 안 가면 ✕로 보내도 된다.':'순현금은 대출을 뺀 돈이다. 저녁에 계약 조건을 보고 서명해라.'
 popup('금자 이모의 장사 수첩','<p>'+cue+'</p>'+goals()+b('도움말로',"manage('guide')"))
}
function spareRadio(){return g.stock.find(i=>i.id===2&&i.cert&&!i.fake&&!i.stolen&&!i.keep&&!i.show&&!i.due&&!i.ready)}
function visitAunt(){
 if(g.screen!=='evening'||g.endless)return false
 let kind
 if(g.radioDue&&g.day>=g.radioDue)kind='reply'
 else if(!g.radioJob||g.radioJob==='later'&&(spareRadio()||g.day>=g.retryOn))kind='request'
 else if(g.lv>0&&!g.shopAdvice)kind='growth'
 else if(g.proofs?.length>=3&&!g.proofAdvice)kind='records'
 if(!kind)return false
 g.visitKind=kind;g.screen='aunt';render();return true
}
function auntVisit(){
 const radio=spareRadio()
 const key=g.visitKind
 const [title,line]={
 request:['전파사에 켜진 불','건넛집 전파사 아저씨가 옛날 시장 방송을 녹음해 놨단다. 진짜 진공관라디오 한 대만 구해 주면 그날 방송을 복원해 주겠다네. '+(radio?'네 진열장에 있는 걸 건네도 되겠나? 물건은 돌려받지 못한다.':'지금은 내줄 라디오가 없네. 진품 감정이 끝난 걸로 구하면 내가 다시 오마.')],
 reply:['녹음 속의 목소리',g.radioJob==='sent'?'“스물일곱 번, 찾아가이소.” 네 할매 목소리다. 그 뒤에 아주 작게, 도장을 두 번 찍는 소리가 들리지? 전파사에서 수리비도 돌려보냈다.':'복원한 방송 맨 끝에 네 할매가 이렇게 말하더라. “도장 하나는 상인회 거고, 하나는 주인 거라예.” 그 말, 장부에 꼭 적어 둬라.'],
 growth:['새 간판을 단 날','가게가 커졌다고 돈을 다 써 버리면 안 된다. 이번 주 임대료랑 급여로 '+won(fee())+'은 남겨 둬라. 단독 계약에는 마지막 점포와 대출을 뺀 현금이 필요하다.'],
 records:['세 장의 증언','찾아온 사람이 벌써 셋이네. 증거가 넷이면 상인회에서 보증금을 도와준다. 놓친 증인은 마지막 이야기가 끝나고 다시 온다.']
 }[key]
 const buttons=key==='request'?actions(b('라디오를 건넨다',"answerAunt('sent')",'gold',!radio),b('복원비 3만 원 지불',"answerAunt('paid')",'',g.cash<30),b('다음에 구해 볼게요',"answerAunt('later')"),b('부탁을 거절한다',"answerAunt('declined')")):b(key==='reply'?(g.radioJob==='sent'?'장부에 기록 · 기록 +2, 7만 원':'장부에 기록 · 기록 +1'):'기억할게요','answerAunt()','gold')
 return '<section class="arrivalStory">'+guest(0)+'<article><small>영업을 마친 뒤　·　금자 이모</small><h2>'+title+'</h2><p>'+line+'</p>'+buttons+'</article></section>'
}
function answerAunt(choice){
 if(g.screen!=='aunt')return
 switch(g.visitKind){
 case 'request':
  if(choice==='sent'){
   const item=spareRadio();if(!item)return render()
   g.stock.splice(g.stock.indexOf(item),1);if(g.featured===item.uid)delete g.featured
  }else if(choice==='paid'){if(g.cash<30)return render();cash(-30,'시장 방송 복원')}
  if(choice==='sent'||choice==='paid')g.radioDue=g.day+2
  if(choice==='later')g.retryOn=g.day+4
  g.radioJob=choice;break
 case 'reply':
  if(g.radioJob==='sent'){cash(70,'전파사 사례');g.files+=2}else g.files++
  g.radioResult=g.radioJob;g.radioJob='closed';delete g.radioDue;break
 case 'growth':g.shopAdvice=true;break
 case 'records':g.proofAdvice=true;break
 }
 delete g.visitKind;g.day++;morning()
}

function radioMemo(){
 const note={
 later:'전파사에 가져갈 진공관라디오를 찾고 있다. 감정한 진품의 잠금과 전시를 해제하면 이모가 마감 후 찾아온다. 없으면 '+g.retryOn+'일 차에 다시 상의한다.',
 paid:'시장 방송 복원비를 냈다. '+g.radioDue+'일 차 마감 후 이모가 녹음 테이프를 가져온다.',
 sent:'진공관라디오를 건넸다. '+g.radioDue+'일 차 마감 후 전파사에서 소식이 온다.',
 declined:'전파사의 부탁을 거절했다. 녹음은 아직 풀리지 않았다.',
 closed:g.radioResult==='sent'?'할머니가 27번을 부른 뒤 도장 소리가 두 번 들렸다. 전파사 사례금 7만 원과 기록 2건을 받았다.':'녹음에서 상인회와 주인의 도장이 각각 필요하다는 걸 알아냈다. 기록 1건을 받았다.'
 }[g.radioJob]
 return note?'<div class="goal"><b>금자 이모 · 시장 방송</b><br>'+note+'</div>':''
}
