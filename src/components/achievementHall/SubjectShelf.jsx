import { LANGUAGE_ICONS, MEDALS} from '../../content/achievementCatalog.js'
import { formatDuration } from '../../utils/achievements.js'
import ProgressBar from './ProgressBar.jsx'

function SubjectShelf({ subject  }) {
 const { label, solved, total, byDifficulty, fastest, averageMs, medals, topics, earned } = subject

 return (
 <article className="pixel-quest my-0 grid content-start gap-3">
  <div className="flex items-start justify-between gap-2">
   <div>
    <p className="pixel-kicker m-0">Subject</p>
    <h3 className="m-0 text-xl font-extrabold">
    <span aria-hidden="true">{LANGUAGE_ICONS[subject.id]}</span> {label}</h3>
   </div>
   
   <span className={`border-2 border-[#1c2b4a] px-2 py-1 text-sm font-bold ${earned ? 'bg-[#ffd23f]' : 'bg-slate-200 text-slate-500'}`} title={earned ? `${label} Champion trophy earned` : `Solve every ${label} question to win this trophy`}>🏆 {earned ? 'Champion' : 'Locked'}</span>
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
    <span aria-hidden="true">{medal.icon}</span> {medals[key]}
    <span className="sr-only"> {medal.label} medals</span></span>
    ))}
  </p>
  
  <div className="grid gap-2 border-t-2 border-dashed border-slate-300 pt-3">
   <p className="pixel-kicker m-0">Topics</p>
   {topics.map((topic) => (
    <div key={topic.topic} className="grid gap-1">
     <div className="flex items-center justify-between gap-2 text-sm">
      <span className={topic.earned ? 'font-extrabold' : 'font-semibold'}>{topic.earned && <span aria-label="Topic trophy earned">🏅 </span>}{topic.topic}</span>
      <span className="text-xs font-bold text-slate-600">{topic.solved}/{topic.total}</span>
     </div>
     <ProgressBar value={topic.solved} max={topic.total} label={`${topic.topic} progress`} />
    </div>
   ))}
   </div>
  </article>
  )
}

export default SubjectShelf