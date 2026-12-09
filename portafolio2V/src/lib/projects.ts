import type { Project } from '@/types/project'

export const projects: Project[] = [
  {
    id: 'lavaDora',
    category: 'landing',
    image: '/images/project-1.png',
    demoUrl: 'https://lava-dora.netlify.app/',
    repoUrl: 'https://github.com/SamuMeza/landing-page-lavadora',
  },
  {
    id: 'calculadora',
    category: 'app',
    image: '/images/project-2.png',
    demoUrl: 'https://cal-cula-dora.netlify.app/',
    repoUrl: 'https://github.com/SamuMeza/calculadora-js',
  },
  {
    id: 'todo',
    category: 'app',
    image: '/images/project-3.png',
    demoUrl: 'https://samumeza-to-do.netlify.app/',
    repoUrl: 'https://github.com/SamuMeza/ToDo-list',
  },
]

export const projectFilters = ['all', 'landing', 'app'] as const

export interface SecondaryRepo {
  id: string
  name: string
  repoUrl: string
}

export const secondaryRepos: SecondaryRepo[] = [
  {
    id: 'delegaProject',
    name: 'delegaProject',
    repoUrl: 'https://github.com/SamuMeza/delegaProject',
  },
  {
    id: 'dictionaryJS',
    name: 'DictionaryJS',
    repoUrl: 'https://github.com/SamuMeza/DictionaryJS',
  },
  {
    id: 'batApp',
    name: 'BatApp-API',
    repoUrl: 'https://github.com/SamuMeza/BatApp-API',
  },
]

