import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import './LoadingScreen.css'

export default function LoadingScreen({ onReveal, onComplete }) {
  const screen = useRef(null)

  useLayoutEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (preference.matches) {
      onComplete()
      return
    }

    const animation = gsap.context(() => {
      gsap.timeline({ onComplete })
        .from('.landing-loader-content', { opacity: 0, y: 24, scale: 0.96, duration: 0.58, ease: 'power3.out' }, 0)
        .to('.landing-loader-word', { backgroundPositionX: '0%', duration: 0.8, stagger: 0.1, ease: 'power1.inOut' }, 0.22)
        .to(screen.current, { yPercent: -100, duration: 0.78, ease: 'power4.inOut', onStart: onReveal }, 1.28)
    }, screen)

    function updateMotion(event) {
      if (event.matches) onComplete()
    }

    preference.addEventListener('change', updateMotion)

    return () => {
      preference.removeEventListener('change', updateMotion)
      animation.revert()
    }
  }, [onComplete, onReveal])

  return (
    <div className="landing-loader" ref={screen} role="status">
      <div className="landing-loader-content">
        <p className="landing-loader-word">HELLO</p>
        <p className="landing-loader-word">NAMASTE</p>
        <div className="landing-loader-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      </div>
    </div>
  )
}
