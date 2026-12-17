import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { isPreviewLanguage } from '../../content/runnerConfig.js'
import PreviewFrame from './PreviewFrame.jsx'

function CodeRunnerPanel({ question, editor, runner, onRun, onReset }) {
  const isPreview = isPreviewLanguage(editor.language)
  const { result, running } = runner
  const [showExtra, setShowExtra] = useState(false)
  const hasOptionalInput = editor.language === 'python' || editor.language === 'html'
  const extraVisible = showExtra || (editor.language === 'python' && Boolean(editor.stdin)) || (editor.language === 'html' && Boolean(editor.cssCode))

  return (
   <div className="pixel-panel grid min-w-0 gap-3 overflow-hidden p-3 sm:p-4">
    <div className="flex flex-wrap items-center justify-between gap-2">
     <h2 className="m-0 text-lg font-extrabold sm:text-xl">Write and run</h2>
     {hasOptionalInput && (
      <button
       className="game-button"
       type="button"
       aria-expanded={extraVisible}
       onClick={() => setShowExtra((open) => !open)}
      >
       {extraVisible
         ? (editor.language === 'python' ? 'Hide input' : 'Hide CSS')
         : (editor.language === 'python' ? '+ Program input' : '+ Preview CSS')}
      </button>
     )}
    </div>

    <label className="grid gap-1 text-sm font-bold" htmlFor="practice-code">
     {editor.language.toUpperCase()} code
     <textarea id="practice-code" className="pixel-code-editor min-h-[200px] sm:min-h-[260px] w-full resize-y border-2 p-3 font-mono text-sm leading-6 outline-none focus-visible:ring-3 focus-visible:ring-[#ffd23f]/70" value={editor.code} onChange={(event) => editor.setCode(event.target.value)} spellCheck="false" autoCapitalize="off" autoComplete="off" />
    </label>

    <AnimatePresence initial={false}>
     {editor.language === 'python' && extraVisible && (
      <motion.label
       key="python-stdin"
       className="grid gap-1 overflow-hidden text-sm font-bold"
       htmlFor="program-input"
       initial={{ opacity: 0, height: 0 }}
       animate={{ opacity: 1, height: 'auto' }}
       exit={{ opacity: 0, height: 0 }}
       transition={{ duration: 0.2, ease: [0.2, 0.72, 0.2, 1] }}
      >
       Standard input <span className="font-normal text-slate-600">(one input value per line)</span>
       <textarea id="program-input" className="pixel-field min-h-[72px] resize-y font-mono" value={editor.stdin} onChange={(event) => editor.setStdin(event.target.value)} placeholder="Optional input for input()" />
      </motion.label>
     )}

     {editor.language === 'html' && extraVisible && (
      <motion.label
       key="html-css"
       className="grid gap-1 overflow-hidden text-sm font-bold"
       htmlFor="preview-css"
       initial={{ opacity: 0, height: 0 }}
       animate={{ opacity: 1, height: 'auto' }}
       exit={{ opacity: 0, height: 0 }}
       transition={{ duration: 0.2, ease: [0.2, 0.72, 0.2, 1] }}
      >
       Preview CSS
       <textarea id="preview-css" className="pixel-field min-h-[90px] resize-y font-mono text-sm" value={editor.cssCode} onChange={(event) => editor.setCssCode(event.target.value)} />
      </motion.label>
     )}
    </AnimatePresence>

     <div className="flex flex-wrap items-center gap-2">
      <button className="game-button-primary" type="button" onClick={onRun} disabled={running}>
       {running ? 'Running…' : isPreview ? 'Update preview' : 'Run code'}
      </button>
      {question && <button className="game-button" type="button" onClick={onReset}>Reset starter</button>}
     </div>

     {isPreview ? (
      <section className="grid gap-2" aria-label="Code preview">
       <h3 className="m-0 text-base font-extrabold">Preview</h3>
       <div className="min-h-[220px] sm:min-h-[280px] border-2 border-[#1c2b4a] bg-white">
       {result?.kind === 'preview' ? (
       <PreviewFrame language={editor.language} code={result.code} cssCode={editor.cssCode} />
       ) : <p className="p-4 text-sm text-slate-600">Run your code to see the preview.</p>}
       </div>
      </section>
      ) : (
      
      <section className="grid gap-2" aria-label="Program output" aria-busy={running}>
       <h3 className="m-0 text-base font-extrabold">Output</h3>
       <pre className="pixel-code-output m-0 min-h-20 overflow-x-auto whitespace-pre-wrap break-words border-2 p-3 font-mono text-sm" aria-live="polite">
        {running ? (
         <span className="grid gap-2" role="status" aria-label="Running your program">
          <span>Running your program…</span>
          <span className="loading-skeleton h-2 w-3/4" />
          <span className="loading-skeleton h-2 w-1/2" />
         </span>
        ) : !result ? 'Run your program to see its output.' : result.error ? `Error: ${result.error}` : result.output || '(no output)'}
       </pre>
       {result?.image && (
        <figure className="m-0 grid gap-2">
         <figcaption className="text-sm font-bold">Matplotlib chart</figcaption>
         <img className="max-h-[480px] max-w-full border-2 border-[#1c2b4a] bg-white object-contain" src={result.image} alt="Chart generated by your Python program" />
        </figure>
       )}
       <AnimatePresence>
        {result?.status && (
        <motion.p
         key={result.status}
         initial={{ opacity: 0, y: 4 }}
         animate={{ opacity: 1, y: 0 }}
         exit={{ opacity: 0 }}
         transition={{ duration: 0.2 }}
         className={`m-0 text-sm font-bold ${result.status === 'pass' ? 'text-green-800' : 'text-amber-800'}`}
         aria-live="polite"
        >
         {result.status === 'pass'? 'Nice work — the output matches this question.' : 'Not quite yet — compare your output with the expected result and try again.'}
        </motion.p>
        )}
       </AnimatePresence>
      </section>
     )}
   </div>
  )
}
export default CodeRunnerPanel