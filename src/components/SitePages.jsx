import { useEffect, useState } from "react";
import CampusPageHeader from "./CampusPageHeader.jsx";
import { useDocumentMeta } from "../hooks/useDocumentMeta.js";

const CONTACT_EMAIL = "jhabijay2025@gmail.com";
const LAST_UPDATED = "16 December 2026";


function navProps(href, onNavigate) {
  return { href, onClick: (event) => {
      if (!onNavigate || !href.startsWith("/")) return;
      if ( event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey )
        return;
      event.preventDefault();
      onNavigate(href);
    },
  };
}

const buttonClass = "inline-block border-2 border-[#1c2b4a] bg-[#ffd23f] px-5 py-2.5 text-sm font-bold text-[#1c2b4a] shadow-[4px_4px_0_#1c2b4a] transition-[transform,box-shadow] duration-150 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#1c2b4a] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1c2b4a] active:translate-x-1 active:translate-y-1 active:shadow-none disabled:opacity-60";

const textLinkClass = "font-bold underline decoration-[#1c2b4a]/40 decoration-dashed decoration-2 underline-offset-4 transition-colors hover:decoration-[#9c7600] hover:text-[#9c7600] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1c2b4a]";


function PageHeader({ title, intro, updated }) {
  return (
   <header className="border-b-2 border-dashed border-[#1c2b4a]/25 pb-10">
    <div className="flex flex-wrap items-center gap-3">
     <span className="size-3 border-2 border-[#1c2b4a] bg-[#ffd23f]" aria-hidden="true" />
      {updated && (
       <p className="m-0 text-sm font-bold text-[#52617d]">Last updated {updated}</p>
      )}
    </div>

    <h1 className="pixel-title mb-4 mt-4">{title}</h1>
    <p className="m-0 max-w-2xl text-lg leading-8 text-[#52617d]">{intro}</p>
   </header>
  );
}

function SitePageLayout({ onNavigate, children }) {
 return (
  <main className="pixel-page">
   <CampusPageHeader onBack={() => onNavigate?.("/")} />
    <div className="pixel-page-content max-w-6xl">
     <div className="pixel-location-body site-page-panel p-4 sm:p-6">{children}</div>
    </div>
   </main>
  );
}


function useActiveSection(ids) {
 const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!els.length || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        const top = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (top) setActive(top.target.id);
      },
      { rootMargin: "-15% 0px -70% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [ids.join("|")]);
  return active;
}

function LegalPage({ title, intro, sections, onNavigate }) {
  const active = useActiveSection(sections.map((s) => s.id));

  return (
   <SitePageLayout onNavigate={onNavigate}>
    <PageHeader title={title} intro={intro} updated={LAST_UPDATED} />

    <div className="grid gap-10 pt-10 lg:grid-cols-[250px_1fr] lg:gap-16">
     <nav aria-label="On this page" className="lg:sticky lg:top-8 lg:self-start">
      <p className="mb-4 text-base font-black">On this page</p>
      <ol className="m-0 list-none border-l-2 border-dashed border-[#1c2b4a]/25 p-0">
        {sections.map((s, i) => {
        const on = active === s.id;
        
        return (
         <li key={s.id} className="relative">
          <span aria-hidden="true" className={`absolute -left-[7px] top-[13px] size-3 border-2 border-[#1c2b4a] transition-colors ${ on ? "bg-[#ffd23f]" : "bg-[#f4edda]" }`} />
          <a href={`#${s.id}`} aria-current={on ? "true" : undefined} className={`flex gap-3 py-2 pl-6 text-[15px] leading-6 transition-colors hover:text-[#1c2b4a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1c2b4a] ${ on ? "font-bold text-[#1c2b4a]" : "text-[#52617d]"}`}>
           <span className="tabular-nums">{String(i + 1).padStart(2, "0")}</span>
           <span>{s.title}</span>
          </a>
         </li>
         );
        })}
       </ol>
      </nav>

      <div>
       {sections.map((s, i) => (
        <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className={`scroll-mt-8 md:grid md:grid-cols-[96px_1fr] ${ i === 0 ? "" : "mt-10 border-t-2 border-dashed border-[#1c2b4a]/25 pt-10"}`}>
         <p aria-hidden="true" className="m-0 mb-3 select-none text-5xl font-black leading-none tracking-tighter text-transparent [-webkit-text-stroke:2px_#1c2b4a] md:mb-0">{String(i + 1).padStart(2, "0")}</p>
         <div className="max-w-2xl">
          <h2 id={`${s.id}-title`} className="m-0 mb-4 text-2xl font-black leading-tight tracking-tight sm:text-[28px]">{s.title}</h2>
          
          {s.body.map((text) => (
           <p key={text} className="m-0 mb-4 text-[17px] leading-8 text-[#1c2b4a]/80 [overflow-wrap:anywhere]">{text}</p>
           ))}
          
          {s.list && (
           <ul className="m-0 mb-4 list-none space-y-3 p-0">
            {s.list.map((item) => (
             <li key={item} className="flex gap-3 text-[17px] leading-8 text-[#1c2b4a]/80 [overflow-wrap:anywhere]">
              <span aria-hidden="true" className="mt-[13px] size-2.5 shrink-0 border-2 border-[#1c2b4a] bg-[#ffd23f]" />
              <span>{item}</span>
             </li>
             ))}
            </ul>
            )}
           </div>
          </section>
         ))}

         <aside className="mt-14 border-2 border-[#1c2b4a] bg-[#f4edda] p-6 shadow-[6px_6px_0_#1c2b4a] sm:p-8">
          <h2 className="m-0 mb-2 text-2xl font-black tracking-tight">Questions about this page?</h2>
          <p className="m-0 mb-5 max-w-xl leading-7 text-[#52617d]">Write to us and we will help. Your message is used only to reply to you.</p>
          <a {...navProps("/contact", onNavigate)} className={buttonClass}>Contact us</a>
         </aside>
        </div>
       </div>
     </SitePageLayout>
  );
}


const privacySections = [
  {
    id: "who-we-are",
    title: "Who we are",
    body: [`Sikailok Academy is a virtual learning environment that runs this interactive learning website. This policy explains what personal information we collect, why we collect it, and the choices you have. If anything is unclear, write to us at ${CONTACT_EMAIL}.`,],
  },
  {
    id: "what-we-collect",
    title: "Information we collect",
    body: ["We keep this to what the site needs in order to work."],
    list: [
        "Details you give us, such as your name, email address and the message you send through the contact page.",
        "Account details, if you create an account.",
        "Learning activity: the lessons, practice and challenges you complete, and the achievements you earn.",
        "Basic technical information, such as browser and device type, so the site loads and works properly.",],
  },
  {
    id: "how-we-use-it",
    title: "How we use it",
    body: ["We use information to:"],
    list: [
      "reply to your messages;",
      "save your progress and show your achievements;",
      "keep the site secure and running smoothly;",
      "improve our lessons and the campus experience.",
    ],
  },
  {
    id: "children",
    title: "Children and learners",
    body: [
      "Sikailok is made for learners of many ages. We ask children for as little information as we can, and we encourage parents and guardians to take part in their learning.",
      "If you believe a child has given us personal information without a parent or guardian's permission, contact us and we will remove it.",
    ],
  },
  {
    id: "sharing",
    title: "Sharing your information",
    body: [
      "We do not sell personal information. We share it only with service providers who help us run the site, such as hosting, and only as much as they need to do that job, or when the law requires it.",
    ],
  },
  {
    id: "security",
    title: "Storage and security",
    body: [
      "We use reasonable technical and organizational measures to protect your information. No online service can promise perfect security, so we also keep information only for as long as we need it for the purposes above.",
    ],
  },
  {
    id: "your-choices",
    title: "Your choices",
    body: [
      "You can ask us to show you the information we hold about you, correct it, or delete it. Depending on where you live, you may have further rights under local law. Contact us and we will respond as soon as we can.",
    ],
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: [
      "We may update this policy from time to time. The date at the top of the page shows the latest version, and we will announce significant changes on the site.",
    ],
  },
];

export function PrivacyPage({ onNavigate }) {
  useDocumentMeta({
    title: "Privacy Policy | Sikailok Academy",
    description: "Read how Sikailok Academy handles learner information, progress data, security, children's privacy, and your data choices.",
  });
  return (
   <LegalPage title="Privacy policy" intro="What we collect, why we collect it, and how you stay in control of it." sections={privacySections} onNavigate={onNavigate} />
  );
}


const copyrightSections = [
  {
    id: "ownership",
    title: "Who owns what",
    body: [
      "The lessons, questions, illustrations, campus map, designs, code and the Sikailok Academy name and marks are owned by Sikailok Academy and are protected by copyright and related laws.",
    ],
  },
  {
    id: "you-may",
    title: "What you may do",
    body: ["You are welcome to use Sikailok for learning and teaching."],
    list: [
      "Use the site for your own non-commercial learning.",
      "Teachers and parents may use it with their classes and children.",
      "Link to any page, and quote short passages with clear credit to Sikailok Academy.",
    ],
  },
  {
    id: "you-may-not",
    title: "What you may not do",
    body: ["Without written permission, please do not:"],
    list: [
      "copy, republish or sell our content, in whole or in part;",
      "copy the site's design or code, or present our work as yours;",
      "scrape the site in bulk or remove copyright notices.",
    ],
  },
  {
    id: "learner-work",
    title: "Work you create",
    body: [
      "Code, answers and projects you create belong to you. By submitting them on the site you allow us to store and display them to you so the site can work, and nothing more.",
    ],
  },
  {
    id: "third-party",
    title: "Third-party material",
    body: [
      "Some images, fonts or tools on the site belong to other people and are used. Those owners keep their rights.",
    ],
  },
  {
    id: "report",
    title: "Reporting a concern",
    body: [
      `If you believe something on the site infringes your copyright, write to ${CONTACT_EMAIL} with the page address and a short description. We will look into it promptly.`,
    ],
  },
];

export function CopyrightPage({ onNavigate }) {
  useDocumentMeta({
    title: "Copyright Notice | Sikailok Academy",
    description: "Understand copyright ownership, educational reuse permissions, learner work rights, and how to report concerns on Sikailok Academy.",
  });
  return (
    <LegalPage title="Copyright" intro={`Everything on Sikailok is made with care. This page explains how you can use it, and what needs permission. © ${new Date().getFullYear()} Sikailok Academy.`}  sections={copyrightSections} onNavigate={onNavigate} />
  );
}


const contactDetails = [
  { label: "Email", value: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
];

const topics = ["General question", "Feedback", "Report a problem", "Partnership"];

const fieldClass =
  "w-full border-2 border-[#1c2b4a] bg-white px-3.5 py-2.5 text-base text-[#1c2b4a] transition-colors placeholder:text-[#52617d]/60 focus:bg-[#fff8d6] focus:outline-2 focus:outline-offset-2 focus:outline-[#1c2b4a]";

function Field({ id, label, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-bold">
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
     <PageHeader title="Contact us" intro="A question, an idea, or something that is not working? Tell us and a real person will read it."/>

      <div className="grid gap-12 pt-10 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
       <div>
        <h2 className="mb-4 text-base font-black">Reach us directly</h2>
        <ul className="m-0 list-none p-0">
        {contactDetails.map((d) => (
         <li key={d.label} className="flex items-center gap-3 border-b-2 border-dashed border-[#1c2b4a]/25 py-4">
          <span className="w-16 shrink-0 text-sm font-bold text-[#52617d]">{d.label}</span>
          <a href={d.href} className={`${textLinkClass} break-all`}>{d.value}</a>
         </li>
         ))}
        </ul>
        <p className="mb-0 mt-6 max-w-sm leading-7 text-[#52617d]">We use what you send only to reply to you. Read more in our{" "}
         <a {...navProps("/privacy", onNavigate)} className={textLinkClass}>privacy policy</a>.
        </p>
       </div>

       <div className="border-2 border-[#1c2b4a] bg-[#f4edda] shadow-[6px_6px_0_#1c2b4a]">
        <div className="border-b-2 border-dashed border-[#1c2b4a] bg-[#ffd23f] px-5 py-3 sm:px-7">
         <h2 className="m-0 text-xl font-black tracking-tight">Send a message</h2>
        </div>

        <div className="p-5 sm:p-7" aria-live="polite">
         {status === "sent" ? (
          <div>
           <p className="m-0 mb-2 text-2xl font-black tracking-tight">{onSubmit ? "Message sent." : "Your email is ready."}</p>
           <p className="m-0 mb-6 leading-7 text-[#52617d]">{onSubmit ? "Thank you. We will reply by email." : "Your email app should have opened with your message. Press send there to finish."}</p>
           <button type="button" onClick={() => setStatus("idle")} className={buttonClass}>Write another</button>
          </div>
          ) : (
         
          <form onSubmit={handleSubmit} className="space-y-5">
           <div className="grid gap-5 sm:grid-cols-2">
            <Field id="name" label="Your name">
             <input id="name" name="name" type="text" required autoComplete="name" className={fieldClass} />
             </Field>
             
             <Field id="email" label="Email address">
              <input id="email" name="email" type="email" required autoComplete="email" className={fieldClass} />
             </Field>
            </div>

            <Field id="topic" label="What is it about?">
             <select id="topic" name="topic" defaultValue={topics[0]} className={fieldClass}>
              {topics.map((t) => (
               <option key={t}>{t}</option>
              ))}
             </select>
            </Field>

            <Field id="message" label="Message">
             <textarea id="message" name="message" rows={6} required className={`${fieldClass} resize-y`} />
            </Field>

            {status === "error" && (
             <p role="alert" className="m-0 border-2 border-[#1c2b4a] bg-white px-3.5 py-2.5 text-sm font-bold">That did not go through. Please try again, or email us at{" "}
             <a href={`mailto:${CONTACT_EMAIL}`} className={textLinkClass}>{CONTACT_EMAIL}</a>.
             </p>
             )}

             <button type="submit" disabled={status === "sending"} className={buttonClass}>
              {status === "sending" ? <><span className="loading-spinner" aria-hidden="true" /> Sending…</> : "Send message"}
             </button>
            </form>
            )}
          </div>
         </div>
       </div>
    </SitePageLayout>
  );
}