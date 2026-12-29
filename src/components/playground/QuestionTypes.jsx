import { AnimatePresence, motion } from 'motion/react'
import { Trash2 } from 'lucide-react'
import PixelSelect from '../PixelSelect.jsx'

function ChoiceButton({ children, selected, disabled, onClick }) {
  return (
    <motion.button
     className={`w-full border-b border-[#1c2b4a]/20 px-3 py-3 text-left font-semibold transition-colors ${selected ? 'bg-[#fff3c4]' : 'bg-transparent hover:bg-[#fff8df]'}`}
     type="button"
     aria-pressed={selected}
     disabled={disabled}
     whileTap={disabled ? undefined : { scale: 0.985 }}
     onClick={onClick}
    >
     {children}
    </motion.button>
  )
}

function McqQuestion({ question, answer, onChange, disabled }) {
  return (
   <div className="grid gap-2" role="group" aria-label="Answer choices">
    {question.options.map((option) => (
    <ChoiceButton key={option.id} selected={answer === option.id} disabled={disabled} onClick={() => onChange(option.id)}>
     {option.label}
    </ChoiceButton>
    ))}
   </div>
  )
}

function TrueFalseQuestion({ answer, onChange, disabled }) {
 return (
  <div className="grid grid-cols-2 gap-3">
   {[true, false].map((value) => (
   <ChoiceButton key={String(value)} selected={answer === value} disabled={disabled} onClick={() => onChange(value)}>
    {value ? 'True' : 'False'}
   </ChoiceButton>
   ))}
  </div>
  )
}

function SpotbugQuestion({ question, answer, onChange, disabled }) {
 return (
 <div className="grid gap-2" role="group" aria-label="Tap the buggy line">
  {question.codeLines.map((line, index) => (
  <motion.button
   key={line.id}
   className={`grid grid-cols-[2rem_1fr] gap-3 border-b border-[#1c2b4a]/20 px-3 py-2 text-left font-mono text-sm ${answer === line.id ? 'bg-[#fff3c4]' : 'bg-transparent hover:bg-[#fff8df]'}`}
   type="button"
   aria-pressed={answer === line.id}
   disabled={disabled}
   whileTap={disabled ? undefined : { scale: 0.985 }}
   onClick={() => onChange(line.id)}
  >
   <span className="text-right text-slate-500">{index + 1}</span>
   <span className="min-w-0 whitespace-pre-wrap [overflow-wrap:anywhere]">{line.text}</span>
  </motion.button>
  ))}
 </div>
 )
}

function PredictQuestion({ answer, onChange, disabled }) {
 return (
  <label className="grid gap-2 font-semibold">What is printed or displayed?
   <input className="pixel-field font-mono" type="text" value={typeof answer === 'string' ? answer : ''} disabled={disabled} onChange={(event) => onChange(event.target.value)} autoComplete="off" />
  </label>
  )
}

function SequenceQuestion({ question, answer = [], onChange, disabled }) {
  const selectedIds = Array.isArray(answer) ? answer : []
  const remaining = question.steps.filter((step) => !selectedIds.includes(step.id))

  return (
   <div className="grid gap-4">
    <div className="grid gap-2">
     <h3 className="m-0 text-sm font-bold">Tap steps in the order you would do them</h3>
     <div className="grid gap-2" role="group" aria-label="Available steps">
      <AnimatePresence initial={false}>
      {remaining.map((step) => (
       <motion.div
        key={step.id}
        layout
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.18 }}
       >
        <ChoiceButton disabled={disabled} onClick={() => onChange([...selectedIds, step.id])}>
         {step.label}
        </ChoiceButton>
       </motion.div>
      ))}
      </AnimatePresence>
     </div>
    </div>
    
    <div className="grid gap-2 border-y-2 border-[#1c2b4a]/20 py-3">
     <h3 className="m-0 text-sm font-bold">Your order</h3>
     {selectedIds.length === 0 ? <p className="m-0 text-sm text-slate-500">No steps selected yet.</p> : null}
     <AnimatePresence initial={false}>
     {selectedIds.map((id, index) => {
      const step = question.steps.find((item) => item.id === id)
      
      if (!step) return null
       return (
        <motion.button
         key={id}
         layout
         initial={{ opacity: 0, y: -6 }}
         animate={{ opacity: 1, y: 0 }}
         exit={{ opacity: 0, scale: 0.96 }}
         transition={{ duration: 0.18 }}
         whileTap={disabled ? undefined : { scale: 0.985 }}
         className="flex items-center justify-between gap-3 border-b border-[#1c2b4a]/20 px-3 py-2 text-left transition-colors hover:bg-[#fff8df]"
         type="button"
         disabled={disabled}
         aria-label={`Remove step ${index + 1}: ${step.label}`}
         onClick={() => onChange(selectedIds.filter((item) => item !== id))}
        >
         <span>{index + 1}. {step.label}</span>
         <Trash2 size={16} aria-hidden="true" className="shrink-0 text-[#52627d]" />
        </motion.button>
        )
       })}
     </AnimatePresence>
     </div>
    </div>
  )
}

function MatchQuestion({ question, answer = {}, onChange, disabled }) {
  const selectedPairs = answer && typeof answer === 'object' && !Array.isArray(answer) ? answer : {}

  return (
   <div className="grid gap-3">
    {question.leftItems.map((item) => (
    
    <div key={item.id} className="grid gap-2 border-b border-[#1c2b4a]/20 py-3 sm:grid-cols-[minmax(8rem,0.7fr)_1.3fr] sm:items-center">
     <span className="font-bold">{item.label}</span>
     <PixelSelect
      label={`Choose a definition for ${item.label}`}
      value={selectedPairs[item.id] || ''}
      disabled={disabled}
      onChange={(value) => onChange({ ...selectedPairs, [item.id]: value })}
      options={[
       { value: '', label: 'Choose a definition' },
       ...question.rightItems.map((definition) => ({ value: definition.id, label: definition.label })),
      ]}
     />
    </div>
    ))}
   </div>
  )
}

function FlowchartQuestion({ question, answer = {}, onChange, disabled }) {
  const selectedOptions = answer && typeof answer === 'object' && !Array.isArray(answer) ? answer : {}

  return (
   <ol className="grid gap-2 pl-6">
    {question.flowSteps.map((step) => (
    <li key={step.id} className="border-b border-[#1c2b4a]/20 py-3 last:border-b-0">
    {step.blank ? (
     <PixelSelect
      label="Choose the missing flowchart step"
      value={selectedOptions[step.id] || ''}
      disabled={disabled}
      onChange={(value) => onChange({ ...selectedOptions, [step.id]: value })}
      options={[
       { value: '', label: 'Choose a step' },
       ...question.options.map((option) => ({ value: option.id, label: option.label })),
      ]}
     />
     ) : step.label}
    </li>
    ))}
   </ol>
  )
}

const questionTypes = { mcq: McqQuestion, truefalse: TrueFalseQuestion, spotbug: SpotbugQuestion , predict: PredictQuestion, sequence: SequenceQuestion, match: MatchQuestion, flowchart: FlowchartQuestion }

export function QuestionInteraction({ question, answer, onChange, disabled }) {
  const Component = questionTypes[question.type]
  if (!Component) return <p role="alert">This question type is not available.</p>

  return (
   <Component question={question} answer={answer} onChange={onChange} disabled={disabled} />
  )
}

