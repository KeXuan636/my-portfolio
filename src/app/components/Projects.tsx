
'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { projects } from '../data/myProjects'
import type { ProjectCategory } from '../data/myProjects'
import ProjectCard from './ProjectCard'

gsap.registerPlugin(ScrollTrigger)

const categories = ['All', 'Programming', 'VR/AR', 'UI/UX'] as const

type FilterCategory = 'All' | ProjectCategory

export default function Projects() {
  const [activeCategory, setActiveCategory] =
    useState<FilterCategory>('All')

  const sectionRef = useRef<HTMLDivElement>(null)
  const eyebrowRef = useRef<HTMLParagraphElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)

  const visibleProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter(
          (project) => project.category === activeCategory
        )

  useEffect(() => {
    const tl = gsap.timeline({
      defaults: { ease: 'power3.out' },
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 75%',
        toggleActions: 'play none none none',
      },
    })

    tl.fromTo(
      eyebrowRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6 }
    ).fromTo(
      headingRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.7 },
      '-=0.3'
    )

    return () => {
      tl.scrollTrigger?.kill()
      tl.kill()
    }
  }, [])

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      ScrollTrigger.refresh()
    })

    return () => cancelAnimationFrame(frame)
  }, [activeCategory])

  return (
    <div
      ref={sectionRef}
      id="projects"
      className="relative flex w-full scroll-mt-20 items-center overflow-hidden px-[20px] py-20 md:min-h-screen md:px-8 lg:px-16"
    >
      <div className="mx-auto w-full max-w-[1240px] xl:max-w-[1440px] 2xl:max-w-[1560px]">

        <p
          ref={eyebrowRef}
          className="py-2 text-sm font-semibold tracking-[0.2em] text-[#ff6b4a] uppercase"
        >
          Portfolio
        </p>

        <h2
          ref={headingRef}
          className="max-w-[700px] py-2 text-4xl leading-[1.1] font-bold text-[#1f2937] sm:text-5xl md:text-6xl"
        >
          Selected Projects.
        </h2>

        {/* Category filters */}
        <div
          role="group"
          aria-label="Filter projects"
          className="mt-8 flex flex-wrap items-center gap-3"
        >
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={activeCategory === category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full border px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
                activeCategory === category
                  ? 'border-[#ff6b4a] bg-[#ff6b4a] text-white'
                  : 'border-gray-300 bg-transparent text-[#1f2937] hover:border-[#ff6b4a] hover:text-[#ff6b4a]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Project cards */}
        <div className="mt-10 grid grid-cols-1 items-start gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => (
            <ProjectCard
              key={project.name}
              project={project}
            />
          ))}
        </div>

      </div>
    </div>
  )
}
