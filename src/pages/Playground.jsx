import { useEffect, useRef, useState } from 'react'
import { QuestionInteraction } from '../components/playground/QuestionTypes'
import { playgroundDifficulties, playgroundPacks, playgroundQuestions } from '../content/playgroundQuestions'
import { useGameSession } from '../hooks/useGameSession'
import { usePlaygroundProgress } from '../hooks/usePlaygroundProgress'
import PixelScene from './PixelScene'
import { createGameSeed } from '../utils/playgroundGame'

const gameModes = [
  { id: 'quick-quiz', title: 'Quick Quiz', description: 'Warm up with quick knowledge checks.', types: ['mcq', 'truefalse', 'spotbug'], },
  { id: 'puzzle-room', title: 'Puzzle Room', description: 'Solve a step-by-step logic puzzle.', types: ['sequence'], },
  { id: 'code-detective', title: 'Code Detective', description: 'Trace a program or find the buggy line.', types: ['predict', 'spotbug'], },
  { id: 'build-concept', title: 'Build the Concept', description: 'Order, match, and complete a flowchart.', types: ['sequence', 'match', 'flowchart'], },
]

const typeNames = { mcq: 'Multiple choice', truefalse: 'True or false', spotbug: 'Spot the bug' , predict: 'Predict the output', sequence: 'Put in order', match: 'Match the terms', flowchart: 'Complete the flowchart',
}

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = seconds % 60
  return `${minutes}:${String(remainingSeconds).padStart(2, '0')}`
}

function hasAnswer(question, answer) {
  if (question.type === 'truefalse') return typeof answer === 'boolean'
  if (question.type === 'predict') return typeof answer === 'string' && answer.trim().length > 0
  if (question.type === 'sequence') return Array.isArray(answer) && answer.length === question.steps.length
  if (question.type === 'match') {
    return answer && question.leftItems.every((item) => Boolean(answer[item.id]))
  }
  if (question.type === 'flowchart') {
    return answer && question.flowSteps.filter((step) => step.blank).every((step) => Boolean(answer[step.id]))
  }
  return typeof answer === 'string' && answer.length > 0
}

function Playground({ onBack }) {
  const [packId, setPackId] = useState(playgroundPacks[0].id)
  const [modeId, setModeId] = useState(gameModes[0].id)
  const [difficulty, setDifficulty] = useState(playgroundDifficulties[0])
  const [draftAnswer, setDraftAnswer] = useState(null)
  const sessionRecorder = useRef(null)
  const { progress, recordGame } = usePlaygroundProgress()
  const { session, currentQuestion, hintCost, startGame, submitAnswer, revealHint, nextQuestion, endSession } = useGameSession()

  const selectedPack = playgroundPacks.find((pack) => pack.id === packId) || playgroundPacks[0]
  const selectedMode = gameModes.find((mode) => mode.id === modeId) || gameModes[0]
  const personalBestKey = `${selectedPack.id}:${difficulty}`
  const personalBest = progress.personalBests[personalBestKey] || 0

  useEffect(() => {
    if (!session?.result || sessionRecorder.current === session.result) return
    sessionRecorder.current = session.result
    recordGame({
      packId: session.packId,
      difficulty: session.difficulty,
      ...session.result,
    })
  }, [recordGame, session])

  function beginGame() {
    const questions = playgroundQuestions.filter((question) => (
      question.topic === selectedPack.title
      && question.difficulty === difficulty
      && selectedMode.types.includes(question.type)
    ))
    const seed = createGameSeed()
    sessionRecorder.current = null
    setDraftAnswer(null)
    startGame({ questions, seed, packId: selectedPack.id, packTitle: selectedPack.title, modeTitle: selectedMode.title, difficulty,
    })
  }

  function leaveSession() {
    sessionRecorder.current = null
    setDraftAnswer(null)
    endSession()
  }

  function advanceQuestion() {
    setDraftAnswer(null)
    nextQuestion()
  }

  const showSession = session && !session.isComplete

  return (
   <main className="pixel-page">
    <header className="pixel-page-header">
     <button className="game-button" type="button" onClick={onBack}><span aria-hidden="true">←</span> Back to campus</button>
     <p className="pixel-kicker hidden sm:block">Sikailok Academy / Stage 01</p>
    </header>

    <section className="pixel-page-content max-w-[1000px]">
     <PixelScene title="Playground" scene="playground" />
     <div className="pixel-panel mt-4 grid gap-5 p-4 sm:p-6">
     
     {showSession ? (
      <section className="grid gap-5" aria-label="Game session">
       <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
         <p className="pixel-kicker m-0">{session.packTitle} / {session.modeTitle}</p>
         <h1 className="m-0 mt-1 text-2xl font-extrabold">{session.difficulty} round</h1>
        </div>
        <button className="game-button" type="button" onClick={leaveSession}>Exit game</button>
       </div>

       <div className="grid grid-cols-2 gap-3 sm:grid-cols-4" aria-label="Round stats">
        <div className="pixel-info"><strong>Round</strong><br />{session.questionIndex + 1} / {session.rounds.length}</div>
         <div className="pixel-info"><strong>Points</strong><br />{session.score}</div>
          <div className="pixel-info"><strong>Streak</strong><br />{session.streak} · {1 + Math.floor(session.streak / 3)}×</div>
          <div className="pixel-info"><strong>Time</strong><br />{formatTime(session.elapsedSeconds)}</div>
        </div>

        <div className="h-2 overflow-hidden rounded bg-slate-200" role="progressbar" aria-label="Round progress" aria-valuemin={0} aria-valuemax={session.rounds.length} aria-valuenow={session.questionIndex}>
         <div className="h-full bg-[#ffd23f] transition-[width]" style={{ width: `${(session.questionIndex / session.rounds.length) * 100}%` }} />
        </div>

        <div className="grid gap-3">
         <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-[#e8f1fb] px-3 py-1 text-xs font-bold">{typeNames[currentQuestion.type]}</span>
          <span className="pixel-kicker">{currentQuestion.topic}</span>
         </div>
         
         <h2 className="m-0 text-xl font-extrabold">{currentQuestion.prompt}</h2>
         {currentQuestion.code ? (
         <pre className="m-0 overflow-x-auto rounded bg-[#1c2b4a] p-4 font-mono text-sm text-white"><code>{currentQuestion.code}</code></pre>
         ) : null}
         <QuestionInteraction question={currentQuestion} answer={draftAnswer} onChange={setDraftAnswer} disabled={session.answeredCurrent} />
        </div>

       {session.feedback ? (
        <div className={`grid gap-1 rounded border-2 p-3 ${session.feedback.correct ? 'border-emerald-700 bg-emerald-50' : 'border-amber-700 bg-amber-50'}`} role="status">
         <strong>{session.feedback.message}</strong>
         <span>{session.feedback.explanation}</span>
        </div>
        ) : null}

        {session.hintRevealed ? (
         <p className="pixel-quest my-0" role="note"><strong>Hint</strong><span>{currentQuestion.hint}</span></p>
        ) : null}

        <div className="flex flex-wrap gap-3">
        {!session.answeredCurrent ? (
        
        <>
        <button className="game-button-primary" type="button" disabled={!hasAnswer(currentQuestion, draftAnswer)} onClick={() => submitAnswer(draftAnswer)}>Check answer</button>
        <button className="game-button" type="button" disabled={session.hintRevealed} onClick={revealHint}>
         {session.hintRevealed ? 'Hint used' : `Show hint (−${hintCost} points)`}
        </button>
        </>
        ) : (
        
        <button className="game-button-primary" type="button" onClick={advanceQuestion}>
         {session.questionIndex + 1 === session.rounds.length ? 'See results' : 'Next question'}
         </button>
        )}
       </div>
       </section>
      
       ) : session?.isComplete ? (
       <section className="grid gap-4" aria-label="Game results">
        <p className="pixel-kicker m-0">{session.packTitle} / {session.modeTitle}</p>
        <h1 className="pixel-title m-0">Round complete!</h1>
         <p className="pixel-info m-0">You scored <strong>{session.result.score} points</strong> and answered{' '}<strong>{session.result.correctAnswers} of {session.result.questionsAnswered}</strong>{' '}correct in {formatTime(session.result.elapsedSeconds)}.</p>
         
         {session.result.score >= (progress.personalBests[`${session.packId}:${session.difficulty}`] || 0) ? (
          <p className="pixel-quest my-0"><strong>New personal best!</strong><span>Great work — your score is saved for this pack and difficulty.</span></p>
           ) : null}
          
          <div className="flex flex-wrap gap-3">
           <button className="game-button-primary" type="button" onClick={beginGame}>Play again</button>
           <button className="game-button" type="button" onClick={leaveSession}>Choose another game</button>
          </div>
         </section>
         
         ) : (
         <section className="grid gap-5" aria-label="Choose a practice game">
          <div className="grid gap-2">
           <p className="pixel-kicker m-0">Sikailok Academy / Play &amp; Practice</p>
           <h1 className="pixel-title m-0">Playground</h1>
           <p className="pixel-info m-0">Explore CS and IT through relaxed quizzes, puzzles, and hands-on challenges.Try again as often as you like and learn from each explanation.</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
           <label className="grid gap-2 font-bold">Topic pack
           <select className="pixel-field" value={packId} onChange={(event) => setPackId(event.target.value)}>
            {playgroundPacks.map((pack) => (
            <option key={pack.id} value={pack.id}>{pack.icon} {pack.title}</option>
            ))}
           </select>
           </label>
           
           <label className="grid gap-2 font-bold">Game mode
           <select className="pixel-field" value={modeId} onChange={(event) => setModeId(event.target.value)}>
            {gameModes.map((mode) => (
            <option key={mode.id} value={mode.id}>{mode.title}</option>
            ))}
            </select>
            </label>
            
            <label className="grid gap-2 font-bold">Difficulty
            <select className="pixel-field" value={difficulty} onChange={(event) => setDifficulty(event.target.value)}>
              {playgroundDifficulties.map((level) => <option key={level} value={level}>{level}</option>)}
            </select>
            </label>
           </div>

           <p className="m-0 text-sm text-slate-600">{selectedMode.description}</p>

           <div className="pixel-quest my-0">
            <strong>Your progress</strong>
            <span>
              Personal best in {selectedPack.title} · {difficulty}: {personalBest} points{' · '}{progress.gamesPlayed} games played
            </span>
           </div>

          <button className="game-button-primary justify-self-start px-5 py-3" type="button" onClick={beginGame}>
           Start {selectedMode.title}
          </button>
         </section>
         )}
       </div>
     </section>
   </main>
  )
}

export default Playground