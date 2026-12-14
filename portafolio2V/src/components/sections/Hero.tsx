import Image from 'next/image'
import { getTranslations } from 'next-intl/server'
import { ArrowDown, CodeXml, FileDown } from 'lucide-react'
import Button from '@/components/ui/Button'
import Chip from '@/components/ui/Chip'
import Typewriter from '@/components/animation/Typewriter'

export default async function Hero() {
  const t = await getTranslations('hero')

  return (
    <section id="inicio">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:py-16">
        <div className="flex flex-col items-start gap-5">
          <Chip variant="badge">
            <CodeXml className="size-3.5" aria-hidden="true" />
            {t('badge')}
          </Chip>

          <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight text-on-surface sm:text-5xl lg:text-6xl">
            {t('greeting')} <span className="block">{t('name')}</span>
          </h1>

          <p className="max-w-prose text-base leading-relaxed text-on-surface-variant sm:text-lg">
            {t('description')}
          </p>

          <div className="flex flex-wrap gap-3">
            <Button href="#proyectos">
              {t('ctaProjects')}
              <ArrowDown
                className="size-4 transition-transform duration-200 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </Button>
            <Button href="#sobre-mi" variant="secondary">
              {t('ctaAbout')}
            </Button>
            <Button
              href="/CV_SamuelMeza.pdf"
              download="CV_SamuelMeza.pdf"
              type="application/pdf"
              variant="secondary"
            >
              {t('ctaCv')}
              <FileDown className="size-4" aria-hidden="true" />
            </Button>
          </div>
        </div>

        <figure className="group rounded-xl border border-outline-variant bg-surface-container-lowest p-2 transition-all duration-300 hover:border-primary hover:ring-2 hover:ring-primary/30">
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-surface-container">
            <Image
              src="/images/avatar.jpeg"
              alt={t('imageAlt')}
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
          <figcaption className="flex items-center justify-between gap-3 px-2 py-3 font-mono text-xs uppercase tracking-widest text-on-surface-variant">
            <span>{t('captionName')}</span>
            <Typewriter text={t('captionRole')} className="text-primary" />
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
