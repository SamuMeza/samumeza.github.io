import { getTranslations } from 'next-intl/server'
import SectionLabel from '@/components/ui/SectionLabel'
import ProjectsGrid from './ProjectsGrid'
import SecondaryRepos from './SecondaryRepos'
import { projects } from '@/lib/projects'

export default async function Projects() {
  const t = await getTranslations('projects')

  return (
    <section id="proyectos" className="border-t border-outline-variant">
      <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
        <SectionLabel>{t('label')}</SectionLabel>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-3xl font-bold tracking-tight text-on-surface sm:text-4xl">
            {t('title')}
          </h2>
        </div>

        <ProjectsGrid projects={projects} />
        <SecondaryRepos />
      </div>
    </section>
  )
}
