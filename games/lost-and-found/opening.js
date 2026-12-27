'use strict'
const openingBeats=[
 ['19:16　광안항','태풍의 눈','바닷물이 대합실 계단 세 칸을 삼켰다. 마지막 배를 알리던 등대가 오늘은 육지 쪽으로 불을 돌렸다.','불빛을 따라간다'],
 ['19:24　제3부두','창구에 남은 불','나는 테포. 이 창구에서 잃어버린 물건을 돌려준다. 오늘은 집을 잃은 사람들이 먼저 왔다.','대기실을 들여다본다'],
 ['19:37　미자네','열두 번째 그릇','“테포야, 이건 네 거다.” 미자가 마지막 그릇을 내밀었다. 문간에 젖은 운동화 한 켤레가 더 보였다.','내 몫을 아이에게 준다'],
 ['19:40　센터장 해솔','보호자 연락표','“소라 할머니랑 연락됐어. 연락했다는 데만 네 도장이 필요해.”','연락 확인란에 찍기'],
 ['19:41　창구 아래','톡, 톡.','종이 밑에서 푸른 먹물이 배어 나왔다. 창밖에서 노란 우산 끝이 바닥을 두드렸다.'],
 ['21:12　마지막 버스','한 시간 반이 지나서야','막차가 들어왔다. 차장 대신 미자가 그릇을 세며 사람들을 올려보냈다.','승차 인원을 센다'],
 ['21:12　712호','마지막 빈자리','“아저씨, 여기 한 자리만 비워 주세요. 테포가 아직 밥을 못 먹었어요.”','대기실 장부를 확인한다'],
 ['21:18　야간 기록','없었던 사람들','방금 떠난 사람들의 이름을 적으려다 펜을 놓았다. 장부 맨 아래 내 도장이 찍혀 있었다.','두 기록을 맞대 본다'],
 ['다음 날　18:55','철거까지 일곱 밤','“테포야, 어제 두고 간 짐부터 찾아 주자.” 미자가 종을 내려놨다. 물건에는 번호가 남아 있다. 사람을 찾을 수 있다.','창구의 종을 울린다']
]
function opening(n=s.beat||0){
 s.beat=n;save()
 const [time,title,line,next]=openingBeats[n]
 const lead=n===5?(s.signed?'접어 둔 모서리에 같은 도장이 하나 더 비쳤다. ':'“할머니 오실 때까지 같이 있어 줘요.” 소라 옆에 앉았다. '):''
 const narrator=[1,2,4,5,7,8].includes(n)?'<div class="narrator"><img src="pixel/tepo.png" alt="">테포</div>':''
 const insert=n===3?'<div class="contact">보호자 연락　 <b>완료</b><br>인계 여부　 □ 미확인　<span>테포</span></div>':n===6?lastBus().replace('19:40　장부 0명','제3부두　막차'):n===7?'<div class="contact">대기실 폐쇄표　19:40<br>잔류　<b>0명</b>　확인자 테포</div>':''
 const controls=n===4?act('종이 모서리를 접어 둔다','follow(true)')+act('소라 옆에 앉는다','follow(false)','gold'):act(next,'beatNext('+n+')','gold')
 main.innerHTML='<article class="prologue"><div class="shot shot'+n+'" style="background-image:url(pixel/scenes/intro'+n+'.webp)"></div><section><div class="date">'+time+'</div><h2>'+title+'</h2>'+narrator+'<p>'+lead+line+'</p>'+insert+'<div class="buttons">'+controls+'</div><div class="pro-nav">'+(n?act('이전 장면','opening('+(n-1)+')'):'')+act('메뉴','title()')+(n<8?act('도입 건너뛰기','show(\'brief\')'):'')+'</div></section></article>'
 if(n===6)runBus()
 window.scrollTo(0,0)
}
function follow(v){s.signed=v;opening(5)}
function beatNext(n){
 const panel=$('.prologue')
 sound(n===3||n===8?'bag_collect':'page_turn')
 if(n===3||n===7){
  panel.classList.add('expose')
  if(n===7)panel.querySelector('.contact').innerHTML='19:40　잔류 0명<br>21:12　승차 12명<br><b>기록에서 사라진 92분</b>'
  panel.querySelector('.buttons').innerHTML=act(n===3?'종이를 돌려준다':'장부를 챙긴다','opening('+(n+1)+')','gold')
 }else if(n===8)show('brief')
 else opening(n+1)
}
