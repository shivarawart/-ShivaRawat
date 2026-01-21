// src/App.tsx - Production-Ready Portfolio with Icon Tech Stack + Enhanced Services
import { useState, useEffect, useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import {
  RiGithubFill,
  RiTwitterXFill,
  RiLinkedinBoxFill,
  RiInstagramFill,
  RiMailFill,
  RiArrowRightUpLine,
} from 'react-icons/ri'

import {
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiNodedotjs,
  SiPrisma,
  SiPostgresql,
  SiMongodb,
  SiDocker,
  SiAmazon,
  SiNpm,
  SiVite,
  SiVercel,
  SiGithub,
  SiFigma,
} from 'react-icons/si'

import Dog from './components/Dog'
import './index.css'

gsap.registerPlugin(ScrollTrigger)

type Project = {
  id: string
  title: string
  year: string
  category: string
  description?: string
}

const projects: Project[] = [
  {
    id: 'tomorrowland',
    title: 'SnapTalk – SaaS Communication Platform',
    year: '2025',
    category: 'Full-Stack SaaS',
    description: 'Built a secure SaaS platform with authentication, dashboards, REST APIs, and scalable backend architecture. Delivered real-time messaging, user management, and role-based access control.',
  },
  {
    id: 'navy-pier',
    title: 'Tenda – Video Calling Application',
    year: '2025',
    category: 'Real-Time App',
    description: 'Developed a MERN-based video calling app with WebRTC and Socket.io. Delivered real-time audio/video communication, session handling, and responsive UI for multiple devices.',
  },
  {
    id: 'msi-chicago',
    title: 'AI Social Media Agent',
    year: 'Ongoing',
    category: 'AI Automation',
    description: 'Created an AI-powered agent to automate content creation and posting across social media platforms. Delivered REST API integration, scheduling features, and automated workflow using Node.js and Google Gemini AI.',
  },
  {
    id: 'phone',
    title: "Video Upload & Management Platform",
    year: '2025',
    category: 'Media Management',
    description: 'Built a secure platform for uploading, storing, and managing video content. Delivered user authentication, media validation, and optimized file handling for fast uploads and playback.',
  },
  {
    id: 'kikk',
    title: 'Go Route Optimization Service',
    year: '2025 ongoing',
    category: 'Backend Optimization',
    description: 'Developed a high-performance routing service in Go. Delivered optimized request handling, reduced server response time, and implemented efficient inter-service communication.',
  },
  {
    id: 'kennedy',
    title: 'Cursor IDE Backend',
    year: '2025',
    category: 'Collaborative Tool',
    description: 'Designed scalable backend services for a collaborative coding environment. Delivered JWT authentication, real-time collaboration using WebSockets, and RESTful APIs for session and project management.',
  },
  {
    id: 'opera',
    title: 'Next.js Video Platform',
    year: '2024',
    category: 'Next.js Full-Stack',
    description: 'Developed a video management platform using Next.js and MongoDB. Delivered authentication, media uploads, user dashboards, and responsive design with Tailwind CSS.',
  },
]

const techStack = [
  { name: 'TypeScript', icon: SiTypescript, color: 'text-[#3178C6]' },
  { name: 'React', icon: SiReact, color: 'text-[#61DAFB]' },
  { name: 'Next.js', icon: SiNextdotjs, color: 'text-black bg-white px-1 rounded' },
  { name: 'Tailwind CSS', icon: SiTailwindcss, color: 'text-[#38BDF8]' },
  { name: 'Node.js', icon: SiNodedotjs, color: 'text-[#339933]' },
  { name: 'Prisma', icon: SiPrisma, color: 'text-[#0C4A6E] bg-gradient-to-r from-[#0C4A6E]/20 to-[#3981B9]/20 p-1 rounded-lg' },
  { name: 'PostgreSQL', icon: SiPostgresql, color: 'text-[#336791]' },
  { name: 'MongoDB', icon: SiMongodb, color: 'text-[#47A248]' },
  { name: 'Docker', icon: SiDocker, color: 'text-[#2496ED]' },
  { name: 'AWS', icon: SiAmazon, color: 'text-[#FF9900]' },
  { name: 'npm', icon: SiNpm, color: 'text-[#CB3837]' },
  { name: 'Vite', icon: SiVite, color: 'text-[#646CFF]' },
  { name: 'Vercel', icon: SiVercel, color: 'text-[#000] bg-white px-1 rounded' },
  { name: 'GitHub', icon: SiGithub, color: 'text-[#181717]' },
  { name: 'Figma', icon: SiFigma, color: 'text-[#F24E1E]' },
]

const services = [
  {
    title: "Full-Stack SaaS Development",
    description: "End-to-end SaaS products — secure auth (NextAuth/Supabase), Stripe payments, admin dashboards, real-time (Pusher/Liveblocks), scalable architecture.",
    icon: "🚀",
  },
  {
    title: "Modern Web Applications",
    description: "Blazing-fast, accessible, SEO-optimized apps with React / Next.js 14+, TypeScript, Tailwind, shadcn/ui or Radix — pixel-perfect & buttery-smooth UX.",
    icon: "🌐",
  },
  {
    title: "Backend & API Architecture",
    description: "Type-safe, high-performance APIs (tRPC / REST / GraphQL), Prisma ORM, PostgreSQL / MongoDB / PlanetScale, Docker + CI/CD ready setups.",
    icon: "⚙️",
  },
  {
    title: "Real-time & WebRTC Solutions",
    description: "Video/audio calls, live chat, collaborative editors, multiplayer features — powered by WebRTC, Socket.io, LiveKit or Daily.co integrations.",
    icon: "📡",
  },
  {
    title: "AI Integration & Automation",
    description: "LLM-powered features (OpenAI, Gemini, Anthropic), AI agents, content generation, smart workflows, RAG pipelines, embeddings & vector stores.",
    icon: "🧠",
  },
  {
    title: "Code Audit, Refactor & DX Boost",
    description: "Performance profiling, legacy code cleanup, architecture review, better DX (TypeScript strict, ESLint/Prettier, testing setup), Go/Node optimization.",
    icon: "🔍",
  },
]

export default function App() {
  const [activeProject, setActiveProject] = useState<string | null>(null)
  const [isMobile, setIsMobile] = useState<boolean>(false)
  const heroRef = useRef<HTMLElement>(null)
  const servicesRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768)
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  useEffect(() => {
    if (!heroRef.current) return

    gsap.fromTo(
      heroRef.current.querySelectorAll('h1 span'),
      { y: 140, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.7,
        stagger: 0.14,
        ease: 'power4.out',
        delay: 0.5,
      }
    )

    const items = document.querySelectorAll('.project-item')
    items.forEach((item, i) => {
      gsap.fromTo(
        item,
        { y: 90, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.4,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: item,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
          delay: i * 0.09,
        }
      )
    })

    // ─── New: Services cards stagger animation ────────────────────────
    if (servicesRef.current) {
      const cards = servicesRef.current.querySelectorAll('.service-card')
      gsap.fromTo(
        cards,
        { y: 60, opacity: 0, scale: 0.96 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1.1,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: servicesRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          }
        }
      )
    }

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill())
    }
  }, [])

  return (
    <main className="relative min-h-screen bg-zinc-950 text-white font-['Inter'] selection:bg-red-900/40 overflow-x-hidden">
      <div className="fixed inset-0 z-0 pointer-events-none bg-gradient-to-b from-zinc-950/60 via-zinc-950/80 to-zinc-950/95" />

      <div className="fixed inset-0 z-0 pointer-events-none">
        {projects.map(project => (
          <div
            key={project.id}
            className={`
              absolute inset-0 transition-all duration-[2200ms] ease-out
              ${activeProject === project.id
                ? 'opacity-40 scale-[1.015] brightness-[0.78] contrast-[1.12]'
                : 'opacity-0 scale-100 brightness-75'
              }
            `}
          >
            <img
              src={`/${project.id}.png`}
              alt=""
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        ))}
      </div>

      <div className="fixed inset-0 z-[1] pointer-events-none">
        <Canvas
          camera={{ position: [0, 0, isMobile ? 0.9 : 0.65], fov: isMobile ? 70 : 55 }}
          gl={{ antialias: true, alpha: true }}
        >
          <Dog />
        </Canvas>
      </div>

      <div className="relative z-10">
        <section
          ref={heroRef}
          className="min-h-screen flex flex-col px-5 sm:px-10 md:px-16 lg:px-24 pt-10 pb-24 md:pb-40"
        >
          <header className="flex items-center justify-between py-8 md:py-14">
            <div className="text-4xl md:text-5xl font-black tracking-[-0.06em]">
              SHIVA
            </div>

            <nav className="hidden md:flex items-center gap-12 text-lg font-medium">
              <a href="#work" className="hover:text-red-400/90 transition-colors">Work</a>
              <a href="#services" className="hover:text-red-400/90 transition-colors">Services</a>
              <a href="#stack" className="hover:text-red-400/90 transition-colors">Stack</a>
              <a
                href="mailto:shiva@hey.com"
                className="group flex items-center gap-2 px-6 py-3 bg-red-600/80 hover:bg-red-600 rounded-full text-sm font-medium transition-all hover:scale-105 active:scale-95"
              >
                Let's build
                <RiArrowRightUpLine size={18} className="group-hover:rotate-[-12deg] transition-transform" />
              </a>
            </nav>

            <button className="md:hidden text-4xl p-2" aria-label="Menu">
              <RiMailFill />
            </button>
          </header>

          <div className="flex-1 flex flex-col justify-center">
            <h1 className="text-[4.8rem] leading-[0.84] sm:text-[7.2rem] md:text-[9.6rem] lg:text-[11.8rem] xl:text-[14rem] font-black tracking-[-0.035em]">
              Full-Stack
              <br />
              <span className="text-red-500">SaaS</span>
              <br />
              Developer
            </h1>

            <p className="mt-12 md:mt-16 text-xl sm:text-2xl md:text-3xl font-light max-w-4xl leading-tight opacity-90">
              I build modern, scalable SaaS products, complex web applications
              <br className="hidden sm:inline" /> and digital experiences that actually get used.
            </p>
          </div>
        </section>

        <section id="work" className="py-32 md:py-48 px-5 sm:px-10 md:px-16 lg:px-24">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-6xl md:text-8xl lg:text-[9rem] font-black mb-24 md:mb-40 tracking-[-0.03em]">
              Selected Work
            </h2>

            <div className="space-y-20 md:space-y-32 lg:space-y-40">
              {projects.map(project => (
                <article
                  key={project.id}
                  className={`
                    project-item group flex flex-col sm:flex-row gap-6 md:gap-12 lg:gap-20
                    py-12 md:py-16 border-t border-white/10 transition-all duration-700
                    hover:border-white/30 cursor-pointer
                    ${activeProject === project.id ? 'border-red-500/40' : ''}
                  `}
                  onMouseEnter={() => setActiveProject(project.id)}
                  onMouseLeave={() => setActiveProject(null)}
                >
                  <div className="min-w-[140px] lg:min-w-[180px] text-sm md:text-base font-light opacity-60 tabular-nums">
                    {project.year}
                  </div>

                  <div className="flex-1">
                    <h3
                      className={`
                        text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light tracking-tight
                        transition-all duration-700 group-hover:text-white
                        ${activeProject === project.id ? 'text-white scale-[1.015]' : 'text-white/90'}
                      `}
                    >
                      {project.title}
                    </h3>

                    <p className="mt-3 text-lg md:text-xl opacity-70 font-light">
                      {project.category}
                    </p>

                    {activeProject === project.id && project.description && (
                      <p className="mt-6 text-lg md:text-xl opacity-85 max-w-3xl leading-relaxed animate-fade-in-up">
                        {project.description}
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ──────────────────────────────────────────────── */}
        {/*          ENHANCED PREMIUM SERVICES SECTION        */}
        {/* ──────────────────────────────────────────────── */}
        <section id="services" className="py-32 md:py-56 px-5 sm:px-10 md:px-16 lg:px-24 border-t border-white/10 relative">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-6xl md:text-8xl lg:text-[9.5rem] font-black mb-16 md:mb-24 tracking-[-0.035em] bg-gradient-to-r from-white via-white to-red-400/40 bg-clip-text text-transparent">
              Services
            </h2>

            <p className="text-xl md:text-2xl lg:text-3xl font-light max-w-5xl mb-20 md:mb-32 leading-tight opacity-90">
              I craft production-grade full-stack products that scale, delight users, and ship fast — with clean architecture, exceptional DX, and modern best practices.
            </p>

            <div ref={servicesRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-10">
              {services.map((service, i) => (
                <div
                  key={service.title}
                  className={`
                    service-card
                    group relative rounded-3xl border border-white/8 bg-white/4 backdrop-blur-2xl
                    overflow-hidden p-8 md:p-10 transition-all duration-700 ease-out
                    hover:border-red-500/30 hover:bg-white/6 hover:shadow-2xl hover:shadow-red-900/25
                    hover:-translate-y-3 hover:scale-[1.02]
                    before:absolute before:inset-0 before:opacity-0 before:group-hover:opacity-100
                    before:bg-gradient-to-br before:from-red-600/10 before:via-transparent before:to-blue-600/5
                    before:transition-opacity before:duration-1000
                  `}
                >
                  {/* Glow orb on hover */}
                  <div className="absolute -top-20 -right-20 w-64 h-64 bg-red-500/10 rounded-full blur-3xl opacity-0 group-hover:opacity-60 transition-opacity duration-700 pointer-events-none" />

                  <div className="relative z-10">
                    <div className={`
                      text-6xl md:text-7xl mb-8 transition-all duration-500
                      group-hover:scale-110 group-hover:rotate-6
                    `}>
                      {service.icon}
                    </div>

                    <h3 className={`
                      text-3xl md:text-4xl font-semibold tracking-tight mb-5
                      bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent
                      group-hover:from-red-300 group-hover:to-red-100 transition-all duration-500
                    `}>
                      {service.title}
                    </h3>

                    <p className="text-lg md:text-xl opacity-80 leading-relaxed group-hover:opacity-100 transition-opacity">
                      {service.description}
                    </p>
                  </div>

                  {/* Number badge */}
                  <div className={`
                    absolute top-6 right-6 text-5xl font-black
                    text-white/5 group-hover:text-red-900/20 transition-colors duration-700
                    pointer-events-none
                  `}>
                    {String(i + 1).padStart(2, '0')}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-24 md:mt-40 text-center">
              <a
                href="mailto:shiva@hey.com"
                className={`
                  inline-flex items-center gap-4 px-10 py-6 bg-gradient-to-r from-red-600 to-red-700
                  hover:from-red-500 hover:to-red-600 rounded-full text-2xl font-semibold
                  transition-all duration-500 shadow-xl shadow-red-900/30
                  hover:shadow-2xl hover:shadow-red-800/40 hover:scale-105 active:scale-95
                  group relative overflow-hidden
                `}
              >
                <span className="relative z-10">Start a serious project</span>
                <RiArrowRightUpLine className="text-3xl group-hover:rotate-[-20deg] transition-transform duration-500 z-10" />
                {/* Shine effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              </a>
            </div>
          </div>
        </section>

        <section id="stack" className="py-32 md:py-48 px-5 sm:px-10 md:px-16 lg:px-24 border-t border-white/10">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-6xl md:text-8xl lg:text-[9rem] font-black mb-16 md:mb-24 tracking-[-0.03em]">
              Tech Stack
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-5 md:gap-8">
              {techStack.map((tech, index) => (
                <div
                  key={tech.name}
                  className={`
                    group relative overflow-hidden rounded-2xl border-2 border-white/10 
                    bg-white/3 backdrop-blur-xl p-6 md:p-8 hover:p-7 transition-all duration-500 ease-out
                    hover:border-red-500/50 hover:bg-white/10 hover:bg-gradient-to-br hover:from-red-500/5 hover:to-blue-500/5
                    hover:shadow-2xl hover:shadow-red-500/20 hover:shadow-blue-500/10
                    hover:-translate-y-3 hover:rotate-[2deg] active:translate-y-0 active:rotate-0
                    before:absolute before:inset-0 before:opacity-0 before:group-hover:opacity-100
                    before:bg-gradient-to-r before:from-red-500/10 before:via-transparent before:to-blue-500/10
                    before:transition-all before:duration-700 before:ease-out
                  `}
                >
                  <div className="absolute inset-0 w-full h-full -m-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl bg-gradient-to-r from-red-400/20 via-transparent to-blue-400/20 blur-xl scale-110" />
                  
                  <div className="relative flex flex-col items-center gap-4 z-10">
                    <div className={`
                      text-4xl sm:text-5xl md:text-6xl lg:text-7xl p-3 rounded-2xl
                      bg-black/20 backdrop-blur-sm border border-white/20 group-hover:bg-white/10
                      transition-all duration-700 ease-out
                      group-hover:scale-110 group-hover:rotate-12 group-hover:shadow-2xl
                      group-hover:shadow-white/20 group-hover:border-red-400/50
                      ${tech.color}
                    `}>
                      <tech.icon />
                    </div>

                    <h3 className="
                      text-sm md:text-base lg:text-lg font-semibold tracking-tight
                      bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent
                      transition-all duration-500 group-hover:text-white
                      group-hover:font-bold group-hover:drop-shadow-lg
                    ">
                      {tech.name}
                    </h3>

                    <div className="absolute -bottom-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 text-xs text-red-400 font-mono">
                      0{index + 1}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="min-h-screen flex items-center py-32 md:py-48 px-5 sm:px-10 md:px-16 lg:px-24 border-t border-white/10">
          <div className="max-w-6xl mx-auto w-full">
            <h2 className="text-6xl md:text-8xl lg:text-[9.5rem] font-black tracking-[-0.035em] leading-[0.84] mb-20 md:mb-32">
              Let's build
              <br />
              something <span className="text-red-500">serious</span>
            </h2>

            <div className="grid md:grid-cols-2 gap-16 md:gap-24">
              <div className="space-y-8 text-lg md:text-xl opacity-90 leading-relaxed">
                <p>
                  I work with startups, scale-ups and agencies who need clean architecture,
                  good DX and products people actually love using.
                </p>
                <p className="font-medium">
                  Available for long-term collaborations & interesting challenges • 2025–2026
                </p>
              </div>

              <div className="flex flex-col gap-10">
                <a
                  href="mailto:shiva@hey.com"
                  className="inline-flex items-center gap-3 text-3xl md:text-4xl font-medium hover:text-red-400 transition-colors group"
                >
                  shiva@hey.com
                  <RiArrowRightUpLine className="text-3xl group-hover:rotate-[-12deg] transition-transform" />
                </a>

                <div className="flex gap-8 text-4xl md:text-5xl">
                  <a href="https://github.com/shivarawart/-ShivaRawat.git" className="hover:text-red-400 transition-colors" aria-label="GitHub">
                    <RiGithubFill />
                  </a>
                  <a href="#" className="hover:text-red-400 transition-colors" aria-label="X/Twitter">
                    <RiTwitterXFill />
                  </a>
                  <a href="https://www.linkedin.com/in/shiva-rawat" className="hover:text-red-400 transition-colors" aria-label="LinkedIn">
                    <RiLinkedinBoxFill />
                  </a>
                  <a href="#" className="hover:text-red-400 transition-colors" aria-label="Instagram">
                    <RiInstagramFill />
                  </a>
                  <a
                    href="mailto:shiva@hey.com"
                    className="hover:text-red-400 transition-colors"
                    aria-label="Email"
                  >
                    <RiMailFill />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <footer className="py-12 px-6 text-center text-sm opacity-50 border-t border-white/10">
          <p>© {new Date().getFullYear()} Shiva — Full-Stack • SaaS • Creative Developer</p>
        </footer>
      </div>
    </main>
  )
}