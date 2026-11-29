import { ArrowLeft, ArrowRight } from 'lucide-react'
import { practiceQuestions } from '../content/questionBank/index.js'
import { MEDALS, PAR_TIME_MS } from '../content/achievementCatalog.js'
import { usePracticeProgress } from '../hooks/usePracticeProgress.js'
import { useAchievements } from '../hooks/useAchievements.js'
import PlayerBanner from '../components/achievementHall/PlayerBanner.jsx'
import StatsStrip from '../components/achievementHall/StatsStrip.jsx'
import SubjectShelf from '../components/achievementHall/SubjectShelf.jsx'
import BadgeGrid from '../components/achievementHall/BadgeGrid.jsx'

const minutes = (ms) => `${ms / 60000} min`

function AchievementHall({ onBack, onOpenExams }) {
  const progress = usePracticeProgress()
  const achievements = useAchievements(practiceQuestions, progress.entries)

  return (
   <main className="pixel-page">
    
    <header className="pixel-page-header">
     <button className="game-button" type="button" onClick={onBack}>
      <span aria-hidden="true"><ArrowLeft size={16} /></span> Back to campus
     </button>
     <p className="pixel-kicker hidden sm:block">Sikailok Academy / Trophy Room</p>
    </header>

    <section className="pixel-page-content max-w-[1200px]">
     <div className="pixel-panel grid gap-6 p-4 sm:p-6">
      <div className="grid gap-3">
       
       <p className="pixel-kicker">Sikailok Academy / Hall of Fame</p>
       <h1 className="pixel-title m-0">Achievement Hall</h1>
       <p className="pixel-info m-0">Every question you solve in the Examination Hall earns progress here: medals for speed, trophies for finishing topics and subjects, and badges for habits.</p>
       
      {onOpenExams && (
        
      <button className="game-button-primary justify-self-start" type="button" onClick={onOpenExams}>
       Practise in the Examination Hall <ArrowRight size={16} aria-hidden="true" />
      </button>
       )}
      </div>

      <PlayerBanner rank={achievements.rank} totals={achievements.totals} streak={achievements.streak} trophies={achievements.trophies} />

      <StatsStrip totals={achievements.totals} streak={achievements.streak} />

      <section className="grid gap-3" aria-label="Subjects">
       <h2 className="m-0 text-xl font-extrabold">Subjects</h2>
       <div className="grid gap-4 md:grid-cols-2">
        {achievements.subjects.map((subject) => <SubjectShelf key={subject.id} subject={subject} />)}
       </div>
      </section>

      <BadgeGrid badges={achievements.badges} unlockedAt={achievements.unlockedAt} />

      <section className="pixel-info m-0 grid gap-1 text-sm" aria-label="How medals work">
       <strong>How medals work</strong>
       <p className="m-0 flex flex-wrap items-center gap-1">
        {(() => { const Icon = MEDALS.gold.icon; return <Icon size={16} aria-label="Gold medal" /> })()} Gold: solved within the par time ({minutes(PAR_TIME_MS.Easy)} Easy, {minutes(PAR_TIME_MS.Medium)} Medium,
        {' '}{minutes(PAR_TIME_MS.Hard)} Hard) without opening the example solution.
        {(() => { const Icon = MEDALS.silver.icon; return <Icon size={16} aria-label="Silver medal" /> })()} Silver: within double the par time, also without the solution.
        {(() => { const Icon = MEDALS.bronze.icon; return <Icon size={16} aria-label="Bronze medal" /> })()} Bronze: any other solve.
       </p>
        <p className="m-0">Only active time counts, so a long break will not ruin your record. Questions marked done by hand(HTML and CSS) are not timed.
        </p>
      </section>
     </div>
    </section>
   </main>
  )
}

export default AchievementHall