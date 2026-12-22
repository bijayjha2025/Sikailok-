import { useState } from 'react'
import { motion } from 'motion/react'
import { Check } from 'lucide-react'
import ProgressBar from './ProgressBar'

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'earned', label: 'Earned' },
  { id: 'locked', label: 'Locked' },
]

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })

function BadgeGrid({ badges, unlockedAt }) {
  const [filter, setFilter] = useState('all')
  const earnedCount = badges.filter((b) => b.earned).length
  const visible = badges.filter((b) => filter === 'all' || (filter === 'earned') === b.earned)

  return (
   <section className="grid gap-3" aria-label="Achievements">
    <div className="flex flex-wrap items-center justify-between gap-3">
     <h2 className="m-0 text-xl font-extrabold">Achievements ({earnedCount} / {badges.length})</h2>
     <div className="flex flex-wrap gap-2" role="group" aria-label="Filter achievements">
     
     {FILTERS.map((item) => (
     <button  key={item.id} type="button" className={filter === item.id ? 'game-button-primary' : 'game-button'} aria-pressed={filter === item.id} onClick={() => setFilter(item.id)}>
      {item.label}
     </button>
     ))}
     </div>
    </div>

    {visible.length === 0 ? (
     <p className="pixel-info m-0">Nothing here yet. Keep practising!</p>
    ) : (
    
    <ul className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2 lg:grid-cols-3">
     {visible.map((badge, index) => (
     <motion.li
      key={badge.id}
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.24, delay: Math.min(index % 3, 2) * 0.04, ease: [0.2, 0.72, 0.2, 1] }}
      className={`grid content-start gap-2 border-2 p-3 ${badge.earned ? 'border-[#1c2b4a] bg-[#fff3c4]' : 'border-slate-300 bg-slate-100'}`}
     >
     <div className="flex items-center gap-3">
     <span className={`shrink-0 text-3xl ${badge.earned ? '' : 'opacity-40 grayscale'}`} aria-hidden="true">
      {(() => { const Icon = badge.icon; return <Icon size={32} strokeWidth={2} /> })()}
     </span>
      <div className="min-w-0">
       <p className={`m-0 font-extrabold ${badge.earned ? '' : 'text-slate-600'}`}>{badge.title}</p>
       <p className="m-0 text-xs text-slate-700">{badge.description}</p>
      </div>
     </div>
     
     {badge.earned ? (
     <p className="flex items-center gap-1 m-0 text-xs font-bold text-green-800"><Check size={14} strokeWidth={3} aria-hidden="true" /> Earned{unlockedAt[badge.id] ? ` on ${formatDate(unlockedAt[badge.id])}` : ''}</p>
     ) : (
     <div className="grid gap-1">
      <ProgressBar value={badge.progress} max={badge.goal} label={`${badge.title} progress`} />
      <p className="m-0 text-xs font-semibold text-slate-600">{badge.progress} / {badge.goal}</p>
     </div>
     )}
    </motion.li>
    ))}
    </ul>
    )}
   </section>
  )
}

export default BadgeGrid