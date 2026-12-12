import { motion } from 'motion/react'

function ProgressBar({ value, max, label }) {
 const percent = max > 0 ? Math.min(100, Math.round((value /max) * 100)) : 0

 return(
  <div className="h-3 w-full overflow-hidden border-2 border-[#1c2b4a] bg-white" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={value}>
    <motion.div
     className="h-full bg-[#ffd23f]"
     initial={false}
     animate={{ width: `${percent}%` }}
     transition={{ duration: 0.45, ease: [0.2, 0.72, 0.2, 1] }}
    />
   </div>
 )
    
}

export default ProgressBar