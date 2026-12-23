import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight, Award, BriefcaseBusiness, CalendarDays, Check, ChevronRight, Code2, Download,
  GraduationCap, Mail, Menu, ExternalLink, Trophy,
  Moon, Sun, Terminal, X, ZoomIn, ZoomOut,
} from 'lucide-react'
import { achievements, certificateCategories, certificates, highlights, navItems, personal, projects, quantumMilestones, skillCategories } from './data/portfolioData'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
}

const noMotion = {
  hidden: { opacity: 1, y: 0 },
  visible: { opacity: 1, y: 0, transition: { duration: 0 } },
}

const COPYRIGHT_YEAR = 2026
const THEME_STORAGE_KEY = 'maha-portfolio-theme'

function getInitialTheme() {
  const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY)
  if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function useEntranceVariants() {
  return useReducedMotion() ? noMotion : fadeUp
}

function SectionHeading({ eyebrow, title, text }) {
  const entranceVariants = useEntranceVariants()
  return (
    <motion.div className="section-heading" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.35 }} variants={entranceVariants}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </motion.div>
  )
}

function GitHubIcon() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .7A11.3 11.3 0 0 0 8.42 22.72c.57.1.78-.24.78-.54v-2.1c-3.18.69-3.85-1.35-3.85-1.35-.52-1.32-1.27-1.67-1.27-1.67-1.04-.71.08-.69.08-.69 1.15.08 1.75 1.18 1.75 1.18 1.02 1.75 2.68 1.24 3.33.95.1-.74.4-1.24.73-1.53-2.54-.29-5.21-1.27-5.21-5.66 0-1.25.45-2.27 1.18-3.07-.12-.29-.51-1.46.11-3.03 0 0 .96-.31 3.15 1.17A10.9 10.9 0 0 1 12 6.3c.98 0 1.95.13 2.87.39 2.18-1.48 3.14-1.17 3.14-1.17.63 1.57.24 2.74.12 3.03.73.8 1.17 1.82 1.17 3.07 0 4.4-2.67 5.37-5.22 5.65.41.35.77 1.04.77 2.1v3.81c0 .3.21.65.79.54A11.3 11.3 0 0 0 12 .7Z"/>
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M5.37 8.1H1.77V21h3.6V8.1ZM3.57 6.24a2.09 2.09 0 1 0 0-4.18 2.09 2.09 0 0 0 0 4.18ZM21.23 13.85c0-3.88-2.07-5.68-4.83-5.68a4.17 4.17 0 0 0-3.78 2.08V8.1H9.02V21h3.6v-6.39c0-1.69.32-3.33 2.42-3.33 2.07 0 2.1 1.94 2.1 3.44V21h3.6l.49-7.15Z"/>
    </svg>
  )
}

function SocialLinks({ compact = false }) {
  return (
    <div className={compact ? 'socials compact' : 'socials'}>
      <a href={personal.github} target="_blank" rel="noreferrer" aria-label="GitHub profile"><GitHubIcon /></a>
      <a href={personal.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><LinkedInIcon /></a>
      <a href={`mailto:${personal.email}`} aria-label="Send email"><Mail size={19} /></a>
    </div>
  )
}

function ThemeToggle({ theme, onToggle }) {
  const nextTheme = theme === 'dark' ? 'light' : 'dark'
  return (
    <button
      className="theme-toggle"
      type="button"
      onClick={onToggle}
      aria-label={`Switch to ${nextTheme} mode`}
      aria-pressed={theme === 'dark'}
      title={`Switch to ${nextTheme} mode`}
    >
      {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  )
}

function CertificateViewer({ certificate, onClose }) {
  const [zoom, setZoom] = useState(1)
  const [error, setError] = useState(false)
  const closeButtonRef = useRef(null)
  const isPdf = certificate.file.toLowerCase().endsWith('.pdf')
  const viewerFile = certificate.viewerFile ?? certificate.file

  useEffect(() => {
    const previousFocus = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }
      if (event.key !== 'Tab') return

      const focusable = Array.from(document.querySelectorAll(
        '.certificate-modal button:not([disabled]), .certificate-modal a[href], .certificate-modal iframe',
      ))
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last?.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first?.focus()
      }
    }
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      if (previousFocus instanceof HTMLElement) previousFocus.focus()
    }
  }, [onClose])

  return (
    <div className="certificate-modal" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="certificate-modal-panel" role="dialog" aria-modal="true" aria-labelledby="certificate-viewer-title">
        <div className="certificate-toolbar">
          <strong id="certificate-viewer-title">{certificate.title}</strong>
          <div>
            <button type="button" onClick={() => setZoom((value) => Math.max(.5, value - .25))} aria-label="Zoom out" disabled={zoom <= .5}><ZoomOut size={18} /></button>
            <span aria-live="polite">{Math.round(zoom * 100)}%</span>
            <button type="button" onClick={() => setZoom((value) => Math.min(3, value + .25))} aria-label="Zoom in" disabled={zoom >= 3}><ZoomIn size={18} /></button>
            <button type="button" onClick={() => setZoom(1)} aria-label="Reset zoom" disabled={zoom === 1}>Fit</button>
            <a href={certificate.file} download><Download size={17} /> Download</a>
            <button ref={closeButtonRef} type="button" onClick={onClose} aria-label="Close certificate viewer"><X size={19} /></button>
          </div>
        </div>
        <div className="certificate-modal-content">
          {error
            ? <div className="certificate-error">The certificate could not be loaded. Please verify the file path in the certificate configuration.</div>
            : isPdf
              ? <div className="certificate-document" style={{ width: `${zoom * 100}%`, height: `${zoom * 100}%` }}>
                <iframe title={certificate.title} src={`${certificate.file}#toolbar=1&view=FitH`} />
              </div>
              : <div className="certificate-image-zoom" style={{ width: `${zoom * 100}%`, height: `${zoom * 100}%` }}>
                <img src={viewerFile} alt={certificate.title} onError={() => setError(true)} />
              </div>}
        </div>
      </section>
    </div>
  )
}

function CertificateCard({ certificate, onView, entranceVariants }) {
  const [previewError, setPreviewError] = useState(false)
  const previewFile = certificate.preview ?? certificate.viewerFile ?? certificate.file

  return (
    <motion.article className="certificate-card" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }} variants={entranceVariants} whileHover={{ y: -4 }}>
      <button className="certificate-card-preview" type="button" onClick={() => onView(certificate)} aria-label={`View ${certificate.title}`}>
        {previewError
          ? <span className="certificate-preview-fallback"><Award size={32} aria-hidden="true" /> Preview unavailable</span>
          : <img src={previewFile} alt="" loading="lazy" onError={() => setPreviewError(true)} />}
        <span className="certificate-preview-action">Open certificate <ExternalLink size={14} /></span>
      </button>
      <div className="certificate-card-content">
        <span className="certificate-category">{certificate.category}</span>
        <h3>{certificate.title}</h3>
        <p className="certificate-issuer">{certificate.issuer}</p>
        {certificate.date && <p className="certificate-date"><CalendarDays size={14} aria-hidden="true" />{certificate.date}</p>}
        <button className="certificate-view-button" type="button" onClick={() => onView(certificate)}>View Certificate <ArrowRight size={16} /></button>
      </div>
    </motion.article>
  )
}

function ProjectCaseStudy({ project, index, featured = false, wide = false }) {
  const entranceVariants = useEntranceVariants()
  return (
    <motion.article
      id={project.id}
      className={`project-case-study${featured ? ' project-featured' : ''}${wide ? ' project-wide' : ''}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      variants={entranceVariants}
    >
      <figure className="project-artwork">
        <img src={project.thumbnail} alt={project.thumbnailAlt} width="1200" height="600" loading="lazy" decoding="async" />
        <span className="project-index">0{index + 1}</span>
        <figcaption>{project.thumbnail.endsWith('.png') ? 'Verified project screenshot' : 'Concept illustration · replace with screenshot when available'}</figcaption>
      </figure>
      <div className="project-case-content">
        <div className="project-case-meta">
          <span>{project.category}</span>
          <time>{project.period}</time>
        </div>
        <h3>{project.title}</h3>
        {project.tagline && <p className="project-tagline">{project.tagline}</p>}
        <p className="project-summary">{project.summary}</p>
        <div className="project-card-role">
          <BriefcaseBusiness size={17} aria-hidden="true" />
          <span className="project-role-copy">
            <span className="project-role-label">My Role</span>
            <strong>{project.role}</strong>
          </span>
        </div>

        <details className="project-details">
          <summary>
            <span className="case-study-closed-label">View Full Case Study</span>
            <span className="case-study-open-label">Close Case Study</span>
          </summary>
          <div className="project-detail-content">
            <div className="case-study-grid">
              <section className="case-study-section">
                <h4><Code2 size={16} aria-hidden="true" />Project Overview</h4>
                <p>{project.overview || project.summary}</p>
              </section>
              <section className="case-study-section">
                <h4><BriefcaseBusiness size={16} aria-hidden="true" />Problem Statement</h4>
                <p>{project.problem}</p>
              </section>
              {project.solution && (
                <section className="case-study-section">
                  <h4><Check size={16} aria-hidden="true" />Proposed Solution</h4>
                  <p>{project.solution}</p>
                </section>
              )}
              {project.architecture && (
                <section className="case-study-section">
                  <h4><Terminal size={16} aria-hidden="true" />Application Architecture</h4>
                  <p>{project.architecture}</p>
                </section>
              )}
              <section className="case-study-section">
                <h4><Check size={16} aria-hidden="true" />Key Features</h4>
                <ul className="case-study-features">
                  {project.features.map((feature) => <li key={feature}>{feature}</li>)}
                </ul>
              </section>
              <section className="case-study-section">
                <h4><Terminal size={16} aria-hidden="true" />Technologies Used</h4>
                <div className="tag-list project-tech-tags">
                  {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
                </div>
              </section>
              {project.applications && (
                <section className="case-study-section">
                  <h4><BriefcaseBusiness size={16} aria-hidden="true" />Real-world Applications</h4>
                  <p>{project.applications}</p>
                </section>
              )}
            </div>

            <section className="contribution-list" aria-labelledby={`contributions-${index}`}>
              <div className="contribution-heading">
                <span className="eyebrow">Individual scope of work</span>
                <h4 id={`contributions-${index}`}>My Contributions</h4>
              </div>
              <ul>
                {project.contributions.map((contribution) => (
                  <li key={contribution}><Check size={16} aria-hidden="true" /><span>{contribution}</span></li>
                ))}
              </ul>
            </section>

            <section className="case-study-repository" aria-label="GitHub Repository">
              <div>
                <span className="stack-label">GITHUB REPOSITORY</span>
                <h4>Explore the project</h4>
              </div>
              <div className="project-links">
                {project.repositoryUrl
                  ? <a className="github-button" href={project.repositoryUrl} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} GitHub repository`}>
                      <GitHubIcon /> GitHub Repository <ExternalLink size={15} aria-hidden="true" />
                    </a>
                  : <span className="github-coming-soon"><GitHubIcon /> Repository Coming Soon</span>}
                {project.liveUrl && <a className="github-button" href={project.liveUrl} target="_blank" rel="noreferrer">Live Demo <ExternalLink size={15} aria-hidden="true" /></a>}
              </div>
            </section>
          </div>
        </details>
      </div>
    </motion.article>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [theme, setTheme] = useState(getInitialTheme)
  const [activeCertificateCategory, setActiveCertificateCategory] = useState('All certificates')
  const [activeCertificate, setActiveCertificate] = useState(null)
  const reduceMotion = useReducedMotion()
  const entranceVariants = reduceMotion ? noMotion : fadeUp
  const certificateFilters = [
    'All certificates',
    ...certificateCategories.filter((category) => certificates.some((certificate) => certificate.category === category)),
  ]
  const visibleCertificates = activeCertificateCategory === 'All certificates'
    ? certificates
    : certificates.filter(({ category }) => category === activeCertificateCategory)
  const infosysCertificate = certificates.find(({ id }) => id === 'infosys-internship')
  const closeCertificateViewer = useCallback(() => setActiveCertificate(null), [])

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#17151d' : '#faf9ff')
  }, [theme])

  useEffect(() => {
    const preference = window.matchMedia('(prefers-color-scheme: dark)')
    const syncWithSystem = (event) => {
      if (!window.localStorage.getItem(THEME_STORAGE_KEY)) setTheme(event.matches ? 'dark' : 'light')
    }
    preference.addEventListener('change', syncWithSystem)
    return () => preference.removeEventListener('change', syncWithSystem)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActiveSection(entry.target.id)),
      { rootMargin: '-35% 0px -55%', threshold: 0 },
    )
    document.querySelectorAll('section[id]').forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const goTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' })
    setMenuOpen(false)
  }

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    window.localStorage.setItem(THEME_STORAGE_KEY, next)
    setTheme(next)
  }

  return (
    <>
      <header className="nav-shell">
        <nav className="nav container" aria-label="Primary navigation">
          <button className="brand" onClick={() => goTo('home')} aria-label="Go to homepage">
            <span>KM</span>
          </button>
          <div className="nav-links desktop-nav">
            {navItems.map(([id, label]) => (
              <button key={id} className={activeSection === id ? 'active' : ''} onClick={() => goTo(id)}>{label}</button>
            ))}
          </div>
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
          <a className="nav-resume" href={personal.resumeUrl} download>
            <Download size={16} /> Resume
          </a>
          <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label="Toggle navigation">
            {menuOpen ? <X /> : <Menu />}
          </button>
        </nav>
        {menuOpen && (
          <motion.div className="mobile-nav" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }}>
            {navItems.map(([id, label]) => (
              <button key={id} onClick={() => goTo(id)}>{label}<ChevronRight size={17} /></button>
            ))}
              <a href={personal.resumeUrl} target="_blank" rel="noreferrer"><ExternalLink size={17} /> View resume</a>
            <a href={personal.resumeUrl} download><Download size={17} /> Download resume</a>
          </motion.div>
        )}
      </header>

      <main>
        <section id="home" className="hero-section">
          <div className="hero-grid container">
            <motion.div className="hero-copy" initial="hidden" animate="visible" variants={entranceVariants}>
              <span className="hero-greeting">HELLO, I'M</span>
              <h1>Kanigiri <span>Mahathi</span></h1>
              <h2>Building Intelligent Solutions<br />Through Code.</h2>
              <p className="hero-intro">I'm a Computer Science undergraduate focused on Java Full Stack Development, problem-solving, and emerging technologies. I enjoy transforming ideas into practical applications through clean code, thoughtful engineering, and continuous learning.</p>
              <div className="identity-badges">
                <span>Java Full Stack Developer</span>
                <span>DSA Enthusiast</span>
                <span className="quantum-badge">Quantum Technology Enthusiast</span>
                <span>Post-Quantum Cryptography Explorer</span>
              </div>
              <div className="hero-actions">
                <button className="button primary" onClick={() => goTo('projects')}>View My Projects <ArrowRight size={17} /></button>
                <a className="button secondary" href={personal.resumeUrl} download><Download size={17} /> Download Resume</a>
                <a className="button secondary" href={personal.resumeUrl} target="_blank" rel="noreferrer" aria-label="View resume in a new tab">View Resume <ExternalLink size={16} /></a>
                <button className="button tertiary" onClick={() => goTo('contact')}>Contact Me <ArrowRight size={16} /></button>
              </div>
              <SocialLinks />
            </motion.div>

            <motion.div className="hero-visual" initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: reduceMotion ? 0 : 0.8, delay: reduceMotion ? 0 : 0.12 }}>
              <div className="visual-orbit orbit-one" />
              <div className="visual-orbit orbit-two" />
              <img className="hero-portrait" src={`${import.meta.env.BASE_URL}images/mahathi-portrait.webp`} alt="Portrait of Kanigiri Mahathi." width="548" height="636" decoding="async" />
              <div className="floating-card floating-java"><Code2 size={18} /><div><small>Building with</small><b>Java + Spring</b></div></div>
            </motion.div>
          </div>
        </section>

        <section id="about" className="section">
          <div className="container">
            <SectionHeading eyebrow="01 / About" title="Learning by building." text="A practical developer mindset grounded in strong fundamentals, collaborative projects, and curiosity about what comes next." />
            <motion.div className="about-grid" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={entranceVariants}>
              <div className="about-visual">
                <figure className="workspace-photo">
                  <img src={`${import.meta.env.BASE_URL}images/developer-workspace.webp`} alt="A bright software developer workspace with a laptop, notebook, and desk essentials." width="1200" height="799" loading="lazy" decoding="async" />
                  <figcaption>Everyday tools for thoughtful engineering <span>Photography via Unsplash</span></figcaption>
                </figure>
              </div>
              <div className="about-copy">
                <p>I'm Kanigiri Mahathi, a Computer Science undergraduate at RGUKT RK Valley pursuing a B.Tech in Computer Science and Engineering with a minor in Quantum Technologies.</p>
                <p>My primary focus is Java Full Stack Development, Data Structures and Algorithms, and backend engineering. I enjoy understanding how applications work behind the scenes, designing database structures, building REST APIs, and developing intuitive user interfaces.</p>
                <p>Through projects and collaborative development experiences, I've gained practical exposure to Java, Spring Boot, React, Angular, PostgreSQL, Python, and modern development tools.</p>
                <p>Alongside software development, I am exploring Quantum Computing and Post-Quantum Cryptography. Through learning programs and project experience, I have developed an interest in quantum technologies and their potential applications in future computing and cybersecurity.</p>
                <p>I believe in learning by building, solving problems consistently, and improving through real-world development experiences.</p>
              </div>
            </motion.div>
            <div className="highlights-grid" aria-label="Career and learning highlights">
              {highlights.map(({ value, label, icon: Icon }) => (
                <article className="highlight-item" key={label}>
                  <span className="highlight-icon"><Icon size={18} /></span>
                  <span><strong>{value}</strong><small>{label}</small></span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="skills" className="section lavender">
          <div className="container">
            <SectionHeading eyebrow="02 / Skills" title="A toolkit built through practice." text="Project experience and continued learning across the full stack, grounded in core computer science." />
            <div className="skills-grid">
              {skillCategories.map((category, index) => {
                const Icon = category.icon
                return (
                  <motion.article className="skill-card" key={category.title} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} variants={entranceVariants} transition={{ delay: reduceMotion ? 0 : index * 0.06 }}>
                    <div className="skill-icon"><Icon size={21} /></div>
                    <h3>{category.title}</h3>
                    {category.description && <p className="skill-card-note">{category.description}</p>}
                    <div className="tag-list">{category.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
                  </motion.article>
                )
              })}
            </div>
          </div>
        </section>

        <section id="quantum" className="section quantum-section">
          <div className="container">
            <SectionHeading
              eyebrow="03 / Quantum interests"
              title="Exploring the Quantum Frontier"
              text="My interest in emerging technologies extends to Quantum Computing and Post-Quantum Cryptography. I enjoy exploring the fundamentals of quantum computing and understanding how quantum-resistant cryptographic approaches can contribute to future cybersecurity."
            />
            <motion.div className="quantum-intro-panel" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={entranceVariants}>
              <div className="quantum-focus-copy">
                <span className="quantum-minor-label">MINOR IN QUANTUM TECHNOLOGIES · RGUKT RK VALLEY</span>
                <h3>Quantum computing and post-quantum cryptography.</h3>
                <div className="quantum-focus-tags" aria-label="Quantum learning topics">
                  <span>Qubit fundamentals</span>
                  <span>Quantum circuits</span>
                  <span>LWE-based cryptography</span>
                </div>
              </div>
              <figure className="quantum-visual">
                <img src={`${import.meta.env.BASE_URL}images/quantum-circuit.svg`} alt="Quantum circuit illustration with qubit wires, gate symbols, and a controlled operation." width="720" height="440" loading="lazy" decoding="async" />
                <figcaption>Quantum concepts · learning and project exploration</figcaption>
              </figure>
            </motion.div>
            <div className="quantum-milestones-grid" aria-label="Quantum learning and project highlights">
              {quantumMilestones.map((milestone, index) => {
                const Icon = milestone.projectId ? Code2 : Award
                return (
                  <motion.article
                    className={`quantum-milestone${milestone.projectId ? ' quantum-project-milestone' : ''}`}
                    key={milestone.title}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={entranceVariants}
                    transition={{ delay: reduceMotion ? 0 : index * 0.05 }}
                  >
                    <span className="quantum-milestone-icon"><Icon size={18} /></span>
                    <div className="quantum-milestone-copy">
                      <span>{milestone.type}</span>
                      <h3>{milestone.title}</h3>
                      {milestone.description && <p>{milestone.description}</p>}
                      {milestone.projectId && <button type="button" onClick={() => goTo(milestone.projectId)}>Explore project <ArrowRight size={15} /></button>}
                    </div>
                  </motion.article>
                )
              })}
            </div>
          </div>
        </section>

        <section id="projects" className="section">
          <div className="container">
            <SectionHeading eyebrow="04 / Selected work" title="Built to solve real problems." text="A closer look at the problem, product direction, technical work, and my role in each project." />
            <div className="project-case-list">
              <ProjectCaseStudy project={projects[0]} index={0} featured />
              <div className="project-secondary-grid">
                {projects.slice(1).map((project, index) => (
                  <ProjectCaseStudy key={project.title} project={project} index={index + 1} wide={index === 2} />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="experience" className="section lavender">
          <div className="container experience-layout">
            <div>
              <SectionHeading eyebrow="05 / Experience" title="Industry exposure." />
            </div>
            <motion.article className="timeline-card" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} variants={entranceVariants}>
              <div className="timeline-marker"><BriefcaseBusiness size={20} /></div>
              <div className="experience-content">
                <div className="experience-header">
                  <div>
                    <span className="experience-org">Infosys Springboard · Internship 7.0</span>
                    <h3>Angular Full Stack Development</h3>
                    <p className="experience-program">Batch 3 · August 14, 2026 – October 20, 2026</p>
                  </div>
                  <time>8-member team</time>
                </div>
                <div className="experience-role-badges">
                  <span>Database Developer</span>
                  <span>Frontend Development Contributor</span>
                </div>
                <p>Participated in a team-based internship project with responsibility for database development initially, followed by Angular frontend contributions as the project progressed.</p>

                <div className="experience-responsibilities">
                  <h4>Technical Responsibilities</h4>
                  <ul className="responsibilities">
                    {[
                      'Designed and implemented PostgreSQL/Supabase database structures for policy-related data.',
                      'Worked on database connectivity and integration with backend services.',
                      'Collaborated with backend developers to align data models with application workflows.',
                      'Contributed to Angular components and user-facing frontend workflows.',
                      'Collaborated with an eight-member team without claiming overall team work as solely individual work.',
                    ].map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </div>

                <div className="internship-project">
                  <span className="experience-project-label">PROJECT DEVELOPED DURING INTERNSHIP – POLICYGPT</span>
                  <h4>PolicyGPT – AI-Powered Policy Search Engine</h4>
                  <p>PolicyGPT is an AI-powered policy search application built to make policy information easier to discover and retrieve. It combines Angular, backend processing, and structured PostgreSQL/Supabase data management.</p>
                  <p><strong>My contribution:</strong> database design and implementation initially, followed by frontend development. The complete application was developed collaboratively by the eight-member team.</p>
                  <div className="tag-list internship-tech">
                    {['Angular', 'Python', 'FastAPI', 'PostgreSQL', 'Supabase'].map((item) => <span key={item}>{item}</span>)}
                  </div>
                  <a className="github-button internship-repository" href="https://github.com/Springboard-mentor-304ap/PolicyGPT_Group_1" target="_blank" rel="noreferrer">
                    <GitHubIcon /> View PolicyGPT Repository <ExternalLink size={15} />
                  </a>
                </div>

                <div className="learning-outcomes">
                  <h4>Key Learning Outcomes</h4>
                  <p>Database design and integration, backend/database collaboration, Angular development, team-based delivery, and practical experience working on a structured full-stack application.</p>
                </div>

                {infosysCertificate && (
                  <button className="internship-certificate-button" type="button" onClick={() => setActiveCertificate(infosysCertificate)}>
                    <Award size={17} /> View Internship Certificate <ArrowRight size={16} />
                  </button>
                )}
              </div>
            </motion.article>
          </div>
        </section>

        <section id="achievements" className="section">
          <div className="container">
            <SectionHeading eyebrow="06 / Certifications & achievements" title="Milestones, made tangible." text="Verified learning, technical achievements, and hands-on experience—curated from the original certificates." />
            <motion.div className="rank-banner" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={entranceVariants}>
              <div className="rank-icon"><Trophy /></div>
              <div><span>Top 5 campus rank</span><strong>5th</strong><small>out of 50 students in a campus DSA screening assessment</small></div>
              <div className="overall-rank"><span>Overall rank</span><strong>78</strong><small>out of 355 students</small></div>
            </motion.div>
            <div className="certificate-gallery">
              <div className="certificate-gallery-heading">
                <div>
                  <span className="eyebrow">Learning &amp; recognition</span>
                  <h3>Certifications &amp; achievements</h3>
                </div>
                <span className="certificate-count">{visibleCertificates.length} certificates</span>
              </div>
              <div className="certificate-filters" role="group" aria-label="Filter certificates by category">
                {certificateFilters.map((category) => {
                  const count = category === 'All certificates'
                    ? certificates.length
                    : certificates.filter((certificate) => certificate.category === category).length
                  return (
                    <button
                      key={category}
                      type="button"
                      className={activeCertificateCategory === category ? 'active' : ''}
                      aria-pressed={activeCertificateCategory === category}
                      onClick={() => setActiveCertificateCategory(category)}
                    >
                      {category}<span>{count}</span>
                    </button>
                  )
                })}
              </div>
              <div className="certificate-grid">
                {visibleCertificates.map((certificate) => (
                  <CertificateCard key={certificate.id} certificate={certificate} onView={setActiveCertificate} entranceVariants={entranceVariants} />
                ))}
              </div>
            </div>
            <div className="achievement-grid">
              {achievements.map((achievement, index) => (
                <motion.article key={achievement} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} variants={entranceVariants}>
                  <div><Award size={18} /></div><p>{achievement}</p><span>{String(index + 1).padStart(2, '0')}</span>
                </motion.article>
              ))}
            </div>
            <motion.div className="education-card" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} variants={entranceVariants}>
              <div className="education-icon"><GraduationCap /></div>
              <div className="education-main">
                <span>Education</span>
                <h3>B.Tech — Computer Science and Engineering</h3>
                <p>Rajiv Gandhi University of Knowledge Technologies (RGUKT), RK Valley</p>
                <div className="education-meta"><span>Minor in Quantum Technologies</span><span>2024 – 2028</span><strong>CGPA: 9.3/10</strong></div>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="contact" className="contact-section">
          <div className="container">
            <motion.div className="contact-inner" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} variants={entranceVariants}>
              <span className="eyebrow">06 / Contact</span>
              <h2>Let’s build something meaningful.</h2>
              <p>I’m always open to thoughtful conversations about software engineering, full-stack projects, and quantum technology.</p>
              <div className="contact-actions">
                <a className="button primary" href={`mailto:${personal.email}`}><Mail size={17} /> Email me</a>
                <a className="button secondary" href={personal.linkedin} target="_blank" rel="noreferrer"><LinkedInIcon /> LinkedIn</a>
                <a className="button secondary" href={personal.github} target="_blank" rel="noreferrer"><GitHubIcon /> GitHub</a>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      {activeCertificate && <CertificateViewer key={activeCertificate.id} certificate={activeCertificate} onClose={closeCertificateViewer} />}

      <footer>
        <div className="container footer-inner">
          <button className="brand footer-brand" onClick={() => goTo('home')} aria-label="Back to top"><span>KM</span></button>
          <p>Designed &amp; Developed by Kanigiri Mahathi</p>
          <SocialLinks compact />
          <small>© {COPYRIGHT_YEAR} Kanigiri Mahathi</small>
        </div>
      </footer>
    </>
  )
}

export default App
