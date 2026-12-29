import { Check } from 'lucide-react'

function QuestionList({ questions, activeId, solvedIds, onSelect }) {
  if (!questions.length) {
    return <p className="m-2 text-sm">No questions match those filters. Clear a filter to see more.</p>
  }

  return (
   <ul className="scroll-fade-list m-0 max-h-[520px] list-none overflow-y-auto border-y-2 border-[#1c2b4a]/20 p-0" aria-label="Filtered practice questions">
    {questions.map((question) => {
    const isActive = activeId === question.id
    const isSolved = solvedIds.has(question.id)
    
    return (
     <li key={question.id} className="border-b border-[#1c2b4a]/15 last:border-b-0">
      <button className={`grid w-full cursor-pointer gap-1 border-0 px-3 py-3 text-left transition-colors ${isActive ? 'bg-[#fff3c4]' : 'bg-transparent hover:bg-[#fff8df]'}`} type="button" onClick={() => onSelect(question)} aria-current={isActive ? 'true' : undefined}>
      <span className="flex items-start justify-between gap-2 font-bold">
       <span>{question.title}</span>
       {isSolved && <Check className="text-green-800" size={18} strokeWidth={3} aria-label="Solved" />}
      </span>
      <span className="text-xs text-slate-600">{question.topic} · {question.difficulty} · {question.language.toUpperCase()}</span>
      </button>
     </li>
     )
    })}
   </ul>
  )
}
export default QuestionList