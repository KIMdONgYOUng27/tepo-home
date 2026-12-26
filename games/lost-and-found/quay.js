function quay(c){
 const parcel=objectArt(c.item,0,c.label,'',c.record[2]).replace('<svg ','<svg x="-19" y="-32" width="38" height="33" ')
 return `<div class="quay coming" aria-hidden="true"><svg viewBox="0 0 340 142" xmlns="http://www.w3.org/2000/svg">
 <defs>
 <linearGradient id="dusk" x2="0" y2="1"><stop stop-color="#092438"/><stop offset="1" stop-color="#467071"/></linearGradient>
 <radialGradient id="lamp"><stop stop-color="#ffd577" stop-opacity=".6"/><stop offset="1" stop-color="#ffd577" stop-opacity="0"/></radialGradient>
 <pattern id="sluice" patternUnits="userSpaceOnUse" width="23" height="43"><path stroke="#a9d7df" opacity=".46" d="M6 0l-5 13m20 9-3 8"/></pattern>
 </defs>
 <path fill="url(#dusk)" d="M0 0h340v142H0z"/>
 <path fill="#162f3c" d="M0 43L22 31 49 51 75 39 116 56 139 37 174 55 204 44 231 52V79H0Z"/>
 <path fill="#123644" d="M0 68h226v40H0z"/>
 <path fill="#c4ae83" d="M35 66l3-34h7l3 34Z"/><path fill="#992d29" d="M35 34h13l-7-8z"/>
 <rect x="38" y="35" width="7" height="5" fill="#ffea9a"/>
 <path class="beam" d="M42 37L196 8v33z" fill="#fff0ac" opacity=".26"/>
 <g fill="#ffd990">${Array.from({length:32},(_,i)=>'<rect x="'+((i*47)%215)+'" y="'+(55+i%3*4)+'" width="'+(i%4+1)+'" height="1.7"/>').join('')}</g>
 <g class="ripples" stroke="#97c8be" opacity=".55"><path d="M2 87h33m16-6h23m-14 8h36m-11-13h28m-4 18h40m6-11h29"/><path d="M35 73h13m-15 5h16m-13 5h6" stroke="#ffcd6c"/></g>
 <path class="rain" d="M0 -43h206v145H0z" fill="url(#sluice)"/>
 <path fill="#172329" d="M0 97H340V142H0z"/><path stroke="#7d6751" stroke-width="2" d="M0 102h200M0 119h223M0 135h230"/>
 <path fill="#10232a" d="M0 0H340v10H0zM6 0h9v102H6zM100 0h7v102h-7zM0 91h217v7H0z"/>
 <g fill="#603c2a" stroke="#291d18" stroke-width="3"><path d="M209 6h131v110H209z"/><path fill="#271f1a" d="M216 13h117v92H216Z"/><path d="M214 42h124v5H214zM214 74h124v5H214zM261 12h6v65h-6z"/></g>
 <g fill="#b48654" stroke="#4e301b"><rect x="221" y="22" width="34" height="19"/><rect x="274" y="19" width="24" height="22"/><rect x="302" y="15" width="19" height="26"/><rect x="223" y="50" width="31" height="23"/></g>
 <path stroke="#eed097" stroke-width="4" d="M232 32h11m47-5h-9m-51 32h14"/>
 <circle cx="187" cy="48" r="87" fill="url(#lamp)"/>
 <path d="M187 4v17" stroke="#17181a" stroke-width="3"/><ellipse cx="187" cy="29" rx="6" ry="7" fill="#ffdf89"/><path d="M166 29l15-11h12l15 11z" fill="#3a4236"/>
 <g class="pickup">
 <path d="M98 114h74l-4 9H99Z" fill="#0a171a" opacity=".6"/>
 <path d="M112 80q2-29 17-29t17 29" stroke="#e7c28e" stroke-width="4" fill="none"/>
 <path fill="#97714b" d="M91 75h65l14 9v32H91Z"/>
 <path fill="#36291f" d="M91 75h65l14 9h-69Z"/></g>
 <path d="M186 90h154v52H186z" fill="#65412b"/><path d="M179 87h161v9H179z" fill="#b77842" stroke="#34211c" stroke-width="2"/>
 <path d="M199 103h126v29H199Z" fill="#3f3025" stroke="#b49156"/><text x="262" y="122" fill="#f8d494" font-size="14" font-family="Terminal87" text-anchor="middle">광안항 · 03</text>
 <g class="trayParcel">${parcel}</g>
 <g class="pickup">
 <path d="M91 75l11 9v34l-11-5Z" fill="#aa7948"/>
 <path d="M102 84h68l-3 34h-65Z" fill="#e7b970"/>
 <path d="M115 85q2-23 19-23t18 23" stroke="#d49f61" stroke-width="4" fill="none"/>
 <rect x="113" y="92" width="44" height="18" rx="2" fill="#ffedbd"/>
 <text x="135" y="105" font-size="11" text-anchor="middle" fill="#533729" font-family="Terminal87">인계용</text></g>
 <g class="soup"><path fill="#281d1c" d="M-16-13h32Q12 1 0 0T-16-13Z"/><ellipse cy="-13" rx="16" ry="4" fill="#ffbe69"/><path class="steam" fill="none" stroke="#fff6d1" stroke-width="2" d="M-6-18q-7-6 0-13m9 14q6-8 0-16"/></g>
 <g class="waves" stroke="#b6f5ca" stroke-width="2" fill="none"><path d="M278 55q11 8 0 15m6-20q18 13 0 25m7-30q24 19 0 35"/></g>
 </svg></div>`
}
function cue(stateName){
 const box=$('.quay')
 if(!box)return
 box.classList.add(stateName)
 if(stateName==='asked'||stateName==='radio')setTimeout(()=>box.classList.remove(stateName),1600)
 if(stateName==='opened')$('.specimen')?.classList.add('open')
 if(stateName==='copied')$('#desk')?.classList.add('printed')
}
function finishScene(release){
 const box=$('.quay')
 if(!box||matchMedia('(prefers-reduced-motion: reduce)').matches){render();return}
 box.classList.remove('coming','asked','fed','radio','opened')
 const veil=document.createElement('div')
 veil.className='closing'
 veil.innerHTML='<div class="cinema"><div class="caption"></div></div>'
 veil.querySelector('.cinema').prepend(box)
 veil.querySelector('.caption').textContent=cur().label+'　/　'+(release?'주인에게 인계':'보관함에 보류')
 main.append(veil)
 main.querySelector('.shift').inert=true
 box.classList.add(release?'give':'keep')
 const done=()=>{if(veil.isConnected&&busy&&!menu)render()}
 veil.addEventListener('click',done)
 setTimeout(done,2150)
}
function lastBus(){
 const seats=Array.from({length:12},(_,i)=>{
 const x=116+i*20
 return `<rect x="${x}" y="53" width="18" height="26" rx="2" fill="#ffdf97"/><g class="rider" style="--n:${i}"><circle cx="${x+9}" cy="${i===11?69:64}" r="5" fill="#342d2c"/><path d="M${x+1} 79q1-16 16 0" fill="${i===11?'#e4961f':'#463738'}"/></g>`
 }).join('')
 return `<div class="route"><svg viewBox="0 0 460 151" role="img" aria-label="열두 명이 712호 막차에 오른다">
 <rect width="460" height="151" fill="#173945"/>
 <path d="M0 47L65 22l76 13L209 6l102 22 56-13 93 32v52H0Z" fill="#0a252f"/>
 ${Array.from({length:39},(_,i)=>'<path d="M'+i*12+' '+(41+i%5*4)+'h6" stroke="#d7ae64" stroke-width="2"/>').join('')}
 <rect y="114" width="460" height="37" fill="#102931"/>
 <path stroke="#35616b" stroke-width="2" d="M0 119h456M65 127h280M17 132h60m44 0h208m40 5h91"/>
 <g class="coach"><path d="M403 90l57-13v36l-57-16" fill="#fff2ba" opacity=".45"/>
 <path fill="#f4d6a2" stroke="#1b2225" stroke-width="3" d="M108 44h272q18 0 20 15l6 30v19H104V52Z"/>
 <path fill="#a94531" d="M105 81h298v7H105zM105 99h300v10H105z"/>
 ${seats}
 <path d="M360 54h31l6 25h-37z" fill="#385258"/>
 <rect x="361" y="62" width="31" height="45" fill="#ffce72"/>
 <path class="busDoor" fill="#26373a" d="M360 61h33v47h-33Z"/>
 <text x="217" y="97" fill="#26373a" font-family="Terminal87" font-size="11">광안항　712</text>
 <path d="M398 93h9" stroke="#fff5bb" stroke-width="6"/>
 <g fill="#182125" stroke="#30373a" stroke-width="4"><circle cx="149" cy="109" r="12"/><circle cx="328" cy="109" r="12"/></g><path stroke="#b5a78f" stroke-width="6" d="M146 109h6m173 0h6"/></g>
 ${Array.from({length:12},(_,j)=>{const x=340-j*20;return `<g transform="translate(${x} 129)"><g class="board" style="--n:${j};--dx:${376-x}px"><circle cy="-32" r="6" fill="#211c1b"/><path d="M-8-7l3-19h10l8 19" fill="${j===11?'#ffc53a':['#745244','#945945','#52727b'][j%3]}"/><path stroke="#0a171a" stroke-width="4" d="M-3-8L-5 1M4-8L7 1"/></g></g>`}).join('')}
 </svg><div><span>19:40　장부 0명</span><strong>21:12　승차 <b id="aboard">0</b>명</strong></div></div>`
}
function runBus(){
 const meter=$('#aboard')
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){meter.textContent=12;return}
 const seats=[...document.querySelectorAll('.rider')]
 function sync(){
 if(!meter.isConnected)return
 const count=seats.filter(seat=>Number(getComputedStyle(seat).opacity)>.5).length
 meter.textContent=count
 if(count<seats.length)requestAnimationFrame(sync)
 }
 requestAnimationFrame(sync)
}
