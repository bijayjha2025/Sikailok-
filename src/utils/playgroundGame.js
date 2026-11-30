function hashSeed(seed) {
  const text = String(seed)
  let hash = 2166136261

  for (let index = 0; index < text.length; index += 1) {
    hash ^= text.charCodeAt(index)
    hash = Math.imul(hash, 16777619)
  }

  return hash >>> 0
}

function createRandom(seed) {
  let state = hashSeed(seed)

  return () => {
    state += 0x6D2B79F5
    let value = state
    value = Math.imul(value ^ (value >>> 15), value | 1)
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61)
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296
  }
}

export function shuffleWithSeed(items, seed) {
  const shuffled = [...items]
  const random = createRandom(seed)

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1))
    ;[shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]]
  }

  return shuffled
}

export function createGameQuestions(questions, seed) {
  const shuffled = shuffleWithSeed(questions, `${seed}:questions`)

  return shuffled.map((question) => ({
    ...question,
    ...(question.options ? { options: shuffleWithSeed(question.options, `${seed}:${question.id}:options`) } : {}),
    ...(question.steps ? { steps: shuffleWithSeed(question.steps, `${seed}:${question.id}:steps`) } : {}),
    ...(question.rightItems ? { rightItems: shuffleWithSeed(question.rightItems, `${seed}:${question.id}:right-items`) } : {}),
  }))
}

export function createGameSeed() {
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    const values = new Uint32Array(1)
    crypto.getRandomValues(values)
    return values[0].toString(36)
  }

  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`
}
