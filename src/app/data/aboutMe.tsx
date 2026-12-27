
import {
  SiJavascript,
  SiReact,
  SiNextdotjs,
  SiHtml5,
  SiCss,
  SiTailwindcss,
} from 'react-icons/si'

// Personal information
const name = 'Ke Xuan'
const role = 'Digital Design & Development Student'
const linkedin = 'https://www.linkedin.com/in/ke-xuan-lee-070bb9338/'
const github = 'https://github.com/KeXuan636'
const email = 'kexuanlee0709@gmail.com'
const location = 'Singapore'

// Hero section
const hero = {
  eyebrow: 'Designing Ideas Into Digital Experiences',
  headingPrefix: 'Hello, I’m',
  tagline:
    'A Digital Design & Development student interested in creating thoughtful designs and meaningful digital experiences through technology.',
}

// About section
const about = {
  heading: 'A little about me.',
  bioParagraphs: [
    "I'm Ke Xuan, a Digital Design & Development student with an interest in both design and technology. I enjoy exploring how digital experiences can be made more intuitive, engaging, and visually appealing.",
    'Through academic projects and practical experience, I have explored frontend development, mobile applications, website development, and digital experiences. I am always looking for opportunities to learn, improve, and turn ideas into something meaningful.',
  ],
  stats: [
    { value: '5+', label: 'Projects Worked On' },
    { value: '3', label: 'Areas of Interest' },
    { value: '2027', label: 'Expected Graduation' },
  ],
}

// Footer
const footer = {
  taglineMobile: 'Curious mind. Creative ideas. Continuous learning.',
  taglineDesktop: 'Let’s create something meaningful.',
}

// Programming languages
const languages = [
  { icon: SiJavascript, label: 'JavaScript' },
  { icon: SiHtml5, label: 'HTML5' },
  { icon: SiCss, label: 'CSS' },
]

// Frameworks and tools
const frameworks = [
  { icon: SiReact, label: 'React' },
  { icon: SiReact, label: 'React Native' },
  { icon: SiNextdotjs, label: 'Next.js' },
  { icon: SiTailwindcss, label: 'Tailwind CSS' },
]

// Areas of interest
const services = [
  {
    number: '01',
    title: 'Frontend Development',
    description:
      'Building responsive and user-friendly websites with a focus on functionality, usability, and visual details.',
  },
  {
    number: '02',
    title: 'UI & Digital Experiences',
    description:
      'Exploring how thoughtful layouts, interactions, and visual design can create better digital experiences.',
  },
  {
    number: '03',
    title: 'Problem Solving',
    description:
      'Learning new technologies, exploring different approaches, and finding practical solutions to development challenges.',
  },
]

const aboutMe = {
  name,
  role,
  linkedin,
  github,
  email,
  location,
  hero,
  about,
  footer,
  languages,
  frameworks,
  services,
}

export default aboutMe