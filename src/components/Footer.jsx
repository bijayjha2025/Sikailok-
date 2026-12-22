import { CircleLetterC } from 'lucide-react';

const CURRENT_YEAR = new Date().getFullYear();

const campusLinks = [
  { label: "Campus map", href: "/" },
  { label: "Main School", href: "/main-school" },
  { label: "Library", href: "/library" },
  { label: "Computer Laboratory", href: "/computer-lab" },
];

const exploreLinks = [
  { label: "Examination Hall", href: "/examination-hall" },
  { label: "Achievement Hall", href: "/achievement-hall" },
  { label: "Playground", href: "/playground" },
  { label: "Discover Sikailok", href: "#discover" },
];

const contactLinks = [
  { label: "Contact us", href: "/contact" },
];

const legalLinks = [
  { label: "Privacy policy", href: "/privacy" },
  { label: "Copyright", href: "/copyright" },
];

const motto = [
  { word: "Explore", style: "bg-[#ffd23f] text-[#1c2b4a]" },
  { word: "Learn", style: "bg-[#f4edda] text-[#1c2b4a]" },
  { word: "Grow", style: "bg-[#9c7600] text-[#f4edda]" },
];

function linkProps(href, onNavigate) {
  const external = /^https?:\/\//.test(href);

  return {
    href,
    ...(external ? { target: "_blank", rel: "noopener noreferrer" } : {}),
    onClick: (event) => {
      if (!onNavigate || !href.startsWith("/")) return;
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      event.preventDefault();
      onNavigate(href);
    },
  };
}

function FooterLink({ link, onNavigate }) {
  return (
   <li>
    <a {...linkProps(link.href, onNavigate)} className="group flex items-center gap-3 py-1.5 text-[15px] text-[#dce9f5] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffd23f]">
     <span>{link.label}</span>
     <span aria-hidden="true" className="min-w-4 flex-1 border-t-2 border-dashed border-white/20 transition-colors group-hover:border-[#ffd23f]/60" />
     <span aria-hidden="true" className="size-2.5 shrink-0 border-2 border-[#ffd23f] transition-colors group-hover:bg-[#ffd23f]" />
    </a>
   </li>
  );
}

function LinkColumn({ title, links, onNavigate, children }) {
  return (
   <nav aria-label={title}>
    <h2 className="mb-3 text-base font-black text-[#ffd23f]">{title}</h2>
     {children}
     <ul className="m-0 list-none p-0">
      {links.map((link) => (
        <FooterLink key={link.href} link={link} onNavigate={onNavigate} />
       ))}
     </ul>
   </nav>
  );
}

export default function SikailokFooter({ onNavigate }) {
  return (
   <footer className="border-t-2 border-[#ffd23f] bg-[#1c2b4a] px-4 pb-6 pt-12 text-white sm:px-6 lg:px-8">
    <div className="mx-auto max-w-6xl">
     <div className="grid gap-10 pb-10 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr] lg:gap-12">
      <div className="max-w-sm">
       <div className="mb-5 flex items-center gap-3">
        <div aria-hidden="true" className="flex size-12 shrink-0 items-center justify-center border-2 border-[#f4edda] bg-[#ffd23f] text-2xl font-black text-[#1c2b4a] shadow-[3px_3px_0_#f4edda]">S</div>
        <p className="m-0 text-xl font-black tracking-tight">Sikailok Academy</p>
       </div>

       <p className="mb-5 text-[15px] leading-7 text-[#dce9f5]">An interactive, virtual learning campus where every destination opens a new way to build skills.</p>
       
       <p className="mb-6 flex flex-wrap gap-2 text-sm font-bold">
        {motto.map((m) => (
        <span key={m.word} className={`border-2 border-[#f4edda] px-2.5 py-1 ${m.style}`}>{m.word}</span>
         ))}
       </p>

       <a {...linkProps("/", onNavigate)} className="inline-block border-2 border-[#f4edda] bg-[#ffd23f] px-4 py-2 text-sm font-bold text-[#1c2b4a] shadow-[3px_3px_0_#f4edda] transition-[transform,box-shadow] duration-150 hover:-translate-y-0.5 hover:shadow-[5px_5px_0_#f4edda] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffd23f] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none">Open the campus map</a>
      </div>

      <LinkColumn title="Campus" links={campusLinks} onNavigate={onNavigate} />
      <LinkColumn title="Explore" links={exploreLinks} onNavigate={onNavigate} />

      <LinkColumn title="Contact" links={contactLinks} onNavigate={onNavigate}>
       <p className="mb-3 text-[15px] leading-6 text-[#dce9f5]">Questions, ideas, or feedback? We would like to hear from you.</p>
      </LinkColumn>
     </div>

     <div className="flex flex-col gap-3 border-t-2 border-dashed border-white/20 pt-5 text-sm text-[#aeb9ce] sm:flex-row sm:items-center sm:justify-between">
      <p className="m-0"><CircleLetterC className="mr-1 inline size-3.5 shrink-0 align-[-2px]" aria-hidden="true" />{CURRENT_YEAR} Sikailok Academy. All rights reserved.</p>

      <nav aria-label="Legal">
       <ul className="m-0 flex list-none flex-wrap gap-x-6 gap-y-2 p-0">
        {legalLinks.map((link) => (
         <li key={link.href}>
          <a {...linkProps(link.href, onNavigate)} className="underline decoration-white/30 decoration-dashed decoration-2 underline-offset-4 transition-colors hover:text-white hover:decoration-[#ffd23f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffd23f]">
           {link.label}
          </a>
         </li>
        ))}
        </ul>
       </nav>
      </div>
     </div>
    </footer>
  );
}