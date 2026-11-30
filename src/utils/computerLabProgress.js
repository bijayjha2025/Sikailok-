export function selectRandomExercise(exercises, completedIds = [], currentId = null, random = Math.random) {
  
  if (exercises.length === 0) return null

  const completed = new Set(completedIds)
  const available = exercises.filter((exercise) => !completed.has(exercise.id))
  const pool = available.length > 0 ? available : exercises
  const withoutCurrent = pool.filter((exercise) => exercise.id !== currentId)
  const candidates = withoutCurrent.length > 0 ? withoutCurrent : pool
  const randomIndex = Math.min(candidates.length - 1, Math.floor(random() * candidates.length))

  return candidates[randomIndex]
}
