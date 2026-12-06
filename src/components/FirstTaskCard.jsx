function FirstTaskCard({ title, instruction, children }) {
  return (
    <section className="pixel-first-task" aria-label={title}>
     <h2 className="sr-only">{title}</h2>
     <p className="m-0 text-sm leading-6">{instruction}</p>
     {children ? <div className="pixel-first-task-actions">{children}</div> : null}
    </section>
  )
}

export default FirstTaskCard