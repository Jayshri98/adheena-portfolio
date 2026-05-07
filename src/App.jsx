import { useState, useEffect, useRef } from 'react'
import { motion, useScroll, useTransform, useInView } from 'framer-motion'
import { ArrowUpRight, Mail, Phone, MapPin, Plus } from 'lucide-react'

// =====================================================================
// CONTENT
// =====================================================================

const NAV_LINKS = [
  { num: '01', label: 'Index', href: '#top' },
  { num: '02', label: 'Work', href: '#work' },
  { num: '03', label: 'Lab', href: '#lab' },
  { num: '04', label: 'About', href: '#about' },
  { num: '05', label: 'Contact', href: '#contact' },
]

const PROJECTS = [
  {
    id: 'NMB-001',
    num: '01',
    name: 'Nimbus',
    subtitle: 'Personalized Medicine Platform',
    company: 'Nimbus Healthcare',
    year: '2025—26',
    role: 'Sole Product Designer',
    type: 'Web + Mobile',
    description:
      'End-to-end design for a personalized medicine platform serving patients and healthcare providers. Simplified complex healthcare journeys, built a scalable design system, and delivered structured developer handoff.',
    metrics: [
      { value: '22%', label: 'Drop-off ↓' },
      { value: '18%', label: 'Task ↑' },
      { value: '30%', label: 'Onboarding' },
    ],
    tags: ['Healthcare', 'Design System', 'Multi-user'],
    image: null,
    confidential: true,
  },
  {
    id: 'LRN-002',
    num: '02',
    name: 'Learning Hub',
    subtitle: 'Course discovery & structured learning',
    company: 'Stackmod Innovations',
    year: '2024—25',
    role: 'UI/UX Designer',
    type: 'Web',
    description:
      'A course discovery and structured learning platform. Defined information architecture, modular components, and responsive layouts to make multi-level content predictable and navigable.',
    metrics: [
      { value: '12%', label: 'Conversion ↑' },
      { value: '∞', label: 'Modular' },
      { value: '6+', label: 'Levels' },
    ],
    tags: ['Education', 'IA', 'Responsive'],
    image: 'https://mir-s3-cdn-cf.behance.net/projects/404/511ed6216905481.6787cc2b6cef2.png',
    behanceUrl: 'https://www.behance.net/gallery/216905481/Logo-Brand-guideline-for-Stackup-Learning-hub',
  },
  {
    id: 'NVM-003',
    num: '03',
    name: 'NovaMed',
    subtitle: 'Digital prescription & medication management',
    company: 'Healthcare Tool',
    year: '2024',
    role: 'Product Designer',
    type: 'Web',
    description:
      'A digital prescription and medication management platform for pharmacists and doctors. Streamlined onboarding, simplified complex medical workflows, and structured user flows for clinical efficiency.',
    metrics: [
      { value: '2', label: 'Personas' },
      { value: '1st', label: 'B2B SaaS' },
      { value: '↓↓', label: 'Effort' },
    ],
    tags: ['Healthcare', 'B2B SaaS', 'Workflow'],
    image: null,
    confidential: true,
  },
]

const LAB_WORK = [
  {
    name: 'TutorsHub',
    type: 'Educational · Web',
    image: 'https://mir-s3-cdn-cf.behance.net/projects/404/ca778e242613495.Y3JvcCwzOTk5LDMxMjgsMCw0MzU.png',
    href: 'https://www.behance.net/gallery/242613495/TutorsHub-Website-Educational',
  },
  {
    name: 'Sports Engagement',
    type: 'Mobile · UI Design',
    image: 'https://mir-s3-cdn-cf.behance.net/projects/404/917cc1242612481.Y3JvcCwzNDIxLDI2NzYsNjcsMA.png',
    href: 'https://www.behance.net/gallery/242612481/Sports-Engagement-App-UI-Mobile-App-Design',
  },
  {
    name: 'University Site',
    type: 'Redesign · Web',
    image: 'https://mir-s3-cdn-cf.behance.net/projects/404/53a5a8242604699.Y3JvcCwzODM1LDMwMDAsMzMyLDA.png',
    href: 'https://www.behance.net/gallery/242604699/Redesign-University-Website',
  },
  {
    name: 'SmartFuel',
    type: 'Fuel & EV · Mobile',
    image: 'https://mir-s3-cdn-cf.behance.net/projects/404/a0ce4d232353265.Y3JvcCwxNDQwLDExMjYsMCwxMzA4OA.png',
    href: 'https://www.behance.net/gallery/232353265/SmartFuel-UI-Design-for-a-Fuel-EV-Station-Finder',
  },
  {
    name: 'Pety Insurance',
    type: 'Landing · Web',
    image: 'https://mir-s3-cdn-cf.behance.net/projects/404/e2ca12222319557.Y3JvcCwyNTU2LDIwMDAsMjIxLDA.png',
    href: 'https://www.behance.net/gallery/222319557/Pety-Pets-Insurance-Website-Landing-page',
  },
  {
    name: 'HandySquad',
    type: 'Service · Live site',
    image: 'https://mir-s3-cdn-cf.behance.net/projects/404/f07442204395941.Y3JvcCwzMDkwLDI0MTYsMCw1NDM.png',
    href: 'https://www.behance.net/gallery/204395941/HandySquad-Live-site-design-is-now-up-and-running',
  },
  {
    name: 'Insure',
    type: 'Insurance · Responsive',
    image: 'https://mir-s3-cdn-cf.behance.net/projects/404/b9f029195822871.Y3JvcCwxOTIwLDE1MDEsMCwyMjY2.png',
    href: 'https://www.behance.net/gallery/195822871/Insure-Insurance-Website-Responsive-Web-Design',
  },
  {
    name: 'Groove Tunes',
    type: 'Music · UI/UX',
    image: 'https://mir-s3-cdn-cf.behance.net/projects/404/41bb1a190510683.Y3JvcCwzNjIwLDI4MzIsMTA3LDA.png',
    href: 'https://www.behance.net/gallery/190510683/Music-Streaming-App-UIUX-Design-Groove-Tunes',
  },
]

const EXPERIENCE = [
  {
    role: 'Product Designer',
    company: 'Nimbus Healthcare',
    period: '2025 — 26',
    location: 'Bangalore',
    description: 'Sole designer leading research, UX, UI, and validation for a personalized medicine platform across web and mobile.',
  },
  {
    role: 'UI/UX Designer',
    company: 'Stackmod Innovations',
    period: '2024 — 25',
    location: 'Bangalore',
    description: 'Designed UX for service-based and learning platforms — improving navigation, usability, and conversion through scalable UI systems.',
  },
  {
    role: 'Freelance UI/UX Designer',
    company: 'Independent',
    period: '2023 — 24',
    location: 'Remote',
    description: 'End-to-end product design — research to final UI — for a range of clients and product types.',
  },
]

const CAPABILITIES = [
  ['User Research', 'Usability Testing', 'Information Architecture', 'User Flows'],
  ['Interaction Design', 'Journey Mapping', 'Heuristic Evaluation', 'Persona Creation'],
  ['Design Systems', 'Visual Design', 'Responsive Layouts', 'Prototyping'],
  ['Micro-interactions', 'Stakeholder Interviews', 'Competitive Analysis', 'Problem Framing'],
]

const TOOLS = ['Figma', 'FigJam', 'Miro', 'Adobe XD', 'Photoshop', 'Illustrator']

// =====================================================================
// HELPERS
// =====================================================================

function useTime() {
  const [time, setTime] = useState(() => new Date())
  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(id)
  }, [])
  return time.toLocaleTimeString('en-IN', {
    hour: '2-digit', minute: '2-digit', second: '2-digit',
    hour12: false, timeZone: 'Asia/Kolkata',
  })
}

// =====================================================================
// HEADER
// =====================================================================

function Header() {
  const time = useTime()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: scrolled ? 'rgba(11, 11, 12, 0.85)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px) saturate(120%)' : 'none',
        borderBottom: scrolled ? '1px solid var(--border-soft)' : '1px solid transparent',
      }}
    >
      <div className="px-5 md:px-8 py-4 flex items-center justify-between gap-4">
        {/* Logo block */}
        <a href="#top" className="flex items-center gap-3 group">
          <div className="w-7 h-7 bg-accent grid place-items-center group-hover:rotate-90 transition-transform duration-700">
            <span className="font-mono text-[11px] font-bold text-bg leading-none">A</span>
          </div>
          <div className="hidden sm:block leading-tight">
            <div className="spec text-text">Adheena Abdul Kader</div>
            <div className="spec-dim text-[9px] mt-0.5">Product Designer / 001</div>
          </div>
        </a>

        {/* Nav */}
        <nav className="hidden md:flex items-center gap-1 bordered-soft rounded-full px-1 py-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="spec px-3 py-1.5 hover:text-accent transition-colors duration-300 rounded-full"
            >
              <span className="text-text-dim mr-1.5">{link.num}</span>
              {link.label}
            </a>
          ))}
        </nav>

        {/* Status */}
        <div className="hidden sm:flex items-center gap-3 spec">
          <span className="w-1.5 h-1.5 rounded-full bg-accent pulse-dot" />
          <span>IST · {time}</span>
        </div>
      </div>
    </header>
  )
}

// =====================================================================
// HERO
// =====================================================================

function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, 150])
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section
      ref={ref}
      id="top"
      className="relative min-h-[100svh] pt-28 md:pt-32 pb-12 px-5 md:px-8 flex flex-col"
    >
      {/* Top crossbar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="grid grid-cols-12 gap-4 spec border-b border-border-soft pb-4"
      >
        <div className="col-span-6 md:col-span-3">
          <div className="spec-dim mb-1">[ N° ]</div>
          <div>2026 / Portfolio v1</div>
        </div>
        <div className="col-span-6 md:col-span-3">
          <div className="spec-dim mb-1">[ Loc ]</div>
          <div>Bangalore — IN</div>
        </div>
        <div className="hidden md:block md:col-span-3">
          <div className="spec-dim mb-1">[ Status ]</div>
          <div className="text-accent">● Open to opportunities</div>
        </div>
        <div className="hidden md:block md:col-span-3 text-right">
          <div className="spec-dim mb-1">[ Coordinates ]</div>
          <div>12.97°N, 77.59°E</div>
        </div>
      </motion.div>

      {/* Main display */}
      <motion.div
        style={{ y, opacity }}
        className="flex-1 flex flex-col justify-center my-12 md:my-20"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="spec mb-6 flex items-center gap-3"
        >
          <span className="w-8 h-px bg-text-dim" />
          <span>Product Designer / UI · UX</span>
        </motion.div>

        <h1 className="font-display-xl text-[16vw] md:text-[11.5vw] leading-[0.88] text-text">
          <motion.span
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="block"
          >
            Adheena
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="block"
          >
            Abdul <span className="text-accent">Kader<span className="font-display">.</span></span>
          </motion.span>
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="grid grid-cols-1 md:grid-cols-12 gap-6 mt-12 md:mt-16"
        >
          <div className="md:col-span-6">
            <div className="spec mb-3">[ Currently ]</div>
            <p className="text-xl md:text-2xl leading-[1.35] text-text text-balance" style={{ fontVariationSettings: "'opsz' 24, 'wght' 400" }}>
              Designing scalable web &amp; mobile products across healthcare,
              learning, and service platforms — focused on conversion, task
              completion, and user trust.
            </p>
          </div>
          <div className="md:col-span-4 md:col-start-9">
            <div className="spec mb-3">[ Specialty ]</div>
            <ul className="space-y-1.5 text-text-soft">
              <li className="flex items-baseline gap-3">
                <span className="text-accent">→</span>
                <span>Interaction design</span>
              </li>
              <li className="flex items-baseline gap-3">
                <span className="text-accent">→</span>
                <span>Information architecture</span>
              </li>
              <li className="flex items-baseline gap-3">
                <span className="text-accent">→</span>
                <span>Scalable design systems</span>
              </li>
              <li className="flex items-baseline gap-3">
                <span className="text-accent">→</span>
                <span>End-to-end product design</span>
              </li>
            </ul>
          </div>
        </motion.div>
      </motion.div>

      {/* Bottom crossbar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="flex items-end justify-between border-t border-border-soft pt-4"
      >
        <a
          href="#work"
          className="group inline-flex items-center gap-3 spec hover:text-accent transition-colors"
        >
          <span className="w-8 h-px bg-text-dim group-hover:bg-accent group-hover:w-14 transition-all duration-500" />
          <span>Selected Work / 03</span>
        </a>
        <div className="spec-dim hidden md:block">[ Scroll to begin ↓ ]</div>
      </motion.div>
    </section>
  )
}

// =====================================================================
// MARQUEE STRIP
// =====================================================================

function Marquee() {
  const items = ['Healthcare', 'Learning Platforms', 'Service Apps', 'Design Systems',
    'Mobile First', 'Component Libraries', 'B2B SaaS', 'Conversion Design']
  const list = [...items, ...items, ...items]
  return (
    <section className="bordered border-x-0 py-5 overflow-hidden bg-surface/30">
      <div className="flex animate-marquee whitespace-nowrap items-center">
        {list.map((item, i) => (
          <div key={i} className="flex items-center gap-6 mx-6 spec text-text">
            <span>{item}</span>
            <span className="text-accent">✦</span>
          </div>
        ))}
      </div>
    </section>
  )
}

// =====================================================================
// PROJECTS
// =====================================================================

function ProjectVisual({ project }) {
  if (project.image) {
    return (
      <div className="project-frame aspect-[4/3] w-full rounded-sm">
        <img
          src={project.image}
          alt={`${project.name} preview`}
          loading="lazy"
          className="w-full h-full object-cover"
          onError={(e) => { e.currentTarget.style.opacity = '0.2' }}
        />
        {/* Corner crosshairs */}
        <span className="absolute top-3 left-3 w-3 h-3 border-l border-t border-accent" />
        <span className="absolute top-3 right-3 w-3 h-3 border-r border-t border-accent" />
        <span className="absolute bottom-3 left-3 w-3 h-3 border-l border-b border-accent" />
        <span className="absolute bottom-3 right-3 w-3 h-3 border-r border-b border-accent" />
      </div>
    )
  }
  // Confidential placeholder — animated abstract design
  return (
    <div className="project-frame aspect-[4/3] w-full rounded-sm flex flex-col justify-between p-5 md:p-7">
      {/* Top row */}
      <div className="flex justify-between items-start spec">
        <span className="text-accent">● {project.id}</span>
        <span className="text-text-dim">CONFIDENTIAL</span>
      </div>

      {/* Center: animated geometric */}
      <div className="flex-1 flex items-center justify-center my-4 relative">
        <svg viewBox="0 0 200 120" className="w-full max-w-[280px]" fill="none">
          <defs>
            <linearGradient id={`grad-${project.id}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#C8FF3D" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#C8FF3D" stopOpacity="0" />
            </linearGradient>
          </defs>
          {/* Connected nodes representing user flow */}
          <line x1="20" y1="60" x2="80" y2="30" stroke="#C8FF3D" strokeWidth="0.8" strokeDasharray="2,3" opacity="0.6" />
          <line x1="20" y1="60" x2="80" y2="60" stroke="#C8FF3D" strokeWidth="0.8" opacity="0.8" />
          <line x1="20" y1="60" x2="80" y2="90" stroke="#C8FF3D" strokeWidth="0.8" strokeDasharray="2,3" opacity="0.6" />
          <line x1="80" y1="30" x2="140" y2="60" stroke="#C8FF3D" strokeWidth="0.8" opacity="0.8" />
          <line x1="80" y1="60" x2="140" y2="60" stroke="#C8FF3D" strokeWidth="1.2" />
          <line x1="80" y1="90" x2="140" y2="60" stroke="#C8FF3D" strokeWidth="0.8" opacity="0.8" />
          <line x1="140" y1="60" x2="180" y2="60" stroke="#C8FF3D" strokeWidth="1.2" />
          {/* Nodes */}
          <circle cx="20" cy="60" r="3.5" fill="#C8FF3D" />
          <circle cx="80" cy="30" r="2.5" fill="#0B0B0C" stroke="#C8FF3D" strokeWidth="1" />
          <circle cx="80" cy="60" r="2.5" fill="#0B0B0C" stroke="#C8FF3D" strokeWidth="1" />
          <circle cx="80" cy="90" r="2.5" fill="#0B0B0C" stroke="#C8FF3D" strokeWidth="1" />
          <circle cx="140" cy="60" r="3.5" fill="#0B0B0C" stroke="#C8FF3D" strokeWidth="1.2" />
          <circle cx="180" cy="60" r="4" fill="#C8FF3D" />
          {/* Labels */}
          <text x="20" y="78" textAnchor="middle" fill="#9A9AA1" fontSize="6" fontFamily="JetBrains Mono">START</text>
          <text x="180" y="78" textAnchor="middle" fill="#9A9AA1" fontSize="6" fontFamily="JetBrains Mono">SHIPPED</text>
        </svg>
      </div>

      {/* Bottom: project name as quasi-watermark */}
      <div className="flex items-end justify-between gap-3">
        <div className="font-display italic text-text-soft text-2xl md:text-3xl leading-none" style={{ fontVariationSettings: "'wght' 400, 'opsz' 32" }}>
          {project.name}
        </div>
        <span className="spec-dim">[ NDA ]</span>
      </div>
    </div>
  )
}

function ProjectRow({ project, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-15%' })

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : {}}
      transition={{ duration: 0.8 }}
      className="border-t border-border py-12 md:py-16"
    >
      {/* ID strip */}
      <div className="grid grid-cols-12 gap-4 mb-8 spec">
        <div className="col-span-2 md:col-span-1 text-text-dim">{project.num}</div>
        <div className="col-span-6 md:col-span-3">{project.id}</div>
        <div className="hidden md:block md:col-span-2">{project.year}</div>
        <div className="hidden md:block md:col-span-3">{project.role}</div>
        <div className="col-span-4 md:col-span-3 text-right">
          <span className="chip" style={{ padding: '3px 8px' }}>{project.type}</span>
        </div>
      </div>

      {/* Main content */}
      <div className="grid grid-cols-12 gap-6 md:gap-10">
        {/* Visual */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="col-span-12 md:col-span-6"
        >
          <ProjectVisual project={project} />
        </motion.div>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="col-span-12 md:col-span-6 flex flex-col"
        >
          <h3 className="font-display-lg text-5xl md:text-6xl lg:text-7xl text-text leading-[0.95]">
            {project.name}
          </h3>
          <p className="mt-3 text-text-soft text-lg" style={{ fontVariationSettings: "'wght' 400" }}>
            {project.subtitle}
          </p>

          <p className="mt-6 text-text-soft leading-relaxed text-base md:text-lg max-w-[52ch] text-pretty">
            {project.description}
          </p>

          {/* Metrics table */}
          <div className="mt-8 border-t border-border-soft">
            {project.metrics.map((m, i) => (
              <div
                key={i}
                className="flex justify-between items-baseline py-3 border-b border-border-soft"
              >
                <span className="spec">{m.label}</span>
                <span className="font-display-md text-2xl md:text-3xl text-text tabular-nums">
                  {m.value}
                </span>
              </div>
            ))}
          </div>

          {/* Tags */}
          <div className="mt-6 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span key={tag} className="chip">{tag}</span>
            ))}
          </div>

          {/* Behance link if available */}
          {project.behanceUrl && (
            <a
              href={project.behanceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 spec hover:text-accent transition-colors w-fit"
            >
              <span className="link-rule">View on Behance</span>
              <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
            </a>
          )}
        </motion.div>
      </div>
    </motion.article>
  )
}

function Projects() {
  return (
    <section id="work" className="px-5 md:px-8 py-20 md:py-32 max-w-[1500px] mx-auto">
      {/* Section header */}
      <div className="grid grid-cols-12 gap-4 mb-12 md:mb-16">
        <div className="col-span-12 md:col-span-5">
          <div className="spec mb-3">§ 02 — Selected Work</div>
          <h2 className="font-display-lg text-5xl md:text-7xl text-text leading-[0.95]">
            Things I've{' '}
            <span className="text-text-dim">shipped<span className="text-accent">.</span></span>
          </h2>
        </div>
        <div className="col-span-12 md:col-span-5 md:col-start-8 self-end">
          <p className="text-text-soft text-base md:text-lg leading-relaxed text-pretty">
            Three flagship projects spanning healthcare, learning, and clinical workflows —
            shipped end-to-end as the only designer on the team.
          </p>
        </div>
      </div>

      {/* Projects */}
      <div>
        {PROJECTS.map((p, i) => (
          <ProjectRow key={p.id} project={p} index={i} />
        ))}
        <div className="border-t border-border" />
      </div>
    </section>
  )
}

// =====================================================================
// LAB / FREELANCE
// =====================================================================

function LabCard({ work, index }) {
  return (
    <motion.a
      href={work.href}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-5%' }}
      transition={{ duration: 0.7, delay: (index % 4) * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="group block"
    >
      <div className="project-frame aspect-[4/3] w-full rounded-sm">
        <img
          src={work.image}
          alt={work.name}
          loading="lazy"
          className="w-full h-full object-cover"
          onError={(e) => { e.currentTarget.style.opacity = '0.2' }}
        />
        <div className="absolute inset-0 bg-bg/0 group-hover:bg-bg/20 transition-colors duration-500" />
        <div className="absolute top-3 left-3 spec text-text">
          {String(index + 1).padStart(2, '0')}
        </div>
        <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-accent grid place-items-center opacity-0 group-hover:opacity-100 -translate-y-1 group-hover:translate-y-0 transition-all duration-500">
          <ArrowUpRight className="w-4 h-4 text-bg" strokeWidth={2} />
        </div>
      </div>
      <div className="mt-3 flex items-baseline justify-between gap-2">
        <h3 className="font-display-md text-lg md:text-xl text-text group-hover:text-accent transition-colors">
          {work.name}
        </h3>
      </div>
      <div className="spec mt-1">{work.type}</div>
    </motion.a>
  )
}

function Lab() {
  return (
    <section id="lab" className="px-5 md:px-8 py-20 md:py-32 max-w-[1500px] mx-auto">
      <div className="grid grid-cols-12 gap-4 mb-12 md:mb-16">
        <div className="col-span-12 md:col-span-5">
          <div className="spec mb-3">§ 03 — The Lab</div>
          <h2 className="font-display-lg text-5xl md:text-7xl text-text leading-[0.95]">
            Selected{' '}
            <span className="text-text-dim">freelance<span className="text-accent">.</span></span>
          </h2>
        </div>
        <div className="col-span-12 md:col-span-5 md:col-start-8 self-end">
          <p className="text-text-soft text-base md:text-lg leading-relaxed text-pretty">
            Personal experiments and freelance commissions — a window into how I explore
            ideas across industries.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
        {LAB_WORK.map((w, i) => (
          <LabCard key={w.href} work={w} index={i} />
        ))}
      </div>

      <div className="mt-12 flex justify-center">
        <a
          href="https://www.behance.net/adheenashafeek"
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-3 bordered rounded-full px-5 py-3 spec hover:bg-accent hover:text-bg hover:border-accent transition-all duration-500"
        >
          <span>Full archive · Behance</span>
          <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.5} />
        </a>
      </div>
    </section>
  )
}

// =====================================================================
// ABOUT
// =====================================================================

function About() {
  return (
    <section
      id="about"
      className="px-5 md:px-8 py-20 md:py-32 max-w-[1500px] mx-auto"
    >
      <div className="grid grid-cols-12 gap-4 mb-12 md:mb-16">
        <div className="col-span-12 md:col-span-5">
          <div className="spec mb-3">§ 04 — About</div>
          <h2 className="font-display-lg text-5xl md:text-7xl text-text leading-[0.95]">
            The{' '}
            <span className="text-text-dim">designer<span className="text-accent">.</span></span>
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6 md:gap-10">
        {/* Portrait */}
        <div className="col-span-12 md:col-span-5">
          <motion.figure
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="md:sticky md:top-28"
          >
            <div className="project-frame aspect-[4/5] rounded-sm">
              <img
                src="/portrait.jpg"
                alt="Adheena Abdul Kader, Product Designer based in Bangalore"
                className="w-full h-full object-cover"
              />
              <span className="absolute top-3 left-3 w-3 h-3 border-l border-t border-accent" />
              <span className="absolute top-3 right-3 w-3 h-3 border-r border-t border-accent" />
              <span className="absolute bottom-3 left-3 w-3 h-3 border-l border-b border-accent" />
              <span className="absolute bottom-3 right-3 w-3 h-3 border-r border-b border-accent" />
            </div>
            {/* Caption strip */}
            <figcaption className="mt-4 grid grid-cols-2 gap-4 spec border-t border-border-soft pt-4">
              <div>
                <div className="spec-dim">[ Subject ]</div>
                <div className="text-text">Adheena Abdul Kader</div>
              </div>
              <div className="text-right">
                <div className="spec-dim">[ Captured ]</div>
                <div className="text-text">2025 / BLR</div>
              </div>
            </figcaption>
          </motion.figure>
        </div>

        {/* Bio + capabilities */}
        <div className="col-span-12 md:col-span-6 md:col-start-7">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="font-display-md text-2xl md:text-4xl text-text leading-[1.2] text-balance"
          >
            I design <span className="text-accent">end-to-end</span> — research, UX, UI,
            validation. The work I'm proudest of cuts complexity for people in moments
            that <em className="not-italic underline decoration-accent decoration-2 underline-offset-4">actually matter</em>:
            medical decisions, learning, getting things done.
          </motion.p>

          <p className="mt-8 text-text-soft text-base md:text-lg leading-relaxed text-pretty">
            Two years deep in interaction design, information architecture, and design
            systems. I work on whole flows — not just screens — and I write specs developers
            can build from without back-and-forth. Currently based in Bangalore, India.
          </p>

          {/* Stats */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-8 pt-8 border-t border-border">
            {[
              { value: '2+', label: 'Years' },
              { value: '3', label: 'Industries' },
              { value: '22%', label: 'Drop-off ↓' },
              { value: '12%', label: 'Conv. ↑' },
            ].map((s) => (
              <div key={s.label}>
                <div className="font-display-md text-4xl md:text-5xl text-text tabular-nums">{s.value}</div>
                <div className="spec mt-2">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Capabilities matrix */}
          <div className="mt-16">
            <div className="spec mb-5 flex items-center gap-3">
              <Plus className="w-3 h-3 text-accent" strokeWidth={2} />
              <span>Capabilities matrix</span>
            </div>
            <div className="bordered rounded-sm overflow-hidden">
              {CAPABILITIES.map((row, i) => (
                <div
                  key={i}
                  className="grid grid-cols-2 md:grid-cols-4 border-b border-border last:border-b-0"
                >
                  {row.map((cap) => (
                    <div
                      key={cap}
                      className="px-4 py-3 spec text-text border-r border-border last:border-r-0 hover:bg-surface hover:text-accent transition-colors"
                    >
                      {cap}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Tools */}
          <div className="mt-12">
            <div className="spec mb-5 flex items-center gap-3">
              <Plus className="w-3 h-3 text-accent" strokeWidth={2} />
              <span>Toolset</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {TOOLS.map((tool) => (
                <span key={tool} className="chip text-text">{tool}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// =====================================================================
// EXPERIENCE
// =====================================================================

function Experience() {
  return (
    <section className="px-5 md:px-8 py-20 md:py-28 max-w-[1500px] mx-auto">
      <div className="spec mb-8">§ 04.5 — Experience log</div>
      <div className="bordered rounded-sm overflow-hidden">
        {EXPERIENCE.map((exp, i) => (
          <motion.div
            key={exp.company}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.05 }}
            className="grid grid-cols-12 gap-4 px-5 md:px-8 py-6 md:py-8 border-b border-border last:border-b-0 hover:bg-surface/40 transition-colors group"
          >
            <div className="col-span-12 md:col-span-2 spec">{exp.period}</div>
            <div className="col-span-12 md:col-span-4">
              <div className="font-display-md text-xl md:text-2xl text-text">{exp.role}</div>
              <div className="spec mt-1 text-accent">{exp.company}</div>
            </div>
            <div className="col-span-12 md:col-span-5 text-text-soft text-sm md:text-base leading-relaxed">
              {exp.description}
            </div>
            <div className="col-span-12 md:col-span-1 spec md:text-right text-text-dim">
              {exp.location}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

// =====================================================================
// CONTACT
// =====================================================================

function Contact() {
  return (
    <section
      id="contact"
      className="relative px-5 md:px-8 py-20 md:py-32 max-w-[1500px] mx-auto"
    >
      <div className="spec mb-8">§ 05 — Contact</div>

      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-15%' }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="font-display-xl text-[14vw] md:text-[9vw] leading-[0.92] text-text text-balance"
      >
        Let's build{' '}
        <span className="text-accent">something</span>
        <br />
        <span className="text-text-dim">that matters</span>
        <span className="text-accent">.</span>
      </motion.h2>

      <div className="grid grid-cols-12 gap-6 md:gap-10 mt-16 md:mt-24">
        {/* Primary CTA */}
        <div className="col-span-12 md:col-span-7">
          <div className="spec mb-4">[ Primary ]</div>
          <a
            href="mailto:adheenaadhu12@gmail.com"
            className="group block bordered rounded-sm p-6 md:p-8 hover:border-accent transition-all duration-500"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="spec text-text-dim mb-2">Send a brief →</div>
                <div className="font-display-md text-2xl md:text-4xl text-text break-all group-hover:text-accent transition-colors">
                  adheenaadhu12@gmail.com
                </div>
              </div>
              <ArrowUpRight className="w-8 h-8 md:w-12 md:h-12 text-text-soft group-hover:text-accent shrink-0 transition-all duration-500 group-hover:rotate-45" strokeWidth={1.25} />
            </div>
          </a>

          <div className="grid grid-cols-2 gap-3 md:gap-4 mt-4">
            <a
              href="https://www.linkedin.com/in/adheena-abdul-kader-73840925b"
              target="_blank"
              rel="noopener noreferrer"
              className="group bordered rounded-sm p-5 hover:border-accent transition-colors"
            >
              <div className="spec text-text-dim mb-2">[ Network ]</div>
              <div className="flex items-center justify-between">
                <span className="font-display-md text-xl md:text-2xl text-text group-hover:text-accent transition-colors">LinkedIn</span>
                <ArrowUpRight className="w-5 h-5 text-text-soft group-hover:text-accent transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.5} />
              </div>
            </a>
            <a
              href="https://www.behance.net/adheenashafeek"
              target="_blank"
              rel="noopener noreferrer"
              className="group bordered rounded-sm p-5 hover:border-accent transition-colors"
            >
              <div className="spec text-text-dim mb-2">[ Portfolio ]</div>
              <div className="flex items-center justify-between">
                <span className="font-display-md text-xl md:text-2xl text-text group-hover:text-accent transition-colors">Behance</span>
                <ArrowUpRight className="w-5 h-5 text-text-soft group-hover:text-accent transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.5} />
              </div>
            </a>
          </div>
        </div>

        {/* Direct info table */}
        <div className="col-span-12 md:col-span-4 md:col-start-9">
          <div className="spec mb-4">[ Direct ]</div>
          <div className="bordered rounded-sm overflow-hidden">
            <a
              href="tel:+917034822788"
              className="flex items-center gap-3 px-4 py-4 border-b border-border hover:bg-surface group transition-colors"
            >
              <Phone className="w-4 h-4 text-accent shrink-0" strokeWidth={1.5} />
              <div>
                <div className="spec-dim">Mobile</div>
                <div className="text-text font-mono text-sm group-hover:text-accent transition-colors">+91 70348 22788</div>
              </div>
            </a>
            <a
              href="mailto:adheenaadhu12@gmail.com"
              className="flex items-center gap-3 px-4 py-4 border-b border-border hover:bg-surface group transition-colors"
            >
              <Mail className="w-4 h-4 text-accent shrink-0" strokeWidth={1.5} />
              <div className="min-w-0">
                <div className="spec-dim">Email</div>
                <div className="text-text font-mono text-sm group-hover:text-accent transition-colors break-all">adheenaadhu12@gmail.com</div>
              </div>
            </a>
            <div className="flex items-center gap-3 px-4 py-4">
              <MapPin className="w-4 h-4 text-accent shrink-0" strokeWidth={1.5} />
              <div>
                <div className="spec-dim">Location</div>
                <div className="text-text font-mono text-sm">Bangalore, IN</div>
              </div>
            </div>
          </div>

          <div className="mt-6 spec">
            <div className="flex items-center gap-2 text-accent">
              <span className="w-1.5 h-1.5 rounded-full bg-accent pulse-dot" />
              <span>Open to opportunities · 2026</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// =====================================================================
// FOOTER
// =====================================================================

function Footer() {
  const time = useTime()
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-border mt-12 px-5 md:px-8 py-8">
      <div className="max-w-[1500px] mx-auto grid grid-cols-12 gap-4">
        <div className="col-span-12 md:col-span-3 spec">
          <div className="spec-dim mb-1">[ © ]</div>
          {year} Adheena Abdul Kader
        </div>
        <div className="col-span-6 md:col-span-3 spec">
          <div className="spec-dim mb-1">[ Built with ]</div>
          React · Vite · Motion
        </div>
        <div className="col-span-6 md:col-span-3 spec">
          <div className="spec-dim mb-1">[ Local time ]</div>
          IST · {time}
        </div>
        <div className="col-span-12 md:col-span-3 spec md:text-right">
          <div className="spec-dim mb-1">[ EOF ]</div>
          End of file ▮
        </div>
      </div>
    </footer>
  )
}

// =====================================================================
// MAIN APP
// =====================================================================

export default function App() {
  return (
    <div className="min-h-screen bg-bg text-text">
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Projects />
        <Lab />
        <About />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
