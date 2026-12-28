// The loupe works with pointer, touch and arrow keys.
function loupe(j){
 const i=j<0?g.c.i:g.stock[j],el=get('glass')
 if(!el)return
 const x=24+i.serial%53,y=27+Math.floor(i.serial/7)%48
 let u=50,v=50
 function move(a,b){
  u=clamp(a,0,100);v=clamp(b,0,100)
  const d=Math.hypot(u-x,v-y)
  el.style.setProperty('--x',u+'%');el.style.setProperty('--y',v+'%')
  const ring=get('ring')
  ring.style.backgroundPosition=u+'% '+v+'%'
  ring.style.borderColor=d<11?'#ffc25b':d<26?'#c9edf1':'#7e9e9e'
  if(!i.mark&&d<8){
   i.mark=true;save();fx('tool')
  }
  get('hall').textContent=i.mark?'각인 № '+i.serial+' · '+(i.fake?'획이 두 번 겹쳐 찍혔다.':i.c<2?'테두리에 깊은 흠집이 있다.':'고른 간격의 정품 각인이다.'):(d<26?'렌즈에 작은 글자가 보이기 시작한다.':'렌즈를 움직여 각인을 찾으세요. 방향키도 사용할 수 있습니다.')
 }
 const rect=()=>el.getBoundingClientRect()
 function point(e){let r=rect();move(100*(e.clientX-r.left)/r.width,100*(e.clientY-r.top)/r.height)}
 el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);point(e)}
 el.onpointermove=e=>{if(e.pointerType==='mouse'||e.buttons)point(e)}
 el.onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();move(u+(e.key==='ArrowLeft'?-4:e.key==='ArrowRight'?4:0),v+(e.key==='ArrowUp'?-4:e.key==='ArrowDown'?4:0))}}
 move(u,v)
}
function leverage(){
 const c=g.c,i=c.i
 if(c.used||!i.mark||c.sale)return
 c.used=true
 if(i.fake||i.c<2){
 let f=i.fake?.25:.88
 c.walk=Math.max(1,Math.round(c.walk*f));c.price=Math.max(c.walk,Math.round(c.price*f));c.bid=c.price
 c.said=i.fake?'“각인이 겹친 걸 못 봤네요. 복제품 값으로 다시 부르죠.”':'“거긴 제가 떨어뜨렸어요. 수리비는 빼 드리죠.”'
 }else{rep(-1);c.left--;c.said='“멀쩡한 물건에 무슨 흠이 있다는 거죠?”';if(!c.left)return leave(true)}
 delete c.last;render()
}
function medals(){
 const sets=[['첫 거래부터 천 건까지',g.done,[1,5,10,25,50,100,200,300,500,750,1000]],['감정 도감',Object.keys(g.found).length,[2,5,10,25,50,100,200,350,500,720]],['시장에 남은 기록',g.files,[1,3,5,10,15,20,25,30]],['환매 성공',g.stats[2],[1,3,5,10,20,30,50]],['경매 참가',g.stats[3],[1,3,5,10,20,35,60,90]],['점포 확장',g.lv,[1,2,3,4,5]],['장인',g.rep,[80,100]]]
 let flags=g.medals??={}
 for(let [label,count,targets] of sets)for(let n of targets)if(count>=n)flags[label+n]=true
 return '<details><summary>수집 배지 '+Object.keys(flags).length+' / 51</summary>'+sets.map(([label,count,targets])=>'<p>'+label+' · 현재 '+count+'<br>'+targets.map(n=>'<span class="'+(flags[label+n]?'badge':'dim')+'">'+n+'</span>').join(' ')+'</p>').join('')+'</details>'
}
