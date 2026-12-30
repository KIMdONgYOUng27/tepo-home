(() => {
  'use strict';
  const state=window.TEPO_WORLD_STATE;
  const dialog=document.createElement('dialog');
  dialog.className='world-adventure';dialog.setAttribute('aria-labelledby','adventure-title');
  document.body.append(dialog);
  let opener=null,timers=[],frame=null,gameTimer=null,busy=false;
  const later=(fn,ms)=>{const id=setTimeout(fn,ms);timers.push(id);return id;};
  let cabinetCleanup;
  function cleanup(){cabinetCleanup?.();cabinetCleanup=null;timers.forEach(clearTimeout);timers=[];clearTimeout(gameTimer);if(frame){window.TEPO_AUDIO?.stopGame(frame);try{frame.contentWindow?.TepoSiteAudio?.shutdown();frame.contentDocument?.querySelectorAll('audio,video').forEach(a=>{a.muted=true;a.pause();});}catch{}frame.src='about:blank';frame.remove();frame=null;}busy=false;}
  function scene(html,kind='paper'){cleanup();dialog.className='world-adventure '+kind;dialog.innerHTML='<button class="adventure-close" aria-label="지도로 돌아가기">← 지도</button>'+html;dialog.querySelector('.adventure-close').onclick=leaveArcade;}
  function leaveArcade(){window.TEPO_NAVIGATION.returnToMap('arcade',{close:()=>dialog.close(),surface:dialog.querySelector('.entrance-stage')||dialog.querySelector('.arcade-room')});}
  function button(label,fn,host=dialog.querySelector('.adventure-actions')){const b=document.createElement('button');b.textContent=label;if(label==='예, 게임 시작')b.dataset.sound='none';b.onclick=fn;host.append(b);return b;}
  function paper(title,text){scene('<article class="adventure-paper"><p class="chapter-label">테포의 부산 · 작은 모험</p><h2 id="adventure-title">'+title+'</h2><p class="adventure-copy"></p><div class="adventure-actions"></div></article>');dialog.querySelector('.adventure-copy').textContent=text;}
  function home(){location.href='house.html';}
  function arcade(){
    if(state.read().arcadeUnlocked){arcadeRoom();return;}
    const owned=state.read().weapons?.includes('mace');
    scene(`<section class="entrance-scene"><div class="entrance-stage">
      <img class="entrance-background" src="assets/arcade-entrance-paper-v27.png" alt="종이 질감의 수채화로 그린 청록색 창틀과 크림색 벽의 바닷가 오락실">
      <div class="entrance-door-wrap">
        <button class="entrance-door" aria-label="오락실 문 열어 보기"><svg viewBox="69 42 745 1691" preserveAspectRatio="none" aria-hidden="true"><image href="assets/arcade-door-paper-alpha-v27.png" width="887" height="1774"/></svg></button>
        <svg class="entrance-chain" viewBox="0 0 360 70" aria-hidden="true"><defs><pattern id="chain-links" width="26" height="19" patternUnits="userSpaceOnUse"><ellipse cx="13" cy="10" rx="15" ry="7" fill="none" stroke="#69848a" stroke-width="7"/><ellipse cx="13" cy="9" rx="15" ry="6" fill="none" stroke="#e0ecea" stroke-width="3"/></pattern></defs><path d="M0 13 Q155 70 360 10" fill="none" stroke="url(#chain-links)" stroke-width="19"/></svg>
        <button class="entrance-lock" aria-label="문에 걸린 자물쇠 살펴보기"><svg viewBox="150 9 906 1287" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><image href="assets/arcade-padlock-alpha-v23.png" width="1206" height="1305"/></svg></button>
      </div>
      <div class="entrance-mace" aria-hidden="true">${window.TEPO_WEAPONS.picture(window.TEPO_WEAPONS.items.find(i=>i.id==='mace'))}</div>
      <div class="entrance-impact" aria-hidden="true">✷</div>
    </div><h2 class="entrance-title" id="adventure-title">테포 오락실</h2>
    <section class="entrance-dialogue" hidden aria-label="입구에서의 생각"><p class="entrance-message" role="status" aria-live="polite"></p><div class="adventure-actions"></div></section></section>`,'entrance-view');
    const area=dialog.querySelector('.entrance-scene'),door=dialog.querySelector('.entrance-door'),lock=dialog.querySelector('.entrance-lock'),caption=dialog.querySelector('.entrance-dialogue'),line=dialog.querySelector('.entrance-message'),actions=dialog.querySelector('.adventure-actions');
    let attempted=false,inspected=false;
    area.classList.add('art-loading');
    Promise.all(['assets/arcade-entrance-paper-v27.png','assets/arcade-door-paper-alpha-v27.png','assets/arcade-padlock-alpha-v23.png'].map(src=>{const image=new Image();image.src=src;return image.decode();})).then(()=>{if(area.isConnected)area.classList.remove('art-loading');}).catch(()=>{if(area.isConnected){area.classList.remove('art-loading');caption.hidden=false;line.textContent='입구 그림을 불러오지 못했어. 잠시 후 다시 열어 줘.';}});
    door.onclick=()=>{
      if(busy)return;window.TEPO_AUDIO?.play('door_locked');
      area.classList.remove('trying-door');void area.offsetWidth;area.classList.add('trying-door');
      attempted=true;lock.disabled=false;lock.classList.add('is-discovered');caption.hidden=false;
      if(!inspected)line.textContent='덜컥, 덜컥… 문이 열리지 않는다.';
      later(()=>area.classList.remove('trying-door'),650);
    };
    lock.onclick=()=>{
      if(busy)return;
      if(!attempted){door.onclick();return;}
      window.TEPO_AUDIO?.play('lock_tap');inspected=true;lock.classList.remove('is-discovered');caption.hidden=false;actions.replaceChildren();
      if(owned){
        busy=true;door.disabled=true;lock.disabled=true;
        window.TEPO_AUDIO?.play('mace_swing',{delay:.40});area.classList.add('breaking-lock');line.textContent='메이스를 단단히 쥐고 들어 올렸다…';
        later(()=>{window.TEPO_AUDIO?.play('lock_break');state.update({arcadeUnlocked:true});line.textContent='쾅! 자물쇠가 부서졌다.';},850);
        later(()=>{window.TEPO_AUDIO?.play('door_open');area.classList.add('opening-door');line.textContent='문 너머로 네온 불빛이 번진다.';},1400);
        later(arcadeRoom,2450);
        return;
      }
      line.textContent='자물쇠로 잠겨 있어서 들어갈 수가 없다…';
      button('대화 종료',()=>{caption.hidden=true;lock.focus();});
    };
  }
  function arcadeRoom(){
    scene('<section class="arcade-room"><img class="arcade-interior" src="assets/arcade-interior-paper-v27.png" alt="먹선과 수채화로 그린 밝은 오락실. 청록색 창틀과 테라코타 바닥, 중앙의 특별한 오락기 한 대"><header class="arcade-heading"><h2 id="adventure-title">테포 오락실</h2></header><button class="sacred-machine" aria-label="빛나는 오락기 살펴보기"><span>불빛에 다가가기</span></button></section>','room-scene-view');
    dialog.querySelector('.sacred-machine').onclick=picker;
  }
  const games=[
    ['shorekeeper','테포 서바이벌','파도를 지켜라','액션 생존','from=arcade&v=53&audio=38'],
    ['gukje','국제전당포','1998년 부산 국제시장','협상 경영','v=12'],
    ['two-seats','두 자리','테포의 마지막 식당','아포칼립스','from=arcade']
  ];
  let selected=0;
  function picker(){
    scene(`<section class="cab">
      <div class="cab-sign" id="adventure-title">테포 오락실</div>
      <div class="cab-glass">
        <div class="cab-tv"><img alt=""><span></span></div>
        <div class="cab-list"><strong>게임 선택</strong>${games.map((g,i)=>`<button data-sound="none"><small>0${i+1}　${g[3]}</small>${g[1]}</button>`).join('')}</div>
      </div>
      <div class="cab-deck">
        <button class="cab-stick" aria-label="레버를 위아래로 밀어 게임 선택" data-sound="none"><i></i></button>
        <span class="cab-print">TEPO<br>★ ARCADE ★</span>
        <div class="cab-keys">
          <button class="cab-info" data-sound="none">소개</button>
          <button class="cab-zoom" data-sound="none">확대</button>
          <button class="cab-rand" data-sound="none">랜덤</button>
          <button class="cab-back" data-sound="none">뒤로</button>
          <button class="cab-help" data-sound="none">조작</button>
          <button class="cab-go" data-sound="none">시작</button>
        </div>
      </div>
      <div class="cab-tip">레버를 위아래로 밀어 선택　 ·　 Enter 시작　 ·　 Esc 뒤로</div>
    </section>`,'cabinet-scene');
    const q=s=>dialog.querySelector(s),rows=[...dialog.querySelectorAll('.cab-list button')],stick=q('.cab-stick'),cab=q('.cab');
    const descriptions=[
      '광안리 해변에 몰려오는 적을 피해 달리세요. 진주를 모아 무기를 진화시키고 대장에게 도전하세요.',
      '1998년, 부산 국제시장. 물건의 가치를 읽고 손님과 흥정해 골목 전당포를 키워 보세요.',
      '2091년, 물에 잠긴 부산항. 소라와 떠날 두 자리를 얻기 위해 마지막 식당에서 열닷새를 버티세요.'
    ];
    const note=document.createElement('div');
    note.className='cab-note';note.setAttribute('aria-live','polite');
    q('.cab-tv').append(note);
    function display(mode=''){
      cab.dataset.view=mode;
      note.textContent=mode==='info'?descriptions[selected]:mode==='help'?'레버를 위아래로 밀거나 방향키로 선택하세요. 시작 또는 Enter로 실행하고, 뒤로 또는 Esc로 돌아갑니다. 랜덤은 다른 게임을 골라 줍니다.':'';
      q('.cab-zoom').textContent=mode==='zoom'?'축소':'확대';
    }
    function show(step){
      if(busy)return;
      display();
      selected=(selected+step+games.length)%games.length;
      const [id,title,sub]=games[selected];
      rows.forEach((r,i)=>r.setAttribute('aria-pressed',i===selected));
      q('.cab-tv img').src='assets/cab-'+id+'.webp';
      q('.cab-tv img').alt=title+' 미리보기';
      q('.cab-tv span').textContent=sub;
      if(step)window.TEPO_AUDIO?.play('ui_click');
    }
    function back(){
      window.TEPO_AUDIO?.play('ui_back');
      if(cab.dataset.view)return display();
      arcadeRoom();q('.sacred-machine').focus();
    }
    function go(){if(busy)return;busy=true;window.TEPO_AUDIO?.play('game_enter');q('.cab-go').classList.add('pressed');later(startGame,145);}
    rows.forEach((r,i)=>r.onclick=()=>show(i-selected));
    q('.cab-back').onclick=back;q('.cab-go').onclick=go;
    for(const mode of ['info','help','zoom'])q('.cab-'+mode).onclick=()=>{
      window.TEPO_AUDIO?.play('ui_click');
      display(cab.dataset.view===mode?'':mode);
    };
    q('.cab-rand').onclick=()=>show(Math.random()<.5?-1:1);
    let pointer=null,origin=0,direction=0,repeat;
    function release(){
      clearTimeout(repeat);pointer=null;direction=0;
      stick.classList.remove('held');
      stick.style.setProperty('--push',0);
    }
    function push(value){
      stick.classList.add('held');
      stick.style.setProperty('--push',Math.max(-1,Math.min(1,value)));
      if(Math.abs(value)<.28){direction=0;clearTimeout(repeat);return;}
      if(Math.abs(value)<.62||direction===Math.sign(value))return;
      direction=Math.sign(value);
      show(direction);
      clearTimeout(repeat);
      repeat=setTimeout(function tick(){
        if(!stick.isConnected||!direction||busy)return;
        show(direction);repeat=setTimeout(tick,390);
      },620);
    }
    stick.onpointerdown=e=>{
      if(pointer!==null||e.button!==0)return;
      release();origin=e.clientY;pointer=e.pointerId;stick.setPointerCapture(pointer);
    };
    stick.onpointermove=e=>{
      if(pointer===e.pointerId)push((e.clientY-origin)/Math.max(16,stick.offsetHeight*.21));
    };
    stick.onlostpointercapture=stick.onpointercancel=stick.onpointerup=e=>{if(pointer===e.pointerId)release();};
    const keyDir=e=>({ArrowUp:-1,ArrowDown:1,w:-1,s:1}[e.key]);
    cab.onkeydown=e=>{
      const dir=keyDir(e);
      if(dir){e.preventDefault();if(!e.repeat&&pointer===null){q('.cab-go').focus();push(dir);}}
      else if(e.key==='Enter'&&!e.target.closest('.cab-keys')){e.preventDefault();go();}
    };
    cab.onkeyup=e=>{if(keyDir(e)===direction&&pointer===null)release();};
    cab.onfocusout=()=>{if(pointer===null)release();};
    window.addEventListener('blur',release);
    cabinetCleanup=()=>{release();window.removeEventListener('blur',release);};
    show(0);q('.cab-go').focus();
  }
  async function returnToPicker(){
    if(document.fullscreenElement)try{await document.exitFullscreen();}catch{}
    if(dialog.open&&frame)picker();
  }
  function startGame(){
    const [id,title,,,query]=games[selected];
    scene(`<section class="game-player"><div class="game-stage"><div class="game-loading" role="status"><span class="game-loader"></span><p>오락기에 불을 켜는 중…</p><progress max="100"></progress><button class="game-retry" hidden>다시 시도</button></div></div>
      <div class="cab-tools"><button aria-label="오락기 메뉴" aria-expanded="false">☰</button>
      <div hidden><strong id="adventure-title">${title}</strong><button class="game-fullscreen">전체화면</button><button class="game-exit">오락실로</button><button data-tool=".world-bag-toggle">가방</button><button data-tool=".radio-toggle">무전</button><button data-tool=".world-audio-toggle">소리 설정</button></div></div></section>`,'game-scene');
    dialog.querySelector('.adventure-close').hidden=true;
    const q=s=>dialog.querySelector(s),stage=q('.game-stage'),loading=q('.game-loading'),toggle=q('.cab-tools button'),panel=q('.cab-tools div'),full=q('.game-fullscreen');
    function menu(open){
      panel.hidden=!open;toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'×':'☰';
      if(open){
        if(id==='shorekeeper')frame.contentDocument?.querySelector('#pause:not([hidden])')?.click();
        panel.querySelectorAll('[data-tool]').forEach(b=>b.hidden=!q(b.dataset.tool));
        full.textContent=document.fullscreenElement?'전체화면 종료':'전체화면';
      }else frame?.focus();
    }
    toggle.onclick=()=>menu(panel.hidden);
    panel.querySelectorAll('[data-tool]').forEach(b=>b.onclick=()=>{menu(false);q(b.dataset.tool)?.click();});
    q('.game-exit').onclick=returnToPicker;
    full.onclick=async()=>{try{
      if(document.fullscreenElement)await document.exitFullscreen();
      else await q('.game-player').requestFullscreen();
      menu(false);
    }catch{full.textContent='전체화면 미지원';}};
    const current=frame=document.createElement('iframe');
    function fail(){
      if(current!==frame)return;
      clearTimeout(gameTimer);loading.hidden=false;loading.querySelector('p').textContent='게임을 불러오지 못했어요.';
      loading.querySelector('.game-loader').hidden=true;loading.querySelector('progress').hidden=true;q('.game-retry').hidden=false;
    }
    current.title=title;current.allow='autoplay; fullscreen; gamepad';
    current.onload=()=>{
      if(frame!==current)return;
      if(id==='shorekeeper')current.contentWindow.postMessage({type:'tepo-game-status-request'},location.origin);
      else if(current.contentDocument?.body?.children.length){clearTimeout(gameTimer);loading.hidden=true;current.focus();}
      else fail();
    };
    current.onerror=fail;current.src='games/'+id+'/index.html?'+query;
    gameTimer=setTimeout(fail,90000);q('.game-retry').onclick=startGame;
    stage.prepend(current);
  }

  addEventListener('message',event=>{
    if(!frame||event.origin!==location.origin||event.source!==frame.contentWindow)return;
    const data=event.data;if(!data||data.type!=='tepo-game')return;
    const loading=dialog.querySelector('.game-loading');if(!loading)return;
    if(data.status==='ready'){clearTimeout(gameTimer);loading.hidden=true;frame.focus();}
    if(data.status==='progress'){loading.querySelector('p').textContent='파도를 불러오는 중… '+(data.percent||0)+'%';loading.querySelector('progress').value=data.percent||0;}
    if(data.status==='error'){clearTimeout(gameTimer);loading.querySelector('p').textContent='게임을 불러오지 못했어. 다시 시도해 줘.';loading.querySelector('.game-loader').hidden=true;loading.querySelector('progress').hidden=true;loading.querySelector('.game-retry').hidden=false;}
    if(data.status==='exit')returnToPicker();
  });
  dialog.addEventListener('cancel',event=>{
    event.preventDefault();
    if(frame)dialog.querySelector('.cab-tools button').click();
    else if(dialog.querySelector('.cab'))dialog.querySelector('.cab-back').click();
    else leaveArcade();
  });dialog.addEventListener('close',()=>{cleanup();dialog.replaceChildren();opener?.focus({preventScroll:true});});
  window.TEPO_WORLD={open(place,from){opener=from;arcade();if(!dialog.open)dialog.showModal();dialog.querySelector('button:not([hidden])')?.focus();}};
})();
