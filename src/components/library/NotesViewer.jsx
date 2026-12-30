import { useEffect, useMemo, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github.css";
import { getCalloutVariant, normalizeNoteMarkdown } from "./normalizeNoteMarkdown";

gsap.registerPlugin(ScrollTrigger);

export default function NotesViewer({ content }) {
  const articleRef = useRef(null);
  const formattedContent = useMemo(() => normalizeNoteMarkdown(content), [content]);

  useEffect(() => {
    const container = articleRef.current;
    if (!container) return undefined;
    if (typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    const context = gsap.context(() => {
      const targets = Array.from(
        container.querySelectorAll("h2, h3, pre, blockquote, .notes-table-scroll")
      ).filter((el) => el.getBoundingClientRect().top > window.innerHeight * 0.9);

      if (targets.length === 0) return;

      gsap.set(targets, { opacity: 0, y: 14 });
      ScrollTrigger.batch(targets, {
        start: "top 92%",
        once: true,
        onEnter: (batch) => {
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: 0.42,
            stagger: 0.05,
            ease: "power2.out",
            clearProps: "transform,opacity",
          });
        },
      });
    }, container);

    return () => context.revert();
  }, [content]);

  return (
    <article ref={articleRef} className="notes-prose">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeHighlight]}
        components={{
          blockquote: ({ children }) => {
            const variant = getCalloutVariant(children);
            return (
              <blockquote className={variant ? `notes-callout notes-callout-${variant}` : undefined}>
                {children}
              </blockquote>
            );
          },
          table: ({ children }) => (
            <div className="notes-table-scroll">
              <table>{children}</table>
            </div>
          ),
        }}
      >
        {formattedContent}
      </ReactMarkdown>
    </article>
  )
}