import { useCallback, useEffect, useState } from 'react'

const STORAGE_KEY = 'playground.progress.v1'

function emptyProgress() {
  return { personalBests: {}, gamesPlayed: 0, questionsAnswered: 0, correctAnswers: 0, pointsEarned: 0, bestStreak: 0 }
}

function loadProgress() {
  try {
    const raw = typeof window === 'undefined' ? null : window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return emptyProgress()
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return emptyProgress()

    return {
      ...emptyProgress(),
      ...parsed,
      personalBests: parsed.personalBests && typeof parsed.personalBests === 'object'
        ? parsed.personalBests
        : {},
    }
  } catch {
    return emptyProgress()
  }
}

export function usePlaygroundProgress() {
  const [progress, setProgress] = useState(loadProgress)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
    } catch {
    }
  }, [progress])

  const recordGame = useCallback(({ packId, difficulty, score, questionsAnswered, correctAnswers, bestStreak }) => {
    const key = `${packId}:${difficulty}`
    setProgress((previous) => ({
      ...previous,
      personalBests: {
        ...previous.personalBests,
        [key]: Math.max(previous.personalBests[key] || 0, score),
      },
      gamesPlayed: previous.gamesPlayed + 1,
      questionsAnswered: previous.questionsAnswered + questionsAnswered,
      correctAnswers: previous.correctAnswers + correctAnswers,
      pointsEarned: previous.pointsEarned + score,
      bestStreak: Math.max(previous.bestStreak, bestStreak),
    }))
  }, [])

  return { progress, recordGame }
}
