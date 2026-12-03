(() => {
  'use strict';
  const baseProducts = [
    ['stand','아크릴 스탠드','소품','파도 받침 위에서 손 흔드는 테포야. 책상 위에서 매일 반겨 줄게!',0,0,0],
    ['tee','반팔 티셔츠','의류','오른쪽 위 가슴에 테포 얼굴을 작게 넣었어. 오늘도 가볍게 같이 나가자!',0,1,0],
    ['hoodie','후드티','의류','작은 테포 자수를 가슴에 콕. 쌀쌀한 날에도 부담 없이 입어 줘.',0,0,1],
    ['mug','머그컵','리빙','테포 한 명과 작은 파도를 컵 앞면에 담았어. 따뜻한 한 잔 같이 마시자.',0,1,1],
    ['keyring','아크릴 키링','소품','하트 보내는 테포와 작은 파도 참이야. 가방에 달고 같이 다니자!',1,0,0],
    ['stickers','스티커 팩','소품','인사하고, 하트 보내고, 졸고, 활짝 웃고, 조개도 안고! 다섯 가지 테포를 골라 붙여 봐.',1,1,0],
    ['tote','에코백','소품','바다 앞에서 반겨 주는 정면 테포야. 바다 구경 갈 때 메고 가자.',1,2,0],
    ['case','폰케이스','소품','손 흔들고 하트 보내는 작은 테포들이 여기저기. 여백 있는 패턴으로 꾸몄어.',1,0,1],
    ['cushion','캐릭터 쿠션','리빙','눈 감고 쉬고 있는 말랑한 테포야. 오늘은 같이 낮잠 잘래?',1,1,1],
    ['mat','데스크패드','리빙','바다 앞 양쪽 끝에서 반겨 주는 테포야. 가운데는 넓게 비워 뒀어.',1,2,1]
  ].map(([id,name,category,line,sheet,col,row])=>({id,name,category,line,sheet,col,row}));
  const flatLines={stand:'점눈과 V자 입의 2D 테포야. 양팔을 들고 책상 위에서 반겨 줄게!',tee:'작은 점눈 테포를 오른쪽 위 가슴에 콕. 검정 선으로 담백하게 새겼어.',hoodie:'하트를 든 작은 2D 테포 자수야. 편하게 입고 같이 나가자.',mug:'양팔을 든 테포 한 명을 컵 앞면에 담았어. 검정 손잡이랑 잘 어울리지?',keyring:'굵은 검정 선의 작은 테포야. 파도 참이랑 함께 가방에 달아 줘.',stickers:'팔 들기, 하트, 컵, 조개, 인사! 점눈 테포의 다섯 가지 손동작이야.',tote:'한 줄 파도와 정면 테포를 담백하게 담았어. 가볍게 메고 나가자.',case:'작은 점눈 테포들을 띄엄띄엄 담았어. 오늘은 어떤 손동작이 눈에 들어와?',cushion:'점눈과 V자 입 그대로 만든 말랑한 테포야. 양팔 벌려 기다릴게!',mat:'양쪽 끝에 작은 2D 테포를 놓았어. 가운데는 넓게 비워 뒀어.'};
  const products=baseProducts.flatMap(p=>[{...p,id:'flat-'+p.id,edition:'flat',line:flatLines[p.id]},{...p,edition:'original'}]);
  const flatSheets=['assets/shop/dot-2d-core-v10.png','assets/shop/dot-2d-extra-v10.png'];
  const sheets=['assets/shop/core-varied-v7.png','assets/shop/extra-varied-v7.png'];
  const repairedSheets=['assets/shop/core-repaired-v8.png','assets/shop/extra-front-v9.png'];
  const repairedProducts=new Set(['hoodie','stickers','tote','case','mat']);
  const dialog=document.createElement('dialog');
  dialog.id='tepo-shop';dialog.setAttribute('aria-labelledby','shop-title');
  document.body.append(dialog);
  const entrance=document.createElement('dialog');
  entrance.id='tepo-shop-entrance';entrance.setAttribute('aria-labelledby','shop-entrance-title');
  entrance.innerHTML='<section class="shop-arrival"><img class="shop-scene" src="assets/shop/shop-clean-v6.png" alt="지도의 잉크선과 수채화 색감으로 그린 아늑한 상점. 왼쪽 매대에서 테포가 손을 흔들고 창밖으로 광안대교가 보입니다."><header class="shop-scene-header"><h2 id="shop-entrance-title">테포의 부산상점</h2><button class="shop-exit" aria-label="상점에서 나가기">×</button></header><button class="shop-tepo-hotspot" aria-label="테포에게 말 걸기"></button><div class="shop-conversation"><div class="shop-portrait"><img src="assets/shop/tepo.png" alt="크게 나타난 테포의 얼굴"></div><section class="shop-dialogue-box" aria-label="테포의 소개"><span class="shop-speaker">테포</span><p class="shop-dialogue-text"></p><div class="shop-dialogue-actions"><span class="shop-dialogue-step"></span><button class="shop-next">다음</button></div></section></div></section>';
  document.body.append(entrance);
  let opener,category='전체',selected=null,step=0,timer=null,typing=false,introduced=false;
  const lines=['어서 와! 바다 보러 왔다가 내 상점도 들른 거야? 반가워!','여긴 내가 고른 물건들을 모아 둔 작은 가게야. 옷도 있고, 컵이랑 작은 소품도 있어.','마음에 드는 게 있는지 천천히 골라 봐. 궁금한 물건은 눌러 보면 돼!'];
  const conversation=entrance.querySelector('.shop-conversation'),copy=entrance.querySelector('.shop-dialogue-text'),next=entrance.querySelector('.shop-next'),hotspot=entrance.querySelector('.shop-tepo-hotspot');
  function stopTyping(){clearInterval(timer);timer=null;typing=false;}
  function speak(){stopTyping();conversation.hidden=false;copy.textContent='';next.textContent=step===lines.length-1?'굿즈 보기':'다음';entrance.querySelector('.shop-dialogue-step').textContent=`${step+1} / ${lines.length}`;const line=Array.from(lines[step]);let count=0;typing=true;timer=setInterval(()=>{copy.textContent=line.slice(0,++count).join('');if(count>=line.length)stopTyping();},matchMedia('(prefers-reduced-motion: reduce)').matches?0:24);}
  function showGoods(){stopTyping();conversation.hidden=true;introduced=true;hotspot.setAttribute('aria-label','테포를 눌러 굿즈 보기');category='전체';selected=null;render();dialog.showModal();dialog.querySelector('.shop-close').focus({preventScroll:true});dialog.scrollTop=0;}
  next.onclick=()=>{if(typing){stopTyping();copy.textContent=lines[step];return;}if(step<lines.length-1){step++;speak();}else showGoods();};
  function image(product){
    const mugSources={mug:'assets/shop/mug-single-classic-v11.png','flat-mug':'assets/shop/mug-single-dot-v11.png'};
    if(mugSources[product.id])return `<span class="shop-product-art"><img src="${mugSources[product.id]}" alt="${product.name} 테포 한 명 디자인 목업" style="width:100%;height:100%;left:0;top:0;object-fit:contain" draggable="false"></span>`;
    const cellWidth=product.sheet?512:768;
    const x=product.col*cellWidth+2,y=product.row*512+2,w=cellWidth-4,h=508;
    const ratio=w/h,frameRatio=4/3;
    const width=ratio<frameRatio?ratio/frameRatio*100:100,height=ratio>frameRatio?frameRatio/ratio*100:100;
    const source=product.id==='flat-stickers'?'assets/shop/dot-2d-stickers-fixed-v11.png':(product.edition==='flat'?flatSheets:repairedProducts.has(product.id)?repairedSheets:sheets)[product.sheet];
    return `<span class="shop-product-art"><span class="shop-product-crop" style="width:${width}%;height:${height}%;left:${(100-width)/2}%;top:${(100-height)/2}%"><img src="${source}" alt="${product.name} 목업" style="width:${1536/w*100}%;left:${-x/w*100}%;top:${-y/h*100}%" draggable="false"></span></span>`;
  }
  function render(focus){
    const visible=products.filter(p=>category==='전체'||p.category===category);
    dialog.innerHTML=`<div class="shop-shell"><header class="shop-header"><div><p>TEPO</p><h2 id="shop-title">테포의 부산상점</h2></div><button class="shop-close" aria-label="상점 닫기">×</button></header><div class="shop-layout"><aside class="shop-host"><div class="shop-speech" role="status">${selected?selected.line:'어서 와! 뭐 살래? 마음에 드는 걸 골라 봐.'}</div><img src="assets/shop/tepo.png" alt="반갑게 맞아 주는 상점 주인 테포"><div class="shop-counter">TEPO SHOP</div><p class="shop-note">테포가 준비한 굿즈를 구경해 봐.<br>지금은 목업 전시 중이야.</p></aside><section class="shop-catalog" aria-label="테포 굿즈">${selected?`<button class="shop-back">목록 보기</button><article class="shop-detail">${image(selected)}<p class="shop-category">${selected.category}</p><h3>${selected.name}</h3><p>${selected.line}</p><span class="shop-preview-label">목업 미리보기</span></article>`:`<nav class="shop-tabs" aria-label="굿즈 분류">${['전체','의류','소품','리빙'].map(c=>`<button data-category="${c}" aria-pressed="${category===c}">${c}</button>`).join('')}</nav><p class="shop-count" aria-live="polite">${category==='전체'?'전체':category} ${visible.length}종 · 눌러서 자세히 보기</p><div class="shop-grid">${visible.map(p=>`<button class="shop-card" data-product="${p.id}">${image(p)}<span>${p.name}</span><small>${p.category}</small></button>`).join('')}</div>`}</section></div></div>`;
    dialog.querySelector('.shop-close').onclick=()=>dialog.close();
    dialog.querySelectorAll('[data-category]').forEach(button=>button.onclick=()=>{category=button.dataset.category;render(`[data-category="${category}"]`);});
    dialog.querySelectorAll('[data-product]').forEach(button=>button.onclick=()=>{selected=products.find(p=>p.id===button.dataset.product);render('.shop-back');});
    const back=dialog.querySelector('.shop-back');if(back)back.onclick=()=>{const id=selected.id;selected=null;render(`[data-product="${id}"]`);};
    if(focus)dialog.querySelector(focus)?.focus({preventScroll:true});
    if(selected||!focus?.startsWith('[data-product'))dialog.scrollTop=0;
    else dialog.querySelector(focus)?.scrollIntoView({block:'center'});
  }
  function open(button){if(entrance.open)return;opener=button||document.activeElement;step=0;introduced=false;hotspot.setAttribute('aria-label','테포에게 말 걸기');entrance.showModal();speak();next.focus({preventScroll:true});entrance.scrollTop=0;}

  hotspot.onclick=()=>{if(introduced){showGoods();return;}step=0;speak();next.focus({preventScroll:true});};
  entrance.querySelector('.shop-exit').onclick=()=>entrance.close();
  entrance.addEventListener('close',()=>{stopTyping();opener?.focus({preventScroll:true});});
  dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
  dialog.addEventListener('cancel',event=>{if(selected){event.preventDefault();const id=selected.id;selected=null;render(`[data-product="${id}"]`);}});
  dialog.addEventListener('close',()=>hotspot.focus({preventScroll:true}));
  window.TEPO_SHOP={open};
})();

