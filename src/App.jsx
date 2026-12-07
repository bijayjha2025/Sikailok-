import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import AppLoader from './components/AppLoader.jsx'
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
}

function CampusBackdrop() {
 return (
  <div className="campus-backdrop" aria-hidden="true">
   <iframe title="Animated academy campus background" src="/Campus.html?backdrop=1" tabIndex={-1} />
  </div>
 )
}

function CampusScreen({ campusFrameRef }) {
  const [loaded, setLoaded] = useState(false)

  return (
   <motion.main key="campus" className="relative min-h-screen p-3" initial={{ opacity: 0, scale: 0.99, filter: 'blur(6px)' }} animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }} exit={{ opacity: 0, scale: 1.005, filter: 'blur(4px)' }} transition={{ duration: 0.58, ease: [0.2, 0.72, 0.2, 1] }} style={{ transformOrigin: 'center center' }}>
    <iframe ref={campusFrameRef} title="Sikailok Academy campus" src="/Campus.html" onLoad={() => setLoaded(true)} className="block w-full min-h-[calc(100vh-24px)] border-0" />
    {!loaded && <div className="app-loader-overlay"><AppLoader label="Opening the academy campus" /></div>}
   </motion.main>
  )
}

function App() {
  const [path, setPath] = useState(() => window.location.pathname)
  const campusFrameRef = useRef(null)
  const navigate = (nextPath) => {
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

  const libraryRoute = path.match(
    /^\/library\/(html|css|python|sql)(?:\/(chapter\d+)\/([a-z0-9-]+)|\/([a-z0-9-]+))?\/?$/,
  )
  const practiceRoute = path === '/practice'
  const Page = routes[path] || (libraryRoute ? Library : practiceRoute ? ExaminationHall : null)
  const practiceParams = practiceRoute ? new URLSearchParams(window.location.search) : null
  return (
   <MotionConfig reducedMotion="user">
    {Page && <CampusBackdrop />}
    <AnimatePresence mode="wait">
     {Page ? (
      <motion.div key={path} className="page-transition min-h-screen" initial={{ opacity: 0, y: 18, scale: 0.985, filter: 'blur(7px)' }} animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }} exit={{ opacity: 0, y: -10, scale: 0.995, filter: 'blur(4px)' }} transition={{ duration: 0.56, ease: [0.2, 0.72, 0.2, 1] }} style={{ transformOrigin: '50% 12%' }}>
       <Suspense fallback={<AppLoader />}>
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
       ) : (
       <CampusScreen campusFrameRef={campusFrameRef} />
        )}
     </AnimatePresence>
    </MotionConfig>
  )
}

export default App
