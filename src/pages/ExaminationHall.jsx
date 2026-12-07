import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Trophy } from 'lucide-react'
import { practiceQuestions } from '../content/questionBank/index.js'
import { languages, difficulties } from '../content/runnerConfig.js'
import { usePracticeProgress } from '../hooks/usePracticeProgress.js'
import { useQuestionFilters } from '../hooks/useQuestionFilters.js'
import { useEditorState } from '../hooks/useEditorState.js'
import { useCodeRunner } from '../hooks/useCodeRunner.js'
import { useSolveTimer } from '../hooks/useSolveTimer.js'
import { useAchievements } from '../hooks/useAchievements.js'

import QuestionFilters from '../components/examinationHall/QuestionFilter.jsx'
import QuestionList from '../components/examinationHall/QuestionList.jsx'
import QuestionPanel from '../components/examinationHall/QuestionPanels.jsx'
import CodeRunnerPanel from '../components/examinationHall/CodeRunnerPanel.jsx'
import AchievementToast from '../components/achievementHall/AchievementToast.jsx'
import CampusPageHeader from '../components/CampusPageHeader.jsx'
import FirstTaskCard from '../components/FirstTaskCard.jsx'

const languageDescriptions = {
  python: 'Trace and run Python programs.',
  html: 'Build and preview web pages.',
  css: 'Style a web page.',
  sql: 'Query tables and read results.',
}

function recommendDifficulty(questions, entries) {
  const stats = Object.fromEntries(['Easy', 'Medium', 'Hard'].map((level) => [level, {
    total: 0,
    solved: 0,
    failedRuns: 0,
  }]))

  questions.forEach((item) => {
    const level = stats[item.difficulty]
    if (!level) return
    const entry = entries[item.id]
    level.total += 1
    if (entry) {
      level.solved += 1
      level.failedRuns += entry.failedRuns
    }
  })

  if (stats.Medium.failedRuns >= 3 && stats.Medium.solved < 3) return 'Easy'
  if (stats.Hard.failedRuns >= 2 && stats.Hard.solved === 0) return 'Medium'
  if (stats.Medium.total > 0 && stats.Medium.solved >= Math.min(3, stats.Medium.total)) return 'Hard'
  if (
    stats.Easy.total > 0
    && stats.Easy.solved >= Math.min(3, stats.Easy.total)
    && stats.Easy.failedRuns <= 2
  ) return 'Medium'
  return 'Easy'
}

function ExaminationHall({
  onBack,
  onOpenAchievements,
  practiceMode = false,
  practiceSubject = null,
  lessonSlug = null,
  practiceTitle = null,
}) {
  const [selectedLanguage, setSelectedLanguage] = useState(practiceMode ? practiceSubject : null)
  const progress = usePracticeProgress()
  const sessionQuestions = practiceMode
    ? practiceQuestions.filter((item) => item.language === practiceSubject && (
        item.lessonSlug === lessonSlug
        || item.lessonAliases?.includes(lessonSlug)
      ))
    : practiceQuestions
  const selectedQuestions = selectedLanguage
    ? sessionQuestions.filter((item) => item.language === selectedLanguage)
    : []
  const filters = useQuestionFilters(selectedQuestions, { solvedIds: progress.solvedIds })
  const recommendedDifficulty = practiceMode
    ? recommendDifficulty(selectedQuestions, progress.entries)
    : null
  const question = filters.activeQuestion
  const editor = useEditorState(question)
  const runner = useCodeRunner({ questionId: question?.id ?? null, language: editor.language })
  
  const timer= useSolveTimer(question?.id ?? null)
  const achievements = useAchievements(practiceQuestions, progress.entries)

  const isSolved = question ? progress.solvedIds.has(question.id) : false

  const { touch } = timer
  useEffect(() => {
    touch()
  }, [editor.code, editor.stdin, touch])

  async function handleRun() {
    const target = question // keep the question this run belongs to, even if the student switches mid-run
    const stats = timer.snapshot()
    const result = await runner.run({ code: editor.code, stdin: editor.stdin, question: target })
    if(!target) return

    if (result.status === 'pass'){
      progress.recordSolve(target.id, stats)
    }else if (result.kind === 'output' && (result.status === 'fail' || result.error)){
      timer.noteFailedRun(target.id)
    }
  }

  function handleReset() {
    editor.reset()
    runner.clear()
  }

  function handleToggleSolved() {
    if (!question) return
    if (isSolved) progress.unmarkSolved(question.id)
    else progress.recordSolve(question.id)
  }

  return (
   <main className="pixel-page">
    <CampusPageHeader onBack={onBack}>
      {(practiceMode || selectedLanguage) && onOpenAchievements && (
        <button className="game-button" type="button" onClick={onOpenAchievements} aria-label="Open achievements">
          <Trophy size={16} aria-hidden="true" />
        </button>
      )}
    </CampusPageHeader>

    <section className="pixel-page-content max-w-[1200px]">
     <div className="pixel-panel pixel-location-panel grid gap-5 p-4 sm:p-6">
      <div className="grid gap-3">
       <p className="pixel-kicker">{practiceMode ? 'Chapter practice' : 'Practice'}</p>
       <h1 className="pixel-title m-0">{practiceMode ? practiceTitle || 'Chapter Practice' : 'Examination Hall'}</h1>
      </div>

      {!practiceMode && !selectedLanguage ? (
       <section className="grid gap-3" aria-labelledby="exam-language-heading">
        <h2 id="exam-language-heading" className="m-0 text-lg font-extrabold">Choose a language</h2>
        <div className="pixel-activity-choices" role="group" aria-label="Programming languages">
         {languages.map((language) => (
           <button key={language.id} className="pixel-activity-choice" type="button" onClick={() => setSelectedLanguage(language.id)}>
            <span className="pixel-activity-icon font-mono font-extrabold" aria-hidden="true">{language.label.slice(0, 1)}</span>
            <span className="grid gap-1">
             <strong>{language.label}</strong>
             <span className="text-sm font-normal text-[#52627d]">{languageDescriptions[language.id]}</span>
            </span>
           </button>
         ))}
        </div>
       </section>
      ) : (
      <>
       {!practiceMode && (
        <div className="flex flex-wrap items-center justify-between gap-3">
         <p className="m-0 text-sm font-bold">{languages.find((item) => item.id === selectedLanguage)?.label} practice</p>
         <button className="game-button" type="button" onClick={() => setSelectedLanguage(null)}>Change language</button>
        </div>
       )}
       <FirstTaskCard
        title={question ? 'Solve this question' : 'Choose a question'}
        instruction={!question && practiceMode && sessionQuestions.length === 0
          ? 'No practice questions are linked to this lesson yet.'
          : question?.kind === 'knowledge'
            ? `Start with ${question.title}. Write your answer, then reveal it to check.`
            : question
              ? `Start with ${question.title}. Write your code, then run it to check.`
              : 'Open the question library to choose a question.'}
       />
       <p className="m-0 text-sm font-bold" aria-live="polite">
        Solved {selectedQuestions.filter((item) => progress.solvedIds.has(item.id)).length} of {selectedQuestions.length}.
       </p>
       {practiceMode && selectedQuestions.length === 0 && (
        <p className="pixel-info m-0">No practice questions are linked to this chapter yet.</p>
       )}
       {practiceMode && selectedQuestions.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded border border-[#1c2b4a] bg-[#f4f8ff] p-3">
         <p className="m-0 text-sm">
          Suggested level: <strong>{recommendedDifficulty}</strong>
          <span className="text-slate-600"> · Based on completed questions and their saved attempts.</span>
         </p>
         <button
          className="game-button"
          type="button"
          onClick={() => filters.setDifficulty(recommendedDifficulty)}
         >
          Practice {recommendedDifficulty}
         </button>
        </div>
       )}
      <div className="grid gap-5 lg:grid-cols-[minmax(270px,0.8fr)_minmax(0,1.5fr)]">
       <details className="pixel-disclosure">
        <summary>Choose another question</summary>
        <section className="mt-3 grid content-start gap-3" aria-label="Question library">
         <QuestionFilters
          filters={filters}
          languages={languages}
          difficulties={difficulties}
          totalCount={selectedQuestions.length}
          practiceMode={practiceMode}
          showLanguage={false}
         />
         <QuestionList questions={filters.filteredQuestions} activeId={question?.id} solvedIds={progress.solvedIds} onSelect={filters.selectQuestion}/>
        </section>
       </details>

      <section className="grid content-start gap-4">
       {question ? (
       <AnimatePresence mode="wait" initial={false}>
        <motion.div
         key={question.id}
         initial={{ opacity: 0, x: 14 }}
         animate={{ opacity: 1, x: 0 }}
         exit={{ opacity: 0, x: -10 }}
         transition={{ duration: 0.24, ease: [0.2, 0.72, 0.2, 1] }}
        >
         <QuestionPanel question={question} position={filters.position} total={filters.filteredQuestions.length} solved={isSolved} onToggleSolved={handleToggleSolved} onSolutionOpened={timer.noteSolutionViewed} onNext={filters.goNext} onPrevious={filters.goPrevious} hasNext={filters.hasNext} hasPrevious={filters.hasPrevious} />
        </motion.div>
       </AnimatePresence>
        ) : (
         <div className="pixel-info">No question selected. Open the question library to choose one.</div>
        )}

      {question?.kind === 'knowledge'
       ? <div className="pixel-panel p-4 text-sm leading-6">Write your response above, then reveal the answer key and mark the question done when you are ready.</div>
       : <CodeRunnerPanel question={question} editor={editor} runner={runner} onRun={handleRun} onReset={handleReset}/>}
      </section>
      </div>
      </>
      )}
     </div>
    </section>

    <AchievementToast award={achievements.toast} onDismiss={achievements.dismissToast} />
    </main>
  )
}
export default ExaminationHall