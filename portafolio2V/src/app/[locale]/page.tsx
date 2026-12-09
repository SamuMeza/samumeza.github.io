import { setRequestLocale } from 'next-intl/server'
import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import Projects from '@/components/sections/Projects'
import Contact from '@/components/sections/Contact'

interface LocalePageProps {
  params: Promise<{ locale: string }>
}

export default async function HomePage({ params }: LocalePageProps) {
  const { locale } = await params
  setRequestLocale(locale)

  return (
    <>
      <Hero />
      <About />
      <Projects />
      <Contact />
    </>
  )
}
