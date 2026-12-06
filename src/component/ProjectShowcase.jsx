import { Fragment, useLayoutEffect, useRef } from 'react'
import { FaGithub } from 'react-icons/fa'
import { LuArrowLeft, LuArrowUpRight } from 'react-icons/lu'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { profile, projects } from '../portfolio'
import './ProjectShowcase.css'

gsap.registerPlugin(ScrollTrigger)

const stackMedia = '(min-width: 981px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)'

function ProjectCard({ project, index, stacked = false }) {
  const count = `${String(index + 1).padStart(2, '0')} / ${String(projects.length).padStart(2, '0')}`

  return (
    <article className="project-card" style={{ '--project-stage': project.stage }} data-reveal={stacked ? undefined : ''}>
      <div className="project-content">
        <header className="project-meta">
          {stacked && <span aria-label={`Project ${index + 1} of ${projects.length}`}>{count}</span>}
          <span className="eyebrow project-category">{project.category}</span>
        </header>
        <div className="project-copy">
          <h3>{project.name}</h3>
          <p className="project-description">{project.description}</p>
          <ul className="tags" aria-label="Technologies">
            {project.stack.map((tech) => <li key={tech}>{tech}</li>)}
          </ul>
        </div>
        <div className="project-links">
          <a className="button button-primary" href={project.live} target="_blank" rel="noreferrer" aria-label={`Open ${project.name} live site`}>Live site <LuArrowUpRight /></a>
          <a className="project-source" href={project.source} target="_blank" rel="noreferrer" aria-label={`View ${project.name} source`}>Source <FaGithub /></a>
        </div>
      </div>
      <a href={project.live} target="_blank" rel="noreferrer" className="project-media" data-cursor-project aria-label={`Preview ${project.name} live site`}>
        <img src={project.image} alt={project.imageAlt} loading={stacked && index === 0 ? 'eager' : 'lazy'} width={project.imageWidth} height={project.imageHeight} />
        <span className="project-media-arrow" aria-hidden="true"><LuArrowUpRight /></span>
      </a>
    </article>
  )
}

export function ProjectShowcase() {
  const stack = useRef(null)

  useLayoutEffect(() => {
    const collection = stack.current
    const markers = [...collection.querySelectorAll('.showcase-marker')]
    const cards = [...collection.querySelectorAll('.showcase-sticky')]
    const motion = gsap.matchMedia()

    motion.add(stackMedia, () => {
      cards.slice(0, -1).forEach((card, index) => {
        gsap.to(card.firstElementChild, {
          scale: 0.945,
          opacity: 0.52,
          ease: 'none',
          scrollTrigger: {
            trigger: markers[index + 1],
            start: 'top 83%',
            end: () => `top ${getComputedStyle(card).top}`,
            scrub: true,
            invalidateOnRefresh: true,
          },
        })
      })
    }, collection)

    return () => motion.revert()
  }, [])

  function keepFocusVisible(event) {
    const link = event.target
    const card = link.closest('.showcase-sticky')
    if (!card || !link.matches(':focus-visible') || !window.matchMedia(stackMedia).matches) return

    const bounds = link.getBoundingClientRect()
    const topmost = document.elementFromPoint(bounds.left + bounds.width / 2, bounds.top + bounds.height / 2)
    if (topmost && !card.contains(topmost)) {
      card.previousElementSibling.scrollIntoView({ block: 'start', behavior: 'instant' })
    }
  }

  return (
    <div ref={stack} className="showcase-stack" onFocusCapture={keepFocusVisible}>
      {projects.map((project, index) => (
        <Fragment key={project.name}>
          <div className="showcase-marker" aria-hidden="true" />
          <div className="showcase-sticky">
            <ProjectCard project={project} index={index} stacked />
          </div>
        </Fragment>
      ))}
    </div>
  )
}

export function ProjectsGallery() {
  return (
    <section className="section shell projects-gallery" aria-labelledby="gallery-title">
      <a className="gallery-back" href="/#projects"><LuArrowLeft /> Back to selected work</a>
      <header className="section-heading gallery-heading" data-reveal>
        <div>
          <p className="eyebrow"><span aria-hidden="true">//</span> Portfolio</p>
          <h1 className="section-title" id="gallery-title">All projects<span className="accent">.</span></h1>
        </div>
        <a className="text-link" href={profile.github} target="_blank" rel="noreferrer">View GitHub <LuArrowUpRight /></a>
      </header>
      <div className="project-gallery-grid">
        {projects.map((project, index) => <ProjectCard key={project.name} project={project} index={index} />)}
      </div>
    </section>
  )
}
