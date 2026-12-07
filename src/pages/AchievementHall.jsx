import { practiceQuestions } from '../content/questionBank/index.js'
import { findFixExercises, dryRunExercises } from '../content/computerLabExercises.js'
import { projectExercises, dataLabExercises } from '../content/computerLabPracticalExercises.js'
import { playgroundPacks } from '../content/playgroundQuestions.js'
import { motion } from 'motion/react'
import { ArrowRight, Award, BadgeCheck, BookMarked, BookOpen, Brain, Bug, CheckCircle2, Code2, CircleDollarSign, Coins, Compass, Cpu, Crown, Crosshair, Database, Flame, FlaskConical, Gamepad2, Gem, Gauge, Globe2, GraduationCap, Lightbulb, Medal, Microscope, Layers3, Network, Percent, Rocket, ShieldCheck, Target, TrendingUp, Star, Trophy, UserRound, Zap } from 'lucide-react'
import { MEDALS, PAR_TIME_MS } from '../content/achievementCatalog.js'
import { usePracticeProgress } from '../hooks/usePracticeProgress.js'
import { useAchievements } from '../hooks/useAchievements.js'
import CampusPageHeader from '../components/CampusPageHeader.jsx'
import FirstTaskCard from '../components/FirstTaskCard.jsx'
import PlayerBanner from '../components/achievementHall/PlayerBanner.jsx'
import StatsStrip from '../components/achievementHall/StatsStrip.jsx'
import SubjectShelf from '../components/achievementHall/SubjectShelf.jsx'
import BadgeGrid from '../components/achievementHall/BadgeGrid.jsx'

const achievementIcons = {
  'Campus Student': UserRound,
  'Goal Setter': Target,
  'First Answer': BadgeCheck,
  'Practice Regular': BookOpen,
  'Practice Expert': Brain,
  'Question Master': GraduationCap,
  'First Experiment': Bug,
  'Lab Regular': FlaskConical,
  'Lab Expert': Microscope,
  'Lab Completionist': CheckCircle2,
  'First Game': Gamepad2,
  'Playground Regular': Medal,
  'Playground Veteran': Trophy,
  'Quick Thinker': Lightbulb,
  'Curious Mind': Compass,
  'Knowledge Seeker': Rocket,
  'Sharp Mind': Crosshair,
  'Accuracy Ace': BadgeCheck,
  'On a Roll': Zap,
  Unstoppable: Flame,
  'Point Collector': Coins,
  'High Scorer': Gem,
  'Practice Scholar': BookMarked,
  'Lab Midpoint': Gauge,
  'Playground Legend': Crown,
  'Question Marathon': TrendingUp,
  'Precise Player': Percent,
  'Long Streak': Star,
  'Point Champion': CircleDollarSign,
  'Pack Collector': Layers3,
  'Well-Rounded Learner': Award,
  'Python Explorer': Code2,
  'Web Explorer': Globe2,
  'Databases Explorer': Database,
  'Networking Explorer': Network,
  'Cybersecurity Explorer': ShieldCheck,
  'General Computing Explorer': Cpu,
}

function AchievementIcon({ title }) {
  const Icon = achievementIcons[title] || Award
  return <Icon size={30} strokeWidth={2.2} aria-hidden="true" />
}

function readStorage(key, fallback) {
  try {
    const saved = window.localStorage.getItem(key)
    return saved ? JSON.parse(saved) : fallback
  } catch {
    return fallback
  }
}

const minutes = (ms) => `${ms / 60000} min`

function AchievementHall({ onBack, onNavigate, onOpenExams }) {
  const practiceProgress = usePracticeProgress()
  const practiceAchievements = useAchievements(practiceQuestions, practiceProgress.entries)
  const profile = readStorage('main-school-profile', {})
  const practice = readStorage('examinationHall.progress.v1', {})
  const lab = readStorage('computer-lab.progress.v1', [])
  const playground = readStorage('playground.progress.v1', {})

  const practiceIds = new Set(practiceQuestions.map((question) => question.id))
  const labExercises = [
    ...findFixExercises,
    ...dryRunExercises,
    ...projectExercises,
    ...dataLabExercises,
  ]
  const labIds = new Set(labExercises.map((exercise) => exercise.id))
  const practiceSolved = practice && typeof practice === 'object' && !Array.isArray(practice)
    ? Object.keys(practice).filter((id) => practiceIds.has(id)).length
    : 0
  const labCompleted = Array.isArray(lab)
    ? new Set(lab.filter((id) => labIds.has(id))).size
    : 0
  const gamesPlayed = Number(playground?.gamesPlayed) || 0
  const questionsAnswered = Number(playground?.questionsAnswered) || 0
  const correctAnswers = Number(playground?.correctAnswers) || 0
  const pointsEarned = Number(playground?.pointsEarned) || 0
  const bestStreak = Number(playground?.bestStreak) || 0
  const personalBests = playground?.personalBests && typeof playground.personalBests === 'object'
    ? playground.personalBests
    : {}
  const profileComplete = Boolean(profile?.name && profile?.className)
  const profileGoalSaved = Boolean(profile?.name && profile?.className && profile?.goal?.trim())
  const practiceTotal = practiceQuestions.length
  const labTotal = labExercises.length
  const packsExplored = playgroundPacks.filter((pack) => (
    Object.keys(personalBests).some((key) => key.startsWith(`${pack.id}:`))
  )).length
  const accuracy = questionsAnswered > 0 ? Math.round((correctAnswers / questionsAnswered) * 100) : 0

  const achievements = [
    {
      title: 'Campus Student',
      description: 'Save your name and class in the Main School profile.',
      detail: profileComplete ? 'Profile saved' : 'No profile saved yet',
      earned: profileComplete,
      action: 'Open Main School',
      route: '/main-school',
    },
    {
      title: 'Goal Setter',
      description: 'Save a learning goal in your student profile.',
      detail: profileGoalSaved ? 'Learning goal saved' : 'Add a goal to your profile',
      earned: profileGoalSaved,
      action: 'Update Profile',
      route: '/main-school',
    },
    {
      title: 'First Answer',
      description: 'Solve your first practice question.',
      detail: `${practiceSolved} questions solved`,
      earned: practiceSolved >= 1,
      route: '/examination-hall',
    },
    {
      title: 'Practice Regular',
      description: 'Solve 10 practice questions.',
      detail: `${practiceSolved} / 10 questions`,
      earned: practiceSolved >= 10,
      route: '/examination-hall',
    },
    {
      title: 'Practice Expert',
      description: 'Solve 25 practice questions.',
      detail: `${practiceSolved} / 25 questions`,
      earned: practiceSolved >= 25,
      route: '/examination-hall',
    },
    {
      title: 'Question Master',
      description: 'Solve every question in the practice bank.',
      detail: `${practiceSolved} / ${practiceTotal} questions`,
      earned: practiceTotal > 0 && practiceSolved >= practiceTotal,
      route: '/examination-hall',
    },
    {
      title: 'First Experiment',
      description: 'Complete your first Computer Laboratory exercise.',
      detail: `${labCompleted} exercises completed`,
      earned: labCompleted >= 1,
      route: '/computer-lab',
    },
    {
      title: 'Lab Regular',
      description: 'Complete 10 laboratory exercises.',
      detail: `${labCompleted} / 10 exercises`,
      earned: labCompleted >= 10,
      route: '/computer-lab',
    },
    {
      title: 'Lab Expert',
      description: 'Complete 25 laboratory exercises.',
      detail: `${labCompleted} / 25 exercises`,
      earned: labCompleted >= 25,
      route: '/computer-lab',
    },
    {
      title: 'Lab Completionist',
      description: 'Complete every Computer Laboratory exercise.',
      detail: `${labCompleted} / ${labTotal} exercises`,
      earned: labTotal > 0 && labCompleted >= labTotal,
      route: '/computer-lab',
    },
    {
      title: 'First Game',
      description: 'Finish your first Playground round.',
      detail: `${gamesPlayed} games played`,
      earned: gamesPlayed >= 1,
      route: '/playground',
    },
    {
      title: 'Playground Regular',
      description: 'Finish five Playground rounds.',
      detail: `${gamesPlayed} / 5 games`,
      earned: gamesPlayed >= 5,
      route: '/playground',
    },
    {
      title: 'Playground Veteran',
      description: 'Finish 20 Playground rounds.',
      detail: `${gamesPlayed} / 20 games`,
      earned: gamesPlayed >= 20,
      route: '/playground',
    },
    {
      title: 'Quick Thinker',
      description: 'Answer 10 Playground questions.',
      detail: `${questionsAnswered} / 10 answers`,
      earned: questionsAnswered >= 10,
      route: '/playground',
    },
    {
      title: 'Curious Mind',
      description: 'Answer 50 Playground questions.',
      detail: `${questionsAnswered} / 50 answers`,
      earned: questionsAnswered >= 50,
      route: '/playground',
    },
    {
      title: 'Knowledge Seeker',
      description: 'Answer 100 Playground questions.',
      detail: `${questionsAnswered} / 100 answers`,
      earned: questionsAnswered >= 100,
      route: '/playground',
    },
    {
      title: 'Sharp Mind',
      description: 'Answer 10 Playground questions correctly.',
      detail: `${correctAnswers} / 10 correct answers`,
      earned: correctAnswers >= 10,
      route: '/playground',
    },
    {
      title: 'Accuracy Ace',
      description: 'Answer 50 Playground questions correctly.',
      detail: `${correctAnswers} / 50 correct answers`,
      earned: correctAnswers >= 50,
      route: '/playground',
    },
    {
      title: 'On a Roll',
      description: 'Get a streak of five correct answers.',
      detail: `Best streak: ${bestStreak} / 5`,
      earned: bestStreak >= 5,
      route: '/playground',
    },
    {
      title: 'Unstoppable',
      description: 'Get a streak of 10 correct answers.',
      detail: `Best streak: ${bestStreak} / 10`,
      earned: bestStreak >= 10,
      route: '/playground',
    },
    {
      title: 'Point Collector',
      description: 'Earn 100 Playground points.',
      detail: `${pointsEarned} / 100 points`,
      earned: pointsEarned >= 100,
      route: '/playground',
    },
    {
      title: 'High Scorer',
      description: 'Earn 500 Playground points in total.',
      detail: `${pointsEarned} / 500 points`,
      earned: pointsEarned >= 500,
      route: '/playground',
    },
    {
      title: 'Practice Scholar',
      description: 'Solve 50 practice questions.',
      detail: `${practiceSolved} / 50 questions`,
      earned: practiceTotal >= 50 && practiceSolved >= 50,
      route: '/examination-hall',
    },
    {
      title: 'Lab Midpoint',
      description: 'Complete at least half of the laboratory exercises.',
      detail: `${labCompleted} / ${Math.ceil(labTotal / 2)} exercises`,
      earned: labTotal > 0 && labCompleted >= Math.ceil(labTotal / 2),
      route: '/computer-lab',
    },
    {
      title: 'Playground Legend',
      description: 'Finish 50 Playground rounds.',
      detail: `${gamesPlayed} / 50 games`,
      earned: gamesPlayed >= 50,
      route: '/playground',
    },
    {
      title: 'Question Marathon',
      description: 'Answer 250 Playground questions.',
      detail: `${questionsAnswered} / 250 answers`,
      earned: questionsAnswered >= 250,
      route: '/playground',
    },
    {
      title: 'Precise Player',
      description: 'Reach at least 80% accuracy after answering 10 questions.',
      detail: `${accuracy}% accuracy · ${questionsAnswered} answers`,
      earned: questionsAnswered >= 10 && accuracy >= 80,
      route: '/playground',
    },
    {
      title: 'Long Streak',
      description: 'Get a streak of 15 correct answers.',
      detail: `Best streak: ${bestStreak} / 15`,
      earned: bestStreak >= 15,
      route: '/playground',
    },
    {
      title: 'Point Champion',
      description: 'Earn 1,000 Playground points in total.',
      detail: `${pointsEarned} / 1,000 points`,
      earned: pointsEarned >= 1000,
      route: '/playground',
    },
    {
      title: 'Pack Collector',
      description: 'Complete a round in at least three different topic packs.',
      detail: `${packsExplored} / 3 packs`,
      earned: packsExplored >= 3,
      route: '/playground',
    },
    {
      title: 'Well-Rounded Learner',
      description: 'Complete a Playground round in every topic pack.',
      detail: `${packsExplored} / ${playgroundPacks.length} packs`,
      earned: playgroundPacks.length > 0 && packsExplored >= playgroundPacks.length,
      route: '/playground',
    },
    ...playgroundPacks.map((pack) => {
      const packPlayed = Object.keys(personalBests).some((key) => key.startsWith(`${pack.id}:`))
      return {
        title: `${pack.title} Explorer`,
        description: `Complete a Playground round in the ${pack.title} pack.`,
        detail: packPlayed ? 'Pack explored' : 'Pack not played yet',
        earned: packPlayed,
        route: '/playground',
      }
    }),
  ]

  const earnedCount = achievements.filter((item) => item.earned).length
  const nextAchievement = achievements.find((item) => !item.earned)
  const completion = Math.round((earnedCount / achievements.length) * 100)

  return (
    <main className="pixel-page">
      <CampusPageHeader onBack={onBack} />

      <section className="pixel-page-content max-w-[1000px]">

        <div className="pixel-panel pixel-location-panel grid gap-5 p-4 sm:p-6">
          <div className="grid gap-3">
            <h1 className="pixel-title m-0">Achievement Hall</h1>
            <FirstTaskCard
              title={nextAchievement ? `Work toward ${nextAchievement.title}` : 'All badges earned!'}
              instruction={nextAchievement?.description || 'Keep learning with another practice question.'}
            >
              <button
                className="game-button-primary"
                type="button"
                onClick={() => nextAchievement ? onNavigate(nextAchievement.route) : onOpenExams?.()}
              >
                {nextAchievement?.action || ''} <ArrowRight size={16} aria-hidden="true" />
              </button>
            </FirstTaskCard>
          </div>

          <details className="pixel-disclosure">
           <summary>Explore progress and badges</summary>
          <PlayerBanner rank={practiceAchievements.rank} totals={practiceAchievements.totals} streak={practiceAchievements.streak} trophies={practiceAchievements.trophies} />
          <StatsStrip totals={practiceAchievements.totals} streak={practiceAchievements.streak} />

          <section className="grid gap-3" aria-label="Practice subjects">
            <h2 className="m-0 text-xl font-extrabold">Practice subjects</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {practiceAchievements.subjects.map((subject) => <SubjectShelf key={subject.id} subject={subject} />)}
            </div>
          </section>

          <BadgeGrid badges={practiceAchievements.badges} unlockedAt={practiceAchievements.unlockedAt} />

          <section className="pixel-info m-0 grid gap-1 text-sm" aria-label="How medals work">
            <strong>How medals work</strong>
            <p className="m-0 flex flex-wrap items-center gap-1">
              {(() => { const Icon = MEDALS.gold.icon; return <Icon size={16} aria-label="Gold medal" /> })()} Gold: solved within the par time ({minutes(PAR_TIME_MS.Easy)} Easy, {minutes(PAR_TIME_MS.Medium)} Medium, {minutes(PAR_TIME_MS.Hard)} Hard) without opening the example solution.
              {(() => { const Icon = MEDALS.silver.icon; return <Icon size={16} aria-label="Silver medal" /> })()} Silver: within double the par time, also without the solution.
              {(() => { const Icon = MEDALS.bronze.icon; return <Icon size={16} aria-label="Bronze medal" /> })()} Bronze: any other solve.
            </p>
            <p className="m-0">Only active time counts, so a long break will not ruin your record. Questions marked done by hand (HTML and CSS) are not timed.</p>
          </section>

          <div className="pixel-quest my-0">
            <strong>Achievement progress</strong>
            <span>{earnedCount} of {achievements.length} badges earned · {completion}% complete</span>
            <div className="mt-2 h-3 overflow-hidden border-2 border-[#1c2b4a] bg-white" role="progressbar" aria-label="Achievement progress" aria-valuemin={0} aria-valuemax={achievements.length} aria-valuenow={earnedCount}>
              <div className="h-full bg-[#ffd23f]" style={{ width: `${completion}%` }} />
            </div>
          </div>

          <motion.div
            className="grid gap-4 sm:grid-cols-2"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.035, delayChildren: 0.08 } },
            }}
          >
            {achievements.map((achievement) => (
              <motion.article
                key={achievement.title}
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  visible: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.32, ease: [0.22, 0.61, 0.36, 1] }}
                className={`grid gap-3 border-2 border-[#1c2b4a] p-4 ${
                  achievement.earned
                    ? 'bg-[#fff8df] shadow-[4px_4px_0_#1c2b4a]'
                    : 'bg-white opacity-75'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`grid size-[54px] place-items-center border-2 border-[#1c2b4a] text-xl font-extrabold ${
                      achievement.earned ? 'bg-[#ffd23f]' : 'bg-[#dce4ee] text-[#52627d]'
                    }`}
                    aria-hidden="true"
                  >
                      <AchievementIcon title={achievement.title} />
                  </div>
                  <div>
                    <h2 className="m-0 text-lg font-extrabold">{achievement.title}</h2>
                    <p className="m-0 mt-1 text-sm font-bold text-[#52627d]">{achievement.detail}</p>
                  </div>
                </div>
                <p className="m-0 text-sm leading-6">{achievement.description}</p>
                <button
                  className={achievement.earned ? 'game-button-primary justify-self-start' : 'game-button justify-self-start'}
                  type="button"
                  onClick={() => onNavigate(achievement.route)}
                >
                  {achievement.action || 'Work toward this badge'}
                </button>
              </motion.article>
            ))}
          </motion.div>
          </details>
        </div>
      </section>
    </main>
  )
}

export default AchievementHall