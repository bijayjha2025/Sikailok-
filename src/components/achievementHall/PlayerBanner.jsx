import { formatDuration } from '../../utils/achievements'
import { Flame, Timer, Trophy } from 'lucide-react'
import ProgressBar from './ProgressBar.jsx'

function PlayerBanner({ rank, totals, streak, trophies }) {
 const earnedTrophies = trophies.filter((t) => t.earned).length

 return(
  <section className="pixel-quest my-0 grid gap-3" aria-label="Your rank">
   <div className="flex flex-wrap items-center gap-4">
    {(() => { const Icon = rank.current.icon; return <span className="grid size-16 shrink-0 place-items-center border-2 border-[#1c2b4a] bg-[#ffd23f] shadow-[3px_3px_0_#1c2b4a]" aria-hidden="true"><Icon size={36} strokeWidth={2.1} /></span> })()}
    <div className="grid min-w-0 flex-1 gap-1">
     <p className="pixel-kicker m-0">Current rank</p>
     <h2 className="m-0 text-2xl font-extrabold">{rank.current.title}</h2>
     <p className="m-0 text-sm font-semibold">{totals.solved} of {totals.total} questions solved ({totals.percent}%)</p>
    </div>
    
    <ul className="m-0 flex list-none flex-wrap gap-2 p-0 text-sm font-bold">
     <li className="flex items-center gap-1 text-sm font-semibold"><Flame size={16} className="text-[#c0392b]" aria-hidden="true" /> {streak.current}-day streak</li>
     <li className="flex items-center gap-1 text-sm font-semibold"><Trophy size={16} className="text-[#9c7600]" aria-hidden="true" /> {earnedTrophies} / {trophies.length} trophies</li>
     <li className="flex items-center gap-1 text-sm font-semibold"><Timer size={16} className="text-[#2f5fa8]" aria-hidden="true" /> {formatDuration(totals.totalTimeMs)} practised</li>
    </ul>
   </div>
   
   {rank.next ? (
    <div className="grid gap-1">
     <ProgressBar value={Math.round(rank.progress * 100)} max={100} label={`Progress to ${rank.next.title}`} />
     <p className="m-0 flex flex-wrap items-center gap-1 text-xs font-semibold text-slate-700">
      {rank.toNext} more {rank.toNext === 1 ? 'question' : 'questions'} to reach
      {(() => { const Icon = rank.next.icon; return <Icon size={14} aria-hidden="true" /> })()}
      {rank.next.title}
     </p>
    </div>
    ) : (
    <p className="m-0 text-sm font-bold">You have reached the highest rank. Legendary!</p>
    )}
  </section>
 )
}

export default PlayerBanner