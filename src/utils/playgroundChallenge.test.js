import { describe, expect, it } from 'vitest'
import { createPlaygroundLink, MAX_CHALLENGE_RESULTS, readPlaygroundLink } from './playgroundChallenge.js'

const validationOptions = {
  packs: [{ id: 'python' }],
  modes: [{ id: 'quick-quiz' }],
  difficulties: ['Easy', 'Medium', 'Hard'],
}

describe('playground challenge links', () => {
  it('round-trips valid challenge details and shared results', () => {
    const link = createPlaygroundLink({
      seed: 'seed-123',
      packId: 'python',
      modeId: 'quick-quiz',
      difficulty: 'Easy',
    }, [{
      id: 'result-1',
      player: 'Asha',
      score: 20,
      correctAnswers: 2,
      questionsAnswered: 2,
      elapsedSeconds: 30,
    }], 'https://academy.example/playground')

    const result = readPlaygroundLink(new URL(link).search, validationOptions)

    expect(result.error).toBeNull()
    expect(result.challenge).toEqual({
      seed: 'seed-123',
      packId: 'python',
      modeId: 'quick-quiz',
      difficulty: 'Easy',
    })
    expect(result.results).toHaveLength(1)
  })

  it('rejects invalid challenge settings and excessive result lists', () => {
    const invalidSettings = readPlaygroundLink(
      '?challenge=seed&pack=unknown&mode=quick-quiz&difficulty=Easy',
      validationOptions,
    )
    expect(invalidSettings.error).toContain('invalid or incomplete')

    const excessiveResults = Array.from({ length: MAX_CHALLENGE_RESULTS + 1 }, (_, index) => ({
      id: `result-${index}`,
      player: 'Asha',
      score: 10,
      correctAnswers: 1,
      questionsAnswered: 1,
      elapsedSeconds: 10,
    }))
    const link = createPlaygroundLink({
      seed: 'seed-123',
      packId: 'python',
      modeId: 'quick-quiz',
      difficulty: 'Easy',
    }, excessiveResults, 'https://academy.example/playground')

    expect(readPlaygroundLink(new URL(link).search, validationOptions).error)
      .toContain('result list')
  })
})
