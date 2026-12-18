import { useEffect } from 'react'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { WhatsAppFab } from './components/WhatsAppFab'
import { Hero } from './components/sections/Hero'
import { Metrics } from './components/sections/Metrics'
import { About } from './components/sections/About'
import { Flow } from './components/sections/Flow'
import { Services } from './components/sections/Services'
import { CasesHighlight } from './components/sections/CasesHighlight'
import { Method } from './components/sections/Method'
import { Philosophy } from './components/sections/Philosophy'
import { Clients } from './components/sections/Clients'
import { Contact } from './components/sections/Contact'
import { ServicePage } from './components/pages/ServicePage'
import { CasePage } from './components/pages/CasePage'
import { CasesIndexPage } from './components/pages/CasesIndexPage'
import { ResponsavelPage } from './components/pages/ResponsavelPage'
import { services } from './data/servicos'
import { casePages } from './data/cases'
import { useSmoothScroll } from './lib/hooks'
import { initReveal } from './lib/reveal'
import { initAnalytics } from './lib/analytics'

function Home() {
  return (
    <>
      <Hero />
      <Metrics />
      <About index="01" />
      <Flow index="02" />
      <Services index="03" />
      <CasesHighlight index="04" />
      <Method index="05" />
      <Philosophy index="06" />
      <Clients />
      <Contact />
    </>
  )
}

function Page({ path }: { path: string }) {
  if (path === '/cases') return <CasesIndexPage />
  if (path === '/responsavel-tecnico') return <ResponsavelPage />
  const service = services.find((s) => s.path === path)
  if (service) return <ServicePage service={service} />
  const casePage = casePages.find((c) => c.path === path)
  if (casePage) return <CasePage page={casePage} />
  return <Home />
}

export default function App({ path }: { path: string }) {
  useSmoothScroll()
  useEffect(() => initReveal(), [])
  useEffect(() => initAnalytics(), [])

  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:bg-accent focus:px-4 focus:py-2 focus:text-white"
      >
        Pular para o conteúdo
      </a>

      <Header path={path} />

      <main id="conteudo">
        <Page path={path} />
      </main>

      <Footer path={path} />
      <WhatsAppFab />
    </>
  )
}
