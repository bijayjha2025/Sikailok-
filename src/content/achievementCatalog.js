import { languages } from './runnerConfig.js'
import { Code2, Crown, Dumbbell, EyeOff, Flame, Footprints, Globe2, Hash, Medal, Award, Mountain, Shield, Sparkles, Sprout, Star, Timer, Trophy, Zap, } from 'lucide-react'
import { SiCss, SiHtml5, SiMysql, SiPython } from 'react-icons/si'

export const PAR_TIME_MS = {
  Easy: 2 * 60 * 1000,
  Medium: 5 * 60 * 1000,
  Hard: 10 * 60 * 1000,
}

export const MEDALS = {
  gold: { icon: Trophy, label: 'Gold' },
  silver: { icon: Award, label: 'Silver' },
  bronze: { icon: Medal, label: 'Bronze' },
}

export const IDLE_CAP_MS = 2 * 60 * 1000

export const RANKS = [
  { min: 0, icon: Sprout, title: 'Rookie' },
  { min: 5, icon: Shield, title: 'Apprentice' },
  { min: 25, icon: Code2, title: 'Coder' },
  { min: 60, icon: Zap, title: 'Pro' },
  { min: 120, icon: Flame, title: 'Expert' },
  { min: 200, icon: Crown, title: 'Master' },
]

export const LANGUAGE_ICONS = { python: SiPython, html: SiHtml5, css: SiCss, sql: SiMysql }

export const BADGES = [
  { id: 'first-steps', icon: Footprints, title: 'First Steps', description: 'Solve your first question.', stat: 'solved', goal: 1 },
  { id: 'ten-down', icon: Hash, title: 'Ten Down', description: 'Solve 10 questions.', stat: 'solved', goal: 10 },
  { id: 'half-century', icon: Star, title: 'Half Century', description: 'Solve 50 questions.', stat: 'solved', goal: 50 },
  { id: 'century', icon: Trophy, title: 'Century', description: 'Solve 100 questions.', stat: 'solved', goal: 100 },
  { id: 'hard-hitter', icon: Dumbbell, title: 'Hard Hitter', description: 'Solve 10 Hard questions.', stat: 'hardSolved', goal: 10 },
  { id: 'speed-demon', icon: Zap, title: 'Speed Demon', description: 'Earn a gold medal on a Hard question.', stat: 'hardGold', goal: 1 },
  { id: 'gold-rush', icon: Medal, title: 'Gold Rush', description: 'Earn 10 gold medals.', stat: 'goldCount', goal: 10 },
  { id: 'no-peeking', icon: EyeOff, title: 'No Peeking', description: 'Solve 10 questions without opening the example solution.', stat: 'cleanSolves', goal: 10 },
  { id: 'flawless', icon: Sparkles, title: 'Flawless', description: 'Solve 10 questions on your very first run.', stat: 'flawlessSolves', goal: 10 },
  { id: 'polyglot', icon: Globe2, title: 'Polyglot', description: 'Solve at least one question in every language.', stat: 'languagesStarted', goal: languages.length },
  { id: 'on-a-roll', icon: Flame, title: 'Three-Day Streak', description: 'Practice 3 days in a row.', stat: 'bestStreak', goal: 3 },
  { id: 'unstoppable', icon: Mountain, title: 'Seven-Day Streak', description: 'Practice 7 days in a row.', stat: 'bestStreak', goal: 7 },
  { id: 'marathon', icon: Timer, title: 'Marathon', description: 'Spend 60 minutes solving questions.', stat: 'practiceMinutes', goal: 60 },
]
