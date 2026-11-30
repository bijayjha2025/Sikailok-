import { useCallback, useEffect, useState } from 'react'
import { checkPlaygroundAnswer } from '../utils/playgroundAnswers'
import { createGameQuestions } from '../utils/playgroundGame'

const HINT_COST = 3

export function useGameSession() {
  const [session, setSession] = useState(null)

  useEffect(() => {
    if (!session?.isActive) return undefined

    const timer = window.setInterval(() => { setSession((current) => current?.isActive ? { ...current, elapsedSeconds: Math.floor((Date.now() - current.startedAt) / 1000) } : current)
    }, 1000)

    return () => window.clearInterval(timer)
  }, [session?.isActive, session?.startedAt])

  const startGame = useCallback(({ questions, seed, packId, packTitle, modeTitle, difficulty, challengeId = null }) => {
    const rounds = createGameQuestions(questions, seed)
    if (rounds.length === 0) return false

    setSession({ rounds, questionIndex: 0, score: 0, streak: 0, bestStreak: 0, correctAnswers: 0, elapsedSeconds: 0, startedAt: Date.now(), isActive: true, isComplete: false, currentAnswer: null, answeredCurrent: false, hintRevealed: false, feedback: null, result: null, packId, packTitle, modeTitle, difficulty, seed, challengeId,
    })
    return true
  }, [])

  const submitAnswer = useCallback((answer) => {
   setSession((current) => {
    if (!current?.isActive || current.answeredCurrent) return current
    
    const question = current.rounds[current.questionIndex]
    const correct = checkPlaygroundAnswer(question, answer)
    const streak = correct ? current.streak + 1 : 0
    const points = correct ? 10 * (1 + Math.floor(streak / 3)) : 0

    return { ...current, score: current.score + points, streak, bestStreak: Math.max(current.bestStreak, streak), correctAnswers: current.correctAnswers + Number(correct), answeredCurrent: correct, currentAnswer: answer,
    feedback: { correct, message: correct ? 'Correct!' : 'Not quite — give it another try.', explanation: question.explanation },
     }
   })
  }, [])

  const revealHint = useCallback(() => {
   setSession((current) => {
    if (!current?.isActive || current.hintRevealed) return current
    
    return { ...current, score: Math.max(0, current.score - HINT_COST), hintRevealed: true }
    })
  }, [])

  const nextQuestion = useCallback(() => {
   setSession((current) => {
    
    if (!current?.isActive || !current.answeredCurrent) return current

     const elapsedSeconds = Math.floor((Date.now() - current.startedAt) / 1000)
     const isLastQuestion = current.questionIndex === current.rounds.length - 1
     
     if (isLastQuestion) {
      return { ...current, elapsedSeconds, isActive: false, isComplete: true,
       result: { score: current.score, questionsAnswered: current.rounds.length, correctAnswers: current.correctAnswers, bestStreak: current.bestStreak, elapsedSeconds },
       }
     }

     return { ...current, questionIndex: current.questionIndex + 1, elapsedSeconds, currentAnswer: null, answeredCurrent: false, hintRevealed: false, feedback: null, }
    })
  }, [])

  const endSession = useCallback(() => setSession(null), [])

  return { session, currentQuestion: session?.rounds[session.questionIndex] || null,
    hintCost: HINT_COST, startGame, submitAnswer, revealHint, nextQuestion, endSession,
  }
}
