import { motion } from 'motion/react'
import { LANGUAGE_ICONS, MEDALS} from '../../content/achievementCatalog.js'
import { formatDuration } from '../../utils/achievements.js'
import { Medal as MedalIcon, Trophy } from 'lucide-react'
import ProgressBar from './ProgressBar.jsx'

function SubjectShelf({ subject  }) {
 const { label, solved, total, byDifficulty, fastest, averageMs, medals, topics, earned } = subject

 return (
 <motion.article
  className="pixel-quest my-0 grid content-start gap-3"
  initial={{ opacity: 0, y: 14 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.12 }}
  transition={{ duration: 0.3, ease: [0.2, 0.72, 0.2, 1] }}
 >
  <div className="flex flex-wrap items-start justify-between gap-2">
   <div className="min-w-0">
    <p className="pixel-kicker m-0">Subject</p>
    <h3 className="m-0 text-xl font-extrabold">
    {(() => { const Icon = LANGUAGE_ICONS[subject.id]; return <Icon className="inline" size={20} aria-hidden="true" /> })()} {label}</h3>
   </div>
   
   <span className={`flex shrink-0 items-center gap-1 border-2 border-[#1c2b4a] px-2 py-1 text-sm font-bold ${earned ? 'bg-[#ffd23f]' : 'bg-slate-200 text-slate-500'}`} title={earned ? `${label} Champion trophy earned` : `Solve every ${label} question to win this trophy`}><Trophy size={16} aria-hidden="true" /> {earned ? 'Champion' : 'Locked'}</span>
  </div>

 <div className="grid gap-1">
  <ProgressBar value={solved} max={total} label={`${label} questions solved`} />
  <p className="m-0 text-sm font-semibold">{solved} of {total} solved</p>
 </div>
 
 <ul className="m-0 flex list-none flex-wrap gap-2 p-0 text-xs font-bold">{Object.entries(byDifficulty).map(([level, count]) => (
  <li key={level} className="border border-[#1c2b4a] bg-white px-2 py-1">{level}: {count.solved}/{count.total}</li>))}
 </ul>
 
 <dl className="m-0 grid grid-cols-2 gap-2 text-sm">
  <div>
   <dt className="text-xs font-bold text-slate-600">Fastest</dt>
   <dd className="m-0 font-extrabold">{fastest ? formatDuration(fastest.ms) : '—'}</dd>
   {fastest && <dd className="m-0 text-xs text-slate-600">{fastest.title}</dd>}
  </div>
  
  <div>
   <dt className="text-xs font-bold text-slate-600">Average</dt>
   <dd className="m-0 font-extrabold">{formatDuration(averageMs)}</dd>
  </div>
  </dl>

  <p className="m-0 text-sm font-bold">
   {Object.entries(MEDALS).map(([key, medal]) => (
    <span key={key} className="mr-3">
    {(() => { const Icon = medal.icon; return <Icon className="inline" size={18} aria-label={`${medal.label} medal`} /> })()} {medals[key]}
    <span className="sr-only"> {medal.label} medals</span></span>
    ))}
  </p>
  
  <details className="pixel-disclosure bg-white/70">
   <summary className="text-sm">Topic breakdown ({topics.length})</summary>
   <div className="mt-3 grid gap-2">
    {topics.map((topic) => (
     <div key={topic.topic} className="grid gap-1">
      <div className="flex items-center justify-between gap-2 text-sm">
       <span className={topic.earned ? 'flex items-center gap-1 font-extrabold' : 'font-semibold'}>{topic.earned && <MedalIcon size={15} aria-label="Topic trophy earned" />}{topic.topic}</span>
       <span className="text-xs font-bold text-slate-600">{topic.solved}/{topic.total}</span>
      </div>
      <ProgressBar value={topic.solved} max={topic.total} label={`${topic.topic} progress`} />
     </div>
    ))}
   </div>
  </details>
  </motion.article>
  )
}

export default SubjectShelf