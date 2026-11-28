import { useCallback, useEffect, useMemo, useState } from 'react'

const STORAGE_KEY = 'examinationHall.progress.v1'//For now, later will add backend

function normaliseEntry(value) {
  if (typeof value === 'string') {
    return { solvedAt: value, timeMs: null, usedSolution: false, failedRuns: 0, solveCount: 1 }
  }
  if (!value || typeof value !== 'object') return null
  return {
    solvedAt: value.solvedAt ?? new Date().toISOString(),
    timeMs: typeof value.timeMs === 'number' ? value.timeMs : null,
    usedSolution: Boolean(value.usedSolution),
    failedRuns: Number(value.failedRuns) || 0,
    solveCount: Number(value.solveCount) || 1,
  }
}

function loadProgress() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : {}
    const entries = {}
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return entries
    Object.entries(parsed).forEach(([id, value]) => {
      const entry = normaliseEntry(value)
      if (entry) entries[id] = entry
    })
    return entries
  } catch {
    return {}
  }
}

function isBetter(attempt, saved) {
  if (attempt.timeMs == null) return false // an untimed re-mark never replaces a result
  if (saved.timeMs == null) return true
  if (attempt.usedSolution !== saved.usedSolution) return !attempt.usedSolution
  return attempt.timeMs < saved.timeMs
}

export function usePracticeProgress() {
  const [entries, setEntries] = useState(loadProgress)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries))
    } catch {
    }
  }, [entries])

  const solvedIds = useMemo(() => new Set(Object.keys(entries)), [entries])

  const recordSolve = useCallback((id, { timeMs = null, usedSolution = false, failedRuns = 0 } = {}) => {
    setEntries((previous) => {
      const attempt = { timeMs, usedSolution, failedRuns }
      const saved = previous[id]
      if (!saved) {
        return { ...previous, [id]: { solvedAt: new Date().toISOString(), ...attempt, solveCount: 1 } }
      }
      return {
        ...previous,
        [id]: {
          ...saved,
          solveCount: saved.solveCount + 1,
          ...(isBetter(attempt, saved) ? { timeMs, usedSolution } : {}),
        },
      }
    })
  }, [])

  const unmarkSolved = useCallback((id) => {
    setEntries((previous) => {
      if (!previous[id]) return previous
      const { [id]: _removed, ...rest } = previous
      return rest
    })
  }, [])

  const resetProgress = useCallback(() => setEntries({}), [])

  return { entries, solvedIds, recordSolve, unmarkSolved, resetProgress }
}