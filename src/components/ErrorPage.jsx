import { Component } from 'react'
import { motion } from 'motion/react'
import { ArrowLeft, BookOpen, ClipboardList, Code2, Compass, Gamepad2, RotateCcw } from 'lucide-react'
import CampusPageHeader from './CampusPageHeader.jsx'
import { useDocumentMeta } from '../hooks/useDocumentMeta.js'

const quickDestinations = [
  { label: 'Library', path: '/library', Icon: BookOpen },
  { label: 'Computer Lab', path: '/computer-lab', Icon: Code2 },
  { label: 'Exam Hall', path: '/examination-hall', Icon: ClipboardList },
  { label: 'Playground', path: '/playground', Icon: Gamepad2 },
]

function LostExplorerScene({ isRuntime }) {
 return (
  <div className="overflow-hidden border-[3px] border-[#1c2b4a] bg-[#7ec6f2] shadow-[5px_5px_0_rgba(28,43,74,0.2)]">
   <svg viewBox="0 0 280 210" className="block h-auto w-full" role="img" aria-label={isRuntime ? 'Sikailok explorer pausing beside a warning signpost' : 'Sikailok explorer looking at a crossroads signpost off the campus map'} shapeRendering="crispEdges">
    <rect width="280" height="210" fill="#7ec6f2" />
    <rect y="36" width="280" height="32" fill="#92d2f6" />
    <rect y="68" width="280" height="34" fill="#a8dff8" />
    <rect y="102" width="280" height="30" fill="#c3ebfb" />

    <rect x="220" y="22" width="22" height="22" fill="#ffd23f" />
    <rect x="224" y="26" width="14" height="14" fill="#ffe680" />

    <motion.g animate={{ x: [-8, 10, -8] }} transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}>
     <rect x="24" y="26" width="44" height="8" fill="#f6f9ff" />
     <rect x="32" y="18" width="28" height="8" fill="#f6f9ff" />
    </motion.g>
    
    <motion.g animate={{ x: [8, -10, 8] }} transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }} >
     <rect x="148" y="48" width="38" height="7" fill="#f6f9ff" />
     <rect x="156" y="42" width="22" height="6" fill="#f6f9ff" />
    </motion.g>

    <path d="M0 120 38 88 78 112 126 76 176 110 226 84 280 108V140H0Z" fill="#8fa8cc" />
    <path d="M0 132 48 106 96 128 152 98 206 126 254 104 280 116V150H0Z" fill="#6c86b0" />

    <rect y="134" width="280" height="76" fill="#6dbb58" />
    <rect y="134" width="280" height="4" fill="#7cbe8a" />

    <rect x="24" y="152" width="4" height="3" fill="#4f9b45" />
    <rect x="44" y="184" width="4" height="3" fill="#5aa94a" />
    <rect x="228" y="156" width="4" height="3" fill="#4f9b45" />
    <rect x="246" y="182" width="5" height="3" fill="#5aa94a" />
    <rect x="64" y="144" width="3" height="3" fill="#ffd23f" />
    <rect x="212" y="146" width="3" height="3" fill="#ff8fb8" />
    <rect x="30" y="190" width="3" height="3" fill="#fff" />

    <rect x="0" y="160" width="280" height="20" fill="#dcc796" />
    <rect x="0" y="160" width="280" height="2" fill="#b99a62" />
    <rect x="0" y="178" width="280" height="2" fill="#b99a62" />
    <rect x="116" y="134" width="26" height="76" fill="#dcc796" />
    <rect x="116" y="134" width="2" height="76" fill="#b99a62" />
    <rect x="140" y="134" width="2" height="76" fill="#b99a62" />
    
    <rect x="34" y="168" width="8" height="2" fill="#b99a62" />
    <rect x="82" y="172" width="6" height="2" fill="#c9b17c" />
    <rect x="188" y="166" width="9" height="2" fill="#b99a62" />
    <rect x="236" y="173" width="7" height="2" fill="#c9b17c" />

    <rect x="126" y="140" width="6" height="3" fill="#f5f0dc" opacity="0.9" />
    <rect x="126" y="148" width="6" height="3" fill="#f5f0dc" opacity="0.65" />
    <rect x="126" y="156" width="6" height="3" fill="#f5f0dc" opacity="0.4" />

    <rect x="18" y="120" width="5" height="22" fill="#6a4426" />
    <rect x="10" y="106" width="21" height="16" fill="#2f7d3a" />
    <rect x="14" y="100" width="13" height="8" fill="#3f9a4a" />
    <rect x="246" y="118" width="5" height="24" fill="#6a4426" />
    <rect x="238" y="104" width="21" height="16" fill="#2f7d3a" />
    <rect x="242" y="98" width="13" height="8" fill="#3f9a4a" />

    <rect x="172" y="152" width="20" height="4" fill="#00000022" />
    <rect x="179" y="102" width="6" height="52" fill="#6a4426" stroke="#1c2b4a" strokeWidth="2" />
     <path d="M156 112h29l6 7-6 7h-29z" fill="#f4edda" stroke="#1c2b4a" strokeWidth="2" />
     <g transform="rotate(6 184 132)">
      <path d="M168 128h32l7 7-7 7h-32z" fill="#ffd23f" stroke="#1c2b4a" strokeWidth="2" />
      <text x="185" y="139" fill="#1c2b4a" textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="10" fontWeight="900" >{isRuntime ? '!' : '?'}</text>
     </g>
     <text x="171" y="122" fill="#1c2b4a" textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="7" fontWeight="800" >CAMPUS</text>

     <ellipse cx="102" cy="176" rx="14" ry="3.5" fill="#00000026" />
      <rect x="86" y="142" width="10" height="16" fill="#8e44ad" stroke="#1c2b4a" strokeWidth="2" />
       <rect x="94" y="132" width="16" height="14" fill="#f0bd8a" stroke="#1c2b4a" strokeWidth="2" />
       <rect x="104" y="138" width="3" height="3" fill="#1c2b4a" />
       <rect x="92" y="124" width="20" height="8" fill="#2f5fa8" stroke="#1c2b4a" strokeWidth="2" />
       <rect x="106" y="128" width="9" height="4" fill="#2f5fa8" stroke="#1c2b4a" strokeWidth="2" />
       <rect x="98" y="126" width="6" height="3" fill="#ffd23f" />
       <rect x="94" y="146" width="16" height="16" fill="#ffd23f" stroke="#1c2b4a" strokeWidth="2" />
       <rect x="101" y="148" width="4" height="12" fill="#c0392b" />
       <rect x="95" y="162" width="6" height="12" fill="#243a6b" stroke="#1c2b4a" strokeWidth="2" />
       <rect x="103" y="162" width="6" height="12" fill="#243a6b" stroke="#1c2b4a" strokeWidth="2" />
       <rect x="94" y="172" width="8" height="4" fill="#1c2b4a" />
       <rect x="103" y="172" width="8" height="4" fill="#1c2b4a" />

        <motion.g animate={{ y: [0, -4, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }} >
         <path d="M102 104 109 111 102 118 95 111Z" fill={isRuntime ? '#f28c1a' : '#ffd23f'} stroke="#1c2b4a" strokeWidth="2" />
        </motion.g>

        <rect x="12" y="12" width="6" height="6" fill={isRuntime ? '#f28c1a' : '#ffd23f'} stroke="#1c2b4a" strokeWidth="1.5" />
        <text x="24" y="18" fill="#1c2b4a" fontFamily="ui-monospace, monospace" fontSize="8" fontWeight="900">
          {isRuntime ? 'SIGNAL LOST' : 'OFF THE MAP'}
        </text>
      </svg>
    </div>
  )
}

export function ErrorPage({ variant = 'not-found', path, error, onNavigate, onBack, onRetry }) {
  const isRuntime = variant === 'runtime'

  useDocumentMeta({
    title: isRuntime ? 'Unexpected Error | Sikailok Academy' : 'Page Not Found | Sikailok Academy',
    description: isRuntime
      ? 'An unexpected error interrupted this page on Sikailok Academy. Try again or return to the campus map.'
      : 'This page could not be found on Sikailok Academy. Return to the campus map to explore lessons, coding labs, exams, and games.',
    robots: 'noindex, follow',
  })

  const badgeText = isRuntime ? 'WAIT A SECOND' : 'OFF THE MAP'
  const displayCode = isRuntime ? 'ERR' : '404'
  const heading = isRuntime ? 'Something tripped up this page.' : 'Looks like you wandered off the map.'
  const description = isRuntime ? 'An unexpected error stopped this screen from loading. Try again, or head back to the campus map to keep learning.' : 'We could not find this stop at Sikailok Academy. It may have moved, or the address might have a small typo.'

  const goHome = () => {
    if (onNavigate) onNavigate('/')
    else window.location.assign('/')
  }

  const goBack = () => {
    if (window.history.length > 1) {
      window.history.back()
      return
    }
    if (onBack) onBack()
    else goHome()
  }

  return (
   <main className="pixel-page">
    <CampusPageHeader onBack={goHome} />
    
    <section className="pixel-page-content max-w-[960px]">
    <motion.div className="pixel-location-body site-page-panel relative p-4 pt-7 sm:p-8 sm:pt-9" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, ease: [0.2, 0.72, 0.2, 1] }} >
     <span aria-hidden="true" className={`absolute -top-[0.85rem] left-4 border border-[#1c2b4a]/70 px-2.5 py-0.5 font-mono text-[0.65rem] font-black tracking-[0.08em] text-[#1c2b4a] shadow-[0_4px_12px_rgba(28,43,74,0.22),inset_0_1px_rgba(255,255,255,0.55)] ${isRuntime ? 'bg-[#ffe0a3]' : 'bg-[#ffd23f]'}`} >{badgeText}</span>

     <div className="grid items-center gap-6 md:grid-cols-[1.15fr_0.85fr] md:gap-8">
      <div className="grid min-w-0 gap-4">
       <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span aria-hidden="true" className="select-none text-[clamp(3.25rem,11vw,5.25rem)] font-black leading-[0.9] tracking-tighter text-transparent [-webkit-text-stroke:2px_#1c2b4a] [filter:drop-shadow(4px_4px_0_#ffd23f)] sm:[-webkit-text-stroke:3px_#1c2b4a]" >
         {displayCode}
        </span>
        <span className="pixel-kicker">{isRuntime ? 'Unexpected error' : 'Page not found'}</span>
       </div>
       
       <h1 className="m-0 text-[clamp(1.5rem,4vw,2.2rem)] font-black leading-[1.12] tracking-tight text-[#1c2b4a]">{heading}</h1>
       <p className="m-0 max-w-xl text-[0.975rem] leading-7 text-[#52627d]">{description}</p>

       {!isRuntime && path ? (
        <p className="m-0 inline-flex w-fit max-w-full items-center gap-2 border border-dashed border-[#1c2b4a]/45 bg-[#fbf7e7] px-2.5 py-1.5 font-mono text-xs text-[#52627d] [overflow-wrap:anywhere]">
         <Compass size={14} className="shrink-0 text-[#9c7600]" aria-hidden="true" />
         <span>Route: {path}</span>
        </p>
       ) : null}

       <div className="flex flex-wrap gap-2.5 pt-1">
        {isRuntime && onRetry ? (
        <>
         <button className="game-button-primary" type="button" onClick={onRetry}>
          <RotateCcw size={16} aria-hidden="true" /> Try again
         </button>
         
         <button className="game-button" type="button" onClick={goHome}>
          <ArrowLeft size={16} aria-hidden="true" /> Return to campus
         </button>
        </>
        
       ) : (
        <>
         <button className="game-button-primary" type="button" onClick={goHome}>
          <Compass size={16} aria-hidden="true" /> Return to campus
         </button>
         
         <button className="game-button" type="button" onClick={goBack}>
          <ArrowLeft size={16} aria-hidden="true" /> Go back
         </button>
        </>
        )}
       </div>
       </div>

       <div className="min-w-0">
        <LostExplorerScene isRuntime={isRuntime} />
       </div>
      </div>

      {isRuntime && error?.message ? (
       <div className="mt-6 border-t-2 border-dashed border-[#1c2b4a]/20 pt-5">
        <details className="pixel-disclosure min-w-0 bg-[#fbf7e7]">
         <summary className="text-sm">Technical details</summary>
         <pre className="m-0 mt-3 overflow-x-auto border border-[#1c2b4a]/25 bg-white p-3 font-mono text-xs leading-5 text-[#1c2b4a]">{error.message}</pre>
        </details>
       </div>
       ) : !isRuntime ? (
       
       <nav aria-label="Popular campus destinations" className="mt-6 border-t-2 border-dashed border-[#1c2b4a]/20 pt-5" >
        <p className="pixel-kicker mb-3">Quick destinations</p>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {quickDestinations.map(({ label, path: destPath, Icon }) => (
         <button key={destPath} type="button" className="game-button w-full justify-start px-3 py-2 text-left text-xs font-bold  sm:text-sm" onClick={() => onNavigate?.(destPath)} >
          <Icon size={15} className="shrink-0 text-[#9c7600]" aria-hidden="true" />
          <span className="truncate">{label}</span>
         </button>
        ))}
        </div>
        </nav>
        ) : null}
       </motion.div>
      </section>
    </main>
  )
}

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { error: null }
  }

  static getDerivedStateFromError(error) {
    return { error }
  }

  handleRetry = () => {
    this.setState({ error: null })
  }

  render() {
    if (this.state.error) {
     return (
      <ErrorPage variant="runtime" error={this.state.error} onRetry={this.handleRetry} onNavigate={() => window.location.assign('/')} />
      )
    }

    return this.props.children
  }
}

export default ErrorPage