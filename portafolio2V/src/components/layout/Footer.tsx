import { getTranslations } from 'next-intl/server'

export default async function Footer() {
  const t = await getTranslations('footer')

  return (
    <footer className="border-t border-outline-variant">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-sm text-on-surface-variant sm:flex-row sm:px-6">
        <p>
          {t('madeBy')} · {t('year')}
        </p>
        <p className="font-mono text-xs uppercase tracking-[0.2em]">{t('studio')}</p>
      </div>
    </footer>
  )
}
