import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'

function QuestionPanel({ question, position, total, solved, onToggleSolved, onSolutionOpened, onNext, onPrevious, hasNext, hasPrevious }) {
  const [showSolution, setShowSolution] = useState(false)
  const checkedByRunner = question.expected !== undefined
  const isKnowledgeQuestion = question.kind === 'knowledge'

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
    {isKnowledgeQuestion && (
     <label className="grid gap-1 text-sm font-bold" htmlFor={`answer-${question.id}`}>
      Your answer
      <textarea id={`answer-${question.id}`} className="pixel-field min-h-[100px] resize-y font-normal" placeholder="Write your answer before revealing the answer key." />
     </label>
    )}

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
       <strong>{isKnowledgeQuestion ? 'Answer' : 'Example solution'}</strong>
       {isKnowledgeQuestion
        ? <p className="m-0 whitespace-pre-wrap leading-6">{question.solution}</p>
        : <pre className="pixel-code-sample m-0 overflow-x-auto border-2 p-3 text-sm"><code>{question.solution}</code></pre>}
       {checkedByRunner && (
       <p className="m-0 whitespace-pre-wrap text-sm"><strong>Expected output:</strong>{'\n'}{question.expected || '(no output)'}</p>
       )}
      </motion.div>
     )}
    </AnimatePresence>

    <div className="flex flex-wrap items-center gap-2">
     <button className="game-button" type="button" onClick={toggleSolution}>{showSolution ? (isKnowledgeQuestion ? 'Hide answer' : 'Hide example solution') : (isKnowledgeQuestion ? 'Show answer' : 'Show example solution')}</button>
      {!checkedByRunner && (
     <button className="game-button" type="button" onClick={onToggleSolved}>{solved ? 'Mark as not done' : 'Mark as done'}</button>
     )}
     <span className="flex-1" />
     <button className="game-button" type="button" onClick={onPrevious} disabled={!hasPrevious} aria-label="Previous question"><ArrowLeft size={16} aria-hidden="true" /></button>
     <span className="text-xs font-semibold text-slate-600">{position} / {total}</span>
     <button className="game-button" type="button" onClick={onNext} disabled={!hasNext} aria-label="Next question"><ArrowRight size={16} aria-hidden="true" /></button>
    </div>
   </article>
  )
}
export default QuestionPanel