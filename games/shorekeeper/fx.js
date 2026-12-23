/* Tepo | A small, bounded world-space effects layer. No external samples. */
(() => {
  'use strict';
  const tau = Math.PI * 2, rand = Math.random;
  const foam = '#fffef2', ink = '#14334c', gold = '#ffda52', aqua = '#53e8fa';
  const sparks = [], rings = [], numbers = [];
  let quiet = false, reduced = false, ac, bus, noise;
  const cooldown = new Map();
  let lastStack = 0, chain = 0, voices = 0;

  function unlock() {
    try {
      if (!ac) {
        ac = new (window.AudioContext || window.webkitAudioContext)();
        bus = ac.createGain();
        bus.gain.value = quiet ? 0 : .46;
        const lim = ac.createDynamicsCompressor();
        lim.threshold.value = -13;
        lim.ratio.value = 6;
        bus.connect(lim).connect(ac.destination);
        noise = ac.createBuffer(1, Math.ceil(ac.sampleRate * .22), ac.sampleRate);
        const samples = noise.getChannelData(0);
        for (let i=0; i<samples.length; ++i) samples[i] = rand()*2-1;
      }
      if (ac.state === 'suspended') ac.resume().catch(()=>{});
    } catch { ac = null; }
  }

  function mute(on) {
    quiet = !!on;
    if (ac) bus.gain.setTargetAtTime(quiet ? 0 : .46, ac.currentTime, .01);
  }

  // Each voice pitches down for impact or up for a water-drop sound.
  function note(type, from, to, length, volume, delay=0) {
    if (voices >= 28) return;
    const t = ac.currentTime + delay, gain = ac.createGain();
    let source, pitch;
    if (type === 'wash') {
      source = ac.createBufferSource();
      source.buffer = noise;
      const filter = ac.createBiquadFilter();
      filter.type = 'bandpass';
      filter.Q.value = .8;
      pitch = filter.frequency;
      source.connect(filter).connect(gain);
    } else {
      source = ac.createOscillator();
      source.type = type;
      pitch = source.frequency;
      source.connect(gain);
    }
    pitch.setValueAtTime(from,t);
    pitch.exponentialRampToValueAtTime(to,t+length*.85);
    gain.gain.setValueAtTime(0,t);
    gain.gain.linearRampToValueAtTime(volume,t+.004);
    gain.gain.exponentialRampToValueAtTime(.0001,t+length);
    gain.connect(bus);
    voices++;
    source.onended = () => { voices--; gain.disconnect(); };
    source.start(t);
    source.stop(t+length+.01);
  }

  const intervals = {hit:.047,crit:.08,kill:.092,pick:.068,shot:.075,boom:.135};
  function cue(type) {
    if (!ac || quiet || ac.state !== 'running') return;
    const t = ac.currentTime;
    if (t < (cooldown.get(type) || 0)) return;
    cooldown.set(type,t+(intervals[type] || .18));
    switch (type) {
      case 'volt': note('sawtooth',1140,60,.15,.09);note('wash',6300,180,.25,.32);break;
      case 'cut': note('wash',370,6100,.1,.27);note('sine',1750,710,.19,.08);break;
      case 'hit':
        note('triangle',290+rand()*90,75,.09,.21);
        note('wash',3200,550,.058,.18);
        break;
      case 'crit':
        note('sine',285,52,.18,.42);
        note('wash',4800,480,.105,.32);
        note('triangle',1320,980,.09,.115,.013);
        break;
      case 'kill': note('sine',490,174,.115,.13); break;
      case 'shot': note('triangle',710,290,.076,.079); break;
      case 'dash': note('wash',650,4200,.21,.35); note('sine',250,635,.12,.1); break;
      case 'boom': note('wash',2200,90,.21,.45); note('sine',165,39,.32,.52); break;
      case 'hurt': note('sawtooth',196,67,.22,.17); note('sine',127,43,.3,.4); break;
      case 'pick': {
        chain = t-lastStack < .45 ? (chain+1)%6 : 0;
        lastStack = t;
        const f = [523,587,659,784,880,1046][chain];
        note('sine',f*.86,f*1.1,.127,.125);
        break;
      }
      case 'level': case 'win': case 'lose': {
        const song = type==='win' ? [392,523,659,784,1046,1318,1568] :
          type==='lose' ? [392,311,262,196] : [523,659,784,1046];
        song.forEach((f,i)=>{
          const at = i*(type==='lose' ? .16 : .078);
          note('triangle',f,f,.4,.22,at);
          note('sine',f/2,f/2,.45,.14,at);
        });
      }
    }
  }

  function add(list,item,limit) {
    if (list.length >= limit) list.shift();
    list.push(item);
  }
  function emit(type,x,y,color,angle=0,value=0) {
    cue(type);
    if (!Number.isFinite(x+y)) return;
    let tint = ['shot','dash','hit','crit','kill'].includes(type)||type==='boom'&&color!=='#ff5544'?'#62cfff':color||aqua, count=0, speed=135, radius=0, life=.28, width=3;
    const crit = type==='crit';
    switch (type) {
      case 'crit': case 'hit':
        if (crit) tint='#cbf4ff';
        count=crit ? 9 : 4;
        speed=crit ? 270 : 176;
        radius=crit ? 33 : 18;
        life=crit ? .18 : .12;
        if (value > 0 && (!reduced || crit)) {
          const label = Math.round(value) + (crit ? '!' : '');
          const offset = (rand()-.5)*18;
          add(numbers,{x:x+offset,y:y-14,dx:offset,t:0,life:crit?.67:.46,crit,label},reduced ? 5 : 18);
        }
        break;
      case 'shot': count=2; speed=106; life=.105; break;
      case 'kill': count=5; radius=0; speed=185; life=.19; break;
      case 'hurt': tint='#ff685c'; count=10; radius=52; width=5; life=.22; break;
      case 'dash': count=12; speed=315; life=.24; break;
      case 'pick': count=2; speed=84; life=.18; break;
      case 'boom': count=18; radius=Math.max(8,value||85); speed=radius*3; width=7; life=.36; break;
      case 'win': case 'level': tint=gold; count=22; speed=215; radius=78; width=5; life=.56; break;
      case 'lose': count=9; speed=78; life=.49; break;
      default: return;
    }
    if (radius && (!reduced || !['kill','hit'].includes(type))) {
      add(rings,{x,y,t:0,type,tint,angle,radius,width,life},reduced ? 5 : 20);
    }
    if (reduced) count=Math.floor(count*.22);
    for (let i=0;i<count;i++) {
      let a = angle + tau*(i+rand()*.55)/count;
      if (type==='dash') a=angle+Math.PI+(rand()-.5)*.88;
      else if (type==='shot') a=angle+(rand()-.5)*1.25;
      else if (type==='pick') a=-Math.PI*.5+(rand()-.5)*1.8;
      const v = speed*(.47+.83*rand()), dx=Math.cos(a), dy=Math.sin(a);
      const bubble = type==='lose' && i%2===0;
      const star = type==='win'||type==='level'||type==='pick'||(crit && i%3===0);
      const spread = type==='dash' ? (rand()-.5)*32 : 0;
      add(sparks,{x:x+dx*6-dy*spread,y:y+dy*6+dx*spread,t:0,
        life:life*(.82+rand()*.64),vx:dx*v,vy:dy*v,
        tint:i%3===1 ? foam : tint,bubble,star,size:2+rand()*3,
        stretch:type==='dash'? .071 : .036},reduced ? 38 : 180);
    }
  }

  function update(dt) {
    for (const list of [rings,sparks,numbers]) {
      let n=0;
      for (const p of list) if ((p.t+=dt)<p.life) list[n++]=p;
      list.length=n;
    }
  }
  function draw(c) {
    c.save();
    c.lineCap='butt';
    c.lineJoin='round';
    for (const r of rings) {
      const u=r.t/r.life, radius=r.radius*(1-.8*(1-u)**3);
      c.globalAlpha=(1-u)*(reduced ? .48 : .92);
      c.strokeStyle=r.tint;
      c.lineWidth=1+r.width*(1-u);
      c.beginPath();
      if(r.type!=='hit'&&r.type!=='crit')c.arc(r.x,r.y,radius,0,tau);
      c.stroke();
      if (!reduced && (r.type==='crit'||r.type==='hit')) {
        c.fillStyle=foam;
        c.beginPath();
        for (let i=0;i<8;i++) {
          const a=r.angle+tau*i/8, k=radius*(i%2 ? .16 : 1.18);
          c.lineTo(r.x+Math.cos(a)*k,r.y+Math.sin(a)*k);
        }
        c.closePath();
        c.fill();
      } else if (r.type==='boom'||r.type==='level'||r.type==='win') {
        c.lineWidth=2;
        c.strokeStyle=foam;
        for (let i=0;i<5;i++) {
          const a=tau*i/5+u*.62;
          c.beginPath();
          c.arc(r.x,r.y,radius*.87,a,a+.82);
          c.stroke();
        }
      }
    }
    for (const p of sparks) {
      const u=p.t/p.life, f=1-u, t=p.t*(1-u*.47);
      const x=p.x+p.vx*t, y=p.y+p.vy*t+(p.bubble ? -52 : 44)*p.t*p.t;
      const k=p.size*f;
      c.globalAlpha=Math.min(1,f*2);
      c.strokeStyle=p.tint;
      c.beginPath();
      if (p.bubble) {
        c.lineWidth=1.6;
        c.arc(x,y,k*1.4,0,tau);
      } else if (p.star) {
        c.lineWidth=k*.72;
        c.moveTo(x-k,y); c.lineTo(x+k,y);
        c.moveTo(x,y-k*1.6); c.lineTo(x,y+k*1.6);
      } else {
        c.lineWidth=k;
        c.moveTo(x,y);
        c.lineTo(x+p.vx*p.stretch*f,y+p.vy*p.stretch*f);c.lineTo(x+p.vy*.012,y-p.vx*.012);c.fillStyle=p.tint;c.fill();c.lineWidth=.6;
      }
      c.stroke();
    }
    c.textAlign='center';
    c.textBaseline='middle';
    for (const n of numbers) {
      const u=n.t/n.life, x=n.x+n.dx*u, y=n.y-48*u+19*u*u;
      c.globalAlpha=Math.min(1,(1-u)*3);
      const size=(n.crit ? 24 : 16)+(reduced ? 0 : Math.round(7*Math.max(0,1-u*5)));
      c.font='900 '+size+'px system-ui,sans-serif';
      c.lineWidth=n.crit?5:3.5;
      c.strokeStyle=ink;
      c.fillStyle=n.crit ? gold : foam;
      c.strokeText(n.label,x,y);
      c.fillText(n.label,x,y);
    }
    c.restore();
  }
  function clear() {
    sparks.length=rings.length=numbers.length=0;
    cooldown.clear();
    lastStack=chain=0;
  }
  window.FX={unlock,mute,cue,reduce(on){reduced=!!on;},clear,update,draw,emit};
})();


