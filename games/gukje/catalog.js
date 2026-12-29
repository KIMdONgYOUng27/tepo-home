// Fictional provenance, with 1998 as the upper bound.
const imports98=[
 ['포니형 해치백','초량 택시회사의 첫 자가용. 수첩에 급유 날짜가 남아 있다.'],
 ['각진 대형 세단','부산항 선사 의전차. 뒷좌석에 흰 레이스를 덧댔다.'],
 ['시장 배달 승합차','깡통시장 새벽 배송차. 뒷문에 옛 상호 자국이 있다.'],
 ['청색 화물차','자갈치 얼음집의 단골 트럭. 적재함은 작년에 갈았다.'],
 ['빨간 스쿠터','광복동 다방 배달용. 발판 아래에 다방 전표가 끼었다.'],
 ['경륜 자전거','구덕운동장 연습용 강철 프레임. 바퀴는 수입품이다.'],
 ['미소 수막새','옛 기와지붕 끝을 장식한 얼굴무늬 기와. 뒷면에 가마 흔적이 있다.'],
 ['거북선 목제 모형','통영 조선공이 손으로 깎은 모형. 노를 한 짝씩 뺄 수 있다.'],
 ['신라식 금관','나뭇가지 모양 세움장식에 곡옥을 매단 금관. 공방 전래 기록이 붙었다.'],
 ['백자 운룡문병','구름 사이로 용이 몸을 튼다. 굽 안쪽에 푸른 붓 자국이 있다.'],
 ['나전 경대','통영 자개로 국화를 놓았다. 거울 아래 비밀 서랍이 있다.'],
 ['구리 마패','역참의 말을 빌리던 표식. 고리 안쪽이 닳았다.'],
 ['휴대용 카세트','부산항을 거쳐 온 일제 휴대용 녹음기. 헤드폰 단자가 두 개다.'],
 ['수입 CD 플레이어','대학가 음반점 청음용. 충격 방지 스위치가 있다.'],
 ['어깨형 캠코더','국제시장 혼례 전문 기사가 쓰던 비디오카메라.'],
 ['벽돌 휴대전화','무역상 명함과 함께 들어온 대형 전화기. 예비 배터리 포함.'],
 ['미니디스크 녹음기','일본 출장길에 산 소형 녹음기. 방송국 인터뷰용이었다.'],
 ['더블 데크','미군 부대 앞 댄스팀이 쓰던 스테레오. 양쪽 테이프가 돌아간다.'],
 ['열두 줄 가야금','산조 연주자의 오동나무 악기. 안족에 먹으로 순서를 썼다.'],
 ['태평소','동래 풍물패가 쓰던 관악기. 나팔 끝에 구름을 새겼다.'],
 ['하회 양반탈','안동 탈꾼이 쓰던 나무 탈. 턱이 따로 움직인다.'],
 ['분홍 저고리','부산진시장 혼수집 작품. 동정에 고운 손바느질이 보인다.'],
 ['꽃신 한 켤레','붉은 비단 위에 모란을 수놓은 혼례용 신발.'],
 ['목기러기','혼례상 위에 올리던 나무 기러기. 부리의 붉은 칠이 남았다.'],
 ['선장 망원경','황동 경통이 세 단으로 접힌다. 영도 수리소 표식이 있다.'],
 ['참나무 조타륜','원양어선 해체 때 떼어 낸 키. 손잡이 한 곳에 흰 실을 감았다.'],
 ['소형 닻','남항 예인선에서 건진 닻. 쇠사슬 두 마디가 남았다.'],
 ['항해 육분의','별의 고도를 읽는 기구. 뚜껑에 항로가 적혔다.'],
 ['유리병 속 범선','갑판원이 긴 항해 중 실을 당겨 돛대를 세웠다.'],
 ['잠수 공기통','영도 수중 작업반의 쌍통 장비. 전시용으로만 취급한다.'],
 ['모카포트','이탈리아 선원이 남긴 팔각 커피 주전자.'],
 ['프랑스 여행시계','가죽 상자에 넣고 다니던 태엽 시계. 작은 손잡이가 접힌다.'],
 ['독일 주름상자 카메라','렌즈를 당기면 가죽 주름통이 펴진다.'],
 ['목각 인형 세트','블라디보스토크에서 들어온 겹인형. 안에 작은 인형이 더 있다.'],
 ['주칠 옻그릇','시모노세키에서 건너온 칠기. 가장자리에 가는 금선이 돈다.'],
 ['비취 사자상','홍콩 골동상 봉인이 붙은 문진. 발 아래 여의주가 있다.']
]
names.push(...imports98.map(x=>x[0]))
memories.push(...imports98.map(x=>x[1]))
categories.push('탈것','한국 공예','수입 전자','전통 예술','선박 용품','해외 수집품')
rare.splice(0,rare.length,'일반','고급','희귀','명품','전설','박물관급')
condition[4]='보존 특급'
const yearOf=i=>{
 const y=[1977,1988,1992,1987,1982,1985,762,1972,564,1810,1931,1792,1981,1986,1985,1989,1993,1982,1945,1932,1921,1962,1967,1929,1890,1951,1966,1920,1971,1985,1960,1883,1933,1976,1934,1901][i.id-84]
 return y?y+i.serial%4:[1940,1910,1860,1950,1900,1976,1986,1910,1880,1970,1978,1977,1250,1920][cat(i)]+i.serial%11
}
function infoLines(i){
 return '<dl class="spec"><dt>희소성</dt><dd class="rank'+i.r+'">'+rare[i.r]+'</dd><dt>상태</dt><dd class="grade'+i.c+'">'+condition[i.c]+'</dd><dt>분류</dt><dd>'+categories[cat(i)]+'</dd></dl>'
}
function stamp(i){
 return '<span class="stamp '+(i.cert?(i.stolen||i.fake?'bad':'good'):'')+'">'+(i.cert?i.stolen?'분실 신고':i.fake?'모조품':'진품 확인':'미감정')+'</span>'
}
function facts(i){
 return '<small>'+series[i.v]+' 입고 · '+yearOf(i)+'년 제작 추정 · № '+i.serial+'</small><h2>'+names[i.id]+' '+stamp(i)+'</h2><p>'+memories[i.id]+'</p>'+infoLines(i)+'<p>'+(i.cert?'감정가':'진품 추정 범위')+'　<b>'+quote(i)+'</b>'+(i.cost?'<br>지출액　'+won(i.cost):'')+'</p>'
}
function attention(i){
 return '<div class="spot">'+sprite(i.id)+'</div>'
}
function detail(){
 const {i,sale,price}=g.c
 popup(sale?'구매자의 지불 제안':'물품 상세','<div class="duo">'+attention(i)+'<div>'+facts(i)+'<p>'+(sale?'받을 돈':g.c.loan?'담보 대출':'매입 요청')+'　'+won(price)+'</p>'+actions(b('직접 검사','exam()','gold'),!i.cert?quickButton():'',b('흥정으로','closeDlg()'))+'</div></div>')
}
const greetings='서두르지 마라. 천천히 보래이.|버스 끊기기 전에 끝낼까요?|항구에서 바로 왔소.|옆집 말도 듣고 왔어요.|배 떠날 시간부터 봅시다.|계약서는 깔끔하게 씁시다.|기계라면 내가 좀 알지.|친구가 여기로 가 보랬어요.|시장에서 소문 많이 들었데이.|선원들 기다리니 짧게 하지.|계산이 맞아야 해요.|내 발품도 생각해 줘요.|오래 두고 봐야 정이 들지.|한판 시원하게 갑시다.|폼 나는 걸 좋아하거든요.|백화점 가격은 아시죠?|이 동네 시세는 훤해.|수첩에 다 적어 놨어요.|막걸리 값은 빼 줘야지.|단골 대접 좀 받아 볼까요?|예전엔 이런 게 드물었지.|오늘은 기분이 참 좋아요.|영수증은 두 장 부탁해요.|내 눈썰미 못 속여요.|연대부터 확인해야겠네.|이런 스타일 다시 온다니까요.|잠깐, 계산기 좀요.|빛에 비춰 보세요.|엔진 식기 전에 가야 돼.|운동 끝내고 달려왔어요.|경매장도 가 봤지.|출처는 확실해야 합니다.|큰 건으로 한 번 가죠.|저… 처음 와 봐요.|세공이 중요하죠.|오늘 운이 좋을 것 같아.|부산 물건 참 좋네요.|내 영화에 딱 맞는데.|선수끼리 길게 가지 맙시다.|우리 가게 손님도 여기 온대요.|결정은 빠른 편이에요.|음악 들으면서 기다릴게요.|잔돈은 됐네.|안목 있으시네요.|옛 제자가 소개했네.|손해 보는 장사는 싫어요.|조금만 더 얘기해요.|통 크게 갑시다!|물때가 다 돼 간다.|눈에 딱 들어오네요.'.split('|')
const firm=t=>[1,3,1,3,3,2,1,3,1,3,3,2][t]===3?'강함':t===5?'보통':'유연'
const replies=['막차가 와요.','그 정도론 다른 집에 가죠.','저도 조금은 양보할게요.','제 안목을 무시하시는군요.','어제 낙찰가가 얼만데요.','내 수집장 한 칸 값도 생각해 줘요.','좋아요, 웃으면서 합시다.','계산해 보니 여기까지입니다.','제가 이 얘길 했던가요?','그 금액을 어떻게 믿죠?','더는 흥정 안 합니다.','잔돈은 떼죠.']
// Original inline illustrations in a 64-unit square
const traitArt=[
'<path d="M32 13C26 3 14 8 14 17Q4 20 8 31Q1 42 13 47Q14 57 25 56Q32 56 32 49V13C39 3 50 8 50 17Q61 20 56 31Q63 42 51 47Q50 57 39 56Q32 56 32 49M14 17Q14 24 22 24M8 31Q18 27 19 37M13 47Q24 47 24 40M50 17Q50 24 42 24M56 31Q46 27 45 37M51 47Q40 47 40 40M24 14L25 17M40 14L39 17"/>',
'<path d="M23 19L17 8L27 10L32 5L38 10L47 8L41 19Q72 55 40 57H24Q-8 55 23 19ZM21 19H43M22 24H42M23 33L28 48L32 36L36 48L41 33M21 39H43"/>',
'<path d="M11 7H53M11 57H53M16 8C16 26 28 26 28 32S16 38 16 56M48 8C48 26 36 26 36 32S48 38 48 56"/><path fill="currentColor" stroke="none" d="M22 17H42Q40 21 32 28Q24 22 22 17M21 52L32 43L43 52ZM31 32H33V39H31Z"/>',
'<path stroke-dasharray="3 5" d="M11 6H53V58H11Z"/><path d="M17 12H47V52H17Z M32 20L35 28L43 29L37 35L39 43L32 39L25 43L27 35L21 29L29 28Z"/>'
]
function profile(){
 const c=g.c,k=g.sk[1], eyeLevel=c.eye??([4,5,9].includes(c.t)?2:[0,2,6,8].includes(c.t)?0:1)
 c.patience??=c.left+c.turn
 c.readings??=[31,67,17,93].map((x,n)=>(x*(g.day*43+g.visits*17+c.who*7+1)+n*19)%100)
 const values=[[12,39,77][eyeLevel],{'강함':86,'보통':55,'유연':24}[firm(c.t)],clamp(116-17*(c.patience??c.left)+(c.t===3?15:0),8,98),c.sale&&c.t===5]
 const labels=['안목','가격 고집','조급함','수집가']
 const hints=['높을수록 판매할 때 모조품을 알아채기 쉽습니다.','높을수록 처음 부른 가격에서 적게 양보합니다.','높을수록 긴 흥정을 꺼립니다. 남은 횟수와는 다릅니다.','수집가는 원하는 물건에 더 높은 예산을 씁니다.']
 const chances=[[9,27,48,73,92],[46,65,80,94,100],[7,23,45,70,90],[40,59,77,93,100]]
 const tiles=labels.map((label,n)=>{
  const known=c.readings[n]<chances[n][k],v=values[n],color=['#83ddd4','#ffc974','#ff9981','#cdb7ff'][n]
  const score=!known?'???':n===3?v?'수집가':'일반':v+'%'
  const symbol=known?'<g transform="translate(48 31)" stroke-width="3.8" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round">'+traitArt[n]+(n===3&&!v?'<path stroke="#ff886c" stroke-width="7" d="M40 39L60 59M60 39L40 59"/>':'')+'</g>':'<text x="80" y="76" text-anchor="middle" fill="#c7d2cb" font-size="31" font-weight="900">???</text>'
  const arc='<path d="M29 110 A63 63 0 1 1 131 110" fill="none" stroke-width="12" pathLength="100" '
  return '<button class="reading" style="color:'+color+'" aria-label="'+label+' '+score+'"><svg viewBox="0 0 160 122" aria-hidden="true">'+(n===3?'':arc+'stroke="#ffffff21"/>'+(known?arc+'stroke="currentColor" stroke-dasharray="'+v+' 100"/>':'')+'<g fill="#e1ddd2" font-size="19" text-anchor="middle"><text x="43" y="115">−</text><text x="117" y="115">+</text></g>')+symbol+'</svg><span>'+label+'</span> <strong>'+(known?score:'')+'</strong></button>'
 }).join('')
 popup('손님 수첩','<section class="readBook">'+guest(c.who,true)+'<div><h2>'+people[c.who]+' <small>'+(c.sale?'구매자':c.loan?'전당 의뢰인':'판매자')+'</small></h2><div class="readGrid">'+tiles+'</div><p class="readFoot">통찰 '+k+' / 4　·　항목을 눌러 의미와 공개 확률 확인</p><div id="readNote">???는 아직 읽지 못한 특성입니다. 같은 상담에서는 다시 열어도 결과가 유지됩니다.</div></div></section>')
 dlg.querySelectorAll('.reading').forEach((el,n)=>{el.onclick=()=>{get('readNote').textContent=labels[n]+' · 공개 확률 '+chances[n][k]+'%　'+hints[n]}})
}
function ask(){
 const c=g.c
 c.asked=true
 c.said=(g.day===1&&!g.visits?'아버지 사진관이 내일 철거돼요. 막차 전에 필름을 찾으러 가야 해요.':voices[c.t])+' '+(c.sale?'제 예산은 ': '제가 원하는 건 ')+won(c.price)+'입니다.'
 render()
}
function trade(){
 const c=g.c,i=c.i
 if(c.witness)return witnessScene()
 const talk=c.said||(c.memory?memories[i.id]:(c.rel>0?'또 왔어요. ':c.rel<0?'이번엔 잘 부탁합니다. ':'')+greetings[c.who]+' '+(c.sale?names[i.id]+', 제가 살게요.':c.loan?'사흘만 맡길게요. 얼마까지 되죠?':pickLine(i)))
 const kind=c.sale?'구매자':c.loan?'담보 의뢰':'판매자'
 const intro=g.day===1&&!g.visits&&!i.cert&&!c.skip
 const cashTier=c.price<60?0:c.price<200?1:c.price<600?2:3
 return '<section class="counter desk">'+waitingRoom()+'<div class="talk"><small>'+kind+'　·　'+people[c.who]+'</small><p>'+talk+'</p>'+
 (c.memory?'<small>'+promiseText(c)+'</small>':'')+actions(!c.asked?b('사정 묻기','ask()'):'',b('손님 수첩','profile()'),c.copy&&i.cert&&!c.turn&&!c.openCopy?b('모조품 고지','disclose()'):'',i.mark&&!c.sale&&!c.used&&!(i.cert&&i.stolen)?b('흠 지적','leverage()'):'')+'</div>'+
 '<button class="portrait" aria-label="손님 정보" onclick="profile()">'+guest(c.who)+'</button>'+
 '<div class="board"><small>'+stamp(i)+'</small><h2>'+names[i.id]+'</h2>'+infoLines(i)+'<div>'+(i.cert?'감정가':'추정가')+'　'+(i.cert?won(value(i)):quote(i))+'</div>'+(c.sale?'<div>원가　'+won(i.cost)+'</div>':'')+'<strong>'+(c.sale?'받을 돈 ':c.loan?'대출액 ':'희망가 ')+won(c.price)+'</strong></div>'+
 '<button class="mat" onclick="detail()">'+(c.sale?'<i class="bills tier'+cashTier+'"></i>':sprite(i.id))+'<span>'+(c.sale?'현금 · 거래 물품 보기':'물품 확대')+'</span></button>'+
 '<div class="tray">'+b(intro?'감정대 열기 · 무료':'감정대','exam()','gold')+(intro?'<small>카메라 각인을 살펴보세요</small>':b('상대 가격','g.c.bid=g.c.price;render()'))+'</div>'+till()+'</section>'
}
function till(){
 const c=g.c
 return '<form class="till" onsubmit="event.preventDefault();offered()">'+
 '<label class="priceplate"><span>₩</span><input id="offer" type="text" inputmode="numeric" enterkeyhint="send" autocomplete="off" aria-label="제안 금액 원" aria-describedby="amount" value="'+(c.bid*1000).toLocaleString('ko-KR')+'" onfocus="this.select()" oninput="updateBid()" onblur="formatOffer()"></label>'+
 '<div id="amount" role="status"></div><div class="paddle">'+
 '<button type="submit" id="check" class="accept"><svg viewBox="0 0 60 40" aria-hidden="true"><path d="M8 20L24 34 52 5"/></svg><span>'+(c.bid===c.price?'수락':'제안')+'</span></button>'+
 '<button type="button" class="reject" onclick="leave()" aria-label="거래 거절"><svg viewBox="0 0 60 40" aria-hidden="true"><path d="M12 5L48 35M48 5L12 35"/></svg><span>거절</span></button></div>'+
 '<div class="rocker"><button type="button" aria-label="천 원 올리기" onclick="adjust(1)">▲</button><button type="button" aria-label="천 원 내리기" onclick="adjust(-1)">▼</button></div></form>'
}
function adjust(n){
 const field=get('offer')
 field.value=Math.min(999999,Math.max(1,g.c.bid+n))*1000
 updateBid();formatOffer()
}
function updateBid(){
 const field=get('offer'),raw=field.value.trim(),v=Number(raw.replaceAll(',',''))/1000
 const valid=/^(?:\d+|\d{1,3}(?:,\d{3})+)$/.test(raw)&&Number.isInteger(v)&&v>=1&&v<=999999
 get('amount').textContent=valid?'':'1,000원 단위로 입력'
 field.setAttribute('aria-invalid',String(!valid))
 get('check').querySelector('span').textContent=valid&&v===g.c.price?'수락':'제안'
 if(valid){g.c.bid=v;save()}
 return valid
}
function formatOffer(){
 const field=get('offer')
 if(field&&field.getAttribute('aria-invalid')!=='true')field.value=(g.c.bid*1000).toLocaleString('ko-KR')
}
function offered(){
 if(g.screen!=='trade'||g.c.witness||dlg.open)return
 if(!updateBid())return get('offer').focus()
 bargain(g.c.bid)
}
function lineUp(){
 if(g.lineDay!==g.day){
  g.lineDay=g.day;g.line=[]
 }
 if(g.screen==='trade'&&g.c)g.line[g.visits]=g.c.who
 const special=specialLot(2)
 if(g.day===1)g.line[0]=1
 else if(proofDay())g.line[0]=evidence[proofDay()][0]
 if(special&&(!g.c||g.visits!==2||g.screen!=='trade'))g.line[2]=special.who
 for(let n=0;n<g.limit;n++){
  if(g.line[n]!=null)continue
  g.line[n]=pick(people.map((_,i)=>i).filter(i=>i!==0&&!g.line.includes(i)))
 }
}
function guest(who,full=false){
 return '<img alt="'+people[who]+'" class="'+(full?'waiting':'guest')+'" src="cast/'+(full?'line':'desk')+who+'.webp">'
}
function waitingRoom(){
 lineUp();save()
 const group=g.line.slice(g.visits+1,Math.min(g.limit,g.visits+4))
 return '<div class="waitingRoom" aria-label="다음 손님 순서">'+group.map(who=>'<i>'+guest(who,true)+'</i>').join('')+'</div>'
}
