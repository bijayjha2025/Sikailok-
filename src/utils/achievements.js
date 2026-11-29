import { languages, difficulties } from '../content/runnerConfig.js'
import { BADGES, PAR_TIME_MS, RANKS } from '../content/achievementCatalog.js'
import { Crown, Medal, Trophy } from 'lucide-react'

export function formatDuration(ms) {
  if (ms == null) return '—'
  const seconds = Math.round(ms / 1000)
  if (seconds < 60) return `${seconds}s`
  const minutes = Math.floor(seconds / 60)
  if (minutes < 60) return `${minutes}m ${seconds % 60}s`
  return `${Math.floor(minutes / 60)}h ${minutes % 60}m`
}

export function medalFor(entry, difficulty) {
  if (!entry || entry.timeMs == null || entry.usedSolution) return 'bronze'
  const par = PAR_TIME_MS[difficulty]
  if (entry.timeMs <= par) return 'gold'
  if (entry.timeMs <= par * 2) return 'silver'
  return 'bronze'
}

const dayNumber = (value) => {
  const date = new Date(value)
  return Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000)
}

export function calculateStreaks(isoDates, now = new Date()) {
  const days = [...new Set(isoDates.map(dayNumber))].sort((a, b) => a - b)
  let best = 0
  let run = 0
  let previous = null
  for (const day of days) {
    run = previous !== null && day === previous + 1 ? run + 1 : 1
    best = Math.max(best, run)
    previous = day
  }
  const today = dayNumber(now)
  const last = days[days.length - 1]

  const current = days.length && (last === today || last === today - 1) ? run : 0
  return { current, best }
}

const emptyMedals = () => ({ gold: 0, silver: 0, bronze: 0 })
const average = (values) => (values.length ? values.reduce((a, b) => a + b, 0) / values.length : null)

export function computeAchievements(questions, entries, now = new Date()) {
  const byId = new Map(questions.map((q) => [q.id, q]))

  const solved = Object.entries(entries)
    .filter(([id]) => byId.has(id))
    .map(([id, entry]) => {
      const question = byId.get(id)
      return { id, entry, question, medal: medalFor(entry, question.difficulty) }
    })
  const solvedIds = new Set(solved.map((s) => s.id))

  const timed = solved.filter((s) => s.entry.timeMs != null)
  const fastest = timed.reduce((best, s) => (!best || s.entry.timeMs < best.entry.timeMs ? s : best), null)
  const medals = emptyMedals()
  solved.forEach((s) => { medals[s.medal] += 1 })
  const totalTimeMs = timed.reduce((sum, s) => sum + s.entry.timeMs, 0)
  const streak = calculateStreaks(solved.map((s) => s.entry.solvedAt), now)

  const totals = {
    solved: solved.length,
    total: questions.length,
    percent: questions.length ? Math.round((solved.length / questions.length) * 100) : 0,
    timedSolves: timed.length,
    totalTimeMs,
    averageMs: average(timed.map((s) => s.entry.timeMs)),
    fastest: fastest && { ms: fastest.entry.timeMs, title: fastest.question.title, language: fastest.question.language, difficulty: fastest.question.difficulty },
    medals,
  }

  const subjects = languages.map((language) => {
    const own = questions.filter((q) => q.language === language.id)
    const ownSolved = solved.filter((s) => s.question.language === language.id)
    const ownTimed = ownSolved.filter((s) => s.entry.timeMs != null)
    const quickest = ownTimed.reduce((best, s) => (!best || s.entry.timeMs < best.entry.timeMs ? s : best), null)

    const byDifficulty = Object.fromEntries(difficulties.map((level) => [
      level,
      {
        solved: ownSolved.filter((s) => s.question.difficulty === level).length,
        total: own.filter((q) => q.difficulty === level).length,
      },
    ]))

    const topicNames = [...new Set(own.map((q) => q.topic))]
    const topics = topicNames.map((topic) => {
      const inTopic = own.filter((q) => q.topic === topic)
      const done = inTopic.filter((q) => solvedIds.has(q.id)).length
      return { topic, solved: done, total: inTopic.length, earned: inTopic.length > 0 && done === inTopic.length }
    })

    const medalCount = emptyMedals()
    ownSolved.forEach((s) => { medalCount[s.medal] += 1 })

    return {
      id: language.id,
      label: language.label,
      solved: ownSolved.length,
      total: own.length,
      byDifficulty,
      fastest: quickest && { ms: quickest.entry.timeMs, title: quickest.question.title },
      averageMs: average(ownTimed.map((s) => s.entry.timeMs)),
      medals: medalCount,
      topics,
      earned: own.length > 0 && ownSolved.length === own.length,
    }
  })

  const trophies = [
    {
      id: 'trophy:grand', kind: 'grand', icon: Crown, title: 'Grand Champion',
      detail: 'Solve every question in the Examination Hall.',
      solved: solved.length, total: questions.length, earned: questions.length > 0 && solved.length === questions.length,
    },
    ...subjects.map((s) => ({
      id: `trophy:${s.id}`, kind: 'language', language: s.id, icon: Trophy, title: `${s.label} Champion`,
      detail: `Solve every ${s.label} question.`, solved: s.solved, total: s.total, earned: s.earned,
    })),
    ...subjects.flatMap((s) => s.topics.map((t) => ({
      id: `trophy:${s.id}:${t.topic}`, kind: 'topic', language: s.id, icon: Medal, title: `${t.topic} Master`,
      detail: `Solve every ${s.label} question in ${t.topic}.`, solved: t.solved, total: t.total, earned: t.earned,
    }))),
  ]

  const stats = {
    solved: solved.length,
    hardSolved: solved.filter((s) => s.question.difficulty === 'Hard').length,
    goldCount: medals.gold,
    hardGold: solved.filter((s) => s.question.difficulty === 'Hard' && s.medal === 'gold').length,
    cleanSolves: solved.filter((s) => !s.entry.usedSolution).length,
    flawlessSolves: solved.filter((s) => s.entry.timeMs != null && !s.entry.usedSolution && s.entry.failedRuns === 0).length,
    languagesStarted: subjects.filter((s) => s.solved > 0).length,
    bestStreak: streak.best,
    practiceMinutes: Math.floor(totalTimeMs / 60000),
  }
  const badges = BADGES.map((badge) => {
    const value = stats[badge.stat] ?? 0
    return { ...badge, progress: Math.min(value, badge.goal), earned: value >= badge.goal }
  })

  const rankIndex = RANKS.reduce((index, rank, i) => (solved.length >= rank.min ? i : index), 0)
  const next = RANKS[rankIndex + 1] ?? null
  const current = RANKS[rankIndex]
  const rank = {
    current,
    next,
    toNext: next ? next.min - solved.length : 0,
    progress: next ? (solved.length - current.min) / (next.min - current.min) : 1,
  }

  return { totals, streak, subjects, trophies, badges, stats, rank }
}