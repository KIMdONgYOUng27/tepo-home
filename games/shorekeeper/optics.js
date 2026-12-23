'use strict'
// Shared luminous core and ink silhouette. All noise is local and deterministic.
const drawOptics = (() => {
  const ink='#0b193a', white='#f8ffff'
  function path(points, fill, edge, w=1) {
    c.beginPath()
    for(let j=0;j<points.length;j+=2)c.lineTo(points[j],points[j+1])
    if(fill){c.closePath();c.fillStyle=fill;c.fill()}
    if(edge){c.strokeStyle=edge;c.lineWidth=w;c.stroke()}
  }
  function colorRun(x,y,u,v,colors) {
    const g=c.createLinearGradient(x,y,u,v)
    colors.forEach((color,k)=>g.addColorStop(k/(colors.length-1),color))
    return g
  }
  function spark(x,y,h,col=white) {
    const w=h*.18
    path([x-h,y,x-w,y-w,x,y-h*.7,x+w,y-w,x+h,y,x+w,y+w,x,y+h*.7,x-w,y+w],col)
  }
  function glow(x,y,r,col) {
    if(low)return
    const g=c.createRadialGradient(x,y,0,x,y,r)
    g.addColorStop(0,col+'bd');g.addColorStop(1,col+'00')
    c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)
  }
  function core(points,tint,width){
    if(!low)path(points,null,tint+'44',width*2.4)
    path(points,null,ink,width+2)
    path(points,null,tint,width)
    path(points,null,white,width*.4)
  }
  function curtain(L,w,f,ev){
    const phase=f*3.2+t*.73
    const n=low?18:42
    const spectrum=colorRun(0,0,L,0,['#a49bff','#76ffd2','#35d9ff','#6384ff','#d98aff','#53ffd1','#55baff'])
    const rim=[],veil=[],shards=[]
    for(let j=0;j<=n;j++){
      const u=j/n,x=u*L
      const envelope=sin(PI*u)**.58
      const y=w*envelope*(.34*sin(17*u-phase)+.15*sin(36*u+phase))
      const h=w*envelope*(ev?1.6:1.2)*(1+.5*sin(u*21+phase)+.22*cos(u*36-phase))
      rim.push(x,y); veil.push(x+h*.27,y-h)
      if(!low&&j%2===1)shards.push([x,y,x+h*.41,y-h*(1.15+.4*sin(j*73)),x+3,y])
    }
    const rev=[]
    for(let j=veil.length-2;j>=0;j-=2)rev.push(veil[j],veil[j+1])
    c.save()
    c.globalAlpha*=.48
    path(rim.concat(rev),spectrum)
    for(let s of shards)path(s,spectrum)
    c.restore()
    path(veil,null,spectrum,1.7)
    path(rim,null,ink,w*.72+2)
    path(rim,null,spectrum,w*.72)
    path(rim,null,'#e9ffff',w*.24)
    if(!low){
      for(let j=0;j<9;j++){
        const u=(f*.5+j*.381)%1,x=u*L,y=sin(PI*u)*w*(sin(j*37)*1.4-.75)
        spark(x,y,2+(j%4),j%2?white:'#a7ffe0')
      }
    }
  }
  function optics(r,f,ev){
    const i=r.i
    if(i===25){
      const a=r.a-r.fan+2*r.fan*min(1,f/.84),L=r.reach
      c.translate(r.x,r.y)
      c.save();c.rotate(a)
      c.beginPath();c.moveTo(0,0);c.arc(0,0,L,-.21,.21);c.closePath()
      c.fillStyle=colorRun(0,0,L,0,['#fffbdb','#ffe253bc','#ffb23577','#ffe39117']);c.fill()
      for(const side of [-1,1])path([24,0,L*cos(.21),L*sin(.21)*side],null,'#ffeab8',1.6)
      core([25,0,L,0],'#ffe864',ev?6:3)
      glow(42,0,36,'#ffb130');spark(42,0,16)
      c.restore()
      ring(0,0,L*.82,'#ffdb7582',3,r.a-r.fan,a+.001)
      sprite(5,15,42*cos(a),42*sin(a),40)
    }else if(i===26){
      const pts=r.nodes.flatMap(o=>[o.x,o.y])
      core(pts,'#4fdafa',ev?9:6)
      for(let j=1;j<r.nodes.length;j++){
        const p=r.nodes[j];c.save();c.translate(p.x,p.y);c.rotate(j+.2*f)
        path([-11,-17,8,-24,11,17,-8,24],colorRun(-9,-10,10,11,['#233672','#76f7ff',white,'#7ebcff']),ink,3)
        path([-9,-6,7,-18,-6,10],white)
        spark(7,-21,9);c.restore()
      }
    }else if(i===27){
      const h=r.half,d=r.depth,drop=max(0,1-f/.24)*120
      c.translate(r.x,r.y-drop)
      const n=low?17:47
      for(let j=0;j<n;j++){
        let u=j/(n-1),x=h*(u*2-1),y=sin(15*u-f*6)*d*.27
        let a=d*(1.7+.43*sin(18*u+f*7)+.4*cos(j*3))
        const color=['#94edff','#43ffce','#30d6ff','#7988ff','#ba8bff'][floor(4.99*u)]
        c.fillStyle=colorRun(x,0,x,-a,[color+'bc',color+'50',color+'00'])
        c.fillRect(x,y-a,h*2/n+1,a)
      }
      c.save();c.translate(-h,0);curtain(2*h,15*r.rad,f,ev);c.restore()
      path([-h,d*.58,0,d*.9,h,d*.58],null,'#92ffff83',2)
    }else if(i===28){
      const expand=min(1,max(0,(f-.32)/.29))
      for(let o of r.centers){
        c.save();c.translate(o.x,o.y)
        const radius=r.radius,dist=radius*(1-min(1,f/.36))
        if(f<.4)for(let k=0;k<4;k++){
          c.rotate(PI*.5)
          core([dist*1.28,0,0,0],'#ff81db',3)
          c.beginPath();c.ellipse(dist*1.28,0,5,15,0,0,TAU);c.fillStyle='#ffa8ed';c.fill();c.lineWidth=2;c.strokeStyle=white;c.stroke()
        }
        glow(0,0,radius*(.35+expand),'#ff54ce')
        spark(0,0,7+expand*21)
        if(expand>0){
          ring(0,0,radius*expand,'#ff81db',4)
          ring(0,0,radius*expand*.91,white,1.6)
          path([-radius*1.4,0,0,-3,radius*1.4,0,0,3],white)
        }
        c.restore()
      }
    }else{
      const h=r.radius,k=min(1,.1+f*4)
      c.translate(r.x,r.y)
      c.beginPath();c.arc(0,0,h*k,PI,TAU);c.closePath()
      c.fillStyle=colorRun(0,0,0,-h*k,['#fff9bd','#ffb52cc9','#ff602d78']);c.fill()
      ring(0,0,h*k,'#ffed9a',3,PI,TAU)
      if(!low)for(let j=1;j<17;j++){
        c.save();c.rotate(-j*PI/17)
        path([h*k*.56,-3,h*k*(1+.15*sin(j*13+f*12)),0,h*k*.56,3],'#fffdb7c9')
        c.restore()
      }
      for(let j=0;j<5;j++){
        let d=h*k*(1-j*.08)
        path([-d,-j*7,d,-j*7],null,'#ff8d2bd6',4)
      }
      core([-h,0,h,0],'#ff8f2a',5)
      spark(0,0,25)
    }
  }
  function lightning(r,f,ev){
    const i=r.i,dx=r.u-r.x,dy=r.v-r.y,L=hypot(dx,dy)
    if(L<1)return
    const tone=['#c885ff','#51f6c7','#ff80cf','#51bfff','#ad92ff'][i-10]
    const n=min(low?7:24,5+floor(L/17)),s=r.u*.1+r.y*.26+(low?1:floor(f*4))
    const coords=[]
    c.save();c.translate(r.x,r.y);c.rotate(atan2(dy,dx))
    if(i===12) {
      core([0,0,L,0],tone,ev?6:4)
      const k=min(9,floor(L/16))
      for(let j=0;j<k;j++){
        c.save();c.translate((j+.5)*L/k,0);c.rotate(.58*sin(j*3+f*8))
        c.beginPath();c.ellipse(0,0,9,4,0,0,TAU)
        c.lineWidth=5;c.strokeStyle=ink;c.stroke();c.lineWidth=2.5;c.strokeStyle=j%2?'#ff99c6':'#ffdfed';c.stroke();c.restore()
      }
    } else {
      for(let j=0;j<=n;j++){
        const u=j/n,w=min(14,L*.09)*sin(PI*u)
        const x=L*u,y=w*(i===11?sin(10*u-f*8):sin(j*21.9+s)+.26*cos(j*7+s*2))
        coords.push(x,y)
        if(!low&&j%5===2&&i!==11)path([x,y,x+7,y+w,x+4,y+w*1.2,x+15,y+w*2],null,tone,1.8)
        if(i===11&&j>0&&j<n)dot(x,y,w*.36+1,j%2?tone:'#d2fff1')
      }
      core(coords,tone,ev?5.5:3.8)
      if(i===11) {
        path([L-13,-4,L,0,L-12,5],tone,ink)
        dot(L-5,-1,1.6,white)
      }
      if(i===13&&!low)path(coords.map((v,j)=>j%2?-v:v),null,'#90dcff',1.6)
      if(i===14&&r.first){
        for(let j=0;j<5;j++)ring(0,0,42+f*16,tone,3,j*1.26+f,j*1.26+f+.91)
      }
    }
    c.restore()
    if(i===10&&r.first){
      const y=r.v-(ev?99:74),x=r.u+18
      core([x,y,x-13,y+36,x+1,y+31,r.u,r.v],tone,ev?9:6)
      sprite(0,3,x,y-4,ev?73:54)
    }
    if(i===13&&ev&&r.first)core([r.u-32,r.v-215,r.u+7,r.v-86,r.u-12,r.v-92,r.u,r.v],tone,7)
    glow(r.u,r.v,ev?34:21,tone)
    spark(r.u,r.v,(1-f*.6)*(ev?19:13))
  }
  return function drawOptics(r){
    const f=max(0,min(1,1-r.time/r.life)),ev=P.s[r.i]===9
    c.save()
    c.globalAlpha*=min(1,(1-f)*2.7)*(low?.72:1)
    c.lineJoin='bevel';c.lineCap='round'
    if(r.shape==='beam')optics(r,f,ev)
    else lightning(r,f,ev)
    c.restore()
  }
})()

// Snapshot cast geometry at fire time. Each target can only be hit once per cast.
function castLight(i,v,power,rad,near,damage){
  const ev=v===9, life=.64, a=aim(P,near)
  const r={i,life,time:life,shape:'beam',x:P.x,y:P.y,a,rad,ev,power,hit:new Set()}
  const live=E.filter(e=>e.hp>0)
  if(i===25){
    r.reach=min(480,307*rad); r.fan=ev?1.47:1.09
  }else if(i===26){
    r.nodes=[{x:P.x,y:P.y}]
    const taken=new Set()
    let next=near
    for(let n=0;n<(ev?8:4+floor(v/4))&&next;n++){
      const cur={x:next.x,y:next.y};r.nodes.push(cur)
      taken.add(next);next=null
      let best=238*rad
      for(const e of live){
        const d=distance(cur,e)
        if(!taken.has(e)&&d<best){best=d;next=e}
      }
    }
  }else if(i===27){
    r.x=near.x;r.y=near.y;r.half=147*rad;r.depth=47*rad
  }else if(i===28){
    r.centers=[{x:near.x,y:near.y}];r.radius=54*rad
    const sorted=live.filter(e=>distance(P,e)<480).sort((a,b)=>distance(P,a)-distance(P,b))
    for(let e of sorted){
      if(r.centers.length>=(ev?5:2+floor(v/4)))break
      if(r.centers.every(o=>distance(o,e)>r.radius*1.15))r.centers.push({x:e.x,y:e.y})
    }
  }else{
    r.x=near.x;r.y=near.y+43*rad;r.radius=127*rad
  }
  R.push(r)
  tickLight(r,0,damage)
}
function tickLight(r,dt,damage){
  const p=min(1,(r.life-r.time+dt)/r.life),prev=1-r.time/r.life
  function strike(e,k=1){
    r.hit.add(e);damage(r.i,e,r.power*k)
  }
  if(r.i===25){
    const start=r.a-r.fan+2*r.fan*min(1,prev/.84)
    const stop=r.a-r.fan+2*r.fan*min(1,p/.84)
    for(let e of E){
      if(e.hp<=0||r.hit.has(e))continue
      const d=distance(e,r)
      if(d<=r.reach+e.r&&angleDiff(aim(r,e),(start+stop)/2)<.21+(stop-start)/2+e.r/max(1,d))strike(e,1.28)
    }
  }else if(!r.fired&&p>=[0,.1,.24,.36,.18][r.i-25]){
    r.fired=true
    for(let e of E){
      if(e.hp<=0)continue
      if(r.i===26){
        for(let j=1;j<r.nodes.length;j++){
          const a=r.nodes[j-1],b=r.nodes[j],dx=b.x-a.x,dy=b.y-a.y
          const u=min(1,max(0,((e.x-a.x)*dx+(e.y-a.y)*dy)/(dx*dx+dy*dy||1)))
          if(hypot(e.x-a.x-u*dx,e.y-a.y-u*dy)<e.r+10*r.rad){strike(e,1.3);break}
        }
      }else if(r.i===27){
        if(Math.abs(e.x-r.x)<r.half+e.r&&Math.abs(e.y-r.y)<r.depth+e.r)strike(e,1.5)
      }else if(r.i===28){
        if(r.centers.some(o=>distance(o,e)<r.radius+e.r))strike(e,1.48)
      }else if(e.y<=r.y+e.r&&distance(e,r)<r.radius+e.r)strike(e,1.6)
    }
  }
}

