import { getTranslations } from 'next-intl/server'
import { Mail } from 'lucide-react'
import SectionLabel from '@/components/ui/SectionLabel'

export default async function Contact() {
  const t = await getTranslations('contact')
  const email = t('email')

  return (
    <section id="contacto" className="border-t border-outline-variant">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:py-16">
        <div>
          <SectionLabel>{t('label')}</SectionLabel>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-on-surface sm:text-4xl">
            {t('title')}
          </h2>
          <p className="mt-4 max-w-prose text-base leading-relaxed text-on-surface-variant sm:text-lg">
            {t('description')}
          </p>
        </div>

        <a
          href={`mailto:${email}`}
          className="flex items-center justify-between gap-4 rounded-xl border border-outline-variant bg-surface-container-lowest p-5 transition-colors duration-100 hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <div className="min-w-0">
            <p className="font-display text-lg font-bold text-on-surface">{t('cardTitle')}</p>
            <p className="truncate font-mono text-sm text-on-surface-variant">{email}</p>
          </div>
          <span className="grid size-12 shrink-0 place-items-center rounded-lg bg-primary text-on-primary">
            <Mail className="size-5" aria-hidden="true" />
          </span>
        </a>
      </div>
    </section>
  )
}
