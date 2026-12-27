
'use client'

import { useEffect, useRef, useState } from 'react'
import { AiOutlineDownload, AiOutlineArrowRight } from 'react-icons/ai'
import { FaLinkedinIn, FaGithub, FaEnvelope } from 'react-icons/fa'
import Link from 'next/link'
import Image from 'next/image'
import gsap from 'gsap'
import aboutMe from '@/app/data/aboutMe'
import HeroImg from '../../../public/assets/hero-photo-placeholder.png'
import HeroImgMobile from '../../../public/assets/hero-photo-placeholder-mobile.png'

export default function Main() {
  const eyebrowRef = useRef<HTMLParagraphElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const paragraphRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const socialRef = useRef<HTMLDivElement>(null)
  const photoRef = useRef<HTMLDivElement>(null)
  const mobilePhotoRef = useRef<HTMLDivElement>(null)

  const [desktopPhotoLoaded, setDesktopPhotoLoaded] = useState(false)
  const [mobilePhotoLoaded, setMobilePhotoLoaded] = useState(false)

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

    tl.fromTo(
      eyebrowRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6 }
    )
      .fromTo(
        headingRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.7 },
        '-=0.3'
      )
      .fromTo(
        paragraphRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6 },
        '-=0.35'
      )
      .fromTo(
        ctaRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5 },
        '-=0.3'
      )
      .fromTo(
        socialRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5 },
        '-=0.25'
      )

    return () => {
      tl.kill()
    }
  }, [])

  useEffect(() => {
    if (desktopPhotoLoaded && photoRef.current) {
      gsap.fromTo(
        photoRef.current,
        { opacity: 0, x: 30 },
        { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out' }
      )
    }
  }, [desktopPhotoLoaded])

  useEffect(() => {
    if (mobilePhotoLoaded && mobilePhotoRef.current) {
      gsap.fromTo(
        mobilePhotoRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }
      )
    }
  }, [mobilePhotoLoaded])

  return (
    <section
      id="home"
      className="relative min-h-screen w-full overflow-hidden bg-[#fffdf9] md:h-screen"
    >
      {/* Decorative background */}
      <div className="pointer-events-none absolute top-0 right-0 h-[65%] w-full bg-[#f8eef1] md:h-full md:w-[43%]" />

      <div className="pointer-events-none absolute top-24 right-[8%] hidden h-72 w-72 rounded-full border border-[#d9a6b2]/40 md:block" />

      <div className="pointer-events-none absolute top-36 right-[12%] hidden h-52 w-52 rounded-full bg-[#d9a6b2]/20 blur-3xl md:block" />

      <div className="pointer-events-none absolute bottom-20 left-[-100px] h-64 w-64 rounded-full bg-[#f8eef1] blur-3xl" />

      {/* Desktop photo */}
      <div className="absolute inset-y-0 right-0 hidden w-[43%] md:block">
        <div className="absolute inset-0 bg-gradient-to-br from-[#f8eef1] via-[#f3e2e7] to-[#ead0d8]" />

        <div className="absolute right-10 bottom-10 left-10 top-10 rounded-t-full border border-white/60" />

        <div
          ref={photoRef}
          className="absolute inset-x-0 bottom-0 z-10 flex h-[88%] items-end justify-center opacity-0"
        >
          <Image
            src={HeroImg}
            alt={aboutMe.name}
            width={700}
            height={1000}
            priority
            onLoad={() => setDesktopPhotoLoaded(true)}
            className="h-full w-auto object-contain object-bottom drop-shadow-[0_15px_25px_rgba(100,60,70,0.12)]"
          />
        </div>

        <p className="absolute right-8 bottom-8 z-20 text-xs tracking-[0.25em] text-[#806d73] uppercase">
          Design · Develop · Create
        </p>
      </div>

      {/* Main introduction */}
      <div className="relative mx-auto flex min-h-screen w-full max-w-[1440px] items-center px-6 pt-28 pb-12 sm:px-10 md:h-full md:min-h-0 md:px-16 lg:px-24">
        <div className="w-full text-center md:w-[57%] md:text-left">
          <p
            ref={eyebrowRef}
            className="text-xs font-medium tracking-[0.25em] text-[#b17d8b] uppercase opacity-0 sm:text-sm"
          >
            {aboutMe.hero.eyebrow}
          </p>

          <h1
            ref={headingRef}
            className="py-5 text-5xl leading-[1.1] font-normal tracking-tight text-[#343034] opacity-0 sm:text-6xl md:text-6xl lg:text-7xl xl:text-8xl"
          >
            <span className="block font-normal">
              {aboutMe.hero.headingPrefix}
            </span>
            <span className="font-semibold italic text-[#b97d8d]">
              {aboutMe.name}.
            </span>
          </h1>

          <p
            ref={paragraphRef}
            className="mx-auto max-w-[480px] text-sm leading-7 text-[#82777b] opacity-0 sm:text-base md:mx-0"
          >
            {aboutMe.hero.tagline}
          </p>

          {/* Buttons */}
          <div
            ref={ctaRef}
            className="mt-8 flex flex-col items-center gap-5 opacity-0 sm:flex-row sm:justify-center md:justify-start"
          >
            <a href="/resume.pdf" download>
              <button className="flex items-center gap-3 rounded-full bg-[#d9a6b2] px-7 py-3.5 text-xs font-semibold tracking-wider text-[#343034] shadow-lg shadow-[#d9a6b2]/25 transition-all duration-300 hover:-translate-y-1 hover:bg-[#c991a0]">
                <AiOutlineDownload size={16} />
                Download Resume
              </button>
            </a>

            <Link href="/#projects">
              <span className="group flex items-center gap-2 text-sm font-medium text-[#5c5055] transition-colors hover:text-[#b97d8d]">
                Explore My Work
                <AiOutlineArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </Link>
          </div>

          {/* Social links */}
          <div ref={socialRef} className="mt-12 opacity-0">
            <p className="mb-4 text-[10px] font-semibold tracking-[0.25em] text-[#a99ba0] uppercase">
              Find me on
            </p>

            <div className="flex justify-center gap-3 md:justify-start">
              <a
                href={aboutMe.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#e9dce0] bg-white text-[#806d73] transition-all duration-300 hover:-translate-y-1 hover:border-[#d9a6b2] hover:bg-[#f8eef1] hover:text-[#b97d8d]"
              >
                <FaLinkedinIn />
              </a>

              <a
                href={aboutMe.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#e9dce0] bg-white text-[#806d73] transition-all duration-300 hover:-translate-y-1 hover:border-[#d9a6b2] hover:bg-[#f8eef1] hover:text-[#b97d8d]"
              >
                <FaGithub />
              </a>

              <a
                href={`mailto:${aboutMe.email}`}
                aria-label="Email"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#e9dce0] bg-white text-[#806d73] transition-all duration-300 hover:-translate-y-1 hover:border-[#d9a6b2] hover:bg-[#f8eef1] hover:text-[#b97d8d]"
              >
                <FaEnvelope />
              </a>
            </div>
          </div>

          {/* Mobile photo */}
          <div
            ref={mobilePhotoRef}
            className="relative mx-auto mt-12 w-[220px] opacity-0 sm:w-[260px] md:hidden"
          >
            <div className="absolute inset-0 rounded-t-full bg-gradient-to-br from-[#f8eef1] to-[#ead0d8]" />

            <Image
              src={HeroImgMobile}
              alt={aboutMe.name}
              width={520}
              height={726}
              priority
              onLoad={() => setMobilePhotoLoaded(true)}
              className="relative z-10 h-auto w-full object-contain"
            />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-7 left-8 hidden items-center gap-3 text-xs tracking-wider text-[#a99ba0] md:flex lg:left-16">
        <span className="h-px w-10 bg-[#d9a6b2]" />
        SCROLL TO EXPLORE
        <span className="animate-bounce text-[#b97d8d]">↓</span>
      </div>

      {/* Contact circle */}
      <Link
        href="/#contact"
        className="absolute right-8 bottom-8 hidden h-20 w-20 items-center justify-center md:flex lg:right-16"
        aria-label="Go to contact section"
      >
        <svg
          viewBox="0 0 100 100"
          className="absolute h-full w-full animate-spin-slow"
        >
          <defs>
            <path
              id="circlePath"
              d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
              fill="none"
            />
          </defs>
          <text fontSize="8" letterSpacing="2" fill="#806d73">
            <textPath href="#circlePath">
              CONTACT ME • CONTACT ME •
            </textPath>
          </text>
        </svg>

        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#d9a6b2] text-[#343034] transition-transform duration-300 hover:scale-110">
          <AiOutlineArrowRight size={18} />
        </div>
      </Link>
    </section>
  )
}
