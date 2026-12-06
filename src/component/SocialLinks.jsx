import { useEffect, useState } from 'react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { LuMail, LuPhone } from 'react-icons/lu'
import Magnet from './Magnet'
import { profile } from '../portfolio'
import './SocialLinks.css'

const magneticPointer = '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'

const links = [
  { label: 'LinkedIn', Icon: FaLinkedinIn, href: profile.linkedin, external: true },
  { label: 'GitHub', Icon: FaGithub, href: profile.github, external: true },
  { label: 'Email', Icon: LuMail, href: `mailto:${profile.email}` },
  { label: 'Phone', Icon: LuPhone, href: `tel:${profile.phone.replaceAll(' ', '')}` },
]

export default function SocialLinks() {
  const [magnetic, setMagnetic] = useState(() => window.matchMedia(magneticPointer).matches)

  useEffect(() => {
    const preference = window.matchMedia(magneticPointer)
    const update = (event) => setMagnetic(event.matches)
    preference.addEventListener('change', update)
    return () => preference.removeEventListener('change', update)
  }, [])

  return (
    <nav className="contact-rail" aria-label="Quick contact">
      {links.map((link) => (
        <Magnet key={link.label} magnetStrength={8} padding={50} disabled={!magnetic} wrapperClassName="contact-rail-magnet">
          <a
            className="contact-rail-link"
            href={link.href}
            target={link.external ? '_blank' : undefined}
            rel={link.external ? 'noreferrer' : undefined}
            aria-label={link.label}
          >
            <link.Icon aria-hidden="true" />
            <span className="contact-rail-tooltip" aria-hidden="true">{link.label}</span>
          </a>
        </Magnet>
      ))}
    </nav>
  )
}
