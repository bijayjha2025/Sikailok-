const learningSteps = [
  {
    number: "01",
    title: "Explore",
    href: "/",
    subtitle: "Choose a destination",
    description:
      "Visit the library, computer lab, playground, and other spaces to find your next challenge.",
  },
  {
    number: "02",
    title: "Learn",
    href: "/library",
    subtitle: "Learn by doing",
    description:
      "Build knowledge through guided lessons, hands-on coding, and interactive questions.",
  },
  {
    number: "03",
    title: "Grow",
    href: "/achievement-hall",
    subtitle: "See your progress",
    description:
      "Practice, take on examinations, and earn achievements as your skills grow.",
  },
];

const stubStyles = [
  "bg-[#ffd23f] text-[#1c2b4a]",
  "bg-[#1c2b4a] text-[#f4edda]",
  "bg-[#9c7600] text-[#f4edda]",
];
const tilts = [
  "sm:-rotate-[1.2deg]",
  "sm:rotate-[0.8deg]",
  "sm:-rotate-[0.5deg]",
];

function Pass({ step, index, onNavigate }) {
  return (
   <li className={`group relative flex border-2 border-[#1c2b4a] bg-[#f4edda] shadow-[6px_6px_0_#1c2b4a] transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1.5 hover:rotate-0 hover:shadow-[10px_10px_0_#1c2b4a] focus-within:-translate-y-1.5 focus-within:rotate-0 focus-within:shadow-[10px_10px_0_#1c2b4a] ${tilts[index]}`}>
    <a
     href={step.href}
     onClick={(event) => {
      if (
        !onNavigate ||
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) return
      event.preventDefault()
      onNavigate(step.href)
     }}
     className="flex min-w-0 flex-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1c2b4a]"
    >
     
     <div className={`flex w-[60px] shrink-0 items-center justify-center border-r-2 border-dashed border-[#1c2b4a] sm:w-[80px] lg:w-[68px] xl:w-[84px] ${stubStyles[index]}`}>
      <span className="[writing-mode:vertical-rl] rotate-180 text-[32px] font-black leading-none tracking-tight sm:text-[40px] lg:text-[34px] xl:text-[42px]">{step.title}</span>
     </div>

     <div className="flex min-h-[210px] min-w-0 flex-1 flex-col p-4 sm:min-h-[240px] sm:p-6 lg:min-h-[300px] lg:p-5 xl:p-6">
      <div className="mb-auto flex items-start justify-between gap-4">
       <p className="m-0 text-sm font-bold tabular-nums text-[#52617d]">Step {step.number}</p>
        <span aria-hidden="true" className="size-3 border-2 border-[#1c2b4a] bg-[#ffd23f] transition-transform duration-300 group-hover:rotate-45" />
      </div>

      <h3 className="m-0 mb-3 mt-6 text-[22px] font-black leading-[1.08] tracking-tight sm:mt-8 sm:text-[26px] lg:text-[23px] xl:text-[28px]">{step.subtitle}</h3>
      <p className="m-0 mb-6 text-[15px] leading-6 text-[#52617d]">{step.description}</p>

      <div role="img" aria-label={`Step ${index + 1} of ${learningSteps.length}`} className="flex gap-1.5" >
       {learningSteps.map((s, i) => (
        <span key={s.number} className={`h-2 flex-1 border-2 border-[#1c2b4a] ${ i <= index ? "bg-[#1c2b4a]" : "bg-transparent" }`} />
        ))}
      </div>
     </div>
    </a>
   </li>
  );
}

export default function DiscoverSikailok({ onNavigate }) {
  return (
   <section id="discover" aria-labelledby="discover-heading" className="px-4 pb-16 pt-5 text-[#1c2b4a] sm:px-6 lg:px-8 lg:pb-24">
    <div className="mx-auto max-w-6xl border-t-2 border-dashed border-[#1c2b4a]/25 pt-10">
     
     <div className="mb-12 max-w-3xl">
      <h2 id="discover-heading" className="mb-4 text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl">One platform. Many minds to guide.</h2>

      <div className="max-w-2xl space-y-3 leading-7 text-[#52617d] sm:text-lg">
        <p className="font-semibold text-[#263653]">Sikailok turns learning into exploration.</p>
        <p>Choose a building on the map to unlock lessons, coding practice, challenges, and achievements.</p>
        <p>Every building holds something new to discover. Your curiosity sparks the journey, and your dedication keeps you moving forward.</p>
      </div>
     </div>

     <ol className="m-0 grid list-none gap-6 p-0 pb-2 pr-1.5 sm:gap-8 lg:grid-cols-3 lg:gap-7 xl:gap-9">
      {learningSteps.map((step, i) => (
      <Pass key={step.number} step={step} index={i} onNavigate={onNavigate} />
       ))}
     </ol>
    </div>
   </section>
  );
}