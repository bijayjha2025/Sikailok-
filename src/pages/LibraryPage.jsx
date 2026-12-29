import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import NotesViewer from '../components/library/NotesViewer'
import CampusPageHeader from '../components/CampusPageHeader.jsx'
import { CampusEmblem } from '../components/CampusScenes.jsx'
import FirstTaskCard from '../components/FirstTaskCard.jsx'
import { extractMetaDescription, useDocumentMeta } from '../hooks/useDocumentMeta.js'

const subjects = [
  { id: 'html', title: 'HTML', description: 'Learn HTML step by step with practical lessons on page structure, text formatting, lists, links, images, tables, layout, and forms.' },
  { id: 'css', title: 'CSS', description: 'Learn CSS syntax, selectors, text properties, backgrounds, the box model, and units through clear, beginner-friendly lessons.' },
  { id: 'python', title: 'Python', description: 'Learn Python programming from variables and loops to functions, error handling, Pandas, and data visualization.' },
  { id: 'dbms', title: 'DBMS', description: 'Understand databases, tables, keys, data types, MySQL, DDL, and DML commands with practical SQL examples and notes.' },
  { id: 'iot-and-robotics', title: 'IOT & Robotics', description: 'Explore Internet of Things concepts, robotics components, programming, microcontrollers, applications, and Tinkercad simulations.' },
  { id: 'telecommunication-and-networking', title: 'Telecommunication & Networking', description: 'Study telecommunication and computer networking fundamentals at Sikailok Academy. Notes and lessons coming soon.' },
  { id: 'multimedia-components', title: 'Multimedia', description: 'Explore multimedia components and digital media concepts at Sikailok Academy. Notes and lessons coming soon.' },
  { id: 'artificial-intelligence', title: 'AI & Contemporary Technologies', description: 'Discover artificial intelligence concepts, machine learning,the growing technology, and applications at Sikailok Academy. Notes and lessons coming soon.' },
  { id: 'block-programming', title: 'Block Programming', description: 'Learn visual logic and block programming fundamentals at Sikailok Academy. Notes and lessons coming soon.' },
]

const markdownNotes = import.meta.glob('../content/**/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
})

function slugify(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

const fileNotes = Object.entries(markdownNotes).flatMap(([path, content]) => {
  const match = path.match(/^\.\.\/content\/([^/]+)\/(?:(chapter\d+)\/)?([^/]+)\.md$/i)
  if (!match) return []

  const [, rawSubjectId, chapterSlug = '', fileName] = match
  const subjectId = rawSubjectId === 'sql' ? 'dbms' : rawSubjectId
  if (!subjects.some((subject) => subject.id === subjectId)) return []

  const title = content.match(/^#\s*(.+)$/m)?.[1]?.trim()
    || fileName.replace(/[-_]+/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase())
  const filenameSlug = slugify(fileName)
  const slug = subjectId === 'html' && filenameSlug === 'introduction'
    ? 'introduction-to-html'
    : filenameSlug
  const chapterNumber = Number(chapterSlug.match(/\d+/)?.[0] || 0)

  return [{
    id: `${subjectId}-${chapterSlug}-${filenameSlug}`,
    subjectId,
    chapterSlug: chapterSlug.toLowerCase(),
    chapterNumber,
    chapterTitle: chapterSlug ? `Chapter ${chapterNumber}` : 'Lessons',
    fileName,
    title,
    slug,
    content,
  }]
})

const lessons = fileNotes
  .map((lesson) => ({
    ...lesson,
    route: lesson.chapterSlug
      ? lesson.subjectId === 'html' && lesson.slug === 'introduction-to-html'
        ? `/library/${lesson.subjectId}/${lesson.slug}`
        : `/library/${lesson.subjectId}/${lesson.chapterSlug}/${lesson.slug}`
      : `/library/${lesson.subjectId}/${lesson.slug}`,
  }))
  .sort((a, b) => a.subjectId.localeCompare(b.subjectId)
    || a.chapterNumber - b.chapterNumber
    || Number(b.fileName === 'introduction') - Number(a.fileName === 'introduction')
    || a.fileName.localeCompare(b.fileName))

function LibraryPage({ onBack, onNavigate, subject, chapterSlug, lessonSlug }) {
  const selectedSubject = subjects.find((item) => item.id === subject)
  const subjectLessons = lessons.filter((lesson) => lesson.subjectId === subject)
  const currentLesson = subjectLessons.find((lesson) => (
    lesson.slug === lessonSlug
    && (!chapterSlug || lesson.chapterSlug === chapterSlug.toLowerCase())
  )) || subjectLessons.find((lesson) => lesson.slug === lessonSlug)
  const currentIndex = subjectLessons.findIndex((lesson) => lesson.id === currentLesson?.id)
  const chapters = [...new Set(subjectLessons.map((lesson) => lesson.chapterSlug))]

  const pageTitle = currentLesson && selectedSubject
    ? `${currentLesson.title} — ${selectedSubject.title} | Sikailok Academy`
    : selectedSubject
      ? `${selectedSubject.title} Lessons — Library | Sikailok Academy`
      : 'Library — CS & Coding Lessons | Sikailok Academy'
  const pageDescription = currentLesson && selectedSubject
    ? extractMetaDescription(
      currentLesson.content,
      `Study ${currentLesson.title} in ${selectedSubject.title} with clear notes and examples at Sikailok Academy.`,
    )
    : selectedSubject
      ? selectedSubject.description
      : 'Browse structured notes and tutorials covering HTML, CSS, Python, DBMS, SQL, IoT, robotics, and computer science at Sikailok Academy.'

  useDocumentMeta({ title: pageTitle, description: pageDescription })

  return (
    <main className="pixel-page">
      <CampusPageHeader onBack={onBack} />

      <section className="pixel-page-content max-w-[1000px]">
        <div className="pixel-panel pixel-location-panel grid gap-5 p-4 sm:p-6">
          <AnimatePresence mode="wait" initial={false}>
          {!selectedSubject ? (
            <motion.div
              key="library-subjects"
              className="grid gap-5"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.2, 0.72, 0.2, 1] }}
            >
              <div className="flex items-center gap-4">
                <CampusEmblem variant="library" />
                <div className="min-w-0">
                  <p className="pixel-kicker">Study &amp; notes</p>
                  <h1 className="pixel-title m-0">Library</h1>
                </div>
              </div>
              <FirstTaskCard title="Choose a subject" instruction="Pick one to open its lessons.">
               <div className="flex flex-wrap gap-2" role="group" aria-label="Choose a notes subject">
                {subjects.map((item) => (
                 <button key={item.id}  className="game-button font-bold" type="button" onClick={() => onNavigate(`/library/${item.id}`)}>{item.title}</button>
                ))}
               </div>
              </FirstTaskCard>
            </motion.div>
          ) : currentLesson ? (
            <motion.div
              key={`library-lesson-${currentLesson.id}`}
              className="grid min-w-0 gap-5"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.2, 0.72, 0.2, 1] }}
            >
              <button
                className="game-button game-button-icon justify-self-start"
                type="button"
                aria-label={`Back to ${selectedSubject.title} chapters`}
                onClick={() => onNavigate(`/library/${subject}`)}
              >
                <ArrowLeft size={16} aria-hidden="true" />
              </button>
              <p className="pixel-kicker">
                {selectedSubject.title} / {currentLesson.chapterTitle}
              </p>
              <FirstTaskCard title={`Read ${currentLesson.title}`} instruction="Start with the notes below. Use Next to continue." />
              <NotesViewer content={currentLesson.content} />
            
            {subject === 'python' && (
             <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border-2 border-[#1c2b4a] bg-[#fff3c4] p-4">
              <div className="grid gap-1">
               <strong>Ready to practice this lesson?</strong>
               <span className="text-sm text-slate-700">Solve focused questions only for {currentLesson.title}.</span>
              </div>
             <button className="game-button-primary" type="button" onClick={() => onNavigate(`/practice?subject=${encodeURIComponent(subject)}&lesson=${encodeURIComponent(currentLesson.slug)}&title=${encodeURIComponent(currentLesson.title)}`)}>Practice this chapter</button>
             </div>
             )}
              <nav className="flex flex-wrap justify-between gap-3 border-t border-slate-200 pt-4" aria-label="Lesson navigation">
                {currentIndex > 0 ? (
                  <button
                    className="game-button game-button-icon"
                    type="button"
                    aria-label="Previous lesson"
                    onClick={() => onNavigate(subjectLessons[currentIndex - 1].route)}
                  >
                    <ArrowLeft size={16} aria-hidden="true" />
                  </button>
                ) : <span />}
                {currentIndex < subjectLessons.length - 1 ? (
                  <button
                    className="game-button game-button-icon"
                    type="button"
                    aria-label="Next lesson"
                    onClick={() => onNavigate(subjectLessons[currentIndex + 1].route)}
                  >
                    <ArrowRight size={16} aria-hidden="true" />
                  </button>
                ) : null}
              </nav>
            </motion.div>
          ) : (
            <motion.div
              key={`library-chapters-${selectedSubject.id}`}
              className="grid gap-5"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.2, 0.72, 0.2, 1] }}
            >
              <button
                className="game-button game-button-icon justify-self-start"
                type="button"
                aria-label="Back to subjects"
                onClick={() => onNavigate('/library')}
              >
                <ArrowLeft size={16} aria-hidden="true" />
              </button>
              <p className="pixel-kicker">Subject</p>
              <h1 className="pixel-title m-0">{selectedSubject.title}</h1>
              {chapters.length > 0 && (
                <FirstTaskCard title="Choose a lesson" instruction="Open any lesson below to begin." />
              )}
              {chapters.length === 0 ? (
                <p className="pixel-info m-0">No notes have been added to this subject yet.</p>
              ) : chapters.map((chapter) => {
                const chapterLessons = subjectLessons.filter((lesson) => lesson.chapterSlug === chapter)

                return (
                  <section key={chapter || 'lessons'} className="grid gap-3">
                    <h2 className="m-0 text-xl font-extrabold">
                      {chapterLessons[0].chapterTitle}
                      {chapterLessons[0].chapterNumber === 1 ? ': Getting Started' : ''}
                    </h2>
                    <div className="flex flex-wrap gap-2">
                      {chapterLessons.map((lesson) => (
                        <button
                          key={lesson.id}
                          className="game-button"
                          type="button"
                          onClick={() => onNavigate(lesson.route)}
                        >
                          {lesson.title}
                        </button>
                      ))}
                    </div>
                  </section>
                )
              })}
            </motion.div>
          )}
          </AnimatePresence>
        </div>
      </section>
    </main>
  )
}

export default LibraryPage
