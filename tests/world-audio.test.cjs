const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.join(__dirname,'..'),box={window:{}};vm.createContext(box);vm.runInContext(fs.readFileSync(path.join(root,'world-audio-policy.js'),'utf8'),box);const api=box.window.TEPO_AUDIO_POLICY;
const active={armed:true,hidden:false,house:false,game:false,video:false,dialogue:false};
test('game and YouTube never share the site BGM',()=>{assert.equal(api.mix(api.defaults,{...active,game:true}).bgm,0);assert.equal(api.mix(api.defaults,{...active,video:true}).bgm,0);assert.ok(api.mix(api.defaults,active).bgm>0);});
test('house and dialogue gently duck the shared theme',()=>{const map=api.mix(api.defaults,active).bgm,house=api.mix(api.defaults,{...active,house:true}).bgm,talk=api.mix(api.defaults,{...active,house:true,dialogue:true}).bgm;assert.ok(map>house&&house>talk&&talk>0);});
test('mute and hidden tabs silence all outputs, and music waits for activation',()=>{for(const state of [{...active,hidden:true},active]){const m=api.mix({...api.defaults,muted:true},state);assert.deepEqual(JSON.parse(JSON.stringify(m)),{bgm:0,sfx:0,game:0});}assert.equal(api.mix(api.defaults,{...active,armed:false}).bgm,0);assert.equal(api.mix(api.defaults,{...active,hidden:true}).game,0);});
test('saved volume values are bounded',()=>{assert.equal(api.settings({bgm:99,sfx:-1,game:'bad'}).bgm,1);assert.equal(api.settings({sfx:-1}).sfx,0);assert.equal(api.settings({game:'bad'}).game,api.defaults.game);});
test('all four weapon pickups have distinct material sounds before bag collection',()=>{const materials=new Set();for(const id of ['baton','bat','unknown','mace']){const cues=api.collectSequence(id);materials.add(cues[0].name);assert.equal(cues[0].delay,0);assert.equal(cues[1].name,'bag_collect');assert.ok(cues[1].delay>0);}assert.equal(materials.size,4);});
test('every authored sound file exists and is short PCM with silent endpoints and headroom',()=>{const bank=JSON.parse(fs.readFileSync(path.join(root,'assets/audio/sound-bank-v41.json'),'utf8'));assert.equal(Object.keys(bank.sounds).length,45);for(const [name,item] of Object.entries(bank.sounds)){const b=fs.readFileSync(path.join(root,item.src));assert.equal(b.toString('ascii',0,4),'RIFF',name);assert.equal(b.readUInt16LE(22),1);assert.equal(b.readUInt16LE(34),16);assert.equal(b.readInt16LE(44),0,name);assert.equal(b.readInt16LE(b.length-2),0,name);let peak=0;for(let i=44;i<b.length;i+=2)peak=Math.max(peak,Math.abs(b.readInt16LE(i)));assert.ok(peak>100&&peak<29000,name);assert.ok(item.seconds<=3&&item.gain<=.5,name);}});
test('books, wood, metal, stone and lock cues use distinct material recordings',()=>{const bank=JSON.parse(fs.readFileSync(path.join(root,'assets/audio/sound-bank-v41.json'),'utf8'));const names=['paper_open','page_turn','paper_close','weapon_bat','weapon_baton','weapon_unknown','weapon_mace','stone_tap','lock_tap'];const hashes=new Set();for(const name of names){assert.equal(bank.sounds[name].kind,'foley',name);assert.ok(bank.sounds[name].sources.length>0);hashes.add(require('node:crypto').createHash('sha256').update(fs.readFileSync(path.join(root,bank.sounds[name].src))).digest('hex'));}assert.equal(hashes.size,names.length);assert.equal(bank.sounds.page_turn.sources[0].file,'bookFlip2.ogg');assert.match(bank.sounds.weapon_bat.sources[0].file,/baseball-bat/);assert.equal(bank.sounds.area_enter.kind,'original-synth');assert.equal(bank.sounds.area_exit.kind,'original-synth');assert.equal(bank.sounds.footsteps,undefined);});
test('custom objects receive exactly one cue and explicit actions never get a generic overlay',()=>{
  const handlers={},played=[],browser={TEPO_AUDIO:{play:name=>played.push(name)}},d={addEventListener:(type,fn)=>handlers[type]=fn};
  const sandbox={window:browser,document:d};vm.createContext(sandbox);vm.runInContext(fs.readFileSync(path.join(root,'world-audio-events.js'),'utf8'),sandbox);
  const click=(selectors=[],dataset={})=>{played.length=0;const b={dataset,matches:s=>s.split(',').some(p=>selectors.includes(p.trim())),closest:()=>null};handlers.click({target:{closest:()=>b}});return [...played];};
  assert.deepEqual(click([],{object:'computer'}),['computer_boot']);assert.deepEqual(click([],{object:'mace'}),['weapon_mace']);assert.deepEqual(click(['[data-world-bag]']),['bag_open']);assert.deepEqual(click(['.destination']),['map_select']);
  for(const action of ['#tepo','.place-go','.entrance-lock','.take-weapon','.radio-send','.radio-suggestions button','.radio-faq button','[data-tepo-radio]'])assert.deepEqual(click([action]),[],action);
  for (const [selector, cue] of Object.entries({
    '.wallet-item':'card_slide', '.cash-compartment':'wallet_open', '.cash-bill':'cash_rustle',
    '.previous-page':'page_turn', '[data-folder]':'folder_open', '.window-close':'folder_close',
    '.video-files button':'ui_click'
  })) assert.deepEqual(click([selector]),[cue],selector);
  for (const [id, classes, cue] of [
    ['object-dialog',['view-wallet'],'wallet_close'],
    ['object-dialog',['view-diary'],'paper_close'],
    ['world-bag-dialog',[],'bag_close']
  ]) {
    played.length=0;
    handlers.close({target:{id,classList:{contains:cls=>classes.includes(cls)}}});
    assert.deepEqual(played,[cue],cue);
  }
  assert.deepEqual(click([]),[],'unknown buttons do not get a catch-all sound');
});
test('game bridge authenticates its parent and leaves standalone exports alone',()=>{const s=fs.readFileSync(path.join(root,'games/shorekeeper/site-audio-bridge.js'),'utf8');assert.match(s,/window.parent===window/);assert.match(s,/event.origin!==location.origin/);assert.match(s,/event.source!==window.parent/);assert.match(s,/Number.isFinite/);assert.match(s,/nativeConnect.call\(node,context.destination\)/);});
test('game output trim reroutes only final speaker nodes and responds to trusted volume messages',()=>{
  class FakeNode{constructor(ctx){this.context=ctx;this.targets=[];}connect(target){this.targets.push(target);return target;}}
  const parent={postMessage(){}},listeners={},browser={parent,AudioNode:FakeNode,TepoMusic:{stop(){browser.stopped=true;},setSiteGain(x){browser.musicGain=x;}}};
  const ctx={currentTime:0,close(){this.closed=true;return Promise.resolve();},createGain(){const n=new FakeNode(ctx);n.gain={value:0,cancelScheduledValues(){},setTargetAtTime(v){this.value=v;}};return n;}};ctx.destination=new FakeNode(ctx);
  const b={document:{querySelectorAll:()=>[]},window:browser,location:{origin:'https://example.com'},addEventListener:(type,fn)=>listeners[type]=fn};vm.createContext(b);vm.runInContext(fs.readFileSync(path.join(root,'games/shorekeeper/site-audio-bridge.js'),'utf8'),b);
  const source=new FakeNode(ctx),filter=new FakeNode(ctx);source.connect(filter);assert.equal(source.targets[0],filter);
  assert.equal(source.connect(ctx.destination),ctx.destination);const master=source.targets[1];assert.notEqual(master,ctx.destination);assert.equal(master.targets[0],ctx.destination);
  listeners.message({origin:'https://evil.example',source:parent,data:{type:'tepo-site-audio',gain:0}});assert.equal(master.gain.value,0);
  listeners.message({origin:'https://example.com',source:parent,data:{type:'tepo-site-audio',gain:0}});assert.equal(master.gain.value,0);assert.equal(browser.musicGain,0);
  listeners.message({origin:'https://example.com',source:parent,data:{type:'tepo-site-audio',gain:.42}});assert.equal(master.gain.value,.42);assert.equal(browser.musicGain,.42);listeners.message({origin:'https://example.com',source:parent,data:{type:'tepo-site-audio-stop'}});assert.equal(browser.stopped,true);assert.equal(ctx.closed,true);assert.equal(master.gain.value,0);listeners.message({origin:'https://example.com',source:parent,data:{type:'tepo-site-audio',gain:1}});assert.equal(master.gain.value,0);
});

test('game volume is zero whenever the actual game is not active',()=>{assert.equal(api.mix(api.defaults,active).game,0);assert.equal(api.mix(api.defaults,{...active,game:true}).game,api.defaults.game);});
test('game music mute pauses immediately without relying on animation frames',()=>{
 const nodes=[],listeners={};const make=()=>{const a={style:{},hidden:false,paused:true,muted:false,volume:0,attrs:{},playCount:0,addEventListener(){},getAttribute(k){return this.attrs[k]||null;},removeAttribute(k){delete this.attrs[k];},pause(){this.paused=true;},play(){this.paused=false;this.playCount++;return Promise.resolve();},load(){}};Object.defineProperty(a,'src',{set(v){this.attrs.src=v;},get(){return this.attrs.src;}});return a;};
 const document={hidden:false,createElement:()=>{const a=make();nodes.push(a);return a;},body:{append(){}},addEventListener:(name,fn)=>listeners[name]=fn};
 const window={TepoSiteAudio:{gain:()=>.85}},b={window,document,performance:{now:()=>0},requestAnimationFrame:()=>1};vm.createContext(b);vm.runInContext(fs.readFileSync(path.join(root,'games/shorekeeper/web-music.js'),'utf8'),b);
 window.TepoMusic.sync('title',.5,true);assert.equal(nodes[0].paused,false);window.TepoMusic.setSiteGain(0);assert.equal(nodes[0].paused,true);assert.equal(nodes[0].muted,true);assert.equal(nodes[0].volume,0);const plays=nodes[0].playCount;listeners.pointerdown();assert.equal(nodes[0].playCount,plays);window.TepoMusic.setSiteGain(.7);assert.equal(nodes[0].paused,false);window.TepoMusic.stop();assert.equal(nodes[0].paused,true);assert.equal(nodes[0].getAttribute('src'),null);
});

test('audible object bodies and restored short select attacks survive mastering',()=>{const bank=JSON.parse(fs.readFileSync(path.join(root,'assets/audio/sound-bank-v41.json'),'utf8'));for(const name of ['ui_click','frame_tap','stone_tap','stone_stir','stone_wake','weapon_bat','weapon_mace','weapon_unknown','lock_tap','drawer_open']){const item=bank.sounds[name],b=fs.readFileSync(path.join(root,item.src));let energy=0;for(let i=44;i<b.length;i+=2)energy+=(b.readInt16LE(i)/32768)**2;const rms=Math.sqrt(energy/((b.length-44)/2));assert.ok(rms*item.gain*.55>.011,name+' is too quiet at normal SFX volume');}});
