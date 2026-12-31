import { useState } from 'react'
import { practiceQuestions } from '../content/questionBank/index.js'
import { findFixExercises, dryRunExercises } from '../content/computerLabExercises.js'
import { projectExercises, dataLabExercises } from '../content/computerLabPracticalExercises.js'
import { examExercises } from '../content/computerLabExamExercises.js'
import { playgroundPacks } from '../content/playgroundQuestions.js'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, Award, BadgeCheck, BookMarked, BookOpen, Brain, Bug, CheckCircle2, Code2, CircleDollarSign, Coins, Compass, Cpu, Crown, Crosshair, Database, Flame, FlaskConical, Gamepad2, Gem, Gauge, Globe2, GraduationCap, Lightbulb, Medal, Microscope, Layers3, Network, Percent, Rocket, ShieldCheck, Target, TrendingUp, Star, Trophy, UserRound, Zap } from 'lucide-react'
import { MEDALS, PAR_TIME_MS } from '../content/achievementCatalog.js'
import { usePracticeProgress } from '../hooks/usePracticeProgress.js'
import { useAchievements } from '../hooks/useAchievements.js'
import { useDocumentMeta } from '../hooks/useDocumentMeta.js'
import CampusPageHeader from '../components/CampusPageHeader.jsx'
import { CampusEmblem } from '../components/CampusScenes.jsx'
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

const TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'subjects', label: 'Subjects' },
  { id: 'badges', label: 'Badges' },
]

const routeLabels = {
  '/main-school': 'Main School',
  '/examination-hall': 'Practice',
  '/computer-lab': 'Computer Lab',
  '/playground': 'Playground',
}

function AchievementHall({ onBack, onNavigate, onOpenExams }) {
  useDocumentMeta({
    title: 'Achievement Hall — Progress & Badges | Sikailok Academy',
    description: 'Track your coding progress, earned badges, subject medals, streaks, and campus milestones across Sikailok Academy.',
  })

  const [activeTab, setActiveTab] = useState('overview')
  const [badgeGroup, setBadgeGroup] = useState('campus')
  const [campusFilter, setCampusFilter] = useState('all')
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
    ...examExercises,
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
      action: 'Main School',
      route: '/main-school',
    },
    {
      title: 'Goal Setter',
      description: 'Save a learning goal in your student profile.',
      detail: profileGoalSaved ? 'Learning goal saved' : 'Add a goal to your profile',
      earned: profileGoalSaved,
      action: 'Edit Profile',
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
  const visibleCampusBadges = achievements.filter((item) => (
    campusFilter === 'all' || (campusFilter === 'earned') === item.earned
  ))

  return (
    <main className="pixel-page">
      <CampusPageHeader onBack={onBack} />

      <section className="pixel-page-content max-w-[1000px]">

        <div className="pixel-panel pixel-location-panel grid gap-4 p-3.5 sm:gap-5 sm:p-6">
          <div className="grid gap-3">
            <div className="flex items-center gap-4">
              <CampusEmblem variant="achievement-hall" />
              <div className="min-w-0">
                <p className="pixel-kicker">Progress</p>
                <h1 className="pixel-title m-0">Achievement Hall</h1>
              </div>
            </div>
            <FirstTaskCard
              title={nextAchievement ? `Work toward ${nextAchievement.title}` : 'All badges earned!'}
              instruction={nextAchievement?.description || 'Keep learning with another practice question.'}
            >
              <button
                className="game-button-primary"
                type="button"
                onClick={() => nextAchievement ? onNavigate(nextAchievement.route) : onOpenExams?.()}
              >
                {nextAchievement ? (nextAchievement.action || routeLabels[nextAchievement.route] || 'Continue') : 'Practice'} <ArrowRight size={16} aria-hidden="true" />
              </button>
            </FirstTaskCard>
          </div>

          <div className="flex flex-wrap gap-1.5 border-b-2 border-[#1c2b4a]/20 pb-3" role="tablist" aria-label="Achievement sections">
            {TABS.map((tab) => {
              const selected = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative inline-flex min-h-9 cursor-pointer items-center justify-center rounded-[4px] border px-3.5 py-1.5 text-sm font-bold leading-5 transition-colors ${
                    selected
                      ? 'border-[#1c2b4a] text-[#1c2b4a]'
                      : 'border-transparent bg-white/60 text-[#52627d] hover:border-[#1c2b4a]/40 hover:text-[#1c2b4a]'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="achievement-tab-pill"
                      className="absolute inset-0 -z-0 rounded-[2px] bg-[#ffd23f]"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              )
            })}
          </div>

          <AnimatePresence mode="wait" initial={false}>
            {activeTab === 'overview' && (
              <motion.div
                key="tab-overview"
                role="tabpanel"
                aria-label="Overview"
                className="grid gap-4"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.2, 0.72, 0.2, 1] }}
              >
                <PlayerBanner rank={practiceAchievements.rank} totals={practiceAchievements.totals} streak={practiceAchievements.streak} trophies={practiceAchievements.trophies} />
                <StatsStrip totals={practiceAchievements.totals} streak={practiceAchievements.streak} />

                <div className="pixel-quest my-0">
                  <strong>Campus milestones</strong>
                  <span>{earnedCount} of {achievements.length} badges earned · {completion}% complete</span>
                  <div className="mt-2 h-3 overflow-hidden border-2 border-[#1c2b4a] bg-white" role="progressbar" aria-label="Achievement progress" aria-valuemin={0} aria-valuemax={achievements.length} aria-valuenow={earnedCount}>
                    <motion.div
                      className="h-full bg-[#ffd23f]"
                      initial={false}
                      animate={{ width: `${completion}%` }}
                      transition={{ duration: 0.45, ease: [0.2, 0.72, 0.2, 1] }}
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'subjects' && (
              <motion.div
                key="tab-subjects"
                role="tabpanel"
                aria-label="Subjects"
                className="grid gap-4"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.2, 0.72, 0.2, 1] }}
              >
                <div className="grid gap-4 md:grid-cols-2">
                  {practiceAchievements.subjects.map((subject) => <SubjectShelf key={subject.id} subject={subject} />)}
                </div>

                <details className="pixel-disclosure">
                  <summary>How medals work</summary>
                  <div className="mt-3 grid gap-1.5 text-sm">
                    <p className="m-0 flex flex-wrap items-center gap-1">
                      {(() => { const Icon = MEDALS.gold.icon; return <Icon size={16} aria-label="Gold medal" /> })()} Gold: within par time ({minutes(PAR_TIME_MS.Easy)} Easy, {minutes(PAR_TIME_MS.Medium)} Medium, {minutes(PAR_TIME_MS.Hard)} Hard) without opening the solution.
                    </p>
                    <p className="m-0 flex flex-wrap items-center gap-1">
                      {(() => { const Icon = MEDALS.silver.icon; return <Icon size={16} aria-label="Silver medal" /> })()} Silver: within double the par time, without the solution.
                    </p>
                    <p className="m-0 flex flex-wrap items-center gap-1">
                      {(() => { const Icon = MEDALS.bronze.icon; return <Icon size={16} aria-label="Bronze medal" /> })()} Bronze: any other solve.
                    </p>
                    <p className="m-0 text-slate-600">Only active time counts. Untimed questions (HTML and CSS) are marked done by hand.</p>
                  </div>
                </details>
              </motion.div>
            )}

            {activeTab === 'badges' && (
              <motion.div
                key="tab-badges"
                role="tabpanel"
                aria-label="Badges"
                className="grid gap-4"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.2, 0.72, 0.2, 1] }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-2" role="group" aria-label="Badge category">
                    <button
                      type="button"
                      className={badgeGroup === 'campus' ? 'game-button-primary' : 'game-button'}
                      aria-pressed={badgeGroup === 'campus'}
                      onClick={() => setBadgeGroup('campus')}
                    >
                      Campus ({earnedCount}/{achievements.length})
                    </button>
                    <button
                      type="button"
                      className={badgeGroup === 'practice' ? 'game-button-primary' : 'game-button'}
                      aria-pressed={badgeGroup === 'practice'}
                      onClick={() => setBadgeGroup('practice')}
                    >
                      Practice ({practiceAchievements.badges.filter((b) => b.earned).length}/{practiceAchievements.badges.length})
                    </button>
                  </div>

                  {badgeGroup === 'campus' && (
                    <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter campus badges">
                      {[
                        { id: 'all', label: 'All' },
                        { id: 'earned', label: 'Earned' },
                        { id: 'locked', label: 'Locked' },
                      ].map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          className={campusFilter === item.id ? 'game-button-primary' : 'game-button'}
                          aria-pressed={campusFilter === item.id}
                          onClick={() => setCampusFilter(item.id)}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {badgeGroup === 'practice' ? (
                  <BadgeGrid badges={practiceAchievements.badges} unlockedAt={practiceAchievements.unlockedAt} />
                ) : visibleCampusBadges.length === 0 ? (
                  <p className="pixel-info m-0">No campus badges in this filter yet.</p>
                ) : (
                  <div className="grid gap-x-8 sm:grid-cols-2">
                    {visibleCampusBadges.map((achievement, index) => (
                      <motion.article
                        key={achievement.title}
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.1 }}
                        transition={{ duration: 0.25, delay: (index % 2) * 0.04, ease: [0.22, 0.61, 0.36, 1] }}
                        className="grid grid-cols-[3rem_minmax(0,1fr)] items-center gap-x-3 gap-y-2 border-b border-[#1c2b4a]/20 py-4 sm:grid-cols-[3rem_minmax(0,1fr)_auto]"
                      >
                        <div
                          className={`grid size-12 shrink-0 place-items-center ${
                            achievement.earned ? 'text-[#9c7600]' : 'text-[#52627d] opacity-50'
                          }`}
                          aria-hidden="true"
                        >
                          <AchievementIcon title={achievement.title} />
                        </div>
                        <div className="min-w-0">
                          <h2 className="m-0 text-base font-extrabold">{achievement.title}</h2>
                          <p className="m-0 mt-0.5 text-xs font-bold text-[#52627d]">{achievement.detail}</p>
                          <p className="m-0 mt-1 text-sm leading-5">{achievement.description}</p>
                        </div>
                        <button
                          className={`col-span-2 justify-self-start sm:col-span-1 ${achievement.earned ? 'game-button-primary' : 'game-button'}`}
                          type="button"
                          onClick={() => onNavigate(achievement.route)}
                        >
                          {achievement.action || routeLabels[achievement.route] || 'Go'} <ArrowRight size={14} aria-hidden="true" />
                        </button>
                      </motion.article>
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </main>
  )
}

export default AchievementHall