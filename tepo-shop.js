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
  const dialog=document.createElement('dialog');
  dialog.id='tepo-shop';
  dialog.setAttribute('aria-labelledby','shop-title');
  dialog.innerHTML=`<section class="shop-arrival">
    <img class="shop-scene" src="assets/shop/shop-clean-v6.png" alt="광안대교가 보이는 창가에서 손을 흔드는 테포">
    <button class="shop-tepo-hotspot" aria-label="테포의 추천 굿즈 보기"></button>
    <section class="shop-page"></section>
  </section>`;
  document.body.append(dialog);
  const page=dialog.querySelector('.shop-page'),key='tepo-shop-hearts-v1';
  let opener,category='전체',selected=null,view='welcome',scroll=0,returnId='',saved=true;
  const hearts=new Set();
  try{for(const id of JSON.parse(localStorage.getItem(key)||'[]'))if(products.some(p=>p.id===id))hearts.add(id);}catch{}
  const edition=p=>p.edition==='flat'?'꼬마 테포':'오리지널';
  function remember(id){
    if(hearts.has(id))hearts.delete(id);else hearts.add(id);
    try{localStorage.setItem(key,JSON.stringify([...hearts]));saved=true;}catch{saved=false;}
  }
  function pick(){
    const date=new Date();
    return products[(Math.floor(Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())/86400000)+3)%products.length];
  }
  function list(c=category){
    return products.filter(p=>c==='전체'||p.category===c||c==='찜'&&hearts.has(p.id));
  }
  function welcome(){
    view='welcome';selected=null;
    const today=pick();
    return `<div class="shop-welcome">
      <p class="shop-kicker">광안리　·　바닷가 팝업</p>
      <h2 id="shop-title">테포의 부산상점</h2>
      <p>창밖에 광안대교 보이지?<br>오늘은 이걸 진열해 뒀어. 한번 볼래?</p>
      <button class="shop-today" data-product="${today.id}">
        ${image(today)}<span>오늘의 추천</span><b>${today.name} · ${edition(today)}</b>
      </button>
      <div class="shop-actions"><button class="shop-browse" data-category="전체">굿즈 구경하기</button><button data-category="찜">♡ 찜 ${hearts.size}</button></div>
      <small>디자인 전시 중 · 판매 전 상품이에요</small>
    </div>`;
  }
  function catalog(){
    const visible=list();
    return `<nav class="shop-tabs" aria-label="굿즈 분류">${['전체','의류','소품','리빙','찜'].map(c=>`<button data-category="${c}" aria-pressed="${category===c}">${c==='찜'?'♡ '+hearts.size:c}</button>`).join('')}</nav>
      <p class="shop-count">${category} ${visible.length}종 · ${category==='찜'?'이 브라우저에 담아 둔 굿즈':'두 가지 테포를 비교해 봐'}</p>
      <div class="shop-grid">${visible.map(p=>`<button class="shop-card" data-product="${p.id}">${image(p)}<span>${p.name}</span><small>${edition(p)} ${hearts.has(p.id)?'♥':''}</small></button>`).join('')}</div>
      ${visible.length?'':'<div class="shop-empty">마음에 드는 굿즈를 눌러<br>하트를 남겨 봐.<button data-category="전체">전체 구경하기</button></div>'}`;
  }
  function detail(){
    const p=selected,liked=hearts.has(p.id);
    return `<article class="shop-detail">
      <div class="shop-variants">${products.filter(x=>x.name===p.name).map(x=>`<button data-variant="${x.id}" aria-pressed="${x===p}">${edition(x)}</button>`).join('')}</div>
      ${image(p)}<small>${p.category} · 디자인 미리보기</small><h3>${p.name}</h3>
      <p>${p.line}</p><button class="shop-heart" aria-pressed="${liked}">${liked?'♥ 찜 해제':'♡ 찜하기'}</button>
      <small role="status">${!saved?'이번 방문 동안만 기억할 수 있어.':liked?'이 브라우저의 찜 목록에 담았어.':''}</small>
    </article>`;
  }
  function render(focus){
    const label=view==='welcome'?'지도로':view==='detail'?'목록으로':'상점 입구로';
    page.innerHTML=`<header class="shop-header">
      <button class="shop-back">← ${label}</button>
      ${view==='welcome'?'':'<h2 id="shop-title">부산상점</h2>'}
      <button class="shop-close" aria-label="${label} 돌아가기">×</button></header>
      <div class="shop-body">${view==='welcome'?welcome():view==='detail'?detail():catalog()}</div>`;
    const body=page.querySelector('.shop-body');
    if(view==='list')body.scrollTop=scroll;
    const target=focus&&page.querySelector(focus);
    (target||page.querySelector('.shop-browse,.shop-back')).focus({preventScroll:true});
    if(target&&view==='list'&&target.dataset.product&&(target.getBoundingClientRect().bottom>body.getBoundingClientRect().bottom||target.getBoundingClientRect().top<page.querySelector('.shop-tabs').getBoundingClientRect().bottom))target.scrollIntoView({block:'center'});
  }
  function back(){
    if(view==='detail'){
      view='list';selected=null;
      render('[data-product="'+returnId+'"]');
    }else if(view==='list'){
      view='welcome';render('.shop-browse');
    }else window.TEPO_NAVIGATION.returnToMap('popup',{close:()=>dialog.close(),surface:dialog.querySelector('.shop-arrival')});
  }
  dialog.addEventListener('click',e=>{
    const b=e.target.closest('button');if(!b)return;
    if(b.matches('.shop-close,.shop-back'))return back();
    if(b.dataset.category){
      view='list';category=b.dataset.category;scroll=0;render('[aria-pressed="true"]');
    }else if(b.dataset.product||b.matches('.shop-tepo-hotspot')){
      if(view==='list')scroll=page.querySelector('.shop-body').scrollTop;
      else {category='전체';scroll=0;}
      selected=products.find(p=>p.id===b.dataset.product)||pick();returnId=selected.id;
      if(!list().includes(selected))category='전체';
      view='detail';render();
    }else if(b.dataset.variant){
      selected=products.find(p=>p.id===b.dataset.variant);render('[data-variant="'+selected.id+'"]');
    }else if(b.matches('.shop-heart')){
      const y=page.querySelector('.shop-body').scrollTop;remember(selected.id);render('.shop-heart');page.querySelector('.shop-body').scrollTop=y;
    }
  });
  dialog.addEventListener('cancel',e=>{e.preventDefault();back();});
  dialog.addEventListener('close',()=>opener?.focus({preventScroll:true}));
  window.TEPO_SHOP={open(button){
    if(dialog.open)return;
    opener=button||document.activeElement;view='welcome';category='전체';scroll=0;
    dialog.showModal();render('.shop-browse');
  }};
})();
