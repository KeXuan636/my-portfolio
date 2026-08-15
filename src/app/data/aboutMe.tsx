// ─────────────────────────────────────────────────────────────────────────
// SITE CONFIG — this is the ONE file you need to edit to make this
// portfolio yours. Every string below is placeholder content: swap it
// for your own name, bio, links, and numbers.
//
// Other files you may want to touch after this one:
//   - src/app/data/myProjects.tsx   → your project list + images
//   - public/assets/                → your hero photo + project images
//   - public/resume.pdf             → your resume
//   - src/app/layout.tsx            → page <title> / meta description
// ─────────────────────────────────────────────────────────────────────────

import {
  SiJavascript,
  SiTypescript,
  SiDart,
  SiReact,
  SiNextdotjs,
  SiFlutter,
  SiHtml5,
  SiCss,
  SiTailwindcss,
} from 'react-icons/si'

// Basic identity + contact links (shown in navbar, hero, footer, contact section)
const name = 'Your Name'
const role = 'Mobile & Frontend Developer'
const linkedin = 'https://www.linkedin.com/in/your-handle/'
const github = 'https://github.com/your-handle'
const email = 'you@example.com'
const location = 'Your City, Your Country'

// Auto-calculates "X+ years experience" from the year you started working.
// Change 2021 to whatever year is true for you.
const yearsOfExperience = new Date().getFullYear() - 2021

// Hero section (top of homepage)
const hero = {
  eyebrow: "Let's Turn Ideas Into Reality",
  headingPrefix: 'Meet', // renders as: {headingPrefix} {name}
  tagline: `A Mobile & Frontend Developer with ${yearsOfExperience}+ years of experience specializing in React Native, ReactJS, and Flutter.`,
}

// About section
const about = {
  heading: 'A developer focused on mobile & web.',
  bioParagraphs: [
    `I'm a Mobile & Frontend Engineer with ${yearsOfExperience}+ years of experience specializing in React Native, ReactJS, and Flutter. Having built products across multiple startups, I'm no stranger to fast-paced environments — wearing multiple hats, shipping quickly, and solving real user problems.`,
    'I build high-performance, cross-platform applications with a strong focus on clean architecture, scalability, and user experience.',
  ],
  stats: [
    { value: `${yearsOfExperience}+`, label: 'Years Experience' },
    { value: '10+', label: 'Projects Contributed To' },
    { value: '4', label: 'Core Stacks' },
  ],
}

// Footer tagline (mobile + desktop variants shown on the homepage footer)
const footer = {
  taglineMobile:
    "Great products start as ideas. Let's build the ones worth remembering.",
  taglineDesktop: "Let's turn ideas into reality.",
}

const languages = [
  { icon: SiJavascript, label: 'JavaScript ES6+' },
  { icon: SiTypescript, label: 'TypeScript' },
  { icon: SiDart, label: 'Dart' },
  { icon: SiHtml5, label: 'HTML5' },
  { icon: SiCss, label: 'CSS' },
]

const frameworks = [
  { icon: SiReact, label: 'React Native' },
  { icon: SiReact, label: 'ReactJS' },
  { icon: SiNextdotjs, label: 'Next.js' },
  { icon: SiTailwindcss, label: 'Tailwind CSS' },
  { icon: SiFlutter, label: 'Flutter' },
]

const services = [
  {
    number: '01',
    title: 'Frontend Development',
    description:
      'I craft clean, responsive, and pixel-perfect interfaces using ReactJS and Next.js focused on performance, accessibility, and a seamless user experience.',
  },
  {
    number: '02',
    title: 'Mobile Development',
    description:
      'I build cross-platform mobile apps with React Native and Flutter, delivering native-feeling experiences from a single codebase across iOS and Android.',
  },
  {
    number: '03',
    title: 'Performance & Scalability',
    description:
      'From clean architecture to efficient state management, I make sure every application stays fast, maintainable, and ready to grow with your product.',
  },
]

const aboutMe = {
  name,
  role,
  linkedin,
  github,
  email,
  location,
  yearsOfExperience,
  hero,
  about,
  footer,
  languages,
  frameworks,
  services,
}

export default aboutMe
