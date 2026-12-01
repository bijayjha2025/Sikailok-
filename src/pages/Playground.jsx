import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Database, Globe2, Monitor, Network, ShieldCheck } from 'lucide-react'
import { FaPython } from 'react-icons/fa'
import { QuestionInteraction } from '../components/playground/QuestionTypes'
import { playgroundDifficulties, playgroundPacks, playgroundQuestions } from '../content/playgroundQuestions'
import { useGameSession } from '../hooks/useGameSession'
import { usePlaygroundProgress } from '../hooks/usePlaygroundProgress'
import PixelScene from './PixelScene'
import { createGameSeed } from '../utils/playgroundGame'
import { createChallengeSeed, createPlaygroundLink, MAX_CHALLENGE_RESULTS, readPlaygroundLink } from '../utils/playgroundChallenge'

const packIcons = {
  python: FaPython,
  web: Globe2,
  databases: Database,
  networking: Network,
  cybersecurity: ShieldCheck,
  general: Monitor,
}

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

function ChallengeScoreboard({ results }) {
 if (results.length === 0) return null

 const rankedResults = [...results].sort((first, second) => (
   second.score - first.score || first.elapsedSeconds - second.elapsedSeconds
 ))

 return (
  <section className="grid gap-2" aria-label="Challenge results">
   <h2 className="m-0 text-lg font-extrabold">Shared results</h2>
   <ol className="m-0 grid gap-2 pl-6">
    {rankedResults.map((result, index) => (
    <li key={result.id} className="pixel-info">
     <strong>{index + 1}. {result.player}</strong>
     <span> — {result.score} points · {result.correctAnswers}/{result.questionsAnswered} correct · {formatTime(result.elapsedSeconds)}</span>
    </li>
    ))}
   </ol>
   <p className="m-0 text-sm text-slate-600">Scores are shared in the link and are not independently verified.</p>
   </section>
  )
}

function Playground({ onBack }) {
  const [initialLink] = useState(() => readPlaygroundLink(window.location.search, {
    packs: playgroundPacks,
    modes: gameModes,
    difficulties: playgroundDifficulties,
  }))
  const [packId, setPackId] = useState(initialLink.challenge?.packId || playgroundPacks[0].id)
  const [modeId, setModeId] = useState(initialLink.challenge?.modeId || gameModes[0].id)
  const [difficulty, setDifficulty] = useState(initialLink.challenge?.difficulty || playgroundDifficulties[0])
  const [challenge, setChallenge] = useState(initialLink.challenge)
  const [challengeResults, setChallengeResults] = useState(initialLink.results)
  const [challengeSubmission, setChallengeSubmission] = useState(null)
  const [playerName, setPlayerName] = useState('')
  const [linkError, setLinkError] = useState(initialLink.error)
  const [shareStatus, setShareStatus] = useState('')
  const [draftAnswer, setDraftAnswer] = useState(null)
  const sessionRecorder = useRef(null)
  const challengeSubmissionRecorder = useRef(null)
  const { progress, recordGame } = usePlaygroundProgress()
  const { session, currentQuestion, hintCost, startGame, submitAnswer, revealHint, nextQuestion, endSession } = useGameSession()

  const selectedPack = playgroundPacks.find((pack) => pack.id === packId) || playgroundPacks[0]
  const selectedMode = gameModes.find((mode) => mode.id === modeId) || gameModes[0]
  const personalBestKey = `${selectedPack.id}:${difficulty}`
  const personalBest = progress.personalBests[personalBestKey] || 0
  const PackIcon = packIcons[selectedPack.id]
  const challengeLink = challenge ? createPlaygroundLink(challenge, [], window.location.href) : ''
  const resultSubmission = challengeSubmission ? { ...challengeSubmission, player: playerName.trim().slice(0, 40) || challengeSubmission.player, } : null
  const resultLinkResults = resultSubmission ? [...challengeResults, resultSubmission] : challengeResults
  const resultLink = challenge && resultSubmission && challengeResults.length < MAX_CHALLENGE_RESULTS ? createPlaygroundLink(challenge, resultLinkResults, window.location.href) : ''

  useEffect(() => {
    if (!session?.result) return

    if (sessionRecorder.current !== session.result) {
      sessionRecorder.current = session.result
      recordGame({
        packId: session.packId,
        difficulty: session.difficulty,
        ...session.result,
      })
    }

    if (session.challengeId && challengeSubmissionRecorder.current !== session.result) {
      challengeSubmissionRecorder.current = session.result
      setChallengeSubmission({
        id: createChallengeSeed(),
        player: `Player ${challengeResults.length + 1}`,
        ...session.result,
      })
    }
  }, [challengeResults.length, recordGame, session])

  function beginGame() {
    const questions = playgroundQuestions.filter((question) => (
      question.topic === selectedPack.title
      && question.difficulty === difficulty
      && selectedMode.types.includes(question.type)
    ))
    const seed = challenge?.seed || createGameSeed()
    sessionRecorder.current = null
    challengeSubmissionRecorder.current = null
    setChallengeSubmission(null)
    setDraftAnswer(null)
    startGame({
      questions,
      seed,
      packId: selectedPack.id,
      packTitle: selectedPack.title,
      modeTitle: selectedMode.title,
      difficulty,
      challengeId: challenge?.seed || null,
    })
  }

  function createChallenge() {
    setChallenge({
      seed: createChallengeSeed(),
      packId: selectedPack.id,
      modeId: selectedMode.id,
      difficulty,
    })
    setChallengeResults([])
    setChallengeSubmission(null)
    setPlayerName('')
    setShareStatus('')
    setLinkError(null)
  }

  function clearChallenge() {
    setChallenge(null)
    setChallengeResults([])
    setChallengeSubmission(null)
    setPlayerName('')
    setShareStatus('')
    const url = new URL(window.location.href)
    ;['challenge', 'pack', 'mode', 'difficulty', 'results'].forEach((key) => url.searchParams.delete(key))
    setLinkError(null)
    window.history.replaceState({}, '', `${url.pathname}${url.search}${url.hash}`)
  }

  async function copyLink(link, label) {
    try {
      if (!navigator.clipboard?.writeText) {
        setShareStatus('Clipboard access is unavailable. Select the link and copy it manually.')
        return
      }

      await navigator.clipboard.writeText(link)
      setShareStatus(`${label} copied. Paste it into any messaging app.`)
    } catch {
      setShareStatus('Could not copy the link. Select it and copy it manually.')
    }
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
     
     <AnimatePresence mode="wait" initial={false}>
     {showSession ? (
      <motion.section
       key="game-session"
       className="grid gap-5"
       aria-label="Game session"
       initial={{ opacity: 0, y: 12 }}
       animate={{ opacity: 1, y: 0 }}
       exit={{ opacity: 0, y: -8 }}
       transition={{ duration: 0.3, ease: [0.2, 0.72, 0.2, 1] }}
      >
       <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
         <p className="pixel-kicker m-0">{session.packTitle} / {session.modeTitle}{session.challengeId ? ' / Friend challenge' : ''}</p>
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

        <AnimatePresence mode="wait" initial={false}>
        <motion.div
         key={currentQuestion.id}
         className="grid gap-3"
         initial={{ opacity: 0, x: 14 }}
         animate={{ opacity: 1, x: 0 }}
         exit={{ opacity: 0, x: -10 }}
         transition={{ duration: 0.24, ease: [0.2, 0.72, 0.2, 1] }}
        >
         <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-[#e8f1fb] px-3 py-1 text-xs font-bold">{typeNames[currentQuestion.type]}</span>
          <span className="pixel-kicker">{currentQuestion.topic}</span>
         </div>
         
         <h2 className="m-0 text-xl font-extrabold">{currentQuestion.prompt}</h2>
         {currentQuestion.code ? (
         <pre className="m-0 overflow-x-auto rounded bg-[#1c2b4a] p-4 font-mono text-sm text-white"><code>{currentQuestion.code}</code></pre>
         ) : null}
         <QuestionInteraction question={currentQuestion} answer={draftAnswer} onChange={setDraftAnswer} disabled={session.answeredCurrent} />
        </motion.div>
        </AnimatePresence>

       <AnimatePresence initial={false}>
        {session.feedback ? (
         <motion.div
          key="answer-feedback"
          className={`grid gap-1 rounded border-2 p-3 ${session.feedback.correct ? 'border-emerald-700 bg-emerald-50' : 'border-amber-700 bg-amber-50'}`}
          role="status"
          data-motion="managed"
          initial={{ opacity: 0, height: 0, y: 6 }}
          animate={{ opacity: 1, height: 'auto', y: 0 }}
          exit={{ opacity: 0, height: 0, y: -4 }}
          transition={{ duration: 0.24, ease: [0.2, 0.72, 0.2, 1] }}
         >
          <strong>{session.feedback.message}</strong>
          <span>{session.feedback.explanation}</span>
         </motion.div>
        ) : null}
       </AnimatePresence>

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
       </motion.section>
      
       ) : session?.isComplete ? (
       <motion.section
        key="game-results"
        className="grid gap-4"
        aria-label="Game results"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.3, ease: [0.2, 0.72, 0.2, 1] }}
       >
        <p className="pixel-kicker m-0">{session.packTitle} / {session.modeTitle}{session.challengeId ? ' / Friend challenge' : ''}</p>
        <h1 className="pixel-title m-0">Round complete!</h1>
         <p className="pixel-info m-0">You scored <strong>{session.result.score} points</strong> and answered{' '}<strong>{session.result.correctAnswers} of {session.result.questionsAnswered}</strong>{' '}correct in {formatTime(session.result.elapsedSeconds)}.</p>

        {session.challengeId ? (
         <div className="grid gap-3 rounded border-2 border-slate-300 p-4">
          <h2 className="m-0 text-lg font-extrabold">Share your result</h2>
          <label className="grid gap-2 font-bold">Your name
           <input className="pixel-field font-normal" type="text" maxLength={40} value={playerName} onChange={(event) => setPlayerName(event.target.value)} placeholder={challengeSubmission?.player || 'Add a name'} autoComplete="nickname" />
          </label>
          
          {resultLink ? (
           <>
            <label className="grid gap-2 font-bold">Result link
             <input className="pixel-field text-sm font-normal" type="text" readOnly value={resultLink} onFocus={(event) => event.target.select()} />
            </label>
            <button className="game-button" type="button" onClick={() => copyLink(resultLink, 'Result link')}>Copy result link</button>
            {shareStatus ? <p className="m-0 text-sm text-slate-700" role="status">{shareStatus}</p> : null}
           </>
          ) : (
           <p className="m-0 text-sm text-amber-900">This challenge already has the maximum of {MAX_CHALLENGE_RESULTS} shared results.</p>
            )}
           <ChallengeScoreboard results={resultLinkResults} />
           <p className="m-0 text-sm text-slate-600">Send this link back to the challenge creator to compare scores. Anyone can edit a shared result because this game has no server.</p>
          </div>
         ) : null}
         
         {session.result.score >= (progress.personalBests[`${session.packId}:${session.difficulty}`] || 0) ? (
          <p className="pixel-quest my-0"><strong>New personal best!</strong><span>Great work — your score is saved for this pack and difficulty.</span></p>
           ) : null}
          
          <div className="flex flex-wrap gap-3">
           <button className="game-button-primary" type="button" onClick={beginGame}>Play again</button>
           <button className="game-button" type="button" onClick={() => {
             leaveSession()
             if (challenge) clearChallenge()
           }}>Choose another game</button>
          </div>
         </motion.section>
         
         ) : (
         <motion.section
          key="game-setup"
          className="grid gap-5"
          aria-label="Choose a practice game"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3, ease: [0.2, 0.72, 0.2, 1] }}
         >
          <div className="grid gap-2">
           <p className="pixel-kicker m-0">Sikailok Academy / Play &amp; Practice</p>
           <h1 className="pixel-title m-0">Playground</h1>
           <p className="pixel-info m-0">Explore CS and IT through relaxed quizzes, puzzles, and hands-on challenges.Try again as often as you like and learn from each explanation.</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
           <label className="grid gap-2 font-bold">
           <span className="flex items-center gap-2">
            <PackIcon aria-hidden="true" size={18} />
            Topic pack
           </span>
           <select className="pixel-field" value={packId} disabled={Boolean(challenge)} onChange={(event) => setPackId(event.target.value)}>
            {playgroundPacks.map((pack) => (
            <option key={pack.id} value={pack.id}>{pack.title}</option>
            ))}
           </select>
           </label>
           
           <label className="grid gap-2 font-bold">Game mode
           <select className="pixel-field" value={modeId} disabled={Boolean(challenge)} onChange={(event) => setModeId(event.target.value)}>
            {gameModes.map((mode) => (
            <option key={mode.id} value={mode.id}>{mode.title}</option>
            ))}
            </select>
            </label>
            
            <label className="grid gap-2 font-bold">Difficulty
            <select className="pixel-field" value={difficulty} disabled={Boolean(challenge)} onChange={(event) => setDifficulty(event.target.value)}>
              {playgroundDifficulties.map((level) => <option key={level} value={level}>{level}</option>)}
            </select>
            </label>
           </div>

           <p className="m-0 text-sm text-slate-600">{selectedMode.description}</p>

           {linkError ? <p className="m-0 rounded border border-amber-700 bg-amber-50 p-3 text-amber-950" role="alert">{linkError}</p> : null}

           {challenge ? (
            <div className="grid gap-3 rounded border-2 border-[#1c2b4a] bg-white p-4">
             <h2 className="m-0 text-lg font-extrabold">Friend challenge ready</h2>
             <p className="m-0 text-sm text-slate-700">Share this unique link. Everyone who opens it gets the same {selectedPack.title} · {selectedMode.title} · {difficulty} round.</p>
             <label className="grid gap-2 font-bold">Challenge link
              <input className="pixel-field text-sm font-normal" type="text" readOnly value={challengeLink} onFocus={(event) => event.target.select()} />
             </label>
             <div className="flex flex-wrap gap-3">
              <button className="game-button" type="button" onClick={() => copyLink(challengeLink, 'Challenge link')}>Copy challenge link</button>
              <button className="game-button" type="button" onClick={clearChallenge}>Choose another game</button>
             </div>
             <p className="m-0 text-sm text-slate-600">No account or backend is used. Friends can exchange result links to compare scores; results are self-reported. The app must be hosted at a URL your friends can access.</p>
             <ChallengeScoreboard results={challengeResults} />
            </div>
           ) : null}

           <div className="pixel-quest my-0">
            <strong>Your progress</strong>
            <span>
              Personal best in {selectedPack.title} · {difficulty}: {personalBest} points{' · '}{progress.gamesPlayed} games played
            </span>
           </div>

          {shareStatus ? <p className="m-0 text-sm text-slate-700" role="status">{shareStatus}</p> : null}
          <div className="flex flex-wrap gap-3">
           {challenge ? (
            <button className="game-button-primary justify-self-start px-5 py-3" type="button" onClick={beginGame}>
             Start this challenge
            </button>
           ) : (
            <>
             <button className="game-button" type="button" onClick={createChallenge}>Challenge friends</button>
             <button className="game-button-primary justify-self-start px-5 py-3" type="button" onClick={beginGame}>
              Start {selectedMode.title}
             </button>
            </>
           )}
          </div>
         </motion.section>
         )}
     </AnimatePresence>
       </div>
     </section>
   </main>
  )
}

export default Playground