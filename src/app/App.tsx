import { MotionConfig } from 'motion/react'
import { QuickView } from '../features/portfolio/components/QuickView'
import { useEffect, useRef, useState } from 'react'
import '../features/portfolio/styles/portfolio.css'
import FoldfolioDevice from '../features/foldfolio/FoldfolioDevice'
import type { FoldfolioHandle } from '../features/foldfolio/types'
import type { PortfolioContactDraft, PortfolioContactValidation, PortfolioView } from '../features/portfolio/types'
import { PortfolioScreen } from '../features/portfolio/components/PortfolioScreen'
import { PortfolioCover } from '../features/portfolio/components/PortfolioCover'
import { PortfolioContact } from '../features/portfolio/components/PortfolioContact'
import { ProjectOverlay } from '../features/portfolio/components/kokonut/ProjectOverlay'
import { TechnologyLoopProvider } from '../features/portfolio/components/TechnologyLoop'
import { portfolio } from '../features/portfolio/data/portfolio'
import { usePortfolioLanguage } from '../features/portfolio/hooks/usePortfolioLanguage'
import { useVietnamClock } from '../features/portfolio/hooks/useVietnamClock'
import { deviceConfig } from './config/device'
import RainGlassBackground from './components/kokonut/RainGlassBackground'
import { isPortfolioNavigationNoop, resolvePortfolioDestination } from '../features/portfolio/lib/navigation'

export default function App() {
  const { time, age, date } = useVietnamClock()
  const { language, setLanguage } = usePortfolioLanguage()
  const [expandedProject, setExpandedProject] = useState<string | null>(null)
  const [contactDraft, setContactDraft] = useState<PortfolioContactDraft>({ name: '', email: '', message: '' })
  const [contactValidation, setContactValidation] = useState<PortfolioContactValidation>({ touched: {}, submitted: false })
  const changeContactDraft = (field: keyof PortfolioContactDraft, value: string) => setContactDraft(current => ({ ...current, [field]: value }))
  const [navigation, setNavigation] = useState<{ view: PortfolioView; target?: string; revision: number; entryRevision: number; open: boolean }>({ view: 'home', revision: 0, entryRevision: 0, open: false })
  const entryFrame = useRef(0)
  const deviceRef = useRef<FoldfolioHandle>(null)
  useEffect(() => () => window.cancelAnimationFrame(entryFrame.current), [])
  const data = portfolio[language]
  const vi = language === 'vi'
  const [quick, setQuick] = useState(false)
  const [motion, setMotion] = useState(() => typeof window === 'undefined' || !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)
  const [notice, setNotice] = useState('')
  const noticeTimer = useRef(0)
  useEffect(() => {
    const preference = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    const sync = () => {
      setMotion(!preference.matches)
    }
    preference?.addEventListener('change', sync)
    return () => {
      preference?.removeEventListener('change', sync)
      window.clearTimeout(noticeTimer.current)
    }
  }, [])
  const notify = (text: string) => {
    window.clearTimeout(noticeTimer.current)
    setNotice(text)
    noticeTimer.current = window.setTimeout(() => setNotice(''), 2000)
  }
  const changeLanguage = () => {
    setLanguage(vi ? 'en' : 'vi')
    if (!quick) {
      notify(vi ? 'English' : 'Tiếng Việt')
    }
  }
  const quickView = () => {
    setQuick(true)
    setExpandedProject(null)
    setNavigation({ view: 'home', revision: 0, entryRevision: 0, open: false })
    window.scrollTo({ top: 0, behavior: 'instant' })
  }
  const hour = Number(time.slice(0, 2))
  const light = hour < 6 || hour >= 19 ? 'night' : hour < 11 ? 'morning' : hour < 17 ? 'day' : 'sunset'
  if (quick) return <QuickView data={data} onLanguage={changeLanguage} onExit={() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    setQuick(false)
  }} />
  const currentEmployer = data.experience.find(job => job.current)
  const navigate = (destination: string) => {
    const next = resolvePortfolioDestination(destination)
    if (window.scrollY > 1 && isPortfolioNavigationNoop(navigation, next, expandedProject)) return
    if (next.project) notify(data.projects.find(item => item.id === next.project)?.title ?? '')
    window.cancelAnimationFrame(entryFrame.current)
    if (next.project) setExpandedProject(next.project)
    else if (next.view !== navigation.view) setExpandedProject(null)
    setNavigation(current => ({ view: next.view, target: next.target, revision: current.revision + 1,
      entryRevision: current.entryRevision + Number(current.open && current.view !== next.view), open: true }))
  }
  const returnToEntry = () => {
    window.cancelAnimationFrame(entryFrame.current)
    setExpandedProject(null)
    setNavigation(current => ({ view: 'home', revision: current.revision, entryRevision: current.entryRevision, open: false }))
    window.scrollTo({ top: 0, behavior: motion ? 'smooth' : 'instant' })
    let attempts = 0
    const focusEntry = () => {
      if (window.scrollY < 1) {
        const button = Array.from(document.querySelectorAll<HTMLButtonElement>('.portfolio-cover__bottom button')).find(element => {
          const bounds = element.getBoundingClientRect()
          return bounds.width > 0 && bounds.top >= 0 && bounds.bottom <= window.innerHeight
        })
        button?.focus({ preventScroll: true })
      } else if (attempts++ < 180 && document.visibilityState !== 'hidden') entryFrame.current = window.requestAnimationFrame(focusEntry)
    }
    entryFrame.current = window.requestAnimationFrame(focusEntry)
  }
  const toggleProject = (id: string) => {
    if (id !== expandedProject) notify(data.projects.find(item => item.id === id)?.title ?? '')
    setExpandedProject(current => current === id ? null : id)
  }
  const focusContactField = (element: HTMLElement) => { deviceRef.current?.focusScreenElement(element) }
  const screen = <PortfolioScreen key={navigation.revision} view={navigation.view} launch={navigation.open} entryRevision={navigation.entryRevision} data={data} expandedProject={expandedProject} onToggle={toggleProject} onNavigate={navigate} contactDraft={contactDraft} onContactDraftChange={changeContactDraft} contactValidation={contactValidation} onContactValidationChange={setContactValidation} onContactFocusField={focusContactField} />
  const screenPortrait = <PortfolioScreen key={navigation.revision} view={navigation.view} launch={navigation.open} entryRevision={navigation.entryRevision} data={data} compact expandedProject={expandedProject} onToggle={toggleProject} onNavigate={navigate} contactDraft={contactDraft} onContactDraftChange={changeContactDraft} contactValidation={contactValidation} onContactValidationChange={setContactValidation} onContactFocusField={focusContactField} />

  return (
    <MotionConfig reducedMotion={motion ? 'never' : 'always'}>
      <TechnologyLoopProvider motion={motion}>
        <div className="sky" data-light={light} />
        {motion && <RainGlassBackground src={data.profile.portrait.src} rain={0.6} interactive={false} className="portfolio-rain" />}
        <div className="atmosphere" data-light={light} />
        <div role="status" aria-live="polite" aria-atomic="true" className="portfolio-view-announcement">{navigation.open && `${data.ui.current}: ${{ home: data.ui.home, work: data.ui.work, projects: data.ui.archive, about: data.ui.intro, contact: data.ui.contact }[navigation.view]}`}</div>
        {notice && <div className="island" role="status">{notice}</div>}
        <FoldfolioDevice
          ref={deviceRef}
          {...deviceConfig}
          snapshotOnExit={false}
          motion={motion ? deviceConfig.motion : { ...deviceConfig.motion, smoothing: 1 }}
          screenMotion={motion ? deviceConfig.screenMotion : { ...deviceConfig.screenMotion, on: false, hover: false }}
          intro={{ on: motion }}
          screenNavigation={navigation.open ? { key: `${navigation.view}:${navigation.revision}`, target: navigation.target || 'view-root', instant: !motion } : undefined}
          status={{ ...deviceConfig.status, time, employerLogo: currentEmployer?.logo ? {
            src: currentEmployer.logo, srcOnDark: currentEmployer.logoDark, label: currentEmployer.role,
          } : undefined, batteryText: String(age), batteryLabel: language === 'vi'
            ? `${age} tuổi — không phải mức pin thiết bị`
            : `Age ${age} — not device battery level` }}
          screen={screen}
          screenPortrait={screenPortrait}
          screenInteractive={screen}
          screenInteractivePortrait={screenPortrait}
          screenOverlay={<ProjectOverlay data={data} projectId={expandedProject} onClose={() => setExpandedProject(null)} />}
          cover={<PortfolioCover onLanguage={changeLanguage} onQuickView={quickView} date={date} time={time} data={data} onNavigate={navigate} />}
          coverPortrait={<PortfolioCover onLanguage={changeLanguage} onQuickView={quickView} date={date} time={time} data={data} compact onNavigate={navigate} />}
          call={<PortfolioContact data={data} onReturnToEntry={returnToEntry} />}
          callPortrait={<PortfolioContact data={data} compact onReturnToEntry={returnToEntry} />}
          nav={<nav className="portfolio-nav" aria-label={language === 'vi' ? 'Điều hướng hồ sơ' : 'Portfolio views'}>
            {[
              ['home', data.ui.home],
              ['about', data.ui.intro],
              ['projects', data.ui.archive],
              ['work', data.ui.work],
              ['contact', data.ui.contact],
            ].map(([view, label]) => <button key={view} type="button" data-portfolio-destination={view} aria-current={navigation.view === view ? 'page' : undefined} onPointerDown={event => {
              if (isPortfolioNavigationNoop(navigation, resolvePortfolioDestination(view), expandedProject)) event.preventDefault()
            }} onClick={() => navigate(view)}>{label}</button>)}
          </nav>}
        />
      </TechnologyLoopProvider>
    </MotionConfig>
  )
}
