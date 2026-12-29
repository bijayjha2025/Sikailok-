import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, BarChart3, Bug, CheckCircle2, Circle, ClipboardCheck, FolderKanban, Lightbulb, RotateCcw, Search, Shuffle, Terminal } from 'lucide-react'
import CampusPageHeader from '../components/CampusPageHeader.jsx'
import { CampusEmblem } from '../components/CampusScenes.jsx'
import { dryRunExercises, findFixExercises } from '../content/computerLabExercises'
import { dataLabExercises, projectExercises } from '../content/computerLabPracticalExercises'
import { examExercises } from '../content/computerLabExamExercises'
import { outputsMatch, runWorker, workerFor } from '../utils/codeRunner'
import { selectRandomExercise } from '../utils/computerLabProgress'
import { useDocumentMeta } from '../hooks/useDocumentMeta.js'

const PROGRESS_KEY = 'computer-lab.progress.v1'
const exerciseBanks = {
  fix: findFixExercises,
  'dry-run': dryRunExercises,
  project: projectExercises,
  'data-lab': dataLabExercises,
  exam: examExercises,
}
const allExercises = Object.values(exerciseBanks).flat()
const exerciseIds = new Set(allExercises.map((exercise) => exercise.id))
const benchInfo = {
  fix: { title: 'Find & Fix', description: 'Repair a broken line of code.', icon: Bug },
  'dry-run': { title: 'Dry Run', description: 'Predict what a program will print.', icon: Terminal },
  project: { title: 'Project Workshop', description: 'Build a program and test it.', icon: FolderKanban },
  'data-lab': { title: 'Data Lab', description: 'Read a table and answer questions.', icon: BarChart3 },
  exam: { title: 'Exam Practice', description: 'Solve programming questions.', icon: ClipboardCheck },
}

function readProgress() {
  try {
    const raw = window.localStorage.getItem(PROGRESS_KEY)
    if (!raw) return { completedIds: [], error: '' }

    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed) || !parsed.every((id) => typeof id === 'string')) {
      throw new Error('Invalid saved exercise progress')
    }

    return {
      completedIds: parsed.filter((id) => exerciseIds.has(id)),
      error: '',
    }
  } catch {
    return {
      completedIds: [],
      error: 'Saved progress could not be read. You can continue, but progress may not be retained.',
    }
  }
}

function ComputerLab({ onBack }) {
  useDocumentMeta({
    title: 'Computer Laboratory — Coding Practice | Sikailok Academy',
    description: 'Practice debugging, dry runs, Python mini-projects, data analysis, and exam-style programming tasks in the interactive Computer Laboratory.',
  })

  const [bench, setBench] = useState(null)
  const [initialState] = useState(() => {
    const progress = readProgress()
    return { progress }
  })
  const [questionId, setQuestionId] = useState(null)
  const [questionSearch, setQuestionSearch] = useState('')
  const [selectedLine, setSelectedLine] = useState(null)
  const [correction, setCorrection] = useState('')
  const [prediction, setPrediction] = useState('')
  const [projectCode, setProjectCode] = useState('')
  const [projectRunning, setProjectRunning] = useState(false)
  const [feedback, setFeedback] = useState(null)
  const [hintShown, setHintShown] = useState(false)
  const [solutionShown, setSolutionShown] = useState(false)
  const [progress, setProgress] = useState(initialState.progress)
  const bankDisclosureRef = useRef(null)

  const allQuestions = bench ? exerciseBanks[bench] : []
  const question = allQuestions.find((item) => item.id === questionId) || allQuestions[0]
  const completedInBench = allQuestions.filter((item) => progress.completedIds.includes(item.id)).length
  const isCompleted = question ? progress.completedIds.includes(question.id) : false
  const matchingQuestions = allQuestions.filter((item) => (
    `${item.id} ${item.topic} ${item.title}`.toLowerCase().includes(questionSearch.trim().toLowerCase())
  ))
  const solvedCode = bench === 'fix' && question
    ? question.code.map((line, index) => (
      index === question.faultyLine ? question.correction : line
    ))
    : []

  function resetAnswer() {
    setSelectedLine(null)
    setCorrection('')
    setPrediction('')
    setProjectCode('')
    setFeedback(null)
    setHintShown(false)
    setSolutionShown(false)
  }

  function changeBench(nextBench) {
    setBench(nextBench)
    const nextQuestions = exerciseBanks[nextBench]
    const nextQuestion = selectRandomExercise(nextQuestions, progress.completedIds)
    chooseQuestion(nextQuestion)
    setQuestionSearch('')
  }

  function chooseQuestion(nextQuestion) {
    setQuestionId(nextQuestion.id)
    resetAnswer()
    setProjectCode(nextQuestion.starter || '')
    if (bankDisclosureRef.current) bankDisclosureRef.current.open = false
  }

  function chooseRandomQuestion() {
    const nextQuestion = selectRandomExercise(allQuestions, progress.completedIds, question.id)
    if (nextQuestion) chooseQuestion(nextQuestion)
  }

  function markCompleted(questionId) {
    if (progress.completedIds.includes(questionId)) return

    const completedIds = [...progress.completedIds, questionId]
    let error = progress.error

    if (!error) {
      try {
        window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(completedIds))
      } catch {
        error = 'Progress could not be saved. You can continue this session.'
      }
    }

    setProgress({ completedIds, error })
  }

  function checkFix() {
   if (selectedLine === null) {
     setFeedback({ kind: 'error', text: 'Select the line you think is faulty.' })
     return
   }
  
   if (!correction.trim()) {
     setFeedback({ kind: 'error', text: 'Enter the corrected line before checking.' })
     return
  }

   if (selectedLine === question.faultyLine && correction.trim() === question.correction.trim()) {
     markCompleted(question.id)
     setFeedback({ kind: 'success', text: 'Correct. You found and repaired the bug.' })
     setSolutionShown(true)
     return
    }

    setFeedback({ kind: 'error', text: 'Not quite. Check the line and try another correction.' })
  }

  function checkPrediction() {
    if (!prediction.trim()) {
      setFeedback({ kind: 'error', text: 'Enter the output before checking.' })
      return
    }

    if (outputsMatch(prediction, question.expected)) {
      markCompleted(question.id)
      setFeedback({ kind: 'success', text: 'Correct. Your dry run matches the program output.' })
      return
    }

    setFeedback({ kind: 'error', text: 'That output does not match yet. Trace the values one line at a time.' })
  }

  async function checkProgram() {
    if (!projectCode.trim()) {
      setFeedback({ kind: 'error', text: bench === 'exam' ? 'Write your program before running the exam tests.' : 'Write your program before running the project checks.' })
      return
    }

    const cases = JSON.stringify(question.tests)
    const source = [
      'import contextlib', 'import io', `student_source = ${JSON.stringify(projectCode)}`, `test_cases = ${cases}`, 'for test_number, test in enumerate(test_cases, start=1):', '    input_lines = iter(test.get("stdin", "").splitlines())', '    namespace = {"input": lambda prompt="": next(input_lines)}', '    exec(test["setup"], namespace)', '    captured = io.StringIO()', '    with contextlib.redirect_stdout(captured):', '        exec(student_source, namespace)', '    actual = captured.getvalue().rstrip()',
      '    expected = test["expected"].rstrip()', '    if actual != expected:', '        raise AssertionError(f"Check {test_number}: expected {expected!r}, got {actual!r}")', '    print(f"Check {test_number} passed")', ].join('\n')

    setProjectRunning(true)
    setFeedback(null)
    try {
      const result = await runWorker(workerFor('python'), { code: source, stdin: '' })
      if (result.error) {
        setFeedback({ kind: 'error', text: result.error })
        return
      }

      markCompleted(question.id)
      setFeedback({
        kind: 'success',
        text: bench === 'exam' ? 'Correct. Your program passed every exam test case.' : 'Project complete. All checks passed.',
      })
    } catch (error) {
      setFeedback({ kind: 'error', text: error.message || 'The project runner could not start.' })
    } finally {
      setProjectRunning(false)
    }
  }

  function checkDataAnswer() {
    if (!prediction.trim()) {
      setFeedback({ kind: 'error', text: 'Enter your answer before checking.' })
      return
    }

    if (question.answers.some((answer) => outputsMatch(prediction, answer))) {
      markCompleted(question.id)
      setFeedback({ kind: 'success', text: 'Correct. You read the data accurately.' })
      return
    }

    setFeedback({ kind: 'error', text: 'Not quite. Review the table and try again.' })
  }

  const completedOverall = progress.completedIds.length

  return (
   <main className="pixel-page">
    <CampusPageHeader onBack={onBack} />

    <section className="pixel-page-content max-w-[1000px]">
     <div className="pixel-panel pixel-location-panel grid gap-4 p-3.5 sm:gap-5 sm:p-6">
     <AnimatePresence mode="wait" initial={false}>
     {!bench ? (
      <motion.div
       key="lab-landing"
       className="grid gap-4"
       initial={{ opacity: 0, y: 10 }}
       animate={{ opacity: 1, y: 0 }}
       exit={{ opacity: 0, y: -8 }}
       transition={{ duration: 0.24, ease: [0.2, 0.72, 0.2, 1] }}
      >
       <div className="flex items-center gap-4">
        <CampusEmblem variant="computer-lab" />
        <div className="min-w-0">
         <p className="pixel-kicker">Practice</p>
         <h1 className="pixel-title m-0">Computer Laboratory</h1>
        </div>
       </div>
       <section className="grid gap-3" aria-labelledby="lab-activity-heading">
        <h2 id="lab-activity-heading" className="m-0 text-lg font-extrabold">Choose an activity</h2>
        <div className="pixel-activity-choices" role="group" aria-label="Lab activities">
         {Object.entries(benchInfo).map(([id, info]) => {
          const Icon = info.icon

          return (
           <motion.button key={id} className="pixel-activity-choice" type="button" whileTap={{ scale: 0.985 }} onClick={() => changeBench(id)}>
            <span className="pixel-activity-icon"><Icon aria-hidden="true" size={19} /></span>
            <span className="grid gap-1">
             <strong>{info.title}</strong>
             <span className="text-sm font-normal text-[#52627d]">{info.description}</span>
            </span>
           </motion.button>
          )
         })}
        </div>
       </section>

       <details className="pixel-disclosure">
        <summary>View lab progress · {completedOverall} / {allExercises.length} completed</summary>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3" aria-label="Laboratory progress">
         <div className="pixel-info"><strong>Find &amp; Fix</strong><br />{findFixExercises.filter((item) => progress.completedIds.includes(item.id)).length} / {findFixExercises.length} solved</div>
         <div className="pixel-info"><strong>Dry Run</strong><br />{dryRunExercises.filter((item) => progress.completedIds.includes(item.id)).length} / {dryRunExercises.length} solved</div>
         <div className="pixel-info"><strong>Project Workshop</strong><br />{projectExercises.filter((item) => progress.completedIds.includes(item.id)).length} / {projectExercises.length} built</div>
         <div className="pixel-info"><strong>Data Lab</strong><br />{dataLabExercises.filter((item) => progress.completedIds.includes(item.id)).length} / {dataLabExercises.length} explored</div>
         <div className="pixel-info"><strong>Exam Practice</strong><br />{examExercises.filter((item) => progress.completedIds.includes(item.id)).length} / {examExercises.length} solved</div>
         <div className="pixel-info"><strong>Total experiments</strong><br />{completedOverall} / {allExercises.length} completed</div>
        </div>
       </details>
      </motion.div>
     ) : (
      <motion.section
       key={bench}
       className="grid min-w-0 gap-4"
       role="tabpanel"
       aria-label={benchInfo[bench].title}
       initial={{ opacity: 0, y: 10 }}
       animate={{ opacity: 1, y: 0 }}
       exit={{ opacity: 0, y: -8 }}
       transition={{ duration: 0.24, ease: [0.2, 0.72, 0.2, 1] }}
      >
      <div className="flex flex-wrap items-center justify-between gap-3">
       <div className="flex min-w-0 items-center gap-3">
        <button className="game-button game-button-icon shrink-0" type="button" aria-label="Back to lab activities" onClick={() => setBench(null)}>
         <ArrowLeft size={16} aria-hidden="true" />
        </button>
        <div className="min-w-0">
         <p className="pixel-kicker">Computer Laboratory</p>
         <h1 className="m-0 truncate text-xl font-extrabold sm:text-2xl">{benchInfo[bench].title}</h1>
        </div>
       </div>
       <span className="rounded-full border border-[#1c2b4a] bg-white px-3 py-1 text-xs font-bold">
        {completedInBench} / {allQuestions.length} done
       </span>
      </div>

      {progress.error ? <p className="m-0 rounded border border-amber-700 bg-amber-50 p-3 text-amber-950" role="status">{progress.error}</p> : null}

       <div className="h-3 overflow-hidden border-2 border-[#1c2b4a] bg-[#fbf7e7]" role="progressbar" aria-label={`${benchInfo[bench].title} progress`} aria-valuemin={0} aria-valuemax={allQuestions.length} aria-valuenow={completedInBench}>
        <motion.div
         className="h-full bg-[#ffd23f]"
         initial={false}
         animate={{ width: `${(completedInBench / allQuestions.length) * 100}%` }}
         transition={{ duration: 0.35, ease: [0.2, 0.72, 0.2, 1] }}
        />
       </div>

       <AnimatePresence mode="wait" initial={false}>
       <motion.div
        key={question.id}
        className="grid min-w-0 gap-3 border-y-2 border-[#1c2b4a]/20 py-4 sm:py-5"
        initial={{ opacity: 0, x: 14 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -10 }}
        transition={{ duration: 0.22, ease: [0.2, 0.72, 0.2, 1] }}
       >
       <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="grid gap-0.5">
         <span className="pixel-kicker">{question.topic} · {question.id}</span>
         <h2 className="m-0 text-lg font-extrabold">{question.title}</h2>
        </div>
        {isCompleted ? <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-800"><CheckCircle2 aria-hidden="true" size={15} /> Completed</span> : null}
       </div>
       <p className="m-0 leading-6">{question.prompt}</p>

       {bench === 'fix' ? (

        <>
        <div className="grid min-w-0 gap-1 rounded bg-[#1c2b4a] p-2.5 sm:p-3" role="group" aria-label="Select the faulty code line">
         {question.code.map((line, index) => (
         <button key={`${question.id}-line-${index}`} className={`grid grid-cols-[1.75rem_1fr] gap-2.5 rounded px-2 py-1 text-left font-mono text-sm text-white transition-colors ${selectedLine === index ? 'bg-[#52627d] ring-1 ring-[#ffd23f]' : 'hover:bg-[#344563]'}`} type="button" aria-pressed={selectedLine === index}
         
          onClick={() => {
                 setSelectedLine(index)
                 setFeedback(null)
                 setSolutionShown(false)
          }}>
          <span className="text-right text-slate-300">{index + 1}</span>
          <code className="whitespace-pre-wrap [overflow-wrap:anywhere]">{line}</code>
        </button>
        ))}
       </div>
       
       <label className="grid gap-2 text-sm font-bold">Corrected line
        <input className="pixel-field font-mono font-normal" type="text" maxLength={180} value={correction}
         onChange={(event) => {
                setCorrection(event.target.value)
                setFeedback(null)
                setSolutionShown(false)
         }} autoComplete="off" />
       </label>
       
       <div className="flex flex-wrap gap-2">
        <button className="game-button-primary" type="button" onClick={checkFix}>Check correction</button>
        <button className="game-button inline-flex items-center gap-1.5" type="button" onClick={() => setHintShown((shown) => !shown)}>
         <Lightbulb aria-hidden="true" size={16} /> {hintShown ? 'Hide hint' : 'Hint'}
        </button>
        
        <button className="game-button" type="button" onClick={() => setSolutionShown((shown) => !shown)}>{solutionShown ? 'Hide solution' : 'Solution'}</button>
       </div>
       
       <AnimatePresence initial={false}>
        {hintShown ? (
         <motion.p key="fix-hint" className="pixel-quest my-0" role="note" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.2 }}>
          <strong>Hint</strong><span>{question.hint}</span>
         </motion.p>
        ) : null}
        {solutionShown || isCompleted ? (
         <motion.div key="fix-sol" className="grid min-w-0 gap-2 overflow-hidden rounded border border-emerald-700 bg-emerald-50 p-3" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.22 }}>
          <strong>Corrected program</strong>
          <pre className="m-0 overflow-x-auto font-mono text-sm">{solvedCode.join('\n')}</pre>
          <p className="m-0 text-sm">{question.explanation}</p>
         </motion.div>
        ) : null}
       </AnimatePresence>
       </>
       ) : bench === 'dry-run' ? (
       
       <>
       <pre className="pixel-code-sample m-0 overflow-x-auto rounded border p-3 font-mono text-sm sm:p-4"><code>{question.code.join('\n')}</code></pre>
        <label className="grid gap-2 text-sm font-bold">Your predicted output
         <textarea className="pixel-field min-h-24 font-mono font-normal" value={prediction}
              onChange={(event) => {
                setPrediction(event.target.value)
                setFeedback(null)
              }} autoComplete="off" spellCheck="false" />
        </label>
        <div className="flex flex-wrap gap-2">
         <button className="game-button-primary" type="button" onClick={checkPrediction}>Check output</button>
         <button className="game-button inline-flex items-center gap-1.5" type="button" onClick={() => setHintShown((shown) => !shown)}>
          <Lightbulb aria-hidden="true" size={16} /> {hintShown ? 'Hide trace' : 'Trace'}
         </button>
         <button className="game-button" type="button" onClick={() => setSolutionShown((shown) => !shown)}>
          {solutionShown ? 'Hide output' : 'Reveal output'}
         </button>
        </div>
        
        <AnimatePresence initial={false}>
         {hintShown ? (
          <motion.p key="dry-hint" className="pixel-quest my-0" role="note" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.2 }}>
           <strong>How to trace it</strong><span>{question.explanation}</span>
          </motion.p>
         ) : null}
         {solutionShown ? (
          <motion.div key="dry-sol" className="grid min-w-0 gap-2 overflow-hidden rounded border border-emerald-700 bg-emerald-50 p-3" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.22 }}>
           <strong>Expected output</strong>
           <pre className="m-0 overflow-x-auto font-mono text-sm">{question.expected}</pre>
           <p className="m-0 text-sm">{question.explanation}</p>
          </motion.div>
         ) : null}
        </AnimatePresence>
         </>
         ) : bench === 'project' || bench === 'exam' ? (

        <>
         {bench === 'project' ? (
         <div className="grid gap-2 rounded border border-[#1c2b4a] bg-[#fff8df] p-3 text-sm">
          <strong>Project brief</strong>
          <p className="m-0">{question.brief}</p>
          <ul className="m-0 grid gap-1 pl-5">
           {question.requirements.map((requirement) => <li key={requirement}>{requirement}</li>)}
          </ul>
         </div>
         ) : (
          <p className="m-0 rounded border border-[#1c2b4a] bg-[#f4f8ff] p-3 text-sm">
           Write a complete Python program. Your solution is checked against multiple test cases.
          </p>
         )}
        {bench === 'project' && <p className="m-0 text-xs text-slate-600">Available data: <code>{question.tests[0].setup.split('\n').map((line) => line.split(' = ')[0]).join(', ')}</code></p>}
        <label className="grid gap-2 text-sm font-bold">Your Python program
         <textarea className="pixel-field min-h-44 sm:min-h-52 font-mono text-sm font-normal" value={projectCode}
              onChange={(event) => {
                setProjectCode(event.target.value)
                setFeedback(null)
              }} autoComplete="off" spellCheck="false" />
        </label>
        
        <div className="flex flex-wrap gap-2">
         <button className="game-button-primary" type="button" disabled={projectRunning} onClick={checkProgram}>
          {projectRunning ? <><span className="loading-spinner" aria-hidden="true" /> Running checks…</> : bench === 'exam' ? 'Run exam tests' : 'Run project checks'}
         </button>
         
         <button className="game-button inline-flex items-center gap-1.5" type="button" onClick={() => setHintShown((shown) => !shown)}>
          <Lightbulb aria-hidden="true" size={16} /> {hintShown ? 'Hide hint' : 'Hint'}
         </button>
         
         <button className="game-button" type="button" onClick={() => setSolutionShown((shown) => !shown)}>
          {solutionShown ? 'Hide solution' : 'Solution'}
         </button>
         </div>
         
         <AnimatePresence initial={false}>
          {hintShown ? (
           <motion.p key="proj-hint" className="pixel-quest my-0" role="note" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.2 }}>
            <strong>Hint</strong><span>{question.hint}</span>
           </motion.p>
          ) : null}
          {solutionShown ? (
           <motion.div key="proj-sol" className="grid min-w-0 gap-2 overflow-hidden rounded border border-emerald-700 bg-emerald-50 p-3" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.22 }}>
             <strong>{bench === 'exam' ? 'Example answer' : 'One possible solution'}</strong>
            <pre className="m-0 overflow-x-auto font-mono text-sm">{question.solution}</pre>
           </motion.div>
          ) : null}
         </AnimatePresence>
         </>
         ) : (
         
         <>
          <div className="pixel-table-scroll overflow-x-auto rounded border border-slate-300">
           <table className="w-full min-w-max border-collapse text-left text-sm">
            <thead className="bg-[#e8f1fb]">
             <tr>{question.headers.map((header) => <th key={header} className="border-b border-slate-300 px-3 py-2">{header}</th>)}</tr>
            </thead>
            
            <tbody>
             {question.rows.map((row, rowIndex) => (
              <tr key={`${question.id}-row-${rowIndex}`} className="odd:bg-white even:bg-slate-50">
               {row.map((cell, cellIndex) => <td key={`${question.id}-${rowIndex}-${cellIndex}`} className="border-b border-slate-200 px-3 py-2">{cell}</td>)}
              </tr>
              ))}
            </tbody>
           </table>
          </div>
          
          <label className="grid gap-2 text-sm font-bold">Your answer
           <input className="pixel-field font-normal" type="text" value={prediction}
              onChange={(event) => {
                setPrediction(event.target.value)
                setFeedback(null)
              }} autoComplete="off" />
          </label>
          <div className="flex flex-wrap gap-2">
           <button className="game-button-primary" type="button" onClick={checkDataAnswer}>Check answer</button>
           <button className="game-button inline-flex items-center gap-1.5" type="button" onClick={() => setHintShown((shown) => !shown)}>
            <Lightbulb aria-hidden="true" size={16} /> {hintShown ? 'Hide explanation' : 'Explanation'}
           </button>
          </div>
          <AnimatePresence initial={false}>
           {hintShown ? (
            <motion.p key="data-hint" className="pixel-quest my-0" role="note" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.2 }}>
             <strong>Think it through</strong><span>{question.explanation}</span>
            </motion.p>
           ) : null}
          </AnimatePresence>
         </>
         )}

         <AnimatePresence>
          {feedback ? (
           <motion.p
            key={`${feedback.kind}-${feedback.text}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className={`m-0 rounded border p-3 text-sm font-medium ${feedback.kind === 'success' ? 'border-emerald-700 bg-emerald-50 text-emerald-950' : 'border-amber-700 bg-amber-50 text-amber-950'}`}
            role="status"
            data-motion="managed"
           >
            {feedback.text}
           </motion.p>
          ) : null}
          {projectRunning ? (
           <p className="m-0 flex items-center gap-2 rounded border border-[#1c2b4a]/25 bg-white/70 p-3 text-sm" role="status" aria-live="polite">
            <span className="loading-spinner" aria-hidden="true" /> Running your program against the test cases…
           </p>
          ) : null}
         </AnimatePresence>
        </motion.div>
        </AnimatePresence>

        <div className="flex flex-wrap justify-between gap-2">
         <button className="game-button inline-flex items-center gap-1" type="button" onClick={resetAnswer}>
          <RotateCcw aria-hidden="true" size={15} /> Reset
         </button>
         <button className="game-button-primary inline-flex items-center gap-2" type="button" onClick={chooseRandomQuestion}>
          <Shuffle aria-hidden="true" size={16} /> Next random
         </button>
        </div>

        <details ref={bankDisclosureRef} className="pixel-disclosure">
         <summary>Browse question bank · {completedInBench} / {allQuestions.length} done</summary>
         <label className="mt-3 flex items-center gap-2">
          <Search aria-hidden="true" className="shrink-0" size={17} />
          <span className="sr-only">Search questions</span>
          <input className="pixel-field" type="search" value={questionSearch} onChange={(event) => setQuestionSearch(event.target.value)} placeholder="Search title or topic" />
         </label>
         <ul className="scroll-fade-list mt-3 grid max-h-72 gap-1 overflow-y-auto p-0 pb-4" aria-label="Question bank">
          {matchingQuestions.map((item) => {
          const completed = progress.completedIds.includes(item.id)
           
          return (
           <li key={item.id} className="list-none">
            <button className={`flex w-full items-center gap-2 rounded px-2 py-2 text-left text-sm hover:bg-[#e8f1fb] ${item.id === question.id ? 'bg-[#fff3c4]' : ''}`} type="button" aria-current={item.id === question.id ? 'true' : undefined} onClick={() => chooseQuestion(item)}>
             {completed ? <CheckCircle2 className="shrink-0 text-emerald-700" aria-hidden="true" size={17} /> : <Circle className="shrink-0 text-slate-400" aria-hidden="true" size={17} />}
              <span className="min-w-0 flex-1"><strong>{item.topic}</strong> · {item.title}</span>
              <span className={completed ? 'text-xs font-semibold text-emerald-800' : 'text-xs text-slate-500'}>{completed ? 'Done' : 'New'}</span>
            </button>
           </li>
            )
          })}
          {matchingQuestions.length === 0 ? <li className="list-none p-2 text-sm text-slate-600">No matching questions.</li> : null}
         </ul>
        </details>
       </motion.section>
     )}
     </AnimatePresence>

     </div>
    </section>
   </main>
  )
}

export default ComputerLab