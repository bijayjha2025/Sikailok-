import { motion } from 'motion/react'
import { MEDALS } from '../../content/achievementCatalog'
import { formatDuration } from '../../utils/achievements'


function StatItem({ label, children, note, index = 0 }) {
 return (
   <motion.div
    className="grid content-start gap-1 border-b border-[#1c2b4a]/20 pb-3 last:border-b-0 sm:pb-4 lg:border-b-0 lg:pb-0"
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.24, delay: index * 0.04, ease: [0.2, 0.72, 0.2, 1] }}
   >
    <p className="pixel-kicker m-0">{label}</p>
    <p className="m-0 text-3xl font-extrabold tracking-tight">{children}</p>
    {note && <p className="m-0 text-xs text-slate-600">{note}</p>}
   </motion.div>
  )
}


function StatsStrip({ totals, streak  }) {
  const { fastest, medals } = totals
  
  return(
   <section className="grid grid-cols-2 gap-x-6 gap-y-4 lg:grid-cols-4 lg:gap-x-8" aria-label="Your statistics">
    <StatItem index={0} label="Fastest solve" note={fastest ? `${fastest.title} · ${fastest.language.toUpperCase()} ${fastest.difficulty}` : 'Solve a question to set a record'}>{fastest ? formatDuration(fastest.ms) : '—'}</StatItem>
    
    <StatItem index={1} label="Average time" note={totals.timedSolves ? `Across ${totals.timedSolves} timed solves` : 'No timed solves yet'}>{formatDuration(totals.averageMs)}</StatItem>
    
    <StatItem index={2} label="Best streak" note={`Current: ${streak.current} ${streak.current === 1 ? 'day' : 'days'}`}>{streak.best} {streak.best === 1 ? 'day' : 'days'}</StatItem>
    
    <StatItem index={3} label="Medals">
     <span className="flex flex-wrap gap-x-3 text-xl">
      {Object.entries(MEDALS).map(([key, medal]) => (
      <span key={key} title={`${medal.label}: ${medals[key]}`}>
        {(() => { const Icon = medal.icon; return <Icon className="inline" size={18} aria-label={`${medal.label} medal`} /> })()} {medals[key]}
        <span className="sr-only"> {medal.label}</span>
       </span>
       ))}
      </span>
    </StatItem>
   </section>
 )   
}

export default StatsStrip