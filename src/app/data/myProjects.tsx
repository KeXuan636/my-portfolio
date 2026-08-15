// ─────────────────────────────────────────────────────────────────────────
// PROJECTS — replace these placeholder entries with your own work.
// Each project needs an image; drop yours in public/assets/ and import it
// below the same way the placeholders are imported.
// ─────────────────────────────────────────────────────────────────────────

import { StaticImageData } from 'next/image'

import ProjectPlaceholder1 from '../../../public/assets/project-placeholder-1.png'
import ProjectPlaceholder2 from '../../../public/assets/project-placeholder-2.png'
import ProjectPlaceholder3 from '../../../public/assets/project-placeholder-3.png'
import ProjectPlaceholder4 from '../../../public/assets/project-placeholder-4.png'
import ProjectPlaceholder5 from '../../../public/assets/project-placeholder-5.png'

export type Project = {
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
    name: 'Project One',
    description:
      'One or two sentences describing what this project is and who it was built for.',
    tech: ['React Native', 'TypeScript'],
    keyFeatures: [
      'Key feature or highlight one',
      'Key feature or highlight two',
      'Key feature or highlight three',
    ],
    image: ProjectPlaceholder1,
    live: {
      playStore: 'https://play.google.com/store/apps/details?id=example',
      appStore: 'https://apps.apple.com/app/example',
    },
  },
  {
    name: 'Project Two',
    description:
      'A short summary of the problem this project solves and the impact it had.',
    tech: ['React Native', 'TypeScript', 'Firebase'],
    keyFeatures: [
      'Key feature or highlight one',
      'Key feature or highlight two',
      'Key feature or highlight three',
    ],
    image: ProjectPlaceholder2,
    live: {
      web: 'https://example.com',
    },
  },
  {
    name: 'Project Three',
    description: 'Describe the product, the stack, and your role on it.',
    tech: ['Flutter', 'Dart'],
    keyFeatures: [
      'Key feature or highlight one',
      'Key feature or highlight two',
    ],
    image: ProjectPlaceholder3,
    code: 'https://github.com/your-handle/project-three',
  },
  {
    name: 'Project Four',
    description: 'Another project summary goes here.',
    tech: ['Next.js', 'TypeScript'],
    keyFeatures: [
      'Key feature or highlight one',
      'Key feature or highlight two',
    ],
    image: ProjectPlaceholder4,
    live: {
      web: 'https://example.com',
    },
  },
  {
    name: 'Project Five',
    description: 'Another project summary goes here.',
    tech: ['React Native', 'TypeScript'],
    keyFeatures: [
      'Key feature or highlight one',
      'Key feature or highlight two',
    ],
    image: ProjectPlaceholder5,
    live: {
      playStore: 'https://play.google.com/store/apps/details?id=example',
    },
  },
]
