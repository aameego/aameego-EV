import { useState } from 'react'
import CaseStudyDetail from './components/case-studies/CaseStudyDetail'
import ContactPage from './components/contact/ContactPage'
import CaseStudyHeader from './components/layout/CaseStudyHeader'
import Footer from './components/layout/Footer'
import Header from './components/layout/Header'
import LegalDialog from './components/layout/LegalDialog'
import ScrollProgress from './components/layout/ScrollProgress'
import About from './components/sections/About'
import CaseStudySection from './components/sections/CaseStudySection'
import FleetEntry from './components/sections/FleetEntry'
import Hero from './components/sections/Hero'
import PageIntro from './components/sections/PageIntro'
import Questions from './components/sections/Questions'
import Riders from './components/sections/Riders'
import Solutions from './components/sections/Solutions'
import { useAppRouter } from './hooks/useAppRouter'
import { useScrollReveal } from './hooks/useScrollReveal'
import { secondary } from './lib/styles'
import Icon from './components/ui/Icon'

export default function App() {
  const {
    path,
    hash,
    search,
    pageKey,
    roleIndex,
    legacyFleet,
    legacyStudies,
    study,
    main,
    navigate,
  } = useAppRouter()

  // The role tab is controlled by local selection. When the URL points at a
  // specific legacy role (/fleet/:id), that role takes over until the next click.
  const [selection, setSelection] = useState({
    roleIndex,
    role: Math.max(0, roleIndex),
  })
  const fleetRole =
    selection.roleIndex === roleIndex ? selection.role : Math.max(0, roleIndex)
  const selectFleetRole = (role) => setSelection({ roleIndex, role })
  const [policyKey, setPolicyKey] = useState(null)

  useScrollReveal(pageKey)

  const isHomePage = path === '/' || legacyFleet || legacyStudies

  return (
    <div onClick={navigate}>
      <ScrollProgress pageKey={pageKey} />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-white focus:p-3"
      >
        Skip to main content
      </a>
      <div id="home" className="absolute top-0" />

      {study ? <CaseStudyHeader /> : <Header path={path} hash={hash} />}

      <main
        key={pageKey}
        ref={main}
        id="main-content"
        tabIndex={-1}
        className="motion-safe:animate-[page-arrive_.42s_var(--ease-motion)_both]"
      >
        {isHomePage ? (
          <>
            <Hero />
            <Solutions />
            <FleetEntry active={fleetRole} select={selectFleetRole} />
            <Riders selectRider={() => selectFleetRole(0)} />
            <CaseStudySection />
            <About />
            <Questions />
          </>
        ) : path === '/contact' ? (
          <ContactPage search={search} />
        ) : study ? (
          <CaseStudyDetail study={study} />
        ) : (
          <PageIntro label="aameego" title="Page not found" preserveCase>
            <a href="/" className={secondary}>
              Back to home <Icon name="arrow" size={16} />
            </a>
          </PageIntro>
        )}
      </main>

      {!study && <Footer policy={setPolicyKey} path={path} />}

      <LegalDialog policyKey={policyKey} onClose={() => setPolicyKey(null)} />
    </div>
  )
}
