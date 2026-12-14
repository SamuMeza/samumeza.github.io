import { getTranslations } from 'next-intl/server'
import SectionLabel from '@/components/ui/SectionLabel'
import Chip from '@/components/ui/Chip'
import Reveal from '@/components/animation/Reveal'
import { education } from '@/lib/education'

export default async function About() {
  const t = await getTranslations('about')

  const skillGroups = [
    {
      title: t('skills.frontend.title'),
      items: [
        t('skills.frontend.html'),
        t('skills.frontend.css'),
        t('skills.frontend.js'),
        t('skills.frontend.react'),
        t('skills.frontend.next'),
        t('skills.frontend.tailwind'),
        t('skills.frontend.typescript'),
        t('skills.frontend.responsive'),
      ],
    },
    {
      title: t('skills.data.title'),
      items: [t('skills.data.supabase'), t('skills.data.rest'), t('skills.data.git')],
    },
    {
      title: t('skills.quality.title'),
      items: [t('skills.quality.vitest'), t('skills.quality.bun'), t('skills.quality.sdd')],
    },
  ]

  return (
    <section id="sobre-mi" className="border-t border-outline-variant">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-5 lg:gap-12 lg:py-16">
        <div className="lg:col-span-3">
          <SectionLabel>{t('label')}</SectionLabel>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-on-surface sm:text-4xl">
            {t('title')}
          </h2>
          <div className="mt-4 flex max-w-prose flex-col gap-4 text-base leading-relaxed text-on-surface-variant sm:text-lg">
            <p>{t('paragraph1')}</p>
            <p>{t('paragraph2')}</p>
          </div>
        </div>

        <Reveal className="lg:col-span-2">
          <aside className="flex h-full flex-col gap-6 rounded-xl border border-outline-variant bg-surface-container-lowest p-6">
            <div>
              <h3 className="font-display text-xl font-bold text-on-surface">{t('skillsTitle')}</h3>
              <p className="mt-1 text-sm font-medium text-secondary">{t('skillsSubtitle')}</p>
              <div className="my-4 h-px w-full bg-outline-variant" />

              {skillGroups.map((group) => (
                <div key={group.title} className="mt-4 first:mt-0">
                  <h4 className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-secondary">
                    {group.title}
                  </h4>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <li key={skill}>
                        <Chip>{skill}</Chip>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              <p className="mt-4 text-sm leading-relaxed text-on-surface-variant">{t('skillsNote')}</p>
            </div>

            <div className="border-t border-outline-variant pt-4">
              <h3 className="font-display text-lg font-bold text-on-surface">
                {t('education.title')}
              </h3>
              <p className="mt-1 text-sm font-medium text-secondary">{t('education.subtitle')}</p>
              <ul className="mt-3 flex flex-col gap-1.5 text-sm text-on-surface-variant">
                {education.map((entry) => (
                  <li key={entry.id} className="flex items-baseline justify-between gap-3">
                    <span>{t(`education.items.${entry.id}`)}</span>
                    {entry.hours !== undefined && (
                      <span className="shrink-0 font-mono text-xs text-primary">
                        {entry.hours}h
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-outline-variant pt-4">
              <h3 className="font-display text-lg font-bold text-on-surface">
                {t('languages.title')}
              </h3>
              <p className="mt-1 text-sm text-on-surface-variant">{t('languages.value')}</p>
            </div>
          </aside>
        </Reveal>
      </div>
    </section>
  )
}
