import { useCallback, useEffect, useState } from "react";
import { Check, ExternalLink, HardDrive, Lock, Mail, Share2, Terminal, Trash2, X } from "lucide-react";
import CampusPageHeader from "./CampusPageHeader.jsx";
import { ContactPostboxScene, CopyrightStampScene, PrivacyDeskScene } from "./CampusScenes.jsx";
import { useDocumentMeta } from "../hooks/useDocumentMeta.js";

const CONTACT_EMAIL = "jhabijay2025@gmail.com";
const LAST_UPDATED = "December 2026";
const CURRENT_YEAR = new Date().getFullYear();

function navProps(href, onNavigate) {
  return {
    href,
    onClick: (event) => {
      if (!onNavigate || !href.startsWith("/")) return;
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }
      event.preventDefault();
      onNavigate(href);
    },
  };
}

const textLinkClass =
  "font-bold text-[#1c2b4a] underline decoration-[#1c2b4a]/40 decoration-dashed decoration-2 underline-offset-4 transition-colors hover:decoration-[#9c7600] hover:text-[#9c7600] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b68a00]";

function SitePageLayout({ onNavigate, children }) {
  return (
    <main className="pixel-page">
      <CampusPageHeader onBack={() => onNavigate?.("/")} />
      <div className="pixel-page-content max-w-5xl">
        <div className="pixel-location-body site-page-panel p-4 sm:p-8">{children}</div>
      </div>
    </main>
  );
}

const STORAGE_ITEMS = [
  {
    key: "main-school-profile",
    label: "Main School profile",
    note: "Your name, class, school, and learning goal. Photo previews stay in tab memory only.",
  },
  {
    key: "examinationHall.progress.v1",
    label: "Exam Hall progress",
    note: "Solved coding questions, attempt counts, and solve times.",
  },
  {
    key: "examinationHall.unlocks.v1",
    label: "Achievement timestamps",
    note: "Dates when you unlocked practice badges and trophies.",
  },
  {
    key: "computer-lab.progress.v1",
    label: "Computer Lab progress",
    note: "IDs of the debugging, dry-run, data, and project tasks you finished.",
  },
  {
    key: "playground.progress.v1",
    label: "Playground scores",
    note: "Rounds played, streaks, points, and personal bests.",
  },
];

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  return `${(bytes / 1024).toFixed(1)} KB`;
}

function readStorageSnapshot() {
  if (typeof window === "undefined") {
    return STORAGE_ITEMS.map((item) => ({ ...item, present: false, bytes: 0 }));
  }

  return STORAGE_ITEMS.map((item) => {
    try {
      const raw = window.localStorage.getItem(item.key);
      if (raw === null) return { ...item, present: false, bytes: 0 };
      return { ...item, present: true, bytes: new Blob([raw]).size };
    } catch {
      return { ...item, present: false, bytes: 0 };
    }
  });
}

function LocalBackpackInspector() {
  const [items, setItems] = useState(readStorageSnapshot);
  const [confirmClearAll, setConfirmClearAll] = useState(false);
  const [notice, setNotice] = useState("");

  const refresh = useCallback(() => {
    setItems(readStorageSnapshot());
  }, []);

  useEffect(() => {
    const onStorage = () => refresh();
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [refresh]);

  const clearOne = (key, label) => {
    try {
      window.localStorage.removeItem(key);
      refresh();
      setNotice(`Cleared ${label} from this browser.`);
    } catch {
      setNotice("Your browser blocked clearing that item.");
    }
  };

  const clearAll = () => {
    try {
      STORAGE_ITEMS.forEach((item) => window.localStorage.removeItem(item.key));
      refresh();
      setConfirmClearAll(false);
      setNotice("All saved Sikailok data in this browser has been cleared.");
    } catch {
      setConfirmClearAll(false);
      setNotice("Your browser blocked clearing local storage.");
    }
  };

  const totalBytes = items.reduce((sum, item) => sum + item.bytes, 0);
  const savedCount = items.filter((item) => item.present).length;

  return (
    <section aria-labelledby="backpack-heading" className="grid gap-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="pixel-kicker flex items-center gap-1.5">
            <HardDrive size={13} aria-hidden="true" /> Live from your browser
          </p>
          <h2 id="backpack-heading" className="m-0 mt-1 text-2xl font-black tracking-tight text-[#1c2b4a]">
            Your browser&rsquo;s backpack
          </h2>
          <p className="m-0 mt-1 max-w-xl text-sm leading-6 text-[#52627d]">
            Everything below lives strictly in this browser&rsquo;s <code className="border border-[#1c2b4a]/25 bg-[#fbf7e7] px-1 py-0.5 font-mono text-xs text-[#1c2b4a]">localStorage</code>. Clear any item whenever you like.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="border-2 border-[#1c2b4a] bg-[#fff8df] px-2.5 py-1 font-mono text-xs font-bold text-[#1c2b4a]">
            {savedCount} saved · {formatBytes(totalBytes)}
          </span>
          {savedCount > 0 && !confirmClearAll && (
            <button
              type="button"
              className="game-button text-xs font-bold"
              onClick={() => {
                setConfirmClearAll(true);
                setNotice("");
              }}
            >
              <Trash2 size={14} aria-hidden="true" /> Clear all
            </button>
          )}
          {confirmClearAll && (
            <div className="flex items-center gap-1.5 border-2 border-[#1c2b4a] bg-[#fff0ec] px-2 py-1">
              <span className="text-xs font-bold text-[#8c2318]">Wipe all?</span>
              <button type="button" className="game-button-primary min-h-7 px-2.5 py-0.5 text-xs" onClick={clearAll}>
                Yes
              </button>
              <button type="button" className="game-button min-h-7 px-2.5 py-0.5 text-xs" onClick={() => setConfirmClearAll(false)}>
                No
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="overflow-hidden border-2 border-[#1c2b4a] bg-[#fbf7e7] shadow-[4px_4px_0_rgba(28,43,74,0.16)]">
        <ul className="m-0 list-none divide-y-2 divide-dashed divide-[#1c2b4a]/18 p-0">
          {items.map((item) => (
            <li key={item.key} className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-5">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <strong className="text-sm text-[#1c2b4a]">{item.label}</strong>
                  <span className="font-mono text-[11px] font-bold text-[#52627d]">
                    {item.present ? formatBytes(item.bytes) : "Empty"}
                  </span>
                </div>
                <p className="m-0 mt-1 text-xs leading-5 text-[#52627d]">{item.note}</p>
              </div>
              {item.present ? (
                <button
                  type="button"
                  className="game-button game-button-icon size-9 shrink-0"
                  onClick={() => clearOne(item.key, item.label)}
                  aria-label={`Clear ${item.label}`}
                  title={`Clear ${item.label}`}
                >
                  <Trash2 size={16} aria-hidden="true" />
                </button>
              ) : null}
            </li>
          ))}
        </ul>
      </div>

      {notice && (
        <p role="status" className="m-0 border-y border-[#4f9e56]/40 bg-[#f4faef] px-3 py-2 text-xs font-bold text-[#1c2b4a]">
          {notice}
        </p>
      )}
    </section>
  );
}

const privacyStamps = [
  { figure: "0", label: "Accounts", detail: "Just open and learn", color: "text-[#9c7600]" },
  { figure: "0", label: "Trackers", detail: "No analytics or ads", color: "text-[#4f9e56]" },
  { figure: "Local", label: "Storage", detail: "Progress stays with you", color: "text-[#2f5fa8]" },
];

const networkNotes = [
  {
    Icon: Terminal,
    title: "Code runners",
    body: "Python and SQL load Pyodide (jsdelivr) or sql.js (cdnjs) so your code executes inside your browser—not on a server.",
  },
  {
    Icon: Share2,
    title: "Challenge links",
    body: "Playground scores you share travel inside the URL you copy. Anyone you send it to can read or edit it.",
  },
  {
    Icon: Mail,
    title: "Email contact",
    body: "Sending a message opens your own email app. We only receive your note if you press send there.",
  },
];

export function PrivacyPage({ onNavigate }) {
  useDocumentMeta({
    title: "Privacy | Sikailok Academy",
    description: "No accounts, no trackers, no ads. See the exact data Sikailok Academy keeps inside your own browser and clear it anytime.",
  });

  return (
    <SitePageLayout onNavigate={onNavigate}>
      <div className="grid gap-10">
        <header className="grid items-center gap-6 border-b-2 border-dashed border-[#1c2b4a]/25 pb-8 md:grid-cols-[1.15fr_0.85fr] md:gap-8">
          <div className="grid gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 border border-[#1c2b4a] bg-[#f0f7e9] px-2 py-0.5 font-mono text-[11px] font-black uppercase tracking-wider text-[#1c2b4a]">
                <Lock size={11} aria-hidden="true" /> Privacy
              </span>
              <span className="font-mono text-xs font-bold text-[#52627d]">Updated {LAST_UPDATED}</span>
            </div>
            <h1 className="pixel-title m-0">Your learning stays yours.</h1>
            <p className="m-0 max-w-xl text-base leading-7 text-[#52627d] sm:text-lg">
              No sign-ups, no cookie banners, no secret dashboards. Sikailok runs right in your browser and keeps your progress on your own device.
            </p>
          </div>
          <PrivacyDeskScene />
        </header>

        <section aria-label="Privacy at a glance" className="grid gap-y-4 border-y-2 border-[#1c2b4a] py-5 sm:grid-cols-3 sm:gap-x-5 sm:gap-y-0">
          {privacyStamps.map((stamp, index) => (
            <div
              key={stamp.label}
              className={`flex items-center gap-4 ${index > 0 ? "border-t border-[#1c2b4a]/20 pt-4 sm:border-t-0 sm:pt-0" : ""}`}
            >
              <span className={`shrink-0 font-mono text-4xl font-black leading-none tracking-[-0.08em] ${stamp.color}`}>
                {stamp.figure}
              </span>
              <div className="min-w-0">
                <p className="m-0 text-xs font-black uppercase tracking-[0.12em] text-[#1c2b4a]">{stamp.label}</p>
                <p className="m-0 mt-1 text-sm text-[#52627d]">{stamp.detail}</p>
              </div>
            </div>
          ))}
        </section>

        <LocalBackpackInspector />

        <section aria-labelledby="network-heading" className="grid gap-4 border-t-2 border-dashed border-[#1c2b4a]/25 pt-8">
          <div>
            <p className="pixel-kicker">Outside your device</p>
            <h2 id="network-heading" className="m-0 mt-1 text-2xl font-black tracking-tight text-[#1c2b4a]">
              The only three times anything touches the internet
            </h2>
          </div>

          <div className="grid gap-4 border-y-2 border-[#1c2b4a]/25 py-1 md:grid-cols-3 md:gap-6">
            {networkNotes.map(({ Icon, title, body }, index) => (
              <article
                key={title}
                className="grid content-start gap-3 border-t border-[#1c2b4a]/20 py-5 first:border-t-0 md:border-t-0 md:py-4"
              >
                <div className="flex items-center justify-between">
                  <span aria-hidden="true" className="font-mono text-2xl font-black leading-none text-[#9c7600]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <Icon size={19} strokeWidth={2} className="text-[#1c2b4a]" aria-hidden="true" />
                </div>
                <h3 className="m-0 text-base font-black text-[#1c2b4a]">{title}</h3>
                <p className="m-0 text-sm leading-6 text-[#52627d]">{body}</p>
              </article>
            ))}
          </div>
        </section>

        <footer className="flex flex-wrap items-center justify-between gap-4 border-t-2 border-dashed border-[#1c2b4a]/25 pt-6 text-sm text-[#52627d]">
          <p className="m-0 max-w-xl leading-6">
            <strong className="text-[#1c2b4a]">Parents &amp; teachers:</strong> Because there are no accounts or servers collecting forms, learners can explore safely without handing over personal info. If this page ever changes, we&rsquo;ll update the date at the top.
          </p>
          <a {...navProps("/contact", onNavigate)} className="game-button-primary shrink-0">
            Ask a question
          </a>
        </footer>
      </div>
    </SitePageLayout>
  );
}

const allowedRules = [
  "Learn from every lesson, lab, and quiz freely for yourself.",
  "Use Sikailok in classrooms, study groups, or at home.",
  "Link to any page or quote short passages with credit.",
];

const restrictedRules = [
  "Republish or sell our lessons, art, or campus map.",
  "Copy the site layout/code and pass it off as your own.",
  "Scrape pages in bulk or strip out copyright credits.",
];

const usageRuleCards = [
  {
    number: "01",
    stub: "Allowed",
    heading: "Go ahead",
    Icon: Check,
    iconClass: "text-[#4f9e56]",
    stubClass: "bg-[#ffd23f] text-[#1c2b4a]",
    barClass: "bg-[#4f9e56]",
    tilt: "sm:-rotate-[1.2deg]",
    rules: allowedRules,
  },
  {
    number: "02",
    stub: "Ask first",
    heading: "Please don\u2019t",
    Icon: X,
    iconClass: "text-[#c0392b]",
    stubClass: "bg-[#1c2b4a] text-[#f4edda]",
    barClass: "bg-[#c0392b]",
    tilt: "sm:rotate-[0.8deg]",
    rules: restrictedRules,
  },
];

function RulePass({ card }) {
  const { Icon } = card;

  return (
    <article
      className={`group relative flex border-2 border-[#1c2b4a] bg-[#f4edda] shadow-[6px_6px_0_#1c2b4a] transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1.5 hover:rotate-0 hover:shadow-[10px_10px_0_#1c2b4a] ${card.tilt}`}
    >
      <div
        className={`flex w-[60px] shrink-0 items-center justify-center border-r-2 border-dashed border-[#1c2b4a] sm:w-[80px] lg:w-[76px] xl:w-[84px] ${card.stubClass}`}
      >
        <span className="[writing-mode:vertical-rl] rotate-180 whitespace-nowrap text-[28px] font-black leading-none tracking-tight sm:text-[34px] xl:text-[38px]">
          {card.stub}
        </span>
      </div>

      <div className="flex min-h-[240px] min-w-0 flex-1 flex-col p-4 sm:min-h-[280px] sm:p-6">
        <div className="mb-auto flex items-start justify-between gap-4">
          <p className="m-0 text-sm font-bold tabular-nums text-[#52617d]">Rule {card.number}</p>
          <span
            aria-hidden="true"
            className="size-3 shrink-0 border-2 border-[#1c2b4a] bg-[#ffd23f] transition-transform duration-300 group-hover:rotate-45"
          />
        </div>

        <h2 className="m-0 mb-3 mt-5 flex items-center gap-2 text-[22px] font-black leading-[1.08] tracking-tight text-[#1c2b4a] sm:mt-7 sm:text-[26px] xl:text-[28px]">
          <Icon size={22} strokeWidth={3} className={`shrink-0 ${card.iconClass}`} aria-hidden="true" />
          {card.heading}
        </h2>

        <ul className="m-0 mb-6 grid list-none gap-2.5 p-0">
          {card.rules.map((rule) => (
            <li
              key={rule}
              className="grid grid-cols-[1.125rem_1fr] items-start gap-2.5 text-[15px] leading-6 text-[#52617d]"
            >
              <Icon size={16} strokeWidth={2.8} className={`mt-1 ${card.iconClass}`} aria-hidden="true" />
              <span>{rule}</span>
            </li>
          ))}
        </ul>

        <div aria-hidden="true" className="flex gap-1.5">
          {card.rules.map((rule) => (
            <span key={rule} className={`h-2 flex-1 border-2 border-[#1c2b4a] ${card.barClass}`} />
          ))}
        </div>
      </div>
    </article>
  );
}

const builtWithTools = [
  { name: "React & Vite", role: "App shell" },
  { name: "Tailwind CSS", role: "Styling" },
  { name: "Lucide Icons", role: "UI icons" },
  { name: "Motion & GSAP", role: "Animations" },
  { name: "Pyodide", role: "In-browser Python" },
  { name: "sql.js", role: "In-browser SQL" },
];

export function CopyrightPage({ onNavigate }) {
  useDocumentMeta({
    title: "Copyright & Credits | Sikailok Academy",
    description: "Short, plain house rules for using Sikailok Academy lessons, campus art, your own code, and the open tools that power the site.",
  });

  return (
    <SitePageLayout onNavigate={onNavigate}>
      <div className="grid gap-10">
        <header className="grid items-center gap-6 border-b-2 border-dashed border-[#1c2b4a]/25 pb-8 md:grid-cols-[1.15fr_0.85fr] md:gap-8">
          <div className="grid gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 border border-[#1c2b4a] bg-[#ffd23f] px-2 py-0.5 font-mono text-[11px] font-black uppercase tracking-wider text-[#1c2b4a]">
                © {CURRENT_YEAR} Sikailok Academy
              </span>
              <span className="font-mono text-xs font-bold text-[#52627d]">Updated {LAST_UPDATED}</span>
            </div>
            <h1 className="pixel-title m-0">Share the learning. Respect the craft.</h1>
            <p className="m-0 max-w-xl text-base leading-7 text-[#52627d] sm:text-lg">
              The lessons, questions, campus map, and pixel art here were built with care. Here are the house rules—no legal maze required.
            </p>
          </div>
          <CopyrightStampScene />
        </header>

        <section aria-label="Usage rules" className="grid gap-6 pb-2 pr-1.5 sm:gap-8 md:grid-cols-2 lg:gap-9">
          {usageRuleCards.map((card) => (
            <RulePass key={card.number} card={card} />
          ))}
        </section>

        <section className="pixel-quest my-0 flex flex-wrap items-center justify-between gap-4 p-5 sm:p-6">
          <div className="grid gap-1">
            <p className="pixel-kicker">Your creations</p>
            <h2 className="m-0 text-xl font-black text-[#1c2b4a]">Anything you write here belongs to you.</h2>
            <p className="m-0 max-w-2xl text-sm leading-6 text-[#52627d]">
              Code, answers, notes, and mini-projects you create stay 100% yours. Sikailok claims zero ownership over student work.
            </p>
          </div>
          <span className="border-2 border-[#1c2b4a] bg-white px-3 py-1.5 font-mono text-xs font-black uppercase tracking-wider text-[#1c2b4a] shadow-[3px_3px_0_#1c2b4a]">
            100% Yours
          </span>
        </section>

        <section aria-labelledby="colophon-heading" className="grid gap-4 border-t-2 border-dashed border-[#1c2b4a]/25 pt-8">
          <div>
            <p className="pixel-kicker">Standing on open shoulders</p>
            <h2 id="colophon-heading" className="m-0 mt-1 text-xl font-black tracking-tight text-[#1c2b4a]">
              Credits &amp; tools
            </h2>
          </div>

          <ul className="m-0 grid list-none grid-cols-1 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {builtWithTools.map((tool, index) => (
              <li key={tool.name} className="flex items-center gap-4 border-b border-[#1c2b4a]/25 px-2 py-4">
                <span aria-hidden="true" className="font-mono text-2xl font-black leading-none text-[#9c7600]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <p className="m-0 text-sm font-black text-[#1c2b4a]">{tool.name}</p>
                  <p className="m-0 mt-0.5 text-xs font-semibold text-[#52627d]">{tool.role}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <footer className="flex flex-wrap items-center justify-between gap-4 border-t-2 border-dashed border-[#1c2b4a]/25 pt-6 text-sm text-[#52627d]">
          <p className="m-0 max-w-xl leading-6">
            Spotted something that shouldn&rsquo;t be here, or want to use Sikailok material beyond these rules? Email{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className={textLinkClass}>{CONTACT_EMAIL}</a>{" "}
            and we&rsquo;ll sort it out quickly.
          </p>
          <a {...navProps("/contact", onNavigate)} className="game-button shrink-0">
            <ExternalLink size={14} aria-hidden="true" /> Get in touch
          </a>
        </footer>
      </div>
    </SitePageLayout>
  );
}

const topics = ["General question", "Feedback", "Report a problem", "Partnership"];

function Field({ id, label, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-bold text-[#1c2b4a]">
        {label}
      </label>
      {children}
    </div>
  );
}

export function ContactPage({ onNavigate, onSubmit }) {
  useDocumentMeta({
    title: "Contact Us | Sikailok Academy",
    description: "Send questions, feedback, bug reports, or partnership inquiries directly to the Sikailok Academy team.",
  });
  const [status, setStatus] = useState("idle");

  async function handleSubmit(event) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    setStatus("sending");
    try {
      if (onSubmit) {
        await onSubmit(data);
      } else {
        const subject = encodeURIComponent(`${data.topic}: message from ${data.name}`);
        const body = encodeURIComponent(`${data.message}\n\n${data.name} (${data.email})`);
        window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
      }
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <SitePageLayout onNavigate={onNavigate}>
      <div className="grid gap-10 lg:grid-cols-[0.95fr_1.25fr] lg:gap-12">
        <div className="grid content-start gap-6">
          <header className="grid gap-3">
            <span className="inline-flex w-fit items-center gap-1.5 border border-[#1c2b4a] bg-[#ffd23f] px-2 py-0.5 font-mono text-[11px] font-black uppercase tracking-wider text-[#1c2b4a]">
              <Mail size={11} aria-hidden="true" /> Direct inbox
            </span>
            <h1 className="pixel-title m-0">Contact us</h1>
            <p className="m-0 max-w-md text-base leading-7 text-[#52627d]">
              Found a bug, have a lesson idea, or just want to say hello? A real person reads every note.
            </p>
          </header>

          <ContactPostboxScene />

          <div className="border-t-2 border-dashed border-[#1c2b4a]/25 pt-4 text-sm text-[#52627d]">
            <p className="m-0 font-bold text-[#1c2b4a]">Direct email</p>
            <a href={`mailto:${CONTACT_EMAIL}`} className={`${textLinkClass} break-all`}>
              {CONTACT_EMAIL}
            </a>
            <p className="m-0 mt-3 leading-6">
              This form opens your email app so nothing is stored on our side. See our{" "}
              <a {...navProps("/privacy", onNavigate)} className={textLinkClass}>privacy page</a>.
            </p>
          </div>
        </div>

        <div className="overflow-hidden border-2 border-[#1c2b4a] bg-[#fbf7e7] shadow-[6px_6px_0_#1c2b4a] lg:self-start">
          <div className="border-b-2 border-dashed border-[#1c2b4a] bg-[#ffd23f] px-5 py-3 sm:px-7">
            <h2 className="m-0 text-xl font-black tracking-tight text-[#1c2b4a]">Write a postcard</h2>
          </div>

          <div className="p-5 sm:p-7" aria-live="polite">
            {status === "sent" ? (
              <div>
                <p className="m-0 mb-2 text-2xl font-black tracking-tight text-[#1c2b4a]">
                  {onSubmit ? "Message sent." : "Your email is ready."}
                </p>
                <p className="m-0 mb-6 leading-7 text-[#52627d]">
                  {onSubmit
                    ? "Thank you. We will reply by email."
                    : "Your email app should have opened with your note. Press send there to finish."}
                </p>
                <button type="button" onClick={() => setStatus("idle")} className="game-button-primary">
                  Write another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field id="name" label="Your name">
                    <input id="name" name="name" type="text" required autoComplete="name" className="pixel-field" />
                  </Field>

                  <Field id="email" label="Email address">
                    <input id="email" name="email" type="email" required autoComplete="email" className="pixel-field" />
                  </Field>
                </div>

                <Field id="topic" label="What is it about?">
                  <select id="topic" name="topic" defaultValue={topics[0]} className="pixel-field">
                    {topics.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </Field>

                <Field id="message" label="Message">
                  <textarea id="message" name="message" rows={5} required className="pixel-field resize-y" />
                </Field>

                {status === "error" && (
                  <p role="alert" className="m-0 border-2 border-[#1c2b4a] bg-[#fdebe8] px-3.5 py-2.5 text-sm font-bold text-[#1c2b4a]">
                    That did not go through. Please email us directly at{" "}
                    <a href={`mailto:${CONTACT_EMAIL}`} className={textLinkClass}>{CONTACT_EMAIL}</a>.
                  </p>
                )}

                <button type="submit" disabled={status === "sending"} className="game-button-primary px-5 py-2.5">
                  {status === "sending" ? (
                    <>
                      <span className="loading-spinner" aria-hidden="true" /> Sending…
                    </>
                  ) : (
                    "Open email draft"
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </SitePageLayout>
  );
}
