import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { LuArrowDownRight as ArrowDownRight, LuArrowUp as ArrowUp, LuArrowUpRight as ArrowUpRight, LuBrackets as Brackets, LuCheck as Check, LuCodeXml as Code2, LuCopy as Copy, LuDownload as Download, LuMenu as Menu, LuPhone as Phone, LuX as X } from 'react-icons/lu'
import { FaGithub as Github, FaLinkedinIn as Linkedin } from 'react-icons/fa'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SocialLinks from './component/SocialLinks'
import PortfolioCursor from './component/PortfolioCursor'
import LoadingScreen from './component/LoadingScreen'
import StrokeText from './component/StrokeText'
import { ProjectsGallery, ProjectShowcase } from './component/ProjectShowcase'
import { certificates, education, experience, profile, stack } from './portfolio'

gsap.registerPlugin(ScrollTrigger)

const navigation = [
  ['projects', 'Work'],
  ['about', 'About'],
  ['experience', 'Experience'],
]

function ExternalLink({ href, children, ...props }) {
  return <a href={href} target="_blank" rel="noreferrer" {...props}>{children}</a>
}

function Header({ activeSection, projectsPage }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef(null)
  const homePrefix = projectsPage ? '/' : ''

  function closeWithEscape(event) {
    if (event.key === 'Escape' && menuOpen) {
      setMenuOpen(false)
      menuButton.current.focus()
    }
  }

  return (
    <header className="site-header" onKeyDown={closeWithEscape}>
      <div className="header-inner shell">
        <a className="brand" href={`${homePrefix}#home`} onClick={() => setMenuOpen(false)} aria-label="Tushar Verma, home">
          <span className="brand-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2.5 6.5h10m-5 0v12m5.5-8.5 4.25 8.5 5-12" />
            </svg>
          </span>
          <span>{profile.name.toUpperCase()}</span>
        </a>
        <nav id="primary-navigation" className={menuOpen ? 'primary-nav is-open' : 'primary-nav'} aria-label="Main navigation">
          {navigation.map(([id, label]) => (
            <a href={projectsPage && id === 'projects' ? '/projects/' : `${homePrefix}#${id}`} key={id} aria-current={activeSection === id ? (projectsPage ? 'page' : 'location') : undefined} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
          <a href={`${homePrefix}#contact`} className="mobile-contact" onClick={() => setMenuOpen(false)}>Contact <ArrowUpRight /></a>
        </nav>
        <a className="header-contact" href={`${homePrefix}#contact`}>Let’s talk <ArrowUpRight /></a>
        <button ref={menuButton} type="button" className="menu-toggle" aria-controls="primary-navigation" aria-expanded={menuOpen} aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  )
}

function Hero() {
  const [firstName, ...familyNames] = profile.name.split(' ')

  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero-layout shell">
        <div className="hero-content">
          <p className="eyebrow hero-label" data-intro><span aria-hidden="true">//</span> Full-stack developer</p>
          <h1 id="hero-title" aria-label={profile.name}>
            <span className="hero-line"><StrokeText text={firstName.toUpperCase()} /></span>
            <span className="hero-line accent"><StrokeText text={familyNames.join(' ').toUpperCase()} /></span>
          </h1>
          <div className="hero-details" data-intro>
            <p className="hero-description">I build responsive web applications, motion-rich interfaces, and the APIs behind them.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowDownRight /></a>
              <a className="button button-secondary" href={profile.resume} download>Résumé <Download /></a>
            </div>
          </div>
        </div>

        <figure className="hero-portrait" data-art>
          <div className="hero-photo-frame">
            <div className="hero-photo-window">
              <img src="/My.jpeg" alt={profile.name} width="864" height="1184" fetchPriority="high" />
            </div>
          </div>
          <figcaption><span className="location-dot" aria-hidden="true" /> {profile.location}</figcaption>
        </figure>
      </div>
    </section>
  )
}

function StackStrip() {
  const highlights = ['React', 'TypeScript', 'Next.js', 'Node.js', 'Spring Boot', 'MongoDB', 'GSAP']
  return (
    <div className="stack-strip">
      <div className="shell stack-strip-inner">
        <a href="#skills"><Brackets /> Tech stack <ArrowDownRight /></a>
        <ul aria-label="Selected technologies">
          {highlights.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
      </div>
    </div>
  )
}

function SectionHeading({ label, title, id, children }) {
  return (
    <div className="section-heading" data-reveal>
      <div>
        <p className="eyebrow"><span aria-hidden="true">//</span> {label}</p>
        <h2 className="section-title" id={id}>{title}<span className="accent">.</span></h2>
      </div>
      {children}
    </div>
  )
}

function About() {
  return (
    <section className="section shell" id="about" aria-labelledby="about-title">
      <SectionHeading label="About me" title="Behind the code" id="about-title" />
      <div className="about-grid" data-reveal>
        <figure className="portrait">
          <img src="/My.jpeg" alt={profile.name} width="864" height="1184" loading="lazy" />
          <figcaption><span className="location-dot" /> {profile.name} <span>{profile.location}</span></figcaption>
        </figure>
        <div className="about-content">
          <p className="about-lead">I work across the stack, from the first interaction to the data behind it.</p>
          <p>I build interfaces in React and Next.js, and APIs in Java with Spring Boot or in Node.js. My projects range from restaurant tools to experiments in scroll-driven motion.</p>
          <div className="skills" id="skills">
            <h3 className="eyebrow"><Brackets /> Technologies I use</h3>
            {stack.map(([group, values]) => (
              <div className="skill-row" key={group}>
                <span>{group}</span><p>{values.join(' · ')}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Experience() {
  const dialog = useRef(null)
  const opener = useRef(null)
  const [certificate, setCertificate] = useState(null)

  function showCertificate(event, item) {
    opener.current = event.currentTarget
    setCertificate(item)
    dialog.current.showModal()
  }

  function closeCertificate() {
    setCertificate(null)
    opener.current?.focus()
  }

  return (
    <section className="section shell" id="experience" aria-labelledby="experience-title">
      <SectionHeading label="Experience" title="Where I’ve worked" id="experience-title">
        <a className="text-link" href={profile.resume} download>Download résumé <Download /></a>
      </SectionHeading>
      <div className="experience-list" data-reveal>
        {experience.map(({ role, company, period, details }, index) => (
          <details key={company} open={index === 0}>
            <summary>
              <span className="experience-period">{period}</span>
              <span className="experience-name"><strong>{role}</strong><span>{company}</span></span>
              <ArrowDownRight className="experience-arrow" aria-hidden="true" />
            </summary>
            <ul>{details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
          </details>
        ))}
      </div>
      <div className="credentials" data-reveal>
        <div id="education">
          <h3 className="eyebrow"><span aria-hidden="true">//</span> Education</h3>
          <ul>{education.map(([school, qualification, period]) => (
            <li key={school}><strong>{qualification}</strong><span>{school}</span><small>{period}</small></li>
          ))}</ul>
        </div>
        <div id="certifications">
          <h3 className="eyebrow"><span aria-hidden="true">//</span> Certifications</h3>
          <ul>{certificates.map((item) => (
            <li key={item.name}>
              <button type="button" className="certificate-button" onClick={(event) => showCertificate(event, item)}>
                <span><strong>{item.name}</strong><span>{item.issuer}</span></span><ArrowUpRight />
              </button>
            </li>
          ))}</ul>
        </div>
      </div>
      <dialog ref={dialog} className="certificate-dialog" aria-labelledby="certificate-title" onClose={closeCertificate} onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current.close()
      }}>
        {certificate && (
          <div className="certificate-panel">
            <div className="certificate-top">
              <h2 id="certificate-title">{certificate.name}</h2>
              <button type="button" aria-label="Close certificate" onClick={() => dialog.current.close()}><X /></button>
            </div>
            <img src={certificate.image} alt={`${certificate.name} issued by ${certificate.issuer}`} />
          </div>
        )}
      </dialog>
    </section>
  )
}

function Contact() {
  const [copied, setCopied] = useState(false)
  const copyTimeout = useRef(null)
  const firstName = profile.name.split(' ')[0]
  const emailHref = `mailto:${profile.email}`
  useEffect(() => () => clearTimeout(copyTimeout.current), [])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      clearTimeout(copyTimeout.current)
      copyTimeout.current = setTimeout(() => setCopied(false), 2400)
    } catch {
      window.location.href = emailHref
    }
  }

  return (
    <>
      <section className="contact-panel shell" aria-labelledby="contact-title" data-reveal>
        <div className="contact-heading">
          <p className="eyebrow"><span aria-hidden="true">//</span> Contact</p>
          <h2 id="contact-title">Whatever you’re building, <span className="accent">let’s get it online.</span></h2>
          <p className="contact-summary">From landing pages and portfolios to online stores and full-stack apps.</p>
          <a className="contact-cta" href={emailHref}>Write to me <ArrowUpRight aria-hidden="true" /></a>
        </div>
      </section>
      <div className="contact-base" data-contact-reveal>
        <div className="contact-base-content">
          <div className="contact-details shell">
            <div className="contact-email">
              <h3 className="eyebrow">Say hello</h3>
              <a className="contact-address" href={emailHref}>
                <span>{profile.email}</span><span className="contact-address-icon"><ArrowUpRight aria-hidden="true" /></span>
              </a>
              <div className="contact-actions">
                <button type="button" onClick={copyEmail}>
                  {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
                  {copied ? 'Copied' : 'Copy email'}
                </button>
                <span className="sr-only" role="status">{copied ? 'Email address copied' : ''}</span>
                <a href={`tel:${profile.phone.replaceAll(' ', '')}`}><Phone aria-hidden="true" /> {profile.phone}</a>
              </div>
            </div>
            <nav className="footer-links" aria-label="Site links">
              <h3 className="eyebrow">Site</h3>
              {navigation.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
              <a href="#skills">Tech stack</a>
            </nav>
            <nav className="footer-links" aria-label="Social links">
              <h3 className="eyebrow">Follow</h3>
              <ExternalLink href={profile.github}><Github aria-hidden="true" /> GitHub</ExternalLink>
              <ExternalLink href={profile.linkedin}><Linkedin aria-hidden="true" /> LinkedIn</ExternalLink>
            </nav>
          </div>
          <div className="footer-wordmark shell" aria-hidden="true">
            <p>{[...firstName.toUpperCase()].map((letter, index) => <span key={index}>{letter}</span>)}</p>
          </div>
        </div>
      </div>
    </>
  )
}

function SiteFooter({ projectsPage }) {
  return (
    <footer className={projectsPage ? 'site-footer' : 'site-footer contact-footer'} id={projectsPage ? undefined : 'contact'}>
      {!projectsPage && <Contact />}
      <div className="footer-bar shell">
        {projectsPage ? (
          <a href="/#home"><Code2 aria-hidden="true" /> {profile.name}</a>
        ) : (
          <span>© {new Date().getFullYear()} {profile.name}</span>
        )}
        <a href={projectsPage ? '#main' : '#home'}>Back to top <ArrowUp aria-hidden="true" /></a>
      </div>
    </footer>
  )
}

function App({ projectsPage = false }) {
  const root = useRef(null)
  const progress = useRef(null)
  const heroEntrance = useRef(null)
  const [activeSection, setActiveSection] = useState('home')
  const [introVisible, setIntroVisible] = useState(() =>
    !projectsPage
    && ['', '#home'].includes(window.location.hash)
    && performance.getEntriesByType('navigation')[0]?.type !== 'back_forward'
    && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
  const revealLanding = useCallback(() => heroEntrance.current?.play(), [])
  const finishLoading = useCallback(() => setIntroVisible(false), [])

  useLayoutEffect(() => {
    const motion = gsap.matchMedia()
    motion.add('(prefers-reduced-motion: no-preference)', (context) => {
      const heading = root.current.querySelector('#hero-title')
      let redrawOutline

      if (heading) {
        const strokes = heading.querySelectorAll('[data-stroke-char]')
        const fills = heading.querySelectorAll('[data-stroke-fill]')
        const outlineStart = { strokeDasharray: '6em', strokeDashoffset: '6em', strokeOpacity: 1 }
        const outlineDraw = { strokeDashoffset: '0em', duration: 0.96, ease: 'power2.out', stagger: 0.043 }

        gsap.set(strokes, outlineStart)
        gsap.set(fills, { attr: { width: '0%' } })

        heroEntrance.current = gsap.timeline({
          paused: root.current.inert,
          defaults: { ease: 'power3.out' },
        })
          .to(strokes, outlineDraw, 0)
          .to(fills, { attr: { width: '100%' }, duration: 0.66, stagger: 0.13, ease: 'power2.inOut' }, 0.82)
          .to(strokes, { strokeOpacity: 0, duration: 0.24 }, 1.46)
          .from('[data-intro]', { y: 13, opacity: 0, duration: 0.55, stagger: 0.08, clearProps: 'transform,opacity' }, 0.12)
          .from('[data-art]', { opacity: 0, y: 16, duration: 0.85, clearProps: 'transform,opacity' }, 0.2)

        let redraw
        redrawOutline = context.add(null, (event) => {
          if (event.pointerType !== 'mouse' || heroEntrance.current?.isActive() || redraw?.isActive()) return
          redraw?.kill()
          redraw = gsap.timeline()
            .set(strokes, outlineStart)
            .to(strokes, { ...outlineDraw, duration: 0.54, stagger: 0.03 })
            .to(strokes, { strokeOpacity: 0, duration: 0.22 })
        })
        heading.addEventListener('pointerenter', redrawOutline)
      }

      gsap.utils.toArray('[data-reveal]', root.current).forEach((element) => {
        gsap.from(element, {
          y: 22,
          opacity: 0.45,
          duration: 0.72,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: element, start: 'top 92%', once: true },
        })
      })

      const contactReveal = root.current.querySelector('[data-contact-reveal]')
      if (contactReveal) {
        gsap.fromTo(contactReveal.firstElementChild, {
          '--contact-offset': () => `${-Math.min(180, window.innerHeight * 0.25)}px`,
        }, {
          '--contact-offset': '0px',
          ease: 'none',
          scrollTrigger: {
            trigger: contactReveal,
            start: 'top bottom',
            end: 'clamp(top 38%)',
            scrub: true,
            invalidateOnRefresh: true,
          },
        })
      }

      return () => {
        if (redrawOutline) heading.removeEventListener('pointerenter', redrawOutline)
        heroEntrance.current = null
      }
    }, root.current)

    const sections = [...root.current.querySelectorAll('#home, #projects, #about, #experience, #contact')]
    let current = 'home'
    let frame

    function updateScroll() {
      const max = document.documentElement.scrollHeight - window.innerHeight
      const position = Math.max(0, window.scrollY)
      progress.current.style.transform = `scaleX(${max > 0 ? Math.min(position / max, 1) : 0})`

      if (projectsPage) return

      const nearest = sections.findLast((section) => section.getBoundingClientRect().top <= 150)?.id ?? 'home'
      const next = max > 0 && position >= max - 12 ? 'contact' : nearest
      if (next !== current) {
        current = next
        setActiveSection(next)
      }
    }

    function requestScrollUpdate() {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(updateScroll)
    }

    const navigationType = performance.getEntriesByType('navigation')[0]?.type
    const initialSection = !projectsPage && navigationType !== 'back_forward'
      ? document.getElementById(window.location.hash.slice(1))
      : null
    const anchorFrame = initialSection ? requestAnimationFrame(() => {
      initialSection.scrollIntoView({ block: 'start', behavior: 'instant' })
      requestScrollUpdate()
    }) : 0

    updateScroll()
    window.addEventListener('scroll', requestScrollUpdate, { passive: true })
    window.addEventListener('resize', requestScrollUpdate)
    return () => {
      motion.revert()
      cancelAnimationFrame(anchorFrame)
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', requestScrollUpdate)
      window.removeEventListener('resize', requestScrollUpdate)
    }
  }, [projectsPage])

  return (
    <>
      {introVisible && <LoadingScreen onReveal={revealLanding} onComplete={finishLoading} />}
      <div ref={root} inert={introVisible}>
        <a className="skip-link" href="#main">Skip to content</a>
        <div className="reading-progress" ref={progress} aria-hidden="true" />
        <Header activeSection={projectsPage ? 'projects' : activeSection} projectsPage={projectsPage} />
        <main id="main" tabIndex={-1}>
          {projectsPage ? <ProjectsGallery /> : (
            <>
              <Hero />
              <StackStrip />
              <section className="section shell" id="projects" aria-labelledby="projects-title">
                <SectionHeading label="Portfolio" title="Selected work" id="projects-title">
                  <a className="button button-secondary showcase-all" href="/projects/">View all projects <ArrowUpRight /></a>
                </SectionHeading>
                <ProjectShowcase />
              </section>
              <About />
              <Experience />
            </>
          )}
        </main>
        <SiteFooter projectsPage={projectsPage} />
        <SocialLinks />
        <PortfolioCursor />
      </div>
    </>
  )
}

export default App
