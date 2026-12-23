import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import PageSkeleton from './components/PageSkeleton.jsx'
import DiscoverSikailok from './components/Discover.jsx'
import SikailokFooter from './components/Footer.jsx'
import { ContactPage, CopyrightPage, PrivacyPage } from './components/SitePages.jsx'
import { ErrorBoundary, ErrorPage } from './components/ErrorPage.jsx'
import ToastProvider from './components/ToastProvider.jsx'
import { useDocumentMeta } from './hooks/useDocumentMeta.js'
import './index.css'

const AchievementHall = lazy(() => import('./pages/AchievementHall.jsx'))
const ComputerLab = lazy(() => import('./pages/ComputerLab.jsx'))
const ExaminationHall = lazy(() => import('./pages/ExaminationHall.jsx'))
const Library = lazy(() => import('./pages/LibraryPage.jsx'))
const MainSchool = lazy(() => import('./pages/MainSchool.jsx'))
const Playground = lazy(() => import('./pages/Playground.jsx'))

const routes = {
  '/main-school': MainSchool,
  '/library': Library,
  '/computer-lab': ComputerLab,
  '/examination-hall': ExaminationHall,
  '/achievement-hall': AchievementHall,
  '/playground': Playground,
  '/privacy': PrivacyPage,
  '/copyright': CopyrightPage,
  '/contact': ContactPage,
}

function CampusScreen({ campusFrameRef, onNavigate }) {
  const [loaded, setLoaded] = useState(false)

  useDocumentMeta({
    title: 'Sikailok Academy — Interactive Coding & CS Campus',
    description: 'Explore Sikailok Academy, a virtual learning campus to master Python, HTML, CSS, SQL, IoT, and computer science through lessons, labs, and games.',
  })

  useEffect(() => {
    if (!loaded) return

    const frame = campusFrameRef.current
    const frameDocument = frame?.contentDocument
    const frameWindow = frameDocument?.defaultView
    if (!frame || !frameDocument || !frameWindow) return

    const resizeFrame = () => {
      const height = frameDocument.body.scrollHeight
      if (height > 0 && Math.ceil(frame.getBoundingClientRect().height) !== height) {
        frame.style.height = `${height}px`
      }
    }

    const observer = new ResizeObserver(resizeFrame)
    observer.observe(frameDocument.documentElement)
    observer.observe(frameDocument.body)
    frameWindow.addEventListener('resize', resizeFrame)
    resizeFrame()

    return () => {
      observer.disconnect()
      frameWindow.removeEventListener('resize', resizeFrame)
    }
  }, [campusFrameRef, loaded])

  return (
   <div className="campus-home min-h-screen">
    <motion.main key="campus" className="relative p-0 sm:p-3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.55, ease: [0.2, 0.72, 0.2, 1] }}>
     <iframe ref={campusFrameRef} title="Sikailok Academy campus" src="/Campus.html?theme=light&embed=1" onLoad={() => setLoaded(true)} style={{ height: '1px' }} className="block w-full border-0" />
     {!loaded && <div className="campus-loading-overlay"><PageSkeleton path="/" /></div>}
    </motion.main>
    <DiscoverSikailok onNavigate={onNavigate} />
    <SikailokFooter onNavigate={onNavigate} />
   </div>
  )
}

function App() {
  const [path, setPath] = useState(() => window.location.pathname)
  const campusFrameRef = useRef(null)
  const navigate = (nextPath) => {
    if (window.location.pathname === nextPath) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    window.history.pushState({}, '', nextPath)
    setPath(window.location.pathname)
  }

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [path])

  useEffect(() => {
    const handleRouteChange = () => setPath(window.location.pathname)
    const handleCampusNavigation = ({ origin, source, data }) => {
      if (
        origin === window.location.origin
        && source === campusFrameRef.current?.contentWindow
        && data?.type === 'campus-navigation'
        && typeof data.path === 'string'
        && Object.prototype.hasOwnProperty.call(routes, data.path)
      ) {
        navigate(data.path)
      }
    }

    window.addEventListener('popstate', handleRouteChange)
    window.addEventListener('message', handleCampusNavigation)
    return () => {
      window.removeEventListener('popstate', handleRouteChange)
      window.removeEventListener('message', handleCampusNavigation)
    }
  }, [])

  const isHomeRoute = path === '/' || path === '/index.html'
  const libraryRoute = path.match(
    /^\/library\/(html|css|python|dbms|iot-and-robotics|telecommunication-and-networking|multimedia-components|artificial-intelligence|block-programming)(?:\/(chapter\d+)\/([a-z0-9-]+)|\/([a-z0-9-]+))?\/?$/,
  )
  const practiceRoute = path === '/practice'
  const Page = routes[path] || (libraryRoute ? Library : practiceRoute ? ExaminationHall : null)
  const practiceParams = practiceRoute ? new URLSearchParams(window.location.search) : null
  return (
   <MotionConfig reducedMotion="user">
    <ErrorBoundary>
    <ToastProvider>
     <AnimatePresence mode="wait">
      {Page ? (
       <motion.div key={path} className="page-transition min-h-screen" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.55, ease: 'easeOut' }}>
        <Suspense fallback={<PageSkeleton path={path} />}>
        <Page
         onBack={practiceRoute
           ? () => {
               const subject = practiceParams?.get('subject')
               const lesson = practiceParams?.get('lesson')
               navigate(subject && lesson ? `/library/${subject}/${lesson}` : '/')
             }
           : () => navigate('/')}
         onNavigate={navigate}
         onOpenAchievements={() => navigate('/achievement-hall')}
         onOpenExams={() => navigate('/examination-hall')}
         subject={libraryRoute ? libraryRoute[1] : null}
         chapterSlug={libraryRoute ? libraryRoute[2] : null}
         lessonSlug={libraryRoute ? libraryRoute[3] || libraryRoute[4] : practiceParams?.get('lesson') ?? null}
         practiceMode={practiceRoute}
         practiceSubject={practiceParams?.get('subject') ?? null}
         practiceTitle={practiceParams?.get('title') ?? null} />
         </Suspense>
        </motion.div>
        ) : isHomeRoute ? (
        <CampusScreen campusFrameRef={campusFrameRef} onNavigate={navigate} />
        ) : (
        <motion.div key={`not-found-${path}`} className="page-transition min-h-screen" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35, ease: 'easeOut' }}>
          <ErrorPage path={path} onNavigate={navigate} onBack={() => navigate('/')} />
        </motion.div>
         )}
      </AnimatePresence>
    </ToastProvider>
    </ErrorBoundary>
   </MotionConfig>
  )
}

export default App