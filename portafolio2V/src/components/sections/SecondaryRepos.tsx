import { getTranslations } from 'next-intl/server'
import { ArrowUpRight } from 'lucide-react'
import GithubIcon from '@/components/ui/GithubIcon'
import Reveal from '@/components/animation/Reveal'
import { secondaryRepos } from '@/lib/projects'

export default async function SecondaryRepos() {
  const t = await getTranslations('projects')

  return (
    <div className="mt-10">
      <h3 className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-on-surface-variant">
        {t('reposTitle')}
      </h3>

      <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {secondaryRepos.map((repo, index) => (
          <li key={repo.id}>
            <Reveal className="h-full" delay={index * 0.05}>
              <article className="flex h-full flex-col gap-2 rounded-lg border border-outline-variant bg-surface-container-low p-4 transition-all duration-200 hover:-translate-y-1 hover:border-primary hover:shadow-md">
                <div className="flex items-center gap-2">
                  <GithubIcon className="size-4 shrink-0 text-on-surface-variant" />
                  <h4 className="truncate font-display text-sm font-bold text-on-surface">{repo.name}</h4>
                </div>

                <p className="text-xs leading-relaxed text-on-surface-variant">
                  {t(`repos.${repo.id}.description`)}
                </p>

                <a
                  href={repo.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${t('repoOnGithub')}: ${repo.name}`}
                  className="mt-auto inline-flex w-fit items-center gap-1 pt-1 font-mono text-xs font-medium text-primary transition-colors duration-100 hover:text-primary-container"
                >
                  {t('repoOnGithub')}
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </div>
  )
}
