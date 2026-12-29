// The inspector's on-duty rank stays fixed until the next morning.
const fieldRank=()=>g.fieldRank??stars(0)
const fieldOdds=()=>[0,55,80,100][fieldRank()]
const canExamine=(i,j=-1)=>!!i&&((j<0&&g.screen==='trade'&&g.c.i===i&&(g.c.witness||g.c.memory?.type===3))||i.r>=2&&[12,13,15,17,19].includes(cat(i)))
function readSeller(i){
 if(has(10)&&i.stolen){identify(i);i.source='보안원';return}
 if(i.fake&&rnd(100)<g.sk[1]*15){identify(i);i.mark=true;i.source='통찰'}
}
function quickButton(){
 const {i}=g.c
 if(i.cert)return ''
 if(!has(0))return b('감정사 고용','crew(0)')
 if(g.c.inconclusive)return b('판정 보류','fieldBrief()')
 return b('빠른 감정 · '+quota(0)+'회','fieldBrief()','gold',!quota(0))
}
function counterTools(){
 const i=g.c.i
 return (canExamine(i)&&!i.cert&&!i.missed?b('직접 검사','exam()','gold'):'')+quickButton()
}
function fieldBrief(){
 if(g.screen!=='trade')return
 const {i,inconclusive}=g.c
 if(i.cert||!has(0))return
 const rank=fieldRank()
 popup('현장 감정 · '+workers[0],'<div class="duo">'+attention(i)+'<div><small class="stars">'+'★'.repeat(rank)+'☆'.repeat(3-rank)+'　오늘 남은 감정 '+quota(0)+' / '+rank+'</small><h2>'+names[i.id]+'</h2><p>진품 추정 범위　'+quote(i)+'</p><p>'+(inconclusive?'이번 상담에서는 더 확인할 수 없습니다. 미감정 상태로 거래하거나 거절할 수 있습니다.':'확정 확률 '+fieldOdds()+'% · 물건당 상담 중 한 번<br>판정이 어려워도 1회를 사용합니다.')+'</p>'+actions(inconclusive?'':b('감정 1회 사용','fieldCheck('+i.uid+')','gold',!quota(0)),b('흥정으로','closeDlg()'))+'</div></div>')
}
function fieldCheck(uid){
 if(g.screen!=='trade'||!quota(0))return
 const c=g.c,i=c.i
 if(i.uid!==uid||i.cert||c.inconclusive)return
 g.fieldRank=fieldRank()
 const passed=rnd(100)<fieldOdds()
 consume(0)
 if(passed){
  identify(i);i.source='감정사';i.checked.push(7)
  if(!c.sale&&(i.fake||i.c<2))i.mark=true
 }else c.inconclusive=true
 fx('tool');render()
 popup(passed?'감정 완료':'판정 보류','<div class="duo">'+attention(i)+'<div><small>'+workers[0]+'　·　오늘 남은 감정 '+quota(0)+'회</small><h2>'+names[i.id]+' '+stamp(i)+'</h2><p>'+(passed?quote(i):'진위를 확정하지 못했습니다. 추정가는 진품 기준입니다. 재고 정밀 분석은 다음 날 결과가 나옵니다.')+'</p>'+actions(b('흥정으로','closeDlg()','gold'),c.witness?b('증거 확인','exam()'):'')+'</div></div>')
}
