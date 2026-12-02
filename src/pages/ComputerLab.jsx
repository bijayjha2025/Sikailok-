import { useState } from 'react'
import { motion } from 'motion/react'
import { BarChart3, BookOpen, Bug, CheckCircle2, ChevronLeft, Circle, ClipboardCheck, FolderKanban, Lightbulb, RotateCcw, Search, Shuffle, Terminal } from 'lucide-react'
import PixelScene from './PixelScene'
import { dryRunExercises, findFixExercises } from '../content/computerLabExercises'
import { dataLabExercises, projectExercises } from '../content/computerLabPracticalExercises'
import { examExercises } from '../content/computerLabExamExercises'
import { outputsMatch, runWorker, workerFor } from '../utils/codeRunner'
import { selectRandomExercise } from '../utils/computerLabProgress'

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
  fix: { title: 'Find & Fix', icon: Bug, shortTitle: 'Find & Fix' },
  'dry-run': { title: 'Dry Run', icon: Terminal, shortTitle: 'Dry Run' },
  project: { title: 'Project Workshop', icon: FolderKanban, shortTitle: 'Projects' },
  'data-lab': { title: 'Data Lab', icon: BarChart3, shortTitle: 'Data Lab' },
  exam: { title: 'Exam Practice', icon: ClipboardCheck, shortTitle: 'Exam Practice' },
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
  const [bench, setBench] = useState('fix')
  const [initialState] = useState(() => {
    const progress = readProgress()
    return {
      progress,
      questionId: selectRandomExercise(findFixExercises, progress.completedIds)?.id,
    }
  })
  const [questionId, setQuestionId] = useState(initialState.questionId)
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

  const allQuestions = exerciseBanks[bench]
  const question = allQuestions.find((item) => item.id === questionId) || allQuestions[0]
  const completedInBench = allQuestions.filter((item) => progress.completedIds.includes(item.id)).length
  const isCompleted = progress.completedIds.includes(question.id)
  const matchingQuestions = allQuestions.filter((item) => (
    `${item.id} ${item.topic} ${item.title}`.toLowerCase().includes(questionSearch.trim().toLowerCase())
  ))
  const solvedCode = bench === 'fix'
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
        error = 'Progress could not be saved in this browser. You can continue this session.'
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
    <header className="pixel-page-header">
     <button className="game-button" type="button" onClick={onBack}>
      <ChevronLeft aria-hidden="true" size={16} /> Back to campus
     </button>
    <p className="pixel-kicker hidden sm:block">Sikailok Academy / Experiment Hall</p>
    </header>

    <section className="pixel-page-content max-w-[1000px]">
     <PixelScene title="Computer Laboratory" scene="computer-lab" />
     <div className="pixel-panel mt-4 grid gap-5 p-4 sm:p-6">
     
     <div>
      <p className="pixel-kicker m-0">Experiment · Debug · Learn</p>
      <h1 className="pixel-title m-0 mt-2">Computer Laboratory</h1>
      <p className="pixel-info m-0">Debug programs, predict output, build useful projects, practice exam-style programming, and learn to make sense of data.</p>
     </div>

     <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3" aria-label="Laboratory progress">
      <div className="pixel-info"><strong>Find &amp; Fix</strong><br />{findFixExercises.filter((item) => progress.completedIds.includes(item.id)).length} / {findFixExercises.length} solved</div>
      <div className="pixel-info"><strong>Dry Run</strong><br />{dryRunExercises.filter((item) => progress.completedIds.includes(item.id)).length} / {dryRunExercises.length} solved</div>
      <div className="pixel-info"><strong>Project Workshop</strong><br />{projectExercises.filter((item) => progress.completedIds.includes(item.id)).length} / {projectExercises.length} built</div>
      <div className="pixel-info"><strong>Data Lab</strong><br />{dataLabExercises.filter((item) => progress.completedIds.includes(item.id)).length} / {dataLabExercises.length} explored</div>
      <div className="pixel-info"><strong>Exam Practice</strong><br />{examExercises.filter((item) => progress.completedIds.includes(item.id)).length} / {examExercises.length} solved</div>
      <div className="pixel-info"><strong>Total experiments</strong><br />{completedOverall} / {allExercises.length} completed</div>
     </div>

     {progress.error ? <p className="m-0 rounded border border-amber-700 bg-amber-50 p-3 text-amber-950" role="status">{progress.error}</p> : null}
     
     <div className="grid gap-4">
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5" role="tablist" aria-label="Choose an experiment">
      {Object.entries(benchInfo).map(([id, info]) => {
      const Icon = info.icon
      
      return (
       <button key={id} className={bench === id ? 'game-button-primary flex items-center justify-center gap-2' : 'game-button flex items-center justify-center gap-2'} type="button" role="tab" aria-selected={bench === id} onClick={() => changeBench(id)} >
        <Icon aria-hidden="true" size={18} /> {info.shortTitle}
       </button>
       )
      })}
      </div>
      
      <motion.section
       key={bench}
       className="grid gap-4"
       role="tabpanel"
       aria-label={benchInfo[bench].title}
       initial={{ opacity: 0, y: 10 }}
       animate={{ opacity: 1, y: 0 }}
       transition={{ duration: 0.28, ease: [0.2, 0.72, 0.2, 1] }}
      >
       <div className="grid gap-3">
       <div>
        <h2 className="m-0 mt-1 text-xl font-extrabold">{benchInfo[bench].title}</h2>
       </div>
       </div>
       
       <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
        <span><strong>{question.topic}</strong> · {completedInBench} / {allQuestions.length} completed in this bench</span>
        <span>{allQuestions.length - completedInBench} new questions remaining</span>
       </div>

       <div className="h-2 overflow-hidden rounded bg-slate-200" role="progressbar" aria-label={`${benchInfo[bench].title} progress`} aria-valuemin={0} aria-valuemax={allQuestions.length} aria-valuenow={completedInBench}>
        <div className="h-full bg-[#ffd23f] transition-[width]" style={{ width: `${(completedInBench / allQuestions.length) * 100}%`}}/>
       </div>
       
       <div className="grid gap-3 rounded border-2 border-[#1c2b4a] bg-white p-4">
       <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="m-0 text-lg font-extrabold">{question.id}: {question.title}</h3>
        {isCompleted ? <span className="inline-flex items-center gap-1 text-sm font-bold text-emerald-800"><CheckCircle2 aria-hidden="true" size={17} /> Completed</span> : null}
       </div>
       <p className="m-0">{question.prompt}</p>

       {bench === 'fix' ? (

        <>
        <div className="grid gap-1 rounded bg-[#1c2b4a] p-3" role="group" aria-label="Select the faulty code line">
         {question.code.map((line, index) => (
         <button key={`${question.id}-line-${index}`} className={`grid grid-cols-[2rem_1fr] gap-3 rounded px-2 py-1 text-left font-mono text-sm text-white ${selectedLine === index ? 'bg-[#52627d]' : 'hover:bg-[#344563]'}`} type="button" aria-pressed={selectedLine === index}
         
          onClick={() => {
                 setSelectedLine(index)
                 setFeedback(null)
                 setSolutionShown(false)
          }}>
          <span className="text-right text-slate-300">{index + 1}</span>
          <code className="whitespace-pre-wrap">{line}</code>
        </button>
        ))}
       </div>
       
       <label className="grid gap-2 font-bold">Corrected line
        <input className="pixel-field font-mono font-normal" type="text" maxLength={180} value={correction}
         onChange={(event) => {
                setCorrection(event.target.value)
                setFeedback(null)
                setSolutionShown(false)
         }} autoComplete="off" />
       </label>
       
       <div className="flex flex-wrap gap-2">
        <button className="game-button-primary" type="button" onClick={checkFix}>Check correction</button>
        <button className="game-button inline-flex items-center gap-2" type="button" onClick={() => setHintShown((shown) => !shown)}>
         <Lightbulb aria-hidden="true" size={16} /> {hintShown ? 'Hide hint' : 'Show hint'}
        </button>
        
        <button className="game-button" type="button" onClick={() => setSolutionShown((shown) => !shown)}>{solutionShown ? 'Hide solution' : 'Show solution'}</button>
       </div>
       
       {hintShown ? <p className="pixel-quest my-0" role="note"><strong>Hint</strong><span>{question.hint}</span></p> : null}
        {solutionShown || isCompleted ? (
         <div className="grid gap-2 rounded border border-emerald-700 bg-emerald-50 p-3">
          <strong>Corrected program</strong>
          <pre className="m-0 overflow-x-auto font-mono text-sm">{solvedCode.join('\n')}</pre>
          <p className="m-0">{question.explanation}</p>
         </div>
        ) : null}
       </>
       ) : bench === 'dry-run' ? (
       
       <>
       <pre className="m-0 overflow-x-auto rounded bg-[#1c2b4a] p-4 font-mono text-sm text-white"><code>{question.code.join('\n')}</code></pre>
        <label className="grid gap-2 font-bold">Your predicted output
         <textarea className="pixel-field min-h-28 font-mono font-normal" value={prediction}
              onChange={(event) => {
                setPrediction(event.target.value)
                setFeedback(null)
              }} autoComplete="off" spellCheck="false" />
        </label>
        <div className="flex flex-wrap gap-2">
         <button className="game-button-primary" type="button" onClick={checkPrediction}>Check output</button>
         <button className="game-button inline-flex items-center gap-2" type="button" onClick={() => setHintShown((shown) => !shown)}>
          <Lightbulb aria-hidden="true" size={16} /> {hintShown ? 'Hide explanation' : 'Show explanation'}
         </button>
        </div>
        
        {hintShown ? <p className="pixel-quest my-0" role="note"><strong>How to trace it</strong><span>{question.explanation}</span></p> : null}
         {solutionShown ? (
          <div className="grid gap-2 rounded border border-emerald-700 bg-emerald-50 p-3">
           <strong>Expected output</strong>
           <pre className="m-0 overflow-x-auto font-mono text-sm">{question.expected}</pre>
           <p className="m-0">{question.explanation}</p>
          </div>
          ) : null}
         {!solutionShown ? <button className="game-button justify-self-start" type="button" onClick={() => setSolutionShown(true)}>Reveal output</button> : null}
         </>
         ) : bench === 'project' || bench === 'exam' ? (

        <>
         {bench === 'project' ? (
         <div className="grid gap-3 rounded border border-[#1c2b4a] bg-[#fff8df] p-3">
          <strong>Project brief</strong>
          <p className="m-0">{question.brief}</p>
          <ul className="m-0 grid gap-1 pl-5">
           {question.requirements.map((requirement) => <li key={requirement}>{requirement}</li>)}
          </ul>
         </div>
         ) : (
          <div className="rounded border border-[#1c2b4a] bg-[#f4f8ff] p-3">
           <strong>Exam-style programming question</strong>
           <p className="m-0 mt-1 text-sm">Write a complete Python program for the topic. Your solution is checked against multiple test cases.</p>
          </div>
         )}
        {bench === 'project' && <p className="m-0 text-sm text-slate-600">Available data: <code>{question.tests[0].setup.split('\n').map((line) => line.split(' = ')[0]).join(', ')}</code></p>}
        <label className="grid gap-2 font-bold">Your Python program
         <textarea className="pixel-field min-h-52 font-mono text-sm font-normal" value={projectCode}
              onChange={(event) => {
                setProjectCode(event.target.value)
                setFeedback(null)
              }} autoComplete="off" spellCheck="false" />
        </label>
        
        <div className="flex flex-wrap gap-2">
         <button className="game-button-primary" type="button" disabled={projectRunning} onClick={checkProgram}>
          {projectRunning ? 'Running checks…' : bench === 'exam' ? 'Run exam tests' : 'Run project checks'}
         </button>
         
         <button className="game-button inline-flex items-center gap-2" type="button" onClick={() => setHintShown((shown) => !shown)}>
          <Lightbulb aria-hidden="true" size={16} /> {hintShown ? 'Hide hint' : 'Show hint'}
         </button>
         
         <button className="game-button" type="button" onClick={() => setSolutionShown((shown) => !shown)}>
          {solutionShown ? 'Hide example solution' : 'Show example solution'}
         </button>
         </div>
         
         {hintShown ? <p className="pixel-quest my-0" role="note"><strong>Hint</strong><span>{question.hint}</span></p> : null}
          {solutionShown ? (
           <div className="grid gap-2 rounded border border-emerald-700 bg-emerald-50 p-3">
             <strong>{bench === 'exam' ? 'Example answer' : 'One possible solution'}</strong>
            <pre className="m-0 overflow-x-auto font-mono text-sm">{question.solution}</pre>
           </div>
          ) : null}
          <p className="m-0 text-sm text-slate-600">Your program runs in a browser worker. Your code is not sent to a server.</p>
         </>
         ) : (
         
         <>
          <div className="overflow-x-auto rounded border border-slate-300">
           <table className="w-full border-collapse text-left text-sm">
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
          
          <label className="grid gap-2 font-bold">Your answer
           <input className="pixel-field font-normal" type="text" value={prediction}
              onChange={(event) => {
                setPrediction(event.target.value)
                setFeedback(null)
              }} autoComplete="off" />
          </label>
          <div className="flex flex-wrap gap-2">
           <button className="game-button-primary" type="button" onClick={checkDataAnswer}>Check answer</button>
           <button className="game-button inline-flex items-center gap-2" type="button" onClick={() => setHintShown((shown) => !shown)}>
            <Lightbulb aria-hidden="true" size={16} /> {hintShown ? 'Hide explanation' : 'Show explanation'}
           </button>
          </div>
          {hintShown ? <p className="pixel-quest my-0" role="note"><strong>Think it through</strong><span>{question.explanation}</span></p> : null}
         </>
         )}

         {feedback ? (
          <p className={`m-0 rounded border p-3 ${feedback.kind === 'success' ? 'border-emerald-700 bg-emerald-50 text-emerald-950' : 'border-amber-700 bg-amber-50 text-amber-950'}`} role="status">
           {feedback.text}
          </p>
         ) : null}
        </div>

        <div className="flex flex-wrap justify-between gap-3">
         <button className="game-button inline-flex items-center gap-1" type="button" onClick={resetAnswer}>
          <RotateCcw aria-hidden="true" size={15} /> Reset answer
         </button>
         <button className="game-button-primary inline-flex items-center gap-2" type="button" onClick={chooseRandomQuestion}>
          <Shuffle aria-hidden="true" size={16} /> Random question
         </button>
        </div>

        <details className="rounded border-2 border-slate-300 bg-white p-3">
         <summary className="cursor-pointer font-bold">Browse question bank · {completedInBench} completed, {allQuestions.length - completedInBench} new</summary>
         <label className="mt-3 flex items-center gap-2">
          <Search aria-hidden="true" className="shrink-0" size={17} />
          <span className="sr-only">Search questions</span>
          <input className="pixel-field" type="search" value={questionSearch} onChange={(event) => setQuestionSearch(event.target.value)} placeholder="Search title or topic" />
         </label>
         <ul className="mt-3 grid max-h-80 gap-1 overflow-y-auto p-0" aria-label="Question bank">
          {matchingQuestions.map((item) => {
          const completed = progress.completedIds.includes(item.id)
           
          return (
           <li key={item.id} className="list-none">
            <button className={`flex w-full items-center gap-2 rounded px-2 py-2 text-left text-sm hover:bg-[#e8f1fb] ${item.id === question.id ? 'bg-[#fff3c4]' : ''}`} type="button" aria-current={item.id === question.id ? 'true' : undefined} onClick={() => chooseQuestion(item)}>
             {completed ? <CheckCircle2 className="shrink-0 text-emerald-700" aria-hidden="true" size={17} /> : <Circle className="shrink-0 text-slate-400" aria-hidden="true" size={17} />}
              <span className="min-w-0 flex-1"><strong>{item.topic}</strong> · {item.title}</span>
              <span className={completed ? 'text-emerald-800' : 'text-slate-500'}>{completed ? 'Completed' : 'Not completed'}</span>
            </button>
           </li>
            )
          })}
          {matchingQuestions.length === 0 ? <li className="list-none p-2 text-sm text-slate-600">No matching questions.</li> : null}
         </ul>
        </details>
       </motion.section>
      </div>

      <p className="m-0 flex items-start gap-2 text-sm text-slate-600">
       <BookOpen className="mt-0.5 shrink-0" aria-hidden="true" size={16} />Project and exam programs run in a browser worker. Other answers are checked against exercise criteria. Progress is saved separately for each bench in this browser.
      </p>
     </div>
    </section>
   </main>
  )
}

export default ComputerLab