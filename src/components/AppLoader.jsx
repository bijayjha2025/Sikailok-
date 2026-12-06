import { useState } from 'react'
import { motion } from 'motion/react'

const studyTips = [
  'Break a big task into one small step you can finish now.',
  'Run your code often; small checks make bugs easier to spot.',
  'When an error appears, start by checking the line it points to.',
]

function AppLoader({ label = 'Getting your learning space ready' }) {
  const [tipIndex, setTipIndex] = useState(0)

  return (
   <main className="app-loader" aria-busy="true">
    <section className="app-loader-card" aria-label="Loading Sikailok Academy">
     <motion.svg className="app-loader-campus" viewBox="0 0 160 112" role="img" aria-label="A little pixel-art school" animate={{ y: [0, -3, 0] }} transition={{ duration: 2.4, ease: 'easeInOut', repeat: Infinity }}>
      <path d="M12 92h136v8H12z" fill="#55734d" />
      <path d="M24 44 80 14l56 30v48H24z" fill="#f3bd62" stroke="#1c2b4a" strokeWidth="4" />
      <path d="M18 45 80 10l62 35-5 8-57-32-57 32z" fill="#d8795b" stroke="#1c2b4a" strokeWidth="4" />
      <path d="M68 64h24v28H68z" fill="#9b6248" stroke="#1c2b4a" strokeWidth="4" />
      <path d="M39 54h14v14H39zm68 0h14v14h-14z" fill="#bce9f2" stroke="#1c2b4a" strokeWidth="4" />
      <path d="M79 12V2h27v12" fill="none" stroke="#1c2b4a" strokeWidth="4" />
      <path d="M106 4h19v12h-19z" fill="#ffd23f" stroke="#1c2b4a" strokeWidth="3" />
      <path d="M23 92V76h13v16zm101 0V76h13v16z" fill="#6c9b64" stroke="#1c2b4a" strokeWidth="3" />
     </motion.svg>

     <div className="app-loader-heading">
      <p className="app-loader-kicker">Sikailok Academy</p>
      <h1>{label}</h1>
      <div className="app-loader-indicator" role="status" aria-label="Loading"><span />
      <span />
      <span />
     </div>
     </div>

     <div className="app-loader-tip">
      <p className="app-loader-tip-label">A little learning tip</p>
      <p className="app-loader-tip-text" aria-live="polite">{studyTips[tipIndex]}</p>
      <button className="app-loader-tip-button" type="button" onClick={() => setTipIndex((current) => (current + 1) % studyTips.length)}>Another tip <span aria-hidden="true">↗</span></button>
     </div>
    </section>
   </main>
  )
}

export default AppLoader