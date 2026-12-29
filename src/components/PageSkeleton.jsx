function SkeletonBar({ width = '100%', height = '1rem', className = '' }) {
  return <span aria-hidden="true" className={`loading-skeleton ${className}`} style={{ width, height }} />
}

function SkeletonCard({ className = '' }) {
  return (
   <div aria-hidden="true" className={`loading-skeleton-card ${className}`}>
    <SkeletonBar width="38%" height=".85rem" />
    <SkeletonBar width="82%" height=".7rem" />
   </div>
  )
}

function LoadingStatus({ children }) {
  return (
   <p className="loading-skeleton-status" role="status">
    <span aria-hidden="true" className="loading-spinner" />
    {children}
   </p>
  )
}

function CampusSkeleton() {
  return (
   <div className="campus-skeleton" aria-busy="true">
    <LoadingStatus>Preparing the campus map…</LoadingStatus>
    <div className="campus-skeleton-stage" aria-hidden="true">
     <span className="campus-skeleton-building campus-skeleton-library" />
     <span className="campus-skeleton-building campus-skeleton-school" />
     <span className="campus-skeleton-building campus-skeleton-lab" />
     <span className="campus-skeleton-building campus-skeleton-small" />
     <span className="campus-skeleton-marker" />
    </div>
    
    <section className="campus-skeleton-controls" aria-hidden="true">
     <SkeletonBar width="10rem" height=".65rem" />
     <SkeletonBar height="3.25rem" />
     
     <div className="flex flex-wrap gap-2">
      <SkeletonBar width="8rem" height="2.5rem" />
      <SkeletonBar width="7rem" height="2.5rem" />
      <SkeletonBar width="9rem" height="2.5rem" />
      <SkeletonBar width="8rem" height="2.5rem" />
      <SkeletonBar width="7rem" height="2.5rem" />
     </div>
    </section>
   </div>
  )
}

function PageSkeleton({ path = '/' }) {
  if (path === '/') return <CampusSkeleton />

  const isLibrary = path.startsWith('/library')
  const libraryParts = path.split('/').filter(Boolean)
  const isLibraryHome = isLibrary && libraryParts.length === 1
  const isLesson = isLibrary && libraryParts.length > 2
  const isPractice = path === '/practice'
  const label =
        isLibrary ? 'Library' : path === '/main-school'
        ? 'Main School' : path === '/computer-lab'
        ? 'Computer Laboratory' : path === '/examination-hall' || isPractice
        ? 'Examination Hall' : path === '/achievement-hall'
        ? 'Achievement Hall' : path === '/privacy'
        ? 'Privacy' : path === '/copyright'
        ? 'Copyright' : path === '/contact'
        ? 'Contact' : 'Playground'

  return (
   <main className="pixel-page" aria-busy="true">
    <LoadingStatus>Preparing {label}…</LoadingStatus>
    <header className="campus-page-header" aria-hidden="true">
     <div className="campus-page-branding">
      <SkeletonBar width="2.25rem" height="2.25rem" />
      <SkeletonBar width="9rem" height="1rem" />
     </div>
    </header>

    <section className={`pixel-page-content ${isLibrary || path === '/main-school' || path === '/computer-lab' ? 'max-w-[1000px]' : 'max-w-[1200px]'}`}>
     <div className="pixel-panel pixel-location-panel grid gap-4 p-3.5 sm:gap-5 sm:p-6" aria-hidden="true">
      {isLibrary ? (
       <div className="grid gap-5">
        {isLibraryHome && <SkeletonBar width="12rem" height="2.25rem" />}
        
        {isLesson ? (
        <>
         <SkeletonBar width="2.5rem" height="2.5rem" />
         <SkeletonBar width="12rem" height=".7rem" />
         <SkeletonCard />
         
         <div className="grid gap-3">
          <SkeletonBar width="72%" height="1rem" />
          <SkeletonBar height=".8rem" />
          <SkeletonBar width="94%" height=".8rem" />
          <SkeletonBar width="87%" height=".8rem" />
          <SkeletonBar height="10rem" />
          <SkeletonBar width="90%" height=".8rem" />
          <SkeletonBar width="70%" height=".8rem" />
         </div>
         
         <div className="flex justify-between border-t border-slate-200 pt-4">
          <SkeletonBar width="2.25rem" height="2.25rem" />
          <SkeletonBar width="2.25rem" height="2.25rem" />
         </div>
        </>
        
      ) : isLibraryHome ? (
        <>
         <SkeletonCard />
          <div className="flex flex-wrap gap-2">
           {Array.from({ length: 7 }, (_, index) => (
            <SkeletonBar key={index} width={`${6 + (index % 3)}rem`} height="2.5rem" />
           ))}
          </div>
        </>
        ) : (
        <>
         <SkeletonBar width="2.5rem" height="2.5rem" />
         <SkeletonBar width="4rem" height=".7rem" />
         <SkeletonBar width="11rem" height="2rem" />
         <SkeletonCard />
         <SkeletonBar width="10rem" height="1rem" />
         <div className="flex flex-wrap gap-2">
          {Array.from({ length: 7 }, (_, index) => (
            <SkeletonBar key={index} width={`${6 + (index % 3)}rem`} height="2.5rem" />
          ))}
         </div>
        </>
        )}
       </div>
        
      ) : path === '/main-school' ? (
      
      <div className="grid gap-5 md:grid-cols-[minmax(220px,0.8fr)_minmax(380px,1.2fr)]">
       <div className="grid content-start gap-3">
        <SkeletonBar width="5rem" height=".7rem" />
        <SkeletonBar width="12rem" height="2rem" />
        <SkeletonCard />
        <SkeletonBar width="13rem" height="1rem" />
        {Array.from({ length: 4 }, (_, index) => <SkeletonCard key={index} />)}
       </div>
       
       <div className="grid content-start gap-4 border-2 border-[#1c2b4a]/20 p-4">
        <SkeletonBar width="55%" height="1rem" />
        <SkeletonBar height="2.75rem" />
        <SkeletonBar width="30%" height="1rem" />
        <SkeletonBar height="2.75rem" />
        <SkeletonBar width="7rem" height="2.5rem" />
       </div>
      </div>
      
    ) : path === '/computer-lab' ? (
      <div className="grid gap-4">
       <SkeletonBar width="14rem" height="2rem" />
       <SkeletonCard />
       <SkeletonBar width="12rem" height="1rem" />
       <div className="pixel-activity-choices">
        {Array.from({ length: 5 }, (_, index) => <SkeletonCard key={index} />)}
       </div>
      </div>

    ) : path === '/examination-hall' ? (
    <div className="grid gap-4">
     <SkeletonBar width="5rem" height=".7rem" />
     <SkeletonBar width="14rem" height="2rem" />
     <SkeletonBar width="12rem" height="1rem" />
     <div className="pixel-activity-choices">
      {Array.from({ length: 4 }, (_, index) => <SkeletonCard key={index} />)}
     </div>
    </div>
    
   ) : isPractice ? (
     <div className="grid gap-4">
      <SkeletonBar width="14rem" height="2rem" />
      <SkeletonCard />
      <div className="grid gap-4 lg:grid-cols-[minmax(220px,.7fr)_minmax(0,1.3fr)]">
       <div className="grid content-start gap-2">
        {Array.from({ length: 5 }, (_, index) => <SkeletonCard key={index} />)}
       </div>
       
       <div className="grid content-start gap-3 border-y-2 border-[#1c2b4a]/20 py-4 md:border-y-0 md:py-0">
        <SkeletonBar width="8rem" height=".7rem" />
        <SkeletonBar width="68%" height="1.4rem" />
        <SkeletonBar height="3rem" />
        <SkeletonBar height="12rem" />
        <SkeletonBar width="8rem" height="2.5rem" />
       </div>
      </div>
     </div>
     
    ) : path === '/achievement-hall' ? (
    <div className="grid gap-4">
     <SkeletonBar width="5rem" height=".7rem" />
     <SkeletonBar width="16rem" height="2rem" />
     <SkeletonCard />
     
     <div className="flex flex-wrap gap-2 border-b-2 border-[#1c2b4a]/20 pb-3">
      {Array.from({ length: 3 }, (_, index) => <SkeletonBar key={index} width="6rem" height="2rem" />)}
     </div>
     
     <div className="grid gap-3 sm:grid-cols-3">
      {Array.from({ length: 3 }, (_, index) => <SkeletonCard key={index} />)}
     </div>
      
     <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }, (_, index) => <SkeletonCard key={index} />)}
     </div>
    </div>
    
  ) : (
    <div className="grid gap-4">
     <SkeletonBar width="5rem" height=".7rem" />
     <SkeletonBar width="12rem" height="2rem" />
     <SkeletonCard />
     
     <div className="grid gap-4 sm:grid-cols-3">
      {Array.from({ length: 3 }, (_, index) => (
      <div className="grid gap-2" key={index}>
       <SkeletonBar width="6rem" height=".8rem" />
       <SkeletonBar height="2.75rem" />
      </div>
      ))}
     </div>
     <SkeletonBar width="16rem" height=".75rem" />
     </div>
     )}
    </div>
    </section>
   </main>
  )
}

export default PageSkeleton
