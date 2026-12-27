'use strict'
const $=q=>document.querySelector(q),main=$('main'),pop=$('#pop'),tip=$('.tip'),nums=[...document.querySelectorAll('.number')]
let copied=false,found=false,verdict=null,locked=false,left=68,talk=0,started=false
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
function hint(t){tip.textContent='◆ '+t}
function say(t){$('.words').innerHTML='<b>소라</b>'+t}
function audioLabel(){$('#audio').textContent=volume?'소리 켬':'소리 끔'}
audioLabel()
$('#audio').onclick=()=>{setVolume(volume?0:18);audioLabel();sound('inspect')}
function dial(html){pop.innerHTML=html;if(!pop.open)pop.showModal()}
function frame(box,n){
 box.style.backgroundImage='url('+(n<4?'poses':'beats')+'.png)'
 box.style.backgroundPosition=(n%2?'100%':'0')+' '+(n%4>=2?'100%':'0')
}
for(const src of ['poses.png','beats.png']){let img=new Image();img.src=src}
function take(){
 dial('<div class="still" style="margin:auto;background-position:0 0"></div><p>“이거요. 할머니가 손등에도 번호를 써 주셨어요.”</p><div class="fees">운영비 5,500원　·　사본 100원<br>정시 인계 +1,000원　·　오판 −1,000원</div><button id="take" class="highlight">인수증 받기</button>')
 $('#take').onclick=()=>{pop.close();started=true;sound('page_turn');$('.paper').animate(reduced?[]:[{opacity:0,translate:'0 -36px'},{opacity:1,translate:'0 0'}],300)}
}
pop.oncancel=e=>{if(!started)e.preventDefault()}
take()
setInterval(()=>{
 if(!started||document.hidden||locked||!left)return
 left--
 $('.time').textContent=left?'◷ '+String(Math.floor(left/60)).padStart(2,'0')+':'+String(left%60).padStart(2,'0'):'연장'
 if(!left)hint('연장 근무 · 정시 수당 없음')
},1000)
const matched=()=>nums.every(b=>b.classList.contains('on'))
function pick(b){
 if(locked||verdict!==null)return
 if(!b.classList.contains('on'))sound('inspect')
 b.classList.add('on');b.setAttribute('aria-pressed','true')
 hint(matched()?(found?'092 일치 · 도장을 고르세요':'092 일치 · 우산 안쪽도 확인해 볼까요?'):'다른 종이의 보관번호도 짚어 보세요')
}
nums.forEach(b=>{
 b.onclick=()=>pick(b)
 b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);pick(b)}
 b.onpointerup=e=>{const target=document.elementFromPoint(e.clientX,e.clientY)?.closest('.number');if(target)pick(target)}
})
$('#ask').onclick=()=>{
 const line=['손잡이에 <i>초록 실</i>이 있어요.<br>할머니가 매 주셨어요.','미자 아주머니가 그날<br>몇 그릇을 내왔는지 아세요?','<i>우산 안쪽</i> 글씨가<br>아직 보이나요?']
 say(line[talk++%3])
}
function inspect(){
 if(locked||verdict!==null)return
 sound('page_turn')
 dial(`<h2>092　·　우산 안쪽</h2><div class="under">
 <div id="note">미자네 열두 자리<br><small>아홉 시가 넘어도<br>불 켜 둘 것.</small><div id="carbon"></div></div></div>
 <p id="guide"></p><input id="light" type="range" min="0" max="100" value="${found?69:0}" aria-label="빛의 각도">
 <div id="choice"></div><button id="shut">접기</button>`)
 $('#shut').onclick=()=>{pop.close();if(found)hint(copied?'사본 1장 보관 · 운영비 −100원':'우산의 글씨를 확인했습니다')}
 const slider=$('#light')
 function reveal(){
 const d=Math.abs(slider.value-69)
 $('#note').style.opacity=Math.max(.035,1-d/31)
 $('.under').style.filter='brightness('+(.6+Math.max(0,1-d/60)*.5)+')'
 $('#guide').textContent=d<=6?'내 글씨다. 장부에는 0명인데…':slider.value<69?'빛을 오른쪽으로 옮겨 글씨를 찾으세요 →':'← 빛을 조금 왼쪽으로'
 if(d<=6&&!found){found=true;sound('inspect');say('열두 자리…<br>제 자리도 있었어요.')}
 $('#choice').innerHTML=d<=6?(copied?'사본 보관 완료':'<button class="highlight" id="copy">먹지 맞추기</button>'):''
 if($('#copy'))$('#copy').onclick=copy
 }
 function copy(){
 $('#choice').innerHTML=''
 const carbon=$('#carbon')
 carbon.innerHTML='미자네 열두 자리<br><small>아홉 시가 넘어도<br>불 켜 둘 것.</small>'
 slider.value=0;slider.setAttribute('aria-label','먹지 정렬')
 slider.oninput=()=>{
 const dist=slider.value-50
 carbon.style.transform='translateX('+dist+'%)'
 $('#guide').textContent=Math.abs(dist)<=3?'글씨가 겹쳤습니다.':'먹지의 글씨를 원본과 겹치세요'
 $('#choice').innerHTML=Math.abs(dist)<=3?'<button class="highlight" id="save">사본 보관 · −100원</button>':''
 if($('#save'))$('#save').onclick=()=>{
 copied=true;$('#cash').textContent='운영비 5,400원';sound('bag_collect');$('#shut').click()
 }
 }
 slider.oninput()
 }
 slider.oninput=reveal;reveal()
}
$('.evidence').onclick=$('#look').onclick=inspect
function choose(release){
 if(locked)return
 if(!matched()){hint('두 종이에서 092를 각각 눌러 대조하세요');nums.find(b=>!b.classList.contains('on')).focus();return}
 verdict=release
 main.classList.add('stamping')
 const mark=document.createElement('button')
 mark.id='seal';mark.className=release?'pass':''
 mark.innerHTML='<span>여기에 찍기</span><b>'+(release?'인 계':'보 류')+'</b>'
 $('.paper').append(mark)
 mark.onclick=finish;mark.focus()
 hint('인수증 위에 도장을 찍으면 확정됩니다')
}
$('.yes').onclick=()=>choose(true);$('.no').onclick=()=>choose(false)
$('#cancel').onclick=()=>{if(locked)return;$('#seal')?.remove();verdict=null;main.classList.remove('stamping');hint('도장을 놓았습니다')}
function finish(){
 if(locked)return
 locked=true;sound('bag_collect')
 const seal=$('#seal');seal.classList.add('done');seal.querySelector('span').remove()
 setTimeout(()=>{
 main.classList.add('finished')
 const card=$('#verdict')
 card.innerHTML='<div class="still"></div><div id="recap"></div>'
 const still=$('.still')
 const sequence=verdict?[1,4,5,2]:[1,6,7,3]
 const show=i=>{
 frame(still,sequence[i])
 if(i===3){
 const delta=verdict?(left?2:0):-2
 $('#recap').innerHTML='<h2>'+(verdict?'인계 완료':'보류 · 선반 092')+'</h2><p>'+(verdict?'“아직 남아 있네요. 우리 열두 명이 다 여기 있었어요.”':'소라가 떠난 자리에 작은 종이배 한 척이 남았다.')+'</p><p>'+(copied?'기록철에 남은 글씨　「미자네 열두 자리」':'증거 사본 없음')+'<br>'+(verdict?(left?'정시 인계 +1,000원':'연장 근무 +0원'):'오판 −1,000원')+(copied?' · 사본 −100원':'')+'<br>운영비 '+(5500+delta*500-Number(copied)*100).toLocaleString('ko-KR')+'원　·　신뢰 '+(verdict?3:2)+'</p><button id="again">다시 조사하기</button> <button id="play">장면 다시 보기</button><a href="../">본편으로</a>'
 $('#again').onclick=()=>location.reload()
 $('#play').onclick=()=>{document.querySelector('#recap').innerHTML='';show(0)}
 $('#cash').textContent='운영비 '+(5500+delta*500-Number(copied)*100).toLocaleString('ko-KR')+'원'
 hint('제3부두 · 092번 사건 검토본')
 }else setTimeout(()=>show(i+1),[490,360,330][i])
 }
 hint(verdict?'우산을 돌려주었다':'우산을 선반에 남겼다')
 show(reduced?3:0);window.scrollTo(0,0)
 },reduced?0:440)
}
