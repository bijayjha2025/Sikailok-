function normalizeText(value) {
  return typeof value === 'string'
    ? value.replace(/\r\n/g, '\n').split('\n').map((line) => line.trim()).join('\n').trim()
    : ''
}

function sameOrder(left, right) {
  return Array.isArray(left)
    && Array.isArray(right)
    && left.length === right.length
    && left.every((value, index) => value === right[index])
}

function samePairs(answer, expected) {
  if (!answer || typeof answer !== 'object' || Array.isArray(answer)) return false
  const expectedKeys = Object.keys(expected)
  const answerKeys = Object.keys(answer)
  return expectedKeys.length === answerKeys.length
    && expectedKeys.every((key) => answer[key] === expected[key])
}

export function checkMcqAnswer(question, answer) {
  return question.type === 'mcq' && answer === question.answerId
}

export function checkTrueFalseAnswer(question, answer) {
  return question.type === 'truefalse' && typeof answer === 'boolean' && answer === question.answer
}

export function checkSpotbugAnswer(question, answer) {
  return question.type === 'spotbug' && answer === question.buggyLineId
}

export function checkPredictAnswer(question, answer) {
  return question.type === 'predict'
    && normalizeText(answer) === normalizeText(question.answer)
}

export function checkSequenceAnswer(question, answer) {
  return question.type === 'sequence' && sameOrder(answer, question.correctOrder)
}

export function checkMatchAnswer(question, answer) {
  if (question.type !== 'match') return false
  const expected = Object.fromEntries(question.pairs.map(({ leftId, rightId }) => [leftId, rightId]))
  return samePairs(answer, expected)
}

export function checkFlowchartAnswer(question, answer) {
  return question.type === 'flowchart' && samePairs(answer, question.answers)
}

const checkers = {mcq: checkMcqAnswer, truefalse: checkTrueFalseAnswer, spotbug: checkSpotbugAnswer, predict: checkPredictAnswer, sequence: checkSequenceAnswer, match: checkMatchAnswer, flowchart: checkFlowchartAnswer,
}

export function checkPlaygroundAnswer(question, answer) {
  return checkers[question.type]?.(question, answer) ?? false
}