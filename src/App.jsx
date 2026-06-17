import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import ctaIconAnimation from '../wired-outline-3090-document-letter-hover-pinch.json'

gsap.registerPlugin(ScrollTrigger)

const projects = [
  {
    image: '/images/residence-01.avif',
    title: 'Quiet Form',
    type: 'Residence',
    location: 'Lagos, NG',
  },
  {
    image: '/images/residence-02.avif',
    title: 'Material Warmth',
    type: 'Interior',
    location: 'Accra, GH',
  },
  {
    image: '/images/residence-03.avif',
    title: 'Measured Light',
    type: 'Residential',
    location: 'Abuja, NG',
  },
  {
    image: '/images/residence-04.avif',
    title: 'Open Courtyard',
    type: 'Hospitality',
    location: 'Cape Town, ZA',
  },
  {
    image: '/images/residence-05.avif',
    title: 'Soft Geometry',
    type: 'Residential',
    location: 'Kigali, RW',
  },
  {
    image: '/images/residence-06.avif',
    title: 'Living Edge',
    type: 'Residential',
    location: 'Nairobi, KE',
  },
]

const showcaseProjects = [
  {
    image: '/images/project-01.avif',
    location: 'Paris, France',
    year: '2021',
    title: 'Courtyard Study',
  },
  {
    image: '/images/project-02.avif',
    location: 'Lisbon, Portugal',
    year: '2022',
    title: 'Stone House',
  },
  {
    image: '/images/project-03.avif',
    location: 'Marrakesh, Morocco',
    year: '2023',
    title: 'Dune Rooms',
  },
  {
    image: '/images/project-04.avif',
    location: 'Lagos, Nigeria',
    year: '2024',
    title: 'Atrium Line',
  },
  {
    image: '/images/project-05.avif',
    location: 'Accra, Ghana',
    year: '2025',
    title: 'Soft Frame',
  },
  {
    image: '/images/project-06.avif',
    location: 'Cape Town, South Africa',
    year: '2025',
    title: 'Horizon Villa',
  },
  {
    image: '/images/project-07.avif',
    location: 'Nairobi, Kenya',
    year: '2026',
    title: 'Threshold House',
  },
]

const showcaseColumns = [
  showcaseProjects.filter((_, index) => index % 2 === 0),
  showcaseProjects.filter((_, index) => index % 2 === 1),
]

const teamStatement =
  'Behind every space we design is a team of 50+ architects, designers, project leads & craftspeople working across continents to make built environments that matter.'

const teamMembers = [
  {
    image: '/images/team-01.avif',
    name: 'Amara Okeke',
    role: 'Founding Architect',
  },
  {
    image: '/images/team-02.avif',
    name: 'Elias Moreau',
    role: 'Design Director',
  },
  {
    image: '/images/team-03.avif',
    name: 'Mira Hassan',
    role: 'Interior Lead',
  },
  {
    image: '/images/team-04.avif',
    name: 'Jonas Reid',
    role: 'Project Architect',
  },
  {
    image: '/images/team-05.avif',
    name: 'Nia Mensah',
    role: 'Material Strategist',
  },
  {
    image: '/images/team-06.avif',
    name: 'Theo Laurent',
    role: 'Site & Delivery Lead',
  },
]

const ctaWords = ['shape', 'build', 'carve', 'decorate', 'design']
const ctaMailHref = 'mailto:studio@nemuca.com?subject=Project%20enquiry'

function moveProjectCursor(event) {
  const bounds = event.currentTarget.getBoundingClientRect()
  event.currentTarget.style.setProperty('--cursor-x', `${event.clientX - bounds.left}px`)
  event.currentTarget.style.setProperty('--cursor-y', `${event.clientY - bounds.top}px`)
}

function HouseMark() {
  return (
    <svg
      className="house-svg"
      viewBox="0 0 1024 1024"
      role="img"
      aria-label="Nemuca house mark"
    >
      <defs>
        <clipPath id="door-clip">
          <path d="M459 711V574A53 53 0 0 1 565 574V711Z" />
        </clipPath>
        <filter id="mark-glow" x="-35%" y="-45%" width="170%" height="190%">
          <feGaussianBlur stdDeviation="15" result="blur" />
          <feFlood floodColor="#F5F5F5" floodOpacity=".5" result="color" />
          <feComposite in="color" in2="blur" operator="in" result="glow" />
          <feMerge>
            <feMergeNode in="glow" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <g className="house-art" filter="url(#mark-glow)">
        <image
          className="door-image"
          href={projects[0].image}
          x="420"
          y="515"
          width="184"
          height="220"
          preserveAspectRatio="xMidYMid slice"
          clipPath="url(#door-clip)"
        />
        <g className="house-outline" fill="none">
          <path
            className="house-path"
            d="M242 710H343V495H280L512 328L603 396V348H679V447L744 494H681V710H781"
          />
        </g>
        <path
          className="door-shape"
          d="M459 711V574A53 53 0 0 1 565 574V711Z"
        />
        <g className="door-glints" clipPath="url(#door-clip)">
          <rect x="405" y="500" width="24" height="260" />
          <rect x="450" y="500" width="8" height="260" />
        </g>
      </g>
    </svg>
  )
}

function HeaderHouseMark() {
  return (
    <svg
      className="header-house-mark"
      viewBox="220 300 590 440"
      aria-hidden="true"
    >
      <path
        d="M242 710H343V495H280L512 328L603 396V348H679V447L744 494H681V710H781"
        fill="none"
      />
      <path
        d="M459 711V574A53 53 0 0 1 565 574V711"
        fill="none"
      />
    </svg>
  )
}

function HeroWordmark() {
  return (
    <svg
      className="editorial-wordmark"
      viewBox="0 0 1000 280"
      preserveAspectRatio="none"
      role="img"
      aria-label="Nemuca"
    >
      <text
        x="500"
        y="235"
        textAnchor="middle"
        textLength="960"
        lengthAdjust="spacingAndGlyphs"
      >
        {'NEMUCA'.split('').map((letter, index) => (
          <tspan key={`${letter}-${index}`}>
            {letter}
          </tspan>
        ))}
      </text>
    </svg>
  )
}

function App() {
  const app = useRef(null)
  const lenisRef = useRef(null)
  const ctaIcon = useRef(null)
  const ctaAnimation = useRef(null)
  const ctaTap = useRef({ count: 0, timer: null, hideTimer: null })
  const [ctaWordIndex, setCtaWordIndex] = useState(0)
  const [showIconCredit, setShowIconCredit] = useState(false)

  useEffect(() => {
    if (!ctaIcon.current) {
      return undefined
    }

    let isMounted = true
    let animation = null
    const tapState = ctaTap.current
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    import('lottie-web/build/player/lottie_light').then((module) => {
      if (!isMounted || !ctaIcon.current) {
        return
      }

      const lottie = module.default ?? module
      animation = lottie.loadAnimation({
        container: ctaIcon.current,
        renderer: 'svg',
        loop: false,
        autoplay: !reduceMotion,
        animationData: ctaIconAnimation,
      })

      ctaAnimation.current = animation

      if (reduceMotion) {
        animation.goToAndStop(90, true)
      }
    })

    return () => {
      isMounted = false
      window.clearTimeout(tapState.timer)
      window.clearTimeout(tapState.hideTimer)
      animation?.destroy()
      ctaAnimation.current = null
    }
  }, [])

  const playCtaHover = () => {
    ctaAnimation.current?.playSegments([100, 190], true)
  }

  const resetCtaHover = () => {
    ctaAnimation.current?.playSegments([200, 230], true)
  }

  const handleCtaIconClick = (event) => {
    event.preventDefault()
    window.clearTimeout(ctaTap.current.timer)
    window.clearTimeout(ctaTap.current.hideTimer)

    ctaTap.current.count += 1

    if (ctaTap.current.count >= 3) {
      ctaTap.current.count = 0
      setShowIconCredit(true)
      ctaTap.current.hideTimer = window.setTimeout(() => {
        setShowIconCredit(false)
      }, 3200)
      return
    }

    ctaTap.current.timer = window.setTimeout(() => {
      const shouldOpenMail = ctaTap.current.count === 1
      ctaTap.current.count = 0

      if (shouldOpenMail) {
        window.location.href = ctaMailHref
      }
    }, 420)
  }

  const scrollToTop = (event) => {
    event.preventDefault()
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, {
        duration: 1.7,
        force: true,
        lock: false,
      })
      return
    }

    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCtaWordIndex((index) => (index + 1) % ctaWords.length)
    }, 1250)

    return () => window.clearInterval(interval)
  }, [])

  useLayoutEffect(() => {
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    if (reduceMotion) {
      document.documentElement.classList.add('reduced-motion')
      return undefined
    }

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      wheelMultiplier: 0.9,
    })
    lenisRef.current = lenis
    const updateLenis = (time) => lenis.raf(time * 1000)
    const unlockIntro = () => {
      document.documentElement.classList.remove('intro-locked')
      document.body.classList.remove('intro-locked')
      lenis.start()
      ScrollTrigger.refresh()
    }

    document.documentElement.classList.add('intro-locked')
    document.body.classList.add('intro-locked')
    lenis.stop()
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add(updateLenis)
    gsap.ticker.lagSmoothing(0)

    const ctx = gsap.context(() => {
      const housePath = document.querySelector('.house-path')
      const pathLength = housePath.getTotalLength()

      gsap.set(housePath, {
        strokeDasharray: pathLength,
        strokeDashoffset: pathLength,
      })
      gsap.set('.door-shape', {
        scaleY: 0,
        transformOrigin: '50% 100%',
      })
      gsap.set('.door-image', { opacity: 0 })
      gsap.set('.door-glints', { x: -150, opacity: 0 })
      gsap.set('.brand-letter', { yPercent: -145, opacity: 0 })
      gsap.set('.site-header', { opacity: 0, y: -12 })
      gsap.set('.hero-header', { opacity: 0, y: -12 })
      gsap.set('.portal-continuation', {
        scale: 1.5,
        opacity: 0,
      })
      gsap.set('.portal-project-label', { opacity: 0, y: 24 })
      gsap.set('.portal-revealer', {
        clipPath: 'polygon(49.5% 50%, 50.5% 50%, 50.5% 50%, 49.5% 50%)',
      })

      const intro = gsap.timeline({ delay: 0.15 })
      intro
        .to(housePath, {
          strokeDashoffset: 0,
          duration: 2.15,
          ease: 'power2.inOut',
        })
        .to(
          '.door-shape',
          { scaleY: 1, duration: 0.75, ease: 'power3.out' },
          '-=0.35',
        )
        .to(
          '.brand-letter',
          {
            yPercent: 0,
            opacity: 1,
            duration: 1.25,
            stagger: 0.055,
            ease: 'elastic.out(1, 0.58)',
          },
          '-=0.2',
        )
        .to('.scroll-cue', { opacity: 1, duration: 0.6 }, '-=0.4')
        .call(unlockIntro)

      const portal = gsap.timeline({
        scrollTrigger: {
          trigger: '.portal-section',
          start: 'top top',
          end: () => `+=${window.innerHeight * 10.5}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      })

      portal
        .to(
          '.brand-name, .brand-subtitle, .scroll-cue',
          { opacity: 0, duration: 0.12 },
          0,
        )
        .to(
          '.door-shape',
          { fill: '#121212', duration: 0.15, ease: 'none' },
          0.03,
        )
        .to(
          '.door-image',
          { opacity: 1, duration: 0.18, ease: 'none' },
          0.08,
        )
        .to(
          '.door-glints',
          { x: 240, opacity: 0.65, duration: 0.42, ease: 'none' },
          0.1,
        )
        .to(
          '.house-visual',
          {
            scale: 17,
            transformOrigin: '50% 63%',
            duration: 0.72,
            ease: 'power2.in',
          },
          0.08,
        )
        .to(
          '.portal-continuation',
          {
            opacity: 1,
            scale: 1.03,
            duration: 0.2,
            ease: 'none',
          },
          0.68,
        )
        .to('.house-visual', { opacity: 0, duration: 0.12 }, 0.78)
        .to(
          '.portal-project-label',
          { opacity: 1, y: 0, duration: 0.15 },
          0.82,
        )
        .to(
          '.site-header',
          { opacity: 1, y: 0, duration: 0.15 },
          0.82,
        )
        .to(
          '.portal-revealer',
          {
            clipPath: 'polygon(49.5% 0%, 50.5% 0%, 50.5% 100%, 49.5% 100%)',
            duration: 0.2,
            ease: 'none',
          },
          1,
        )
        .to(
          '.portal-revealer',
          {
            clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
            duration: 0.3,
            ease: 'none',
          },
          1.2,
        )
        .to(
          '.portal-project-label',
          { opacity: 0, y: -20, duration: 0.15 },
          1.05,
        )

      const frames = gsap.utils.toArray('.gallery-image')
      const labels = gsap.utils.toArray('.project-label')

      gsap.set(frames, {
        clipPath: 'polygon(50% 50%, 50% 50%, 50% 50%, 50% 50%)',
        scale: 0,
      })
      gsap.set(labels, { opacity: 0, y: 24 })
      gsap.set('.gallery-outro-copy', { scale: 0 })
      gsap.set('.gallery-end', { autoAlpha: 0 })
      gsap.set('.project-heading', {
        autoAlpha: 0,
        filter: 'blur(14px)',
        y: 42,
      })
      gsap.set('.project-column-secondary', { y: 0 })

      frames.forEach((frame, index) => {
        portal
          .to(frame, {
            clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
            scale: 1,
            duration: index === 0 ? 1.15 : 0.68,
            ease: 'power3.inOut',
          })
          .to(
            labels[index],
            { opacity: 1, y: 0, duration: 0.18 },
            '-=0.14',
          )
          .to({}, { duration: index === 0 ? 0.12 : 0.08 })

        if (index < frames.length - 1) {
          portal.to(labels[index], {
            opacity: 0,
            y: -20,
            duration: 0.16,
          })
        }
      })

      portal
        .to(labels.at(-1), { opacity: 0, y: -20, duration: 0.15 })
        .to('.gallery-outro-copy', {
          scale: 1,
          duration: 1.15,
          ease: 'power3.inOut',
        })
        .set('.gallery-end', { autoAlpha: 1 })
        .to('.site-header', { opacity: 0, y: -12, duration: 0.15 }, 'split')
        .set(
          ['.gallery-images', '.portal-revealer'],
          { autoAlpha: 0 },
        )
        .to(
          '.gallery-outro-left',
          { xPercent: -100, duration: 0.85, ease: 'power3.inOut' },
          'split',
        )
        .to(
          '.gallery-outro-right',
          { xPercent: 100, duration: 0.85, ease: 'power3.inOut' },
          'split',
        )
        .fromTo(
          '.editorial-hero',
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.35 },
          'split+=0.35',
        )
        .to(
          '.hero-header',
          { opacity: 1, y: 0, duration: 0.2 },
          'split+=0.45',
        )

      gsap.to('.project-heading', {
        autoAlpha: 1,
        filter: 'blur(2px)',
        y: 0,
        duration: 0.9,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.project-showcase',
          start: 'top 78%',
          end: 'top 35%',
          scrub: true,
        },
      })

      gsap.fromTo(
        '.project-column-primary',
        { y: 0 },
        {
          y: '-18vh',
          ease: 'none',
          scrollTrigger: {
            trigger: '.project-grid',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      )

      gsap.fromTo(
        '.project-column-secondary',
        { y: 0 },
        {
          y: '105vh',
          ease: 'none',
          scrollTrigger: {
            trigger: '.project-grid',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      )

      gsap.utils.toArray('.showcase-image img').forEach((image) => {
        gsap.fromTo(
          image,
          { yPercent: -9 },
          {
            yPercent: 9,
            ease: 'none',
            scrollTrigger: {
              trigger: image.closest('.showcase-card'),
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        )
      })

      gsap.to('.team-word', {
        color: '#121212',
        opacity: 1,
        stagger: 0.045,
        ease: 'none',
        scrollTrigger: {
          trigger: '.team-intro',
          start: 'top 68%',
          end: 'bottom 45%',
          scrub: true,
        },
      })

      gsap.to('.team-track', {
        x: () => {
          const track = document.querySelector('.team-track')
          return -(track.scrollWidth - window.innerWidth + window.innerWidth * 0.08)
        },
        ease: 'none',
        scrollTrigger: {
          trigger: '.team-viewport',
          start: 'top top',
          end: () => `+=${window.innerWidth * 2.8}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      })

      gsap.utils.toArray('.team-card img').forEach((image) => {
        gsap.fromTo(
          image,
          { xPercent: -4 },
          {
            xPercent: 4,
            ease: 'none',
            scrollTrigger: {
              trigger: '.team-viewport',
              start: 'top top',
              end: () => `+=${window.innerWidth * 2.8}`,
              scrub: true,
            },
          },
        )
      })

      gsap.utils.toArray('.team-card').forEach((card, index) => {
        gsap.to(card, {
          '--team-shift': index % 2 === 0 ? '4vh' : '-4vh',
          ease: 'none',
          scrollTrigger: {
            trigger: '.team-viewport',
            start: 'top top',
            end: () => `+=${window.innerWidth * 2.8}`,
            scrub: true,
          },
        })
      })

      gsap.fromTo(
        '.footer-wordmark',
        { yPercent: 14, opacity: 0.78 },
        {
          yPercent: 0,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.studio-footer',
            start: 'top 80%',
            end: 'top 18%',
            scrub: true,
          },
        },
      )

      gsap.fromTo(
        '.footer-services a, .footer-socials a, .footer-legal a, .footer-bottom > *',
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.04,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.studio-footer',
            start: 'top 72%',
          },
        },
      )

    }, app)

    document.fonts.ready.then(() => ScrollTrigger.refresh())

    return () => {
      document.documentElement.classList.remove('intro-locked')
      document.body.classList.remove('intro-locked')
      ctx.revert()
      lenis.destroy()
      lenisRef.current = null
      gsap.ticker.remove(updateLenis)
    }
  }, [])

  return (
    <main ref={app}>
      <section className="portal-section" id="top" aria-label="Nemuca introduction">
        <div
          className="portal-continuation"
          style={{ backgroundImage: `url(${projects[0].image})` }}
          aria-hidden="true"
        >
          <div className="portal-project-label">
            <div>
              <p>{projects[0].type}</p>
              <h2>{projects[0].title}</h2>
            </div>
            <p>{projects[0].location}</p>
          </div>
        </div>

        <div className="portal-revealer" aria-hidden="true" />

        <header className="site-header">
          <div className="header-practice">
            <HeaderHouseMark />
            <p>Architecture &amp; Interiors</p>
          </div>
          <p className="studio-since">
            Nemuca Studio
            <span>Since 1994</span>
          </p>
        </header>

        {/* Preloader: animated house mark and Nemuca introduction. */}
        <div className="portal-copy">
          <div className="house-visual">
            <HouseMark />
          </div>
          <h1 className="brand-name" aria-label="Nemuca">
            {'NEMUCA'.split('').map((letter, index) => (
              <span className="brand-letter" key={`${letter}-${index}`}>
                {letter}
              </span>
            ))}
          </h1>
          <p className="brand-subtitle">Spaces shaped around the way we live</p>
        </div>

        <div className="scroll-cue">
          <span>Scroll to enter</span>
          <i aria-hidden="true" />
        </div>

        <div className="gallery-images">
          {projects.slice(1).map((project, index) => (
            <article
              className="gallery-image"
              key={project.image}
              style={{ zIndex: index + 1 }}
            >
              <img
                src={project.image}
                alt={`${project.title}, ${project.type.toLowerCase()} project`}
                loading={index === 0 ? 'eager' : 'lazy'}
              />
              <div className="project-shade" aria-hidden="true" />
            </article>
          ))}
        </div>

        <div className="project-labels">
          {projects.slice(1).map((project) => (
            <div className="project-label" key={project.title}>
              <div>
                <p>{project.type}</p>
                <h2>{project.title}</h2>
              </div>
              <p className="project-location">{project.location}</p>
            </div>
          ))}
        </div>

        <div className="gallery-end">
          {/* Hero section: revealed after the Built for daily life transition. */}
          <div className="editorial-hero">
            <header className="hero-header">
              <div className="header-practice">
                <HeaderHouseMark />
                <p>Architecture &amp; Interiors</p>
              </div>
              <p className="studio-since">
                Nemuca Studio
                <span>Since 1994</span>
              </p>
            </header>
            <HeroWordmark />
            <p className="hero-statement">
              We design places that feel inevitable.
            </p>
          </div>
        </div>

        <div className="gallery-outro" aria-hidden="true">
          <div className="gallery-outro-copy gallery-outro-left">
            <span>Built for daily life.</span>
          </div>
          <div className="gallery-outro-copy gallery-outro-right">
            <span>Built for daily life.</span>
          </div>
        </div>
      </section>

      <section
        className="project-showcase"
        id="project-showcase"
        aria-label="Project showcase"
      >
        <h2 className="project-heading">Project</h2>
        <div className="project-track">
          <div className="project-grid">
            {showcaseColumns.map((column, columnIndex) => (
              <div
                className={`project-column ${
                  columnIndex === 0
                    ? 'project-column-primary'
                    : 'project-column-secondary'
                }`}
                key={`project-column-${columnIndex}`}
              >
                {column.map((project) => (
                  <article
                    className="showcase-card"
                    key={project.image}
                    onPointerMove={moveProjectCursor}
                  >
                    <div className="showcase-image">
                      <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                      />
                    </div>
                    <div className="showcase-caption">
                      <p>{project.title}</p>
                      <span>
                        {project.location} / {project.year}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            ))}
          </div>

          <article className="project-showcase-copy">
            <p>Nemuca</p>
            <h3>
              Acumen is hidden inside Nemuca: a way of reading context,
              pressure, proportion, and atmosphere before a line is drawn.
            </h3>
            <span>
              We shape architecture through patient observation, exact material
              choices, and quiet spatial confidence. Each project studies how
              people arrive, pause, gather, and live.
            </span>
          </article>
        </div>
      </section>

      <section className="team-section" aria-label="Nemuca team">
        <div className="team-intro">
          <p>
            {teamStatement.split(' ').map((word, index) => (
              <span className="team-word" key={`${word}-${index}`}>
                {word}
                {index < teamStatement.split(' ').length - 1 ? ' ' : ''}
              </span>
            ))}
          </p>
        </div>

        <div className="team-viewport">
          <div className="team-track">
            {teamMembers.map((member) => (
              <article className="team-card" key={member.name}>
                <div className="team-card-meta team-card-meta-top">
                  <h3>{member.name}</h3>
                  <p>{member.role}</p>
                </div>
                <figure>
                  <img src={member.image} alt={member.name} loading="lazy" />
                </figure>
                <div className="team-card-meta team-card-meta-bottom">
                  <h3>{member.name}</h3>
                  <p>{member.role}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section" aria-label="Start a project">
        <div
          className="cta-link"
          onMouseEnter={playCtaHover}
          onMouseLeave={resetCtaHover}
          onFocus={playCtaHover}
          onBlur={resetCtaHover}
        >
          <a
            className={`cta-icon ${showIconCredit ? 'is-credit-visible' : ''}`}
            href={ctaMailHref}
            onClick={handleCtaIconClick}
            aria-label="Email Nemuca Studio"
          >
            <span className="cta-lottie" ref={ctaIcon} />
          </a>
          <a className="cta-copy" href={ctaMailHref}>
            <span className="cta-copy-line">
              Let&apos;s
              {' '}
              <span className="cta-word-wrap" aria-label="shape">
                <span className="cta-word" key={ctaWords[ctaWordIndex]}>
                  {ctaWords[ctaWordIndex]}
                </span>
              </span>
            </span>
            <span>spaces together</span>
          </a>
          <span className={`lordicon-credit ${showIconCredit ? 'is-visible' : ''}`}>
            <a href="https://lordicon.com/" target="_blank" rel="noreferrer">
              Icons by Lordicon.com
            </a>
          </span>
        </div>
      </section>

      <footer className="studio-footer">
        <div className="footer-frame">
          <nav className="footer-services" aria-label="Studio services">
            <a href="#project-showcase">Design</a>
            <a href="#project-showcase">Decorate</a>
            <a href="#project-showcase">Build</a>
            <a href="#project-showcase">Plan</a>
          </nav>

          <nav className="footer-socials" aria-label="Social links">
            <a href="https://instagram.com" target="_blank" rel="noreferrer">
              Insta
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href="https://x.com" target="_blank" rel="noreferrer">
              X / Twitter
            </a>
          </nav>

          <nav className="footer-legal" aria-label="Legal links">
            <a href="#privacy">Privacy</a>
            <a href="#terms">Terms of Service</a>
          </nav>

          <svg
            className="footer-wordmark"
            viewBox="0 0 1000 250"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <text
              x="500"
              y="222"
              textAnchor="middle"
              textLength="1020"
              lengthAdjust="spacingAndGlyphs"
            >
              NEMUCA
            </text>
          </svg>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Nemuca Studio</p>
          <p>
            Made by
            {' '}
            <a href="https://x.com/waledxpert" target="_blank" rel="noreferrer">
              Wale
            </a>
          </p>
          <a href="#top" onClick={scrollToTop}>Back to top</a>
        </div>
      </footer>
    </main>
  )
}

export default App
