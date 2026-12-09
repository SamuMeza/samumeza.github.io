import { getTranslations } from 'next-intl/server'
import SectionLabel from '@/components/ui/SectionLabel'
import Chip from '@/components/ui/Chip'

export default async function About() {
  const t = await getTranslations('about')

  const skills = [
    t('skills.html'),
    t('skills.css'),
    t('skills.js'),
    t('skills.responsive'),
    t('skills.git'),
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

        <aside className="rounded-xl border border-outline-variant bg-surface-container-lowest p-6 lg:col-span-2">
          <h3 className="font-display text-xl font-bold text-on-surface">{t('skillsTitle')}</h3>
          <p className="mt-1 text-sm font-medium text-secondary">{t('skillsSubtitle')}</p>
          <div className="my-4 h-px w-full bg-outline-variant" />
          <ul className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <li key={skill}>
                <Chip>{skill}</Chip>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm leading-relaxed text-on-surface-variant">{t('skillsNote')}</p>
        </aside>
      </div>
    </section>
  )
}
