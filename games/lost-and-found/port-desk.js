// 광안항 인계소 · A pair can be compared with two clicks or a single drag.
(() => {
  'use strict'
  const fields = ['보관 번호', '발견 부두', '비밀 특징']
  const escape = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
  window.mountDesk = function mountDesk(el, c, level, checked, onCheck) {
    const done = new Set(checked)
    const isOpen = i => i < level && (i !== 2 || c.revealed === true)
    const matches = i => String(c.claim[i]).trim() === String(c.record[i]).trim()
    const desk = document.createElement('div')
    desk.className = 'port-compare'
    const title = (side, heading, subject, mark) => `
      <section class="pc-form pc-${side}" aria-label="${heading}">
        <header>
          <div class="pc-top"><span>광안항</span><span>제 ${side === 'a' ? '1' : '2'} 호</span></div>
          <div class="pc-head"><strong>${heading}</strong><i aria-hidden="true">${mark}</i></div>
          <div class="pc-name">${escape(subject)}</div>
        </header>
        ${fields.map((field, i) => {
          const active = isOpen(i)
          const info = active ? (side === 'a' ? c.claim : c.record)[i]
            : i >= level ? '대조 제외' : '진술·물건 확인 필요'
          return `<button type="button" class="pc-field" data-side="${side}" data-index="${i}"
            ${active ? 'aria-pressed="false"' : 'disabled'}>
            <span class="pc-key"><span class="pc-sr">${heading} </span>${field}</span>
            <span class="pc-value">${escape(info)}</span>
          </button>`
        }).join('')}
        <div class="pc-stub" aria-hidden="true"></div>
      </section>`
    desk.innerHTML = `<div class="pc-docs">
      ${title('a','인수증',c.name,'청구')}
      ${title('b','보관표',c.label,'보관')}
      ${fields.map((_,i) => `<div class="pc-link" style="grid-row:${i+2}" aria-hidden="true"><span></span></div>`).join('')}
      <svg class="pc-drag" aria-hidden="true"><path/></svg>
      </div><div class="pc-help" role="status"></div>`
    el.replaceChildren(desk)
    const $ = s => desk.querySelector(s)
    const help = $('.pc-help')
    const docs = $('.pc-docs')
    const path = $('.pc-drag path')
    const buttons = [...desk.querySelectorAll('button:not(:disabled)')]
    const links = [...desk.querySelectorAll('.pc-link')]
    let selected = null, drag = null, dropTime = -Infinity

    function summary() {
      if (done.size >= level) {
        const diffs = [...done].filter(i => !matches(i)).map(i => fields[i])
        return diffs.length ? '불일치  ·  ' + diffs.join(', ') : '대조 완료  ·  모든 항목 일치'
      }
      if (level === 3 && !isOpen(2) && done.size === 2) return '비밀 특징은 진술과 물건을 확인하면 열립니다.'
      return '양쪽의 같은 항목을 누르거나 끌어 연결하세요.'
    }
    function mark(i) {
      const match = matches(i)
      const kind = match ? 'match' : 'conflict'
      const link = links[i]
      if (!link) return
      link.dataset.result = kind
      link.firstElementChild.textContent = match ? '✓' : '≠'
      for (const b of buttons.filter(n => Number(n.dataset.index) === i)) {
        b.dataset.result = kind
        b.setAttribute('aria-label', b.textContent.trim() + (match ? ' 일치' : ' 불일치'))
      }
    }
    done.forEach(mark)
    help.textContent = summary()
    function select(node) {
      selected = node
      for (const b of buttons) {
        b.setAttribute('aria-pressed', String(b === node))
        b.classList.toggle('pc-target', b !== node && b.dataset.index === node?.dataset.index)
      }
      help.textContent = node ? '반대편의 ‘' + fields[node.dataset.index] + '’ 항목을 선택하세요.' : summary()
    }
    function pair(from, to) {
      if (from === to) return select(null)
      if (!from || from.dataset.side === to.dataset.side) return select(to)
      const i = Number(from.dataset.index)
      if (from.dataset.index !== to.dataset.index) {
        help.textContent = '같은 항목끼리 연결하세요. 지금은 ‘' + fields[i] + '’ 차례예요.'
        return
      }
      const fresh = !done.has(i)
      done.add(i)
      mark(i)
      select(null)
      if (done.size < level) {
        help.textContent = fields[i] + (matches(i) ? ' 일치' : ' 불일치') + '　·　' +
          (level === 3 && !isOpen(2) && done.size === 2 ? '진술과 물건을 확인하세요.' : done.size + ' / ' + level + ' 대조')
      }
      if (fresh) onCheck(i)
    }
    function clearDrag() {
      path.removeAttribute('d')
      drag = null
    }
    desk.addEventListener('keydown', e => {
      if (e.key === 'Escape') { clearDrag(); select(null) }
    })
    for (const b of buttons) {
      b.addEventListener('click', e => {
        if (e.detail && performance.now() - dropTime < 180) return
        pair(selected, b)
      })
      b.addEventListener('pointerdown', e => {
        if (e.button !== 0 || !e.isPrimary) return
        drag = {id:e.pointerId, x:e.clientX, y:e.clientY, moving:false}
        b.setPointerCapture(e.pointerId)
      })
      b.addEventListener('pointermove', e => {
        if (drag?.id !== e.pointerId) return
        if (!drag.moving && Math.hypot(e.clientX-drag.x,e.clientY-drag.y) < 9) return
        if (!drag.moving) { drag.moving = true; select(b) }
        const box = docs.getBoundingClientRect()
        const start = b.getBoundingClientRect()
        const x = (b.dataset.side === 'a' ? start.right : start.left)-box.left
        const y = start.top + start.height / 2 - box.top
        path.setAttribute('d', `M${x} ${y} L${e.clientX-box.left} ${e.clientY-box.top}`)
      })
      b.addEventListener('pointerup', e => {
        if (drag?.id !== e.pointerId) return
        if (drag.moving) {
          dropTime = performance.now()
          const to = document.elementFromPoint(e.clientX,e.clientY)?.closest('.pc-field')
          if (buttons.includes(to)) pair(b,to)
        }
        clearDrag()
      })
      b.addEventListener('lostpointercapture', e => {
        if (drag?.id === e.pointerId) clearDrag()
      })
    }
  }
})()
