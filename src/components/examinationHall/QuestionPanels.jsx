import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'

function QuestionPanel({ question, position, total, solved, onToggleSolved, onSolutionOpened, onNext, onPrevious, hasNext, hasPrevious }) {
  const [showSolution, setShowSolution] = useState(false)
  const checkedByRunner = question.expected !== undefined

  function toggleSolution() {
    if (!showSolution) onSolutionOpened?.()
    setShowSolution((value) => !value)
  }

  return (
   <article className="pixel-quest my-0">
    <div className="flex flex-wrap items-center justify-between gap-2">
     <p className="pixel-kicker">{question.topic} / {question.difficulty}</p>
     <span className="rounded-full border border-[#1c2b4a] bg-white px-3 py-1 text-xs font-bold">{question.language.toUpperCase()} · Variation {question.variant}</span>
    </div>

    <h2 className="m-0 text-xl font-extrabold">{question.title}
    {solved && <span className="ml-2 inline-flex items-center gap-1 text-base text-green-800"><Check size={16} strokeWidth={3} aria-hidden="true" /> Solved</span>}</h2>
    <p className="m-0 whitespace-pre-line leading-6">{question.prompt}</p>

    <AnimatePresence initial={false}>
     {showSolution && (
      <motion.div
       key="example-solution"
       className="grid gap-2 overflow-hidden"
       initial={{ opacity: 0, height: 0 }}
       animate={{ opacity: 1, height: 'auto' }}
       exit={{ opacity: 0, height: 0 }}
       transition={{ duration: 0.26, ease: [0.2, 0.72, 0.2, 1] }}
      >
       <strong>Example solution</strong>
       <pre className="m-0 overflow-x-auto border-2 border-[#1c2b4a] bg-[#17243c] p-3 text-sm text-white"><code>{question.solution}</code></pre>
       {checkedByRunner && (
       <p className="m-0 whitespace-pre-wrap text-sm"><strong>Expected output:</strong>{'\n'}{question.expected || '(no output)'}</p>
       )}
      </motion.div>
     )}
    </AnimatePresence>

    <div className="flex flex-wrap items-center gap-2">
     <button className="game-button" type="button" onClick={toggleSolution}>{showSolution ? 'Hide example solution' : 'Show example solution'}</button>
      {!checkedByRunner && (
     <button className="game-button" type="button" onClick={onToggleSolved}>{solved ? 'Mark as not done' : 'Mark as done'}</button>
     )}
     <span className="flex-1" />
     <button className="game-button" type="button" onClick={onPrevious} disabled={!hasPrevious}><ArrowLeft size={16} aria-hidden="true" /> Previous</button>
     <span className="text-xs font-semibold text-slate-600">{position} / {total}</span>
     <button className="game-button" type="button" onClick={onNext} disabled={!hasNext}>Next <ArrowRight size={16} aria-hidden="true" /></button>
    </div>
   </article>
  )
}
export default QuestionPanel