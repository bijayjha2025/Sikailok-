import { useCallback, useEffect, useMemo, useState } from 'react'
import { computeAchievements } from '../utils/achievements.js'

const UNLOCK_KEY = 'examinationHall.unlocks.v1'

function loadUnlocks() {
  try {
    const raw = window.localStorage.getItem(UNLOCK_KEY)
    const parsed = raw ? JSON.parse(raw) : null
    return parsed && typeof parsed === 'object' ? parsed : null
  } catch {
    return null
  }
}

export function useAchievements(questions, entries) {
  const summary = useMemo(() => computeAchievements(questions, entries), [questions, entries])
  const [unlockedAt, setUnlockedAt] = useState(() => {
    const known = loadUnlocks() ?? {}
    const fresh = [...summary.badges, ...summary.trophies].filter((award) => award.earned && !known[award.id])
    if (fresh.length === 0) return known
    const stamp = new Date().toISOString()
    return { ...known, ...Object.fromEntries(fresh.map((award) => [award.id, stamp])) }
  })
  const [queue, setQueue] = useState([])

  const freshAwards = useMemo(
    () => [...summary.badges, ...summary.trophies].filter((award) => award.earned && !unlockedAt[award.id]),
    [summary, unlockedAt],
  )

  useEffect(() => {
    if (freshAwards.length === 0) return undefined
    const timer = window.setTimeout(() => {
      const stamp = new Date().toISOString()
      setUnlockedAt((known) => ({ ...known, ...Object.fromEntries(freshAwards.map((award) => [award.id, stamp])) }))
      setQueue((current) => [...current, ...freshAwards])
    }, 0)
    return () => window.clearTimeout(timer)
  }, [freshAwards])

  useEffect(() => {
    try {
      window.localStorage.setItem(UNLOCK_KEY, JSON.stringify(unlockedAt))
    } catch {
    }
  }, [unlockedAt])

  const dismissToast = useCallback(() => setQueue((current) => current.slice(1)), [])

  return { ...summary, unlockedAt, toast: queue[0] ?? null, dismissToast }
}