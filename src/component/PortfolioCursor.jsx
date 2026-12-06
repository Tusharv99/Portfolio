import { useEffect, useRef } from 'react'
import './PortfolioCursor.css'

const cursorMedia = '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
const nativeCursor = 'input, textarea, select, [contenteditable], dialog'
const interactive = 'a[href], button:not(:disabled), summary, [role="button"]'

export default function PortfolioCursor() {
  const cursor = useRef(null)

  useEffect(() => {
    const dot = cursor.current
    const root = document.documentElement
    const preference = window.matchMedia(cursorMedia)
    let visible = false
    let pointerInside = false
    let frame = 0
    let x = 0
    let y = 0
    let targetX = 0
    let targetY = 0

    function paint() {
      dot.style.transform = `translate3d(${x}px, ${y}px, 0)`
    }

    function follow() {
      frame = 0
      x += (targetX - x) * 0.24
      y += (targetY - y) * 0.24

      if (Math.hypot(targetX - x, targetY - y) > 0.15) {
        frame = requestAnimationFrame(follow)
      } else {
        x = targetX
        y = targetY
      }

      paint()
    }

    function hide() {
      if (!visible) return
      visible = false
      delete root.dataset.portfolioCursor
      cancelAnimationFrame(frame)
      frame = 0
    }

    function leave() {
      pointerInside = false
      hide()
    }

    function showAt(element) {
      if (!element || element.closest(nativeCursor)) {
        hide()
        return
      }

      dot.dataset.mode = element.closest('[data-cursor-project]') ? 'project' : element.closest(interactive) ? 'link' : 'dot'

      if (!visible) {
        x = targetX
        y = targetY
        paint()
        visible = true
        root.dataset.portfolioCursor = ''
      }
      if (!frame && (x !== targetX || y !== targetY)) frame = requestAnimationFrame(follow)
    }

    function move(event) {
      if (!preference.matches || event.pointerType !== 'mouse') {
        leave()
        return
      }

      pointerInside = true
      targetX = event.clientX
      targetY = event.clientY
      showAt(event.target)
    }

    function afterScroll() {
      if (pointerInside) showAt(document.elementFromPoint(targetX, targetY))
    }

    function pointerOut(event) {
      if (!event.relatedTarget) leave()
    }

    function keyboard(event) {
      if (event.key === 'Tab' || event.key === 'Escape') leave()
    }

    function focus() {
      if (document.activeElement?.closest(nativeCursor)) hide()
    }

    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerout', pointerOut)
    window.addEventListener('scroll', afterScroll, { passive: true })
    window.addEventListener('keydown', keyboard)
    window.addEventListener('blur', leave)
    document.addEventListener('focusin', focus)
    preference.addEventListener('change', leave)

    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerout', pointerOut)
      window.removeEventListener('scroll', afterScroll)
      window.removeEventListener('keydown', keyboard)
      window.removeEventListener('blur', leave)
      document.removeEventListener('focusin', focus)
      preference.removeEventListener('change', leave)
      leave()
    }
  }, [])

  return (
    <div className="portfolio-cursor" ref={cursor} aria-hidden="true">
      <div className="portfolio-cursor-shape"><span>View live</span></div>
    </div>
  )
}
