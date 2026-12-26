let ctx,voice,lastTap=-Infinity
let volume=18
try{volume=Number(localStorage.getItem('office-volume')??18)}catch{}
function setVolume(v){
 volume=+v
 try{localStorage.setItem('office-volume',volume)}catch{}
 if(!volume)voice?.stop()
 document.querySelector('#meter').textContent=volume?volume+'%':'끔'
}
document.querySelector('input').value=volume
setVolume(volume)
function sound(name){
 if(!volume||!window.AudioContext||performance.now()-lastTap<120)return
 lastTap=performance.now()
 ctx??=new AudioContext()
 if(ctx.state==='suspended')ctx.resume()
 if(voice){voice.g.gain.setTargetAtTime(0,ctx.currentTime,.008);voice.stop(ctx.currentTime+.04)}
 const t=ctx.currentTime,turn=name==='page_turn',stamp=name==='bag_collect'
 const duration=turn?.21:stamp?.14:.075
 const buf=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*duration),ctx.sampleRate)
 const a=buf.getChannelData(0)
 let n=0
 for(let i=0;i<a.length;i++){
 const x=i/ctx.sampleRate,u=x/duration
 n=.86*n+.14*(Math.random()*2-1)
 a[i]=(turn?n*Math.sin(Math.PI*u)*.7:(n*.55+Math.sin(6.283*x*(stamp?162-260*x:335-900*x))*.24)*Math.exp(-5*u))*Math.min(1,x/.006)*(1-u)
 }
 voice=ctx.createBufferSource();voice.buffer=buf
 const g=voice.g=ctx.createGain();g.gain.value=volume*.005
 voice.connect(g).connect(ctx.destination);voice.start()
}
