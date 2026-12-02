import { useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import './index.css'
import AchievementHall from './pages/AchievementHall'
import ComputerLab from './pages/ComputerLab'
import ExaminationHall from './pages/ExaminationHall'
import Library from './pages/LibraryPage'
import MainSchool from './pages/MainSchool'
import Playground from './pages/Playground'

const routes = {
  '/main-school': MainSchool,
  '/library': Library,
  '/computer-lab': ComputerLab,
  '/examination-hall': ExaminationHall,
  '/achievement-hall': AchievementHall,
  '/playground': Playground,
}

function App() {
  const [path, setPath] = useState(() => window.location.pathname)
  const navigate = (nextPath) => {
    window.history.pushState({}, '', nextPath)
    setPath(window.location.pathname)
  }

  useEffect(() => {
    const handleRouteChange = () => setPath(window.location.pathname)
    const handleCampusNavigation = ({ origin, data }) => {
      if (origin === window.location.origin && data?.type === 'campus-navigation') {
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
    <AnimatePresence mode="wait">
     {Page ? (
      <motion.div key={path} className="min-h-screen" initial={{ opacity: 0, y: 18, scale: 0.985, filter: 'blur(7px)' }} animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }} exit={{ opacity: 0, y: -10, scale: 0.995, filter: 'blur(4px)' }} transition={{ duration: 0.56, ease: [0.2, 0.72, 0.2, 1] }} style={{ transformOrigin: '50% 12%' }}>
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
       </motion.div>
       ) : (
       <motion.main key="campus" className="min-h-screen p-3" initial={{ opacity: 0, scale: 0.99, filter: 'blur(6px)' }} animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }} exit={{ opacity: 0, scale: 1.005, filter: 'blur(4px)' }} transition={{ duration: 0.58, ease: [0.2, 0.72, 0.2, 1] }} style={{ transformOrigin: 'center center' }}>
        <iframe title="Sikailok Academy campus" src="/Campus.html" className="block w-full min-h-[calc(100vh-24px)] border-0" />
       </motion.main>
        )}
     </AnimatePresence>
    </MotionConfig>
  )
}

export default App
