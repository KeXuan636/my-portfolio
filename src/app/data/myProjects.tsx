
import { StaticImageData } from 'next/image'

import PizzaApp from '../../../public/assets/pizza-app.png'
import TravelApp from '../../../public/assets/travel-app.png'
import JioMe from '../../../public/assets/jiome-app.png'
import EscapeRoom from '../../../public/assets/escaperoom.png'
import ARNameCard from '../../../public/assets/ar-name-card.png'
import LeafAndLoom from '../../../public/assets/leafandloom.png'
import LearnRP from '../../../public/assets/learnrp.png'

export type ProjectCategory = 'Programming' | 'VR/AR' | 'UI/UX'

export type Project = {
  category: ProjectCategory
  name: string
  description: string
  tech: string[]
  keyFeatures: string[]
  image: StaticImageData
  live?: {
    web?: string
    playStore?: string
    appStore?: string
  }
  code?: string
}

export const projects: Project[] = [
  {
    name: 'Jio Me Website',
    category: 'Programming',
    description:
      'A campus-focused web application that helps students discover, join and manage interest groups and events, encouraging meaningful connections within the student community.',
    tech: ['React', 'CSS', 'JavaScript'],
    keyFeatures: [
      'Discover and join campus activities',
      'Create and manage interest groups',
      'Component-based, user-friendly interface',
    ],
    image: JioMe,
    live: {
      web: 'https://kx-portfolio-wjav.vercel.app/projects/jiome-website',
    },
  },
  {
    name: 'Pizza Menu Website',
    category: 'Programming',
    description:
      'An interactive pizza menu website that allows users to explore different pizzas through a clean, responsive and intuitive interface.',
    tech: ['React', 'CSS', 'JavaScript'],
    keyFeatures: [
      'Dynamic pizza menu display',
      'Reusable React components',
      'Responsive desktop and mobile layout',
    ],
    image: PizzaApp,
    live: {
      web: 'https://kx-portfolio-wjav.vercel.app/projects/pizza-menu-website',
    },
  },
  {
    name: 'Travel List Website',
    category: 'Programming',
    description:
      'A productivity-focused travel packing application that helps users organise their belongings and track their packing progress before a trip.',
    tech: ['React', 'CSS', 'JavaScript'],
    keyFeatures: [
      'Add, delete, search and sort packing items',
      'Track packing progress',
      'Persistent data using local storage',
    ],
    image: TravelApp,
    live: {
      web: 'https://kx-portfolio-wjav.vercel.app/projects/travel-list-website',
    },
  },
  {
    name: 'Escape Room Game',
    category: 'VR/AR',
    description:
      'An immersive virtual escape room experience that challenges players to solve four distinct puzzles through exploration, logical thinking and interactive gameplay.',
    tech: ['Unity'],
    keyFeatures: [
      'Four interconnected puzzles',
      'Interactive virtual environment',
      'Immersive visual and audio elements',
    ],
    image: EscapeRoom,
    live: {
      web: 'https://kx-portfolio-wjav.vercel.app/projects/escape-room-game',
    },
  },
  {
    name: 'AR Name Card',
    category: 'VR/AR',
    description:
      'An augmented reality experience that transforms a traditional name card into an interactive digital introduction.',
    tech: ['Unity', 'C#'],
    keyFeatures: [
      'Augmented reality image tracking',
      'Interactive digital contact information',
      'Integration of physical and digital experiences',
    ],
    image: ARNameCard,
    live: {
      web: 'https://kx-portfolio-wjav.vercel.app/projects/ar-name-card',
    },
  },
  {
    name: 'Leaf and Loom E-commerce UI Design',
    category: 'UI/UX',
    description:
      'A modern e-commerce design concept for sustainable and eco-friendly products, combining a calming visual identity with intuitive shopping experiences.',
    tech: ['Figma', 'UI Design', 'UX Design'],
    keyFeatures: [
      'Product browsing and checkout user flows',
      'Consistent visual design system',
      'Reusable interface components',
    ],
    image: LeafAndLoom,
    live: {
      web: 'https://kx-portfolio-wjav.vercel.app/projects/leaf-and-loom-ecommerce-ui-design',
    },
  },
  {
    name: 'Learn@RP UI/UX Design',
    category: 'UI/UX',
    description:
      'A user-centred redesign of Republic Polytechnic’s learning platform, focused on improving accessibility, navigation and the overall student experience.',
    tech: ['Figma', 'UI Design', 'UX Design'],
    keyFeatures: [
      'Improved information hierarchy',
      'Simplified navigation and interactions',
      'Student-centred interface design',
    ],
    image: LearnRP,
    live: {
      web: 'https://kx-portfolio-wjav.vercel.app/projects/learn-at-rp-ui-ux-design',
    },
  },
]
