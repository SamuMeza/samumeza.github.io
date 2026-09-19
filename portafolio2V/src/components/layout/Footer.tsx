import { getTranslations } from 'next-intl/server'

export default async function Footer() {
  const t = await getTranslations('footer')

  return (
    <footer className="mt-auto border-t border-border px-6 py-4">
      <p className="text-center text-sm text-foreground/60">
        {t('copyright')}
      </p>
    </footer>
  )
}
