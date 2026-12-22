import { useEffect } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { X } from 'lucide-react'

function AchievementToast({ award, onDismiss }) {
  const awardId = award?.id

  useEffect(() => {
    if (!awardId) return undefined
    const timer = window.setTimeout(onDismiss, 6000)
    return () => window.clearTimeout(timer)
  }, [awardId, onDismiss])

  return (
   <AnimatePresence>
    {award ? (
     <motion.div
      key={award.id}
      className="fixed bottom-4 right-4 left-4 sm:left-auto z-50 flex sm:max-w-sm items-center gap-3 border-2 border-[#1c2b4a] bg-[#fff3c4] p-3 shadow-[4px_4px_0_#1c2b4a]"
      role="status"
      data-motion="managed"
      aria-live="polite"
      initial={{ opacity: 0, y: 20, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 14, scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 380, damping: 28 }}
     >
      {(() => { const Icon = award.icon; return <span className="flex shrink-0 text-4xl" aria-hidden="true"><Icon size={40} strokeWidth={2} /></span> })()}
      <div className="min-w-0 flex-1 grid gap-0.5">
       <p className="pixel-kicker m-0">{award.kind ? 'Trophy unlocked!' : 'Achievement unlocked!'}</p>
       <p className="m-0 font-extrabold">{award.title}</p>
       <p className="m-0 text-xs">{award.description ?? award.detail}</p>
      </div>
      <button className="game-button game-button-icon shrink-0" type="button" onClick={onDismiss} aria-label="Dismiss notification"><X size={16} aria-hidden="true" /></button>
     </motion.div>
    ) : null}
   </AnimatePresence>
  )
}

export default AchievementToast