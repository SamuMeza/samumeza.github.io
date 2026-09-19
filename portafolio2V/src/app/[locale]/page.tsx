import { getTranslations } from 'next-intl/server';

interface LocalePageProps {
  params: Promise<{ locale: string }>;
}

export default async function HomePage({ params }: LocalePageProps) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'common' });

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-6 text-center">
      <h1 className="text-4xl font-bold tracking-tight text-primary">
        {t('title')}
      </h1>
      <p className="mt-4 text-lg text-foreground/80 max-w-xl">
        {t('description')}
      </p>
    </main>
  );
}
