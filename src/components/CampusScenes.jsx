import { motion } from 'motion/react'

function SceneFrame({ label, children, viewBox = '0 0 280 190' }) {
  return (
    <div className="overflow-hidden border-[3px] border-[#1c2b4a] bg-[#7ec6f2] shadow-[5px_5px_0_rgba(28,43,74,0.2)]">
     <svg viewBox={viewBox} className="block h-auto w-full" role="img" aria-label={label}
        shapeRendering="crispEdges">
        {children}
      </svg>
    </div>
  )
}

function CornerTag({ text }) {
  return (
    <g>
      <text x="12" y="18" fill="#1c2b4a" fontFamily="ui-monospace, monospace" fontSize="8" fontWeight="900">
        {text}
      </text>
    </g>
  )
}

export function PrivacyDeskScene() {
  return (
    <SceneFrame label="A quiet study desk with a laptop and a locked notebook kept safely on your own device">
      {/* Room wall & sunny window */}
      <rect width="280" height="190" fill="#efe6cf" />
      <rect y="138" width="280" height="52" fill="#dfd2b3" />
      <rect y="136" width="280" height="2" fill="#c3b491" />

      {/* Window */}
      <rect x="164" y="22" width="90" height="68" fill="#7ec6f2" stroke="#1c2b4a" strokeWidth="3" />
      <rect x="167" y="44" width="84" height="20" fill="#a8dff8" />
      <rect x="167" y="64" width="84" height="23" fill="#c8ecfc" />
      <rect x="224" y="30" width="14" height="14" fill="#ffd23f" />
      <motion.g animate={{ x: [-4, 6, -4] }} transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}>
        <rect x="176" y="36" width="24" height="6" fill="#f7fbff" />
        <rect x="182" y="31" width="12" height="5" fill="#f7fbff" />
      </motion.g>
      {/* Distant hills inside window */}
      <rect x="167" y="74" width="84" height="13" fill="#6dbb58" />
      <rect x="175" y="68" width="24" height="8" fill="#4f9b45" />
      <rect x="164" y="55" width="90" height="3" fill="#1c2b4a" />
      <rect x="208" y="22" width="3" height="68" fill="#1c2b4a" />
      <rect x="158" y="90" width="102" height="6" fill="#fbf7e7" stroke="#1c2b4a" strokeWidth="2" />

      {/* Framed campus pennant on wall */}
      <rect x="26" y="44" width="34" height="26" fill="#fbf7e7" stroke="#1c2b4a" strokeWidth="2" />
      <rect x="31" y="49" width="24" height="10" fill="#7ec6f2" />
      <rect x="31" y="59" width="24" height="6" fill="#6dbb58" />
      <rect x="39" y="53" width="8" height="8" fill="#d8795b" />
      <rect x="26" y="40" width="6" height="4" fill="#1c2b4a" opacity="0.2" />

      {/* Desk top & legs */}
      <rect x="18" y="128" width="244" height="14" fill="#b78353" stroke="#1c2b4a" strokeWidth="2.5" />
      <rect x="20" y="130" width="240" height="3" fill="#cc9a69" />
      <rect x="30" y="142" width="12" height="48" fill="#8b5e36" stroke="#1c2b4a" strokeWidth="2.5" />
      <rect x="238" y="142" width="12" height="48" fill="#8b5e36" stroke="#1c2b4a" strokeWidth="2.5" />
      <rect x="42" y="142" width="196" height="12" fill="#714a28" opacity="0.22" />

      {/* Potted plant on left */}
      <rect x="34" y="110" width="24" height="18" fill="#d8795b" stroke="#1c2b4a" strokeWidth="2" />
      <rect x="31" y="106" width="30" height="5" fill="#e58f73" stroke="#1c2b4a" strokeWidth="2" />
      <rect x="44" y="88" width="4" height="18" fill="#4f9b45" />
      <rect x="34" y="92" width="10" height="8" fill="#6dbb58" stroke="#1c2b4a" strokeWidth="1.5" />
      <rect x="48" y="86" width="10" height="8" fill="#6dbb58" stroke="#1c2b4a" strokeWidth="1.5" />
      <rect x="40" y="79" width="12" height="8" fill="#7ed068" stroke="#1c2b4a" strokeWidth="1.5" />

      {/* Laptop */}
      <rect x="86" y="78" width="84" height="50" fill="#1c2b4a" />
      <rect x="91" y="83" width="74" height="40" fill="#f0f7e9" />
      {/* Mini browser bars on laptop screen */}
      <rect x="95" y="88" width="30" height="4" fill="#1c2b4a" opacity="0.7" />
      <rect x="95" y="96" width="44" height="3" fill="#8fa88a" />
      <rect x="95" y="102" width="36" height="3" fill="#8fa88a" />
      <rect x="95" y="110" width="24" height="7" fill="#ffd23f" stroke="#1c2b4a" strokeWidth="1.2" />
      {/* Check badge on screen */}
      <rect x="145" y="96" width="14" height="14" fill="#4f9e56" stroke="#1c2b4a" strokeWidth="1.5" />
      <path d="M148 103l3 3 5-6" fill="none" stroke="#fff" strokeWidth="2" />
      {/* Laptop base */}
      <path d="M74 128h108l6 6H68z" fill="#8fa8cc" stroke="#1c2b4a" strokeWidth="2" />
      <rect x="116" y="128" width="24" height="3" fill="#1c2b4a" />

      {/* Locked yellow notebook sitting right next to laptop */}
      <rect x="190" y="92" width="38" height="36" fill="#ffd23f" stroke="#1c2b4a" strokeWidth="2.5" />
      <rect x="190" y="92" width="7" height="36" fill="#e2b422" stroke="#1c2b4a" strokeWidth="2" />
      <rect x="202" y="100" width="18" height="3" fill="#1c2b4a" opacity="0.3" />
      <rect x="202" y="106" width="14" height="3" fill="#1c2b4a" opacity="0.3" />
      {/* Padlock hovering gently over notebook */}
      <motion.g animate={{ y: [0, -3, 0] }} transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}>
        <path d="M206 78v-6a5 5 0 0 1 10 0v6" fill="none" stroke="#1c2b4a" strokeWidth="2.5" />
        <rect x="202" y="77" width="18" height="14" fill="#fbf7e7" stroke="#1c2b4a" strokeWidth="2" />
        <rect x="210" y="82" width="2" height="5" fill="#1c2b4a" />
      </motion.g>

      {/* Mug */}
      <rect x="238" y="114" width="14" height="14" fill="#fbf7e7" stroke="#1c2b4a" strokeWidth="2" />
      <path d="M252 117h5v7h-5" fill="none" stroke="#1c2b4a" strokeWidth="2" />
      <rect x="240" y="116" width="10" height="3" fill="#9b6248" />

      <CornerTag text="LOCAL ONLY" />
    </SceneFrame>
  )
}

export function CopyrightStampScene() {
  return (
    <SceneFrame label="An open sketchbook, rubber stamp, and pencil representing Sikailok Academy's original work and sharing rules">
      <rect width="280" height="190" fill="#efe6cf" />
      {/* Cutting mat / warm desk blotter */}
      <rect x="18" y="34" width="244" height="136" fill="#5c8a72" stroke="#1c2b4a" strokeWidth="3" />
      <g stroke="#f4edda" strokeWidth="1" opacity="0.18">
        <path d="M18 68h244M18 102h244M18 136h244" />
        <path d="M68 34v136M118 34v136M168 34v136M218 34v136" />
      </g>

      {/* Open sketchbook */}
      <rect x="38" y="54" width="148" height="96" fill="#1c2b4a" opacity="0.22" />
      <rect x="34" y="48" width="74" height="96" fill="#fbf7e7" stroke="#1c2b4a" strokeWidth="2.5" />
      <rect x="108" y="48" width="74" height="96" fill="#f4edda" stroke="#1c2b4a" strokeWidth="2.5" />
      {/* Spine */}
      <rect x="106" y="48" width="4" height="96" fill="#1c2b4a" opacity="0.2" />

      {/* Left page: little sketched schoolhouse */}
      <rect x="46" y="64" width="50" height="36" fill="#dce8f2" stroke="#1c2b4a" strokeWidth="1.5" />
      <path d="M54 88 71 74l17 14v12H54z" fill="#f3bd62" stroke="#1c2b4a" strokeWidth="1.5" />
      <path d="M51 89 71 72l20 17" fill="none" stroke="#d8795b" strokeWidth="3" />
      <rect x="68" y="90" width="6" height="10" fill="#9b6248" />
      <rect x="46" y="108" width="46" height="3" fill="#1c2b4a" opacity="0.55" />
      <rect x="46" y="115" width="38" height="3" fill="#1c2b4a" opacity="0.28" />
      <rect x="46" y="122" width="42" height="3" fill="#1c2b4a" opacity="0.28" />
      <rect x="46" y="129" width="26" height="3" fill="#1c2b4a" opacity="0.28" />

      {/* Right page: stamped seal */}
      <rect x="120" y="62" width="48" height="3" fill="#1c2b4a" opacity="0.45" />
      <rect x="120" y="69" width="40" height="3" fill="#1c2b4a" opacity="0.25" />
      <motion.g
        animate={{ scale: [1, 1.04, 1] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '145px 107px' }}
      >
        <rect x="122" y="84" width="46" height="46" fill="#ffd23f" stroke="#1c2b4a" strokeWidth="2.5" />
        <rect x="127" y="89" width="36" height="36" fill="none" stroke="#1c2b4a" strokeWidth="1.5" strokeDasharray="3 2" />
        <text x="145" y="113" textAnchor="middle" fill="#1c2b4a" fontFamily="ui-monospace, monospace" fontSize="22" fontWeight="900">
          ©
        </text>
      </motion.g>

      {/* Wooden rubber stamp beside book */}
      <rect x="200" y="62" width="44" height="24" fill="#9b6248" stroke="#1c2b4a" strokeWidth="2.5" />
      <rect x="208" y="48" width="28" height="14" fill="#b78353" stroke="#1c2b4a" strokeWidth="2.5" />
      <rect x="215" y="38" width="14" height="10" fill="#d8a26d" stroke="#1c2b4a" strokeWidth="2" />
      <rect x="204" y="86" width="36" height="6" fill="#1c2b4a" />
      <rect x="206" y="92" width="32" height="4" fill="#c0392b" />

      {/* Ink pad */}
      <rect x="196" y="116" width="52" height="28" fill="#1c2b4a" stroke="#1c2b4a" strokeWidth="2" />
      <rect x="201" y="121" width="42" height="18" fill="#c0392b" stroke="#fbf7e7" strokeWidth="1.5" />
      <rect x="206" y="124" width="14" height="3" fill="#e06658" />

      {/* Pencil lying diagonally at bottom */}
      <g transform="rotate(-3 130 162)">
        <rect x="44" y="156" width="118" height="10" fill="#ffd23f" stroke="#1c2b4a" strokeWidth="2" />
        <rect x="44" y="156" width="12" height="10" fill="#ff8fb8" stroke="#1c2b4a" strokeWidth="2" />
        <rect x="56" y="156" width="8" height="10" fill="#dce8f2" stroke="#1c2b4a" strokeWidth="2" />
        <path d="M162 156l14 5-14 5z" fill="#f0bd8a" stroke="#1c2b4a" strokeWidth="2" />
        <path d="M171 159l5 2-5 2z" fill="#1c2b4a" />
      </g>

      <CornerTag text="HOUSE RULES" />
    </SceneFrame>
  )
}

export function ContactPostboxScene() {
  return (
    <SceneFrame label="A campus postbox with a raised yellow flag ready for your message" viewBox="0 0 280 155">
      <rect width="280" height="155" fill="#7ec6f2" />
      <rect y="36" width="280" height="30" fill="#9bd6f7" />
      <rect y="66" width="280" height="36" fill="#bde6fb" />
      <rect x="220" y="18" width="18" height="18" fill="#ffd23f" />
      <motion.g animate={{ x: [-6, 8, -6] }} transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}>
        <rect x="44" y="28" width="38" height="8" fill="#f6f9ff" />
        <rect x="52" y="21" width="22" height="7" fill="#f6f9ff" />
      </motion.g>

      <path d="M0 104 48 80 100 102 156 76 218 100 280 82V120H0Z" fill="#8fa8cc" />
      <rect y="108" width="280" height="47" fill="#6dbb58" />
      <rect y="108" width="280" height="4" fill="#7cbe8a" />
      <rect y="128" width="280" height="14" fill="#dcc796" />
      <rect y="128" width="280" height="2" fill="#b99a62" />
      <rect y="140" width="280" height="2" fill="#b99a62" />

      {/* Postbox */}
      <rect x="122" y="129" width="24" height="5" fill="#00000024" />
      <rect x="130" y="88" width="8" height="44" fill="#6a4426" stroke="#1c2b4a" strokeWidth="2" />
      <rect x="108" y="54" width="54" height="36" fill="#2f5fa8" stroke="#1c2b4a" strokeWidth="2.5" />
      <rect x="108" y="54" width="54" height="8" fill="#4679c4" />
      <rect x="108" y="54" width="16" height="36" fill="#1c2b4a" />
      <rect x="111" y="64" width="10" height="3" fill="#ffd23f" />
      {/* Flag */}
      <rect x="148" y="34" width="4" height="34" fill="#1c2b4a" />
      <rect x="152" y="34" width="18" height="12" fill="#ffd23f" stroke="#1c2b4a" strokeWidth="2" />

      {/* Floating envelope */}
      <motion.g animate={{ y: [0, -5, 0], x: [0, 3, 0] }} transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}>
        <rect x="192" y="56" width="32" height="22" fill="#fbf7e7" stroke="#1c2b4a" strokeWidth="2" />
        <path d="M192 56l16 12 16-12" fill="none" stroke="#1c2b4a" strokeWidth="2" />
        <rect x="206" y="65" width="4" height="4" fill="#c0392b" />
      </motion.g>

      {/* Bush */}
      <rect x="34" y="96" width="28" height="16" fill="#2f7d3a" stroke="#1c2b4a" strokeWidth="2" />
      <rect x="40" y="90" width="16" height="8" fill="#3f9a4a" />
      <rect x="236" y="102" width="4" height="4" fill="#ffd23f" />
      <rect x="76" y="116" width="3" height="3" fill="#ff8fb8" />

      <CornerTag text="SAY HELLO" />
    </SceneFrame>
  )
}

const emblemArt = {
  'main-school': {
    label: 'Main School pixel emblem',
    bg: '#7ec6f2',
    node: (
      <>
        <rect y="48" width="64" height="16" fill="#6dbb58" />
        <path d="M12 28 32 14l20 14v24H12z" fill="#f3bd62" stroke="#1c2b4a" strokeWidth="3" />
        <path d="M8 29 32 12l24 17-3 5-21-15-21 15z" fill="#d8795b" stroke="#1c2b4a" strokeWidth="2.5" />
        <rect x="27" y="36" width="10" height="16" fill="#9b6248" stroke="#1c2b4a" strokeWidth="2" />
        <rect x="17" y="32" width="7" height="7" fill="#bce9f2" stroke="#1c2b4a" strokeWidth="2" />
        <rect x="40" y="32" width="7" height="7" fill="#bce9f2" stroke="#1c2b4a" strokeWidth="2" />
        <path d="M32 12V4h12v7" fill="none" stroke="#1c2b4a" strokeWidth="2.5" />
        <rect x="34" y="4" width="12" height="7" fill="#ffd23f" stroke="#1c2b4a" strokeWidth="1.5" />
      </>
    ),
  },
  library: {
    label: 'Library pixel emblem',
    bg: '#efe6cf',
    node: (
      <>
        <rect x="8" y="46" width="48" height="8" fill="#8b5e36" stroke="#1c2b4a" strokeWidth="2" />
        <rect x="12" y="18" width="10" height="28" fill="#d8795b" stroke="#1c2b4a" strokeWidth="2" />
        <rect x="14" y="23" width="6" height="3" fill="#ffd23f" />
        <rect x="22" y="14" width="11" height="32" fill="#2f5fa8" stroke="#1c2b4a" strokeWidth="2" />
        <rect x="24" y="20" width="7" height="3" fill="#fbf7e7" />
        <rect x="33" y="22" width="9" height="24" fill="#4f9e56" stroke="#1c2b4a" strokeWidth="2" />
        <path d="M42 20l9-3 5 26-9 3z" fill="#ffd23f" stroke="#1c2b4a" strokeWidth="2" />
      </>
    ),
  },
  'computer-lab': {
    label: 'Computer Laboratory pixel emblem',
    bg: '#dce8f2',
    node: (
      <>
        <rect x="10" y="12" width="44" height="32" fill="#1c2b4a" stroke="#1c2b4a" strokeWidth="2" />
        <rect x="15" y="17" width="34" height="22" fill="#253a5f" />
        <path d="M21 24l6 4-6 4" fill="none" stroke="#ffd23f" strokeWidth="2.5" />
        <rect x="30" y="30" width="12" height="3" fill="#7ed068" />
        <rect x="27" y="44" width="10" height="6" fill="#6c86b0" stroke="#1c2b4a" strokeWidth="2" />
        <rect x="18" y="49" width="28" height="5" fill="#8fa8cc" stroke="#1c2b4a" strokeWidth="2" />
      </>
    ),
  },
  'examination-hall': {
    label: 'Examination Hall pixel emblem',
    bg: '#efe6cf',
    node: (
      <>
        <rect x="14" y="12" width="36" height="42" fill="#b78353" stroke="#1c2b4a" strokeWidth="2.5" />
        <rect x="19" y="18" width="26" height="32" fill="#fbf7e7" stroke="#1c2b4a" strokeWidth="1.5" />
        <rect x="25" y="8" width="14" height="9" fill="#ffd23f" stroke="#1c2b4a" strokeWidth="2" />
        <rect x="23" y="24" width="18" height="3" fill="#1c2b4a" opacity="0.6" />
        <rect x="23" y="31" width="14" height="3" fill="#1c2b4a" opacity="0.35" />
        <rect x="23" y="38" width="10" height="3" fill="#1c2b4a" opacity="0.35" />
        <path d="M35 39l3 3 6-6" fill="none" stroke="#4f9e56" strokeWidth="2.5" />
      </>
    ),
  },
  'achievement-hall': {
    label: 'Achievement Hall pixel emblem',
    bg: '#fff3c4',
    node: (
      <>
        <rect x="20" y="12" width="24" height="22" fill="#ffd23f" stroke="#1c2b4a" strokeWidth="2.5" />
        <path d="M20 16h-7v8h7M44 16h7v8h-7" fill="none" stroke="#1c2b4a" strokeWidth="2.5" />
        <rect x="24" y="16" width="5" height="10" fill="#fff8df" />
        <rect x="28" y="34" width="8" height="9" fill="#e2b422" stroke="#1c2b4a" strokeWidth="2" />
        <rect x="19" y="43" width="26" height="9" fill="#9b6248" stroke="#1c2b4a" strokeWidth="2.5" />
        <rect x="25" y="46" width="14" height="3" fill="#ffd23f" />
      </>
    ),
  },
  playground: {
    label: 'Playground pixel emblem',
    bg: '#c8ecfc',
    node: (
      <>
        <rect x="10" y="22" width="44" height="24" fill="#fbf7e7" stroke="#1c2b4a" strokeWidth="2.5" />
        <rect x="18" y="28" width="4" height="12" fill="#1c2b4a" />
        <rect x="14" y="32" width="12" height="4" fill="#1c2b4a" />
        <rect x="38" y="29" width="5" height="5" fill="#c0392b" stroke="#1c2b4a" strokeWidth="1.2" />
        <rect x="44" y="34" width="5" height="5" fill="#ffd23f" stroke="#1c2b4a" strokeWidth="1.2" />
        <rect x="20" y="10" width="4" height="4" fill="#ffd23f" stroke="#1c2b4a" strokeWidth="1.2" />
        <rect x="40" y="12" width="5" height="5" fill="#4f9e56" stroke="#1c2b4a" strokeWidth="1.2" />
      </>
    ),
  },
}

export function CampusEmblem({ variant, size = 'md' }) {
  const art = emblemArt[variant]
  if (!art) return null
  const dims = size === 'sm' ? 'size-12 sm:size-14' : 'size-16 sm:size-[72px]'

  return (
    <div
      className={`${dims} shrink-0 overflow-hidden border-2 border-[#1c2b4a] shadow-[3px_3px_0_#1c2b4a]`}
      style={{ backgroundColor: art.bg }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 64 64" className="block size-full" shapeRendering="crispEdges">
        {art.node}
      </svg>
    </div>
  )
}
