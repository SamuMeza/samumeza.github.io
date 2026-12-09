export type ProjectCategory = 'landing' | 'app'

export interface Project {
  id: string
  category: ProjectCategory
  image: string
  demoUrl: string
  repoUrl: string
}
