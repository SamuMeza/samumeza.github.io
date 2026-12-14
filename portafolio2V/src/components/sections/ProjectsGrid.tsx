'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import ProjectCard from '@/components/ui/ProjectCard'
import Chip from '@/components/ui/Chip'
import Reveal from '@/components/animation/Reveal'
import { projectFilters } from '@/lib/projects'
import type { Project } from '@/types/project'

type Filter = (typeof projectFilters)[number]

interface ProjectsGridProps {
  projects: Project[]
}

export default function ProjectsGrid({ projects }: ProjectsGridProps) {
  const t = useTranslations('projects')
  const [filter, setFilter] = useState<Filter>('all')

  const visibleProjects = filter === 'all' ? projects : projects.filter((project) => project.category === filter)

  return (
    <div className="mt-8 flex flex-col gap-8">
      <div className="flex flex-wrap gap-2" role="group" aria-label={t('title')}>
        {projectFilters.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => setFilter(option)}
            aria-pressed={filter === option}
            className="rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <Chip variant={filter === option ? 'active' : 'outline'}>{t(`filters.${option}`)}</Chip>
          </button>
        ))}
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visibleProjects.map((project, index) => {
          const title = t(`items.${project.id}.title`)

          return (
            <Reveal key={project.id} className="h-full" delay={index * 0.05}>
              <ProjectCard
                project={project}
                title={title}
                stack={t(`items.${project.id}.stack`)}
                description={t(`items.${project.id}.description`)}
                imageAlt={t('imageAlt', { title })}
                viewProjectLabel={t('viewProject')}
                viewRepoLabel={t('viewRepo')}
              />
            </Reveal>
          )
        })}
      </div>
    </div>
  )
}
