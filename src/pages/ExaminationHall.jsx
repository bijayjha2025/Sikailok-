import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, Trophy } from 'lucide-react'
import { practiceQuestions } from '../content/questionBank/index.js'
import { languages, difficulties } from '../content/runnerConfig.js'
import { usePracticeProgress } from '../hooks/usePracticeProgress.js'
import { useQuestionFilters } from '../hooks/useQuestionFilters.js'
import { useEditorState } from '../hooks/useEditorState.js'
import { useCodeRunner } from '../hooks/useCodeRunner.js'
import { useSolveTimer } from '../hooks/useSolveTimer.js'
import { useAchievements } from '../hooks/useAchievements.js'
import { useDocumentMeta } from '../hooks/useDocumentMeta.js'

import QuestionFilters from '../components/examinationHall/QuestionFilter.jsx'
import QuestionList from '../components/examinationHall/QuestionList.jsx'
import QuestionPanel from '../components/examinationHall/QuestionPanels.jsx'
import CodeRunnerPanel from '../components/examinationHall/CodeRunnerPanel.jsx'
import AchievementToast from '../components/achievementHall/AchievementToast.jsx'
import CampusPageHeader from '../components/CampusPageHeader.jsx'
import { CampusEmblem } from '../components/CampusScenes.jsx'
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
  const questionChooserRef = useRef(null)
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
  const selectedLanguageLabel = languages.find((item) => item.id === selectedLanguage)?.label
  const solvedInSelection = selectedQuestions.filter((item) => progress.solvedIds.has(item.id)).length

  const practiceSubjectLabel = languages.find((item) => item.id === practiceSubject)?.label || 'coding'
  useDocumentMeta(practiceMode
    ? {
      title: `${practiceTitle ? `${practiceTitle} Practice` : 'Chapter Practice'} | Sikailok Academy`,
      description: `Solve targeted ${practiceSubjectLabel} practice questions for ${practiceTitle || 'this lesson'} with instant feedback and progress tracking at Sikailok Academy.`,
    }
    : {
      title: 'Examination Hall — Coding Questions | Sikailok Academy',
      description: 'Test your Python, HTML, CSS, and SQL skills with interactive coding questions, live previews, instant feedback, and difficulty filters.',
    })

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

  function handleSelectQuestion(nextQuestion) {
    filters.selectQuestion(nextQuestion)
    if (questionChooserRef.current) questionChooserRef.current.open = false
  }

  return (
   <main className="pixel-page">
    <CampusPageHeader onBack={onBack}>
      {(practiceMode || selectedLanguage) && onOpenAchievements && (
        <button className="game-button game-button-icon" type="button" onClick={onOpenAchievements} aria-label="Open achievements">
          <Trophy size={16} aria-hidden="true" />
        </button>
      )}
    </CampusPageHeader>

    <section className="pixel-page-content max-w-[1200px]">
     <div className="pixel-panel pixel-location-panel grid gap-4 p-3.5 sm:gap-5 sm:p-6">
      <AnimatePresence mode="wait" initial={false}>
      {!practiceMode && !selectedLanguage ? (
       <motion.div
        key="exam-language-picker"
        className="grid gap-4"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.24, ease: [0.2, 0.72, 0.2, 1] }}
       >
        <div className="flex items-center gap-4">
         <CampusEmblem variant="examination-hall" />
         <div className="min-w-0">
          <p className="pixel-kicker">Practice</p>
          <h1 className="pixel-title m-0">Examination Hall</h1>
         </div>
        </div>
        <section className="grid gap-3" aria-labelledby="exam-language-heading">
         <h2 id="exam-language-heading" className="m-0 text-lg font-extrabold">Choose a language</h2>
         <div className="pixel-activity-choices" role="group" aria-label="Programming languages">
          {languages.map((language) => (
            <motion.button
             key={language.id}
             className="pixel-activity-choice"
             type="button"
             whileTap={{ scale: 0.985 }}
             onClick={() => setSelectedLanguage(language.id)}
            >
             <span className="pixel-activity-icon font-mono font-extrabold" aria-hidden="true">{language.label.slice(0, 1)}</span>
             <span className="grid gap-1">
              <strong>{language.label}</strong>
              <span className="text-sm font-normal text-[#52627d]">{languageDescriptions[language.id]}</span>
             </span>
            </motion.button>
          ))}
         </div>
        </section>
       </motion.div>
      ) : (
      <motion.div
       key={`exam-workspace-${selectedLanguage}`}
       className="grid min-w-0 gap-4"
       initial={{ opacity: 0, y: 10 }}
       animate={{ opacity: 1, y: 0 }}
       exit={{ opacity: 0, y: -8 }}
       transition={{ duration: 0.24, ease: [0.2, 0.72, 0.2, 1] }}
      >
       <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
         {!practiceMode && (
          <button
           className="game-button game-button-icon shrink-0"
           type="button"
           aria-label="Back to languages"
           onClick={() => setSelectedLanguage(null)}
          >
           <ArrowLeft size={16} aria-hidden="true" />
          </button>
         )}
         <div className="min-w-0">
          <p className="pixel-kicker">{practiceMode ? 'Chapter practice' : 'Examination Hall'}</p>
          <h1 className="m-0 truncate text-xl font-extrabold sm:text-2xl">
           {practiceMode ? practiceTitle || 'Chapter Practice' : `${selectedLanguageLabel} Practice`}
          </h1>
         </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
         <span className="rounded-full border border-[#1c2b4a] bg-white px-3 py-1 text-xs font-bold" aria-live="polite">
          {solvedInSelection} / {selectedQuestions.length} solved
         </span>
         {practiceMode && selectedQuestions.length > 0 && recommendedDifficulty && (
          <button
           className="game-button"
           type="button"
           onClick={() => filters.setDifficulty(recommendedDifficulty)}
          >
           Suggested: {recommendedDifficulty}
          </button>
         )}
        </div>
       </div>

       {selectedQuestions.length === 0 && (
        <FirstTaskCard title="No questions yet" instruction={practiceMode ? 'No practice questions are linked to this chapter yet.' : 'No questions are available in this language yet.'} /> )}

      <div className="grid min-w-0 gap-4 lg:grid-cols-[minmax(270px,0.8fr)_minmax(0,1.5fr)] lg:gap-5">
       <details ref={questionChooserRef} className="pixel-disclosure lg:self-start">
        <summary>
         Browse questions ({filters.filteredQuestions.length}
         {filters.hasActiveFilters ? ` of ${selectedQuestions.length}` : ''})
        </summary>
        <section className="mt-3 grid content-start gap-3" aria-label="Question library">
         <QuestionFilters
          filters={filters}
          languages={languages}
          difficulties={difficulties}
          totalCount={selectedQuestions.length}
          practiceMode={practiceMode}
          showLanguage={false}
         />
         <QuestionList questions={filters.filteredQuestions} activeId={question?.id} solvedIds={progress.solvedIds} onSelect={handleSelectQuestion}/>
        </section>
       </details>

      <section className="grid min-w-0 content-start gap-4">
       {question ? (
       <AnimatePresence mode="wait" initial={false}>
        <motion.div
         key={question.id}
         className="min-w-0"
         initial={{ opacity: 0, x: 14 }}
         animate={{ opacity: 1, x: 0 }}
         exit={{ opacity: 0, x: -10 }}
         transition={{ duration: 0.24, ease: [0.2, 0.72, 0.2, 1] }}
        >
         <QuestionPanel question={question} position={filters.position} total={filters.filteredQuestions.length} solved={isSolved} onToggleSolved={handleToggleSolved} onSolutionOpened={timer.noteSolutionViewed} onNext={filters.goNext} onPrevious={filters.goPrevious} hasNext={filters.hasNext} hasPrevious={filters.hasPrevious} />
        </motion.div>
       </AnimatePresence>
        ) : (
         <div className="pixel-info">No question matches your current filters.</div>
        )}

      {question?.kind === 'knowledge'
       ? null
       : question ? <CodeRunnerPanel question={question} editor={editor} runner={runner} onRun={handleRun} onReset={handleReset}/> : null}
      </section>
      </div>
      </motion.div>
      )}
      </AnimatePresence>
     </div>
    </section>

    <AchievementToast award={achievements.toast} onDismiss={achievements.dismissToast} />
    </main>
  )
}
export default ExaminationHall