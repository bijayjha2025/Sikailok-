import { createGameSeed } from './playgroundGame'

export const MAX_CHALLENGE_RESULTS = 12

export function createChallengeSeed() {
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    const values = new Uint32Array(4)
    crypto.getRandomValues(values)
    return Array.from(values, (value) => value.toString(36)).join('-')
  }

  return createGameSeed()
}

export function createPlaygroundLink(challenge, results = [], currentUrl = window.location.href) {
  const url = new URL(currentUrl)
  url.search = ''
  url.hash = ''
  url.searchParams.set('challenge', challenge.seed)
  url.searchParams.set('pack', challenge.packId)
  url.searchParams.set('mode', challenge.modeId)
  url.searchParams.set('difficulty', challenge.difficulty)

  if (results.length > 0) {
    url.searchParams.set('results', JSON.stringify(results))
  }

  return url.toString()
}

function isValidResult(result) {
  return result
    && typeof result.id === 'string'
    && result.id.length <= 128
    && typeof result.player === 'string'
    && result.player.trim().length > 0
    && result.player.length <= 40
    && Number.isSafeInteger(result.score)
    && result.score >= 0
    && Number.isSafeInteger(result.correctAnswers)
    && result.correctAnswers >= 0
    && Number.isSafeInteger(result.questionsAnswered)
    && result.questionsAnswered > 0
    && result.correctAnswers <= result.questionsAnswered
    && Number.isSafeInteger(result.elapsedSeconds)
    && result.elapsedSeconds >= 0
}

export function readPlaygroundLink(search, { packs, modes, difficulties }) {
  const params = new URLSearchParams(search)
  const seed = params.get('challenge')
  const hasResultList = params.has('results')

  if (!params.has('challenge') && !hasResultList) {
    return { challenge: null, results: [], error: null }
  }

  const packId = params.get('pack')
  const modeId = params.get('mode')
  const difficulty = params.get('difficulty')
  const challengeIsValid = typeof seed === 'string'
    && /^[a-zA-Z0-9-]{1,128}$/.test(seed)
    && packs.some((pack) => pack.id === packId)
    && modes.some((mode) => mode.id === modeId)
    && difficulties.includes(difficulty)

  if (!challengeIsValid) {
    return { challenge: null, results: [], error: 'This challenge link is invalid or incomplete.' }
  }

  const challenge = { seed, packId, modeId, difficulty }
  if (!hasResultList) return { challenge, results: [], error: null }

  try {
    const rawResults = params.get('results')
    if (!rawResults || rawResults.length > 12000) throw new Error('Invalid result list')
    const results = JSON.parse(rawResults)
    if (!Array.isArray(results) || results.length > MAX_CHALLENGE_RESULTS || !results.every(isValidResult)) {
      throw new Error('Invalid result list')
    }

    return { challenge, results, error: null }
  } catch {
    return { challenge, results: [], error: 'The result list in this link is invalid.' }
  }
}
