'use strict'
// Hand-painted projectile motifs, in the projectile's tangent space. No combat RNG.
const drawFlight = (() => {
  const ink='#291b2e', core='#fff9de'
  function stain(x,y,w,h,color,fade) {
    if(low)return
    c.save()
    c.translate(x,y); c.scale(w,h)
    const g=c.createRadialGradient(0,0,0,0,0,1)
    g.addColorStop(0,color);g.addColorStop(1,fade)
    c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()
  }
  function polish(texture,edge=ink,width=1.8) {
    c.closePath()
    if(edge){c.strokeStyle=edge;c.lineWidth=width;c.stroke()}
    c.fillStyle=texture;c.fill()
  }
  function glint(x,y,r,tint=core){
    c.beginPath()
    for(let j=0;j<8;j++){
      const k=j%2?.21:1
      c.lineTo(x+cos(j*PI/4)*r*.77*k,y+sin(j*PI/4)*r*k)
    }
    polish(tint,null)
  }
  function ribbon(len,width,bend,shade,y=0) {
    c.beginPath();c.moveTo(2,y-width)
    c.quadraticCurveTo(-len*.52,y+bend-width*.36,-len,y+bend)
    c.quadraticCurveTo(-len*.48,y+bend+width*.45,2,y+width)
    polish(shade,null)
  }
  function drift(age,len,n,colors,span,dir=0) {
    const steps=low?3:n
    for(let j=0;j<steps;j++) {
      const u=(j*.618034+age*(2.6+j%4*.54))%1
      const y=sin(j*17.49+age*3.3)*span*(.22+.95*u)+dir*u*u
      const r=(1-u*.75)*(.98+j%4*.58)
      dot(-4-len*u,y,r,colors[j%colors.length],r*.77)
    }
  }
  function sand(age,len,ev) {
    // Granular core and a low-density dust cone. Aggregate facets revolve together.
    stain(-len*.31,0,len*.77,ev?21:16,'#ffc347bc','#b96a1300')
    if(!low){
      for(let j=0;j<7;j++){
        const u=(age*4.3+j*.36)%1
        dot(-len*u*.88,sin(j*13)*u*10,5+u*6,'#d27c222c',3+u*4)
      }
    }
    drift(age,len,ev?30:18,['#67320e','#ffd065','#9a500d','#ffe49c','#c37515'],ev?15:11,4)
    c.save();c.rotate(age*6)
    const n=ev?15:11
    c.beginPath()
    for(let j=0;j<n;j++){
      const q=TAU*j/n,r=(ev?11:9)+sin(j*23.6)*1.24
      c.lineTo(r*cos(q),r*sin(q))
    }
    const g=c.createLinearGradient(0,-12,0,12)
    g.addColorStop(0,'#fff4bb');g.addColorStop(.36,'#ffc857');g.addColorStop(.76,'#d48015');g.addColorStop(1,'#74340b')
    polish(g,'#683309',2.6)
    for(let j=0;j<(low?5:19);j++){
      const q=j*2.4,r=Math.sqrt(j/19)*(ev?10:8)
      dot(r*cos(q),r*sin(q),.65+j%3*.32,['#915016','#fff1ae','#c5781c','#f4bc41'][j%4])
    }
    c.restore()
    dot(3,-4,3,'#fff7c9',1.45)
    if(ev) {
      for(let j=0;j<3;j++){
        const a=age*11+j*TAU/3
        const x=cos(a)*13,y=sin(a)*12
        dot(x,y,2.6,'#965017');dot(x,y-1,1.9,'#ffe080')
      }
    }
  }
  function shard(size,tint,light){
    c.beginPath();c.moveTo(size,0);c.lineTo(-2,-size*.43);c.lineTo(-size,0);c.lineTo(-5,size*.38)
    polish(tint,'#0a2b44',2.3)
    c.beginPath();c.moveTo(size,0);c.lineTo(-2,-size*.43);c.lineTo(-size*.6,0);polish(light,null)
    c.beginPath();c.moveTo(size*.8,0);c.lineTo(-4,0);c.lineTo(-2,size*.28);polish('#fffef3c9',null)
  }
  function pearl(age,len,ev){
    ribbon(len,7,-4,'#6f81d678')
    ribbon(len*.74,3,5,'#e8fffedc')
    stain(0,0,24,24,'#ffcffaee','#b9aaff00')
    const g=c.createRadialGradient(3,-4,.4,1,-1,13)
    for(let [x,tint] of [[0,'#ffffff'],[.27,'#fff9de'],[.55,'#ffc4dc'],[.76,'#a29ad6'],[1,'#9de6ff']])g.addColorStop(x,tint)
    dot(0,0,11,g);ring(0,0,11,'#4e4267',1.6)
    glint(5,-6,ev?8:5,'white')
    if(!low)for(let j=0;j<4;j++){
      let u=(j/4+age*3)%1
      ring(-14-len*.72*u,sin(u*6.3)*9,1+3*u,'#b4eaff',1)
    }
  }
  function starfish(age,len){
    drift(age,len,8,['#ffbe73','#ff8559','#fff2bc'],12)
    c.rotate(age*13)
    c.beginPath()
    for(let j=0;j<10;j++){
      const a=j*PI/5,r=j%2?6:15
      c.lineTo(cos(a)*r,sin(a)*r)
    }
    polish('#ff7351','#72251c',2.5)
    for(let j=0;j<5;j++){
      let q=j*TAU/5
      dot(7*cos(q),7*sin(q),1.45,'#ffd799')
    }
    glint(0,0,5)
  }
  function feather(age,len,dark){
    ribbon(len,3,-6,dark?'#694c9ede':'#f2eaffbc')
    ribbon(len*.68,2,7,dark?'#c297ef':'#f9e1ac')
    c.rotate(.5+sin(age*10)*.18)
    c.beginPath();c.rect(-19,-17,38,27);c.clip();sprite(0,8,0,2,37,37)
    if(dark){c.beginPath();c.moveTo(-11,5);c.quadraticCurveTo(3,-11,16,-9);c.quadraticCurveTo(15,-1,-11,5);polish('#3f2e60dd',null)}
  }
  function scythe(hue,edge,r) {
    c.beginPath();c.moveTo(-r*.91,-r*.8)
    c.bezierCurveTo(r*1.2,-r*.8,r*1.22,r*.46,-r*.71,r)
    c.quadraticCurveTo(r*.65,0,-r*.91,-r*.8)
    polish(hue,edge,2.8)
    c.beginPath();c.moveTo(-r*.81,-r*.79)
    c.bezierCurveTo(r*.86,-r*.66,r*.94,r*.38,-r*.67,r*.96)
    c.bezierCurveTo(r*1.03,r*.41,r*1.04,-r*.73,-r*.81,-r*.79)
    polish('#fbffff',null)
  }
  function returning(i,age,len,ev,back) {
    const spin=age*(back?-11:10),color=['#ff9839','#d9eeff','#35cde5','#67ebac','#b3afff'][i-35]
    stain(-4,0,33,26,color+'80',color+'00')
    if(!low) {
      // One tapered wake on each edge, with the highlights concentrated on the leading edge.
      for(let side of [-1,1]){
        ribbon(len,3,side*(back?12:-8),color+'9c',side*7)
        ribbon(len*.66,1.2,side*5,'#fffde6cc',side*11)
      }
      drift(age,len,9,[color,core],15)
    }
    if(i===36){
      c.save();c.rotate(.36+sin(age*12)*.56)
      c.beginPath();c.rect(-24,-22,48,36);c.clip();sprite(0,8,0,3,48,48);c.restore()
      if(ev)glint(11,-8,6)
      return
    }
    c.rotate(spin)
    if(i===35){
      sprite(0,2,0,0,48,48)
      c.beginPath();c.moveTo(6,12);c.lineTo(23,9);c.lineTo(17,15);c.lineTo(22,20);c.lineTo(8,18)
      polish('#ff9138','#60240b',1.9)
      glint(-12,-6,5)
    }
    if(i===37) {
      sprite(0,12,0,0,53,53)
      glint(0,0,8)
    }
    if(i===38){
      for(let j=0;j<3;j++){
        c.save();c.translate(-j*6,j*5);c.rotate(-.35+j*.28);scythe(j===0?'#7affc8':'#18af79','#062e27',18-j*2);c.restore()
      }
      c.rotate(-.8);shard(8,'#1d9949','#96ffce')
    }
    if(i===39){
      for(let j=0;j<2;j++){
        c.rotate(PI);c.save();c.translate(10,0)
        scythe(j?'#ccbcff':'#82d9ff','#262255',19);c.restore()
      }
      glint(0,0,8)
    }
  }
  return function drawFlight(b){
    const i=b.i,ev=P.s[i]===9,age=Math.max(0,(b.life??.94)-b.time)
    const len=Math.min(low?20:ev?71:48,7+age*(b.speed??490))
    c.save();c.translate(b.x,b.y);c.rotate(b.a);c.lineJoin='round'
    const scale=ev?1.09:1
    c.scale(scale,scale)
    if(i===0)sand(age,len,ev)
    else if(i===1)pearl(age,len,ev)
    else if(i===2){
      ribbon(len,10,5,'#e1432eaa');ribbon(len*.76,6,-4,'#ffb11d')
      stain(0,0,27,24,'#ff9831e3','#f64b2400')
      c.rotate(age*3);sprite(0,5,0,0,33,33);dot(0,0,4.5,'#ffedac')
    }else if(i===3){
      drift(age,len,8,['#ff7762','#ffbea1','#cd4936'],8)
      c.rotate(.8);sprite(5,24,0,0,32,32)
    }else if(i===4){
      ribbon(len,5,0,'#26d9ff94');ribbon(len*.63,2,0,'#f2ffff')
      shard(15,'#237adc','#7ef6ff');glint(3,-3,4)
    }else if(i<40) returning(i,age,len,ev,b.back)
    else if(i===45||i===46)feather(age,len,i===46)
    else if(i===47)starfish(age,len)
    else if(i===48){
      ribbon(len,6,4,'#27e8ff97')
      c.rotate(age*6);sprite(0,9,0,0,36,36);glint(7,1,5)
    }else{
      ribbon(len,6,-6,'#1653bf9d');ribbon(len*.84,2,2,'#3efeff')
      c.beginPath();c.moveTo(17,0);c.lineTo(-6,-7);c.lineTo(-14,-15);c.lineTo(-12,0);c.lineTo(-14,15);c.lineTo(-6,7)
      polish('#1177b5','#102445',2)
      c.beginPath();c.moveTo(17,0);c.lineTo(-6,-6);c.lineTo(-7,0);polish('#65f9fb',null)
      c.beginPath();c.moveTo(21,0);c.lineTo(7,-3);c.lineTo(7,2);polish('#ffb248',null)
      glint(-3,1,4)
    }
    c.restore()
  }
})()


// Retain launch's shared damage, penetration and speed modifiers. Paths are evaluated
// from immutable cast coordinates, so the same strike is visible in the codex.
function castFlight(i,v,power,rad,near,launch,damage) {
  const ev=v===9,n=1+floor(v/4)+(ev?1:0)
  const a=aim(P,near), pet=P.orbs.find(o=>o.i===i)||P
  function offset(o,q,d){return {x:o.x+cos(q)*d,y:o.y+sin(q)*d}}
  function fire(o,q,speed,mult=1,side=1,duration=0){
    launch(q,mult,o,speed)
    const b=B[B.length-1]
    b.ox=b.x;b.oy=b.y;b.heading=q;b.side=side
    if(duration)b.time=b.life=duration
    return b
  }
  if(i<5&&!previewing)FX.emit('shot',P.x,P.y,tones[i],a)
  switch(i){
    case 0: // compressed sand fan
      for(let j=0;j<n;j++)fire(P,a+(j-(n-1)*.5)*.165,520-j*15,1)
      break
    case 1:{ // one heavy pearl accelerates into a piercing shot
      const b=fire(P,a,536,1.6)
      b.pierce=3+n;b.r*=1.26
      break}
    case 2: // rays from opposite sides of the sun
      for(let side of [1,-1])for(let j=0;j<min(n,2);j++){
        let q=a+(side<0?PI:0)+j*.24
        fire(offset(P,q,14),q,520,1,side)
      }
      break
    case 3: // coral rosette
      for(let j=0;j<n+4;j++)fire(P,a+j*TAU/(n+4),398,1,j%2?-1:1)
      break
    case 4: // glass separates before locking on
      for(let j=0;j<n;j++)fire(P,a+(j-(n-1)*.5)*.95,470,1,j%2?-1:1)
      break
    case 35: // long straight cast, faithful retrace on the return
      fire(P,a,535,1,1,1.34)
      if(ev)fire(P,a-.25,485,.82,-1,1.34)
      break
    case 36: // broad bowed paths
      fire(P,a,400,1,1,1.18)
      if(ev)fire(P,a,400,.82,-1,1.18)
      break
    case 37: // three wind rings spiral outward in phase
      for(let j=0;j<3;j++)fire(P,a+TAU*j/3-.78,396,ev?1.2:1,1,1.22)
      break
    case 38: // catch just beyond the target and rake inwards
      for(let side of ev?[1,-1]:[1]){
        let reach=min(360,distance(P,near)+97)
        let tip=offset(offset(P,a,reach),a+PI/2,side*(ev?24:8))
        let b=fire(tip,aim(tip,P),485,1.35,side,1.2)
        b.r*=1.42
      }
      break
    case 39: // crossed twin crescents
      for(let side of [1,-1]){
        let o=offset(P,a+PI/2,side*56)
        fire(o,a,440,ev?1.26:1,side,1.12)
      }
      break
    case 45: // dive from the white gull
      for(let j=0;j<(ev?3:1);j++){
        let b=fire(pet,aim(pet,near)+(j===1?.23:j===2?-.23:0),550,1,j===1?-1:1)
        b.range=distance(pet,near)
      }
      break
    case 46:{ // one high velocity dark quill aimed at the distant flank
      let far=near
      for(let e of E)if(e.hp>0&&distance(P,e)<460&&distance(P,e)>distance(P,far))far=e
      let b=fire(pet,aim(pet,far),765,ev?2.5:2)
      b.pierce=ev?7:4;b.r*=1.3
      break}
    case 47: // three-point converging salvo
      for(let j=0;j<3;j++){
        let o=offset(P,aim(P,pet)+TAU*j/3,92)
        fire(o,aim(o,near),460,ev?1.17:.88)
      }
      break
    case 48: // cold waves converge at the target
      for(let side of ev?[1,-1]:[1]){
        let b=fire(pet,aim(pet,near),360,1.18,side,1.12)
        b.range=distance(pet,near);b.pierce=ev?4:2
      }
      break
    case 49: // kingfisher stoop, staggered stream from high above
      for(let j=0;j<(ev?4:2);j++){
        let o={x:near.x+(pet.x>near.x?1:-1)*(60+j*17),y:near.y-142-j*37}
        fire(o,aim(o,near),646-j*27,.96,1,.68)
      }
      break
  }
}
function advanceFlight(b,dt,near) {
  const age=b.life-b.time,u=age/b.life,a=b.heading,side=b.side
  let dist=age*b.speed,lateral=0
  const x=b.x,y=b.y
  if(b.i===4){
    if(near&&age>.063)b.a+=sin(aim(b,near)-b.a)*min(1,dt*11)
    b.x+=cos(b.a)*dt*b.speed;b.y+=sin(b.a)*dt*b.speed
    return
  }
  if(b.i===1)dist*=.42+1.04*u
  else if(b.i===2)lateral=side*13*sin(u*TAU)
  else if(b.i===3)lateral=side*22*sin(u*TAU*1.32)
  else if(b.i>=35&&b.i<=39){
    if(b.i===38||u>=.5){
      if(!b.back){b.back=true;b.seen=[]}
      const q=aim(b,P),d=distance(b,P),step=min(d,dt*(b.speed+170))
      b.x+=cos(q)*step;b.y+=sin(q)*step;b.a=q
      if(d-step<14)b.time=0
      return
    }
    if(b.i===36)lateral=side*(58*sin(TAU*u)-27*sin(TAU*u*2))
    if(b.i===37){
      const q=a+u*3.35
      b.x=b.ox+cos(q)*dist;b.y=b.oy+sin(q)*dist
      b.a=atan2(b.y-y,b.x-x)
      return
    }
    if(b.i===39)lateral=-side*112*sin(PI*u)**2
  }else if(b.i===45||b.i===48){
    const dive=b.i===45,phase=dist/max(78,b.range)
    lateral=side*(dive?min(53,b.range*.27):22)*sin(min(1,phase)*PI*(dive?1:2))
  }
  b.x=b.ox+cos(a)*dist-sin(a)*lateral
  b.y=b.oy+sin(a)*dist+cos(a)*lateral
  b.a=atan2(b.y-y,b.x-x)
}

