import CampusPageHeader from '../components/CampusPageHeader.jsx'

function LocationPage({ title, description, quest, onBack }) {
  return (
   <main className="pixel-page">
    <CampusPageHeader onBack={onBack} />
     <section className="pixel-page-content max-w-[1000px]">
      <div className="pixel-panel pixel-location-panel grid gap-5 p-4 sm:p-6 md:grid-cols-[1.1fr_0.9fr] md:items-center">
       <div className="grid gap-3">
        <p className="pixel-kicker">Sikailok Academy / Location</p>
        <h1 className="pixel-title m-0">{title}</h1>
        <p className="pixel-info m-0">{description}</p>
       </div>
       <div>
        <div className="pixel-quest my-0">
         <strong>Current quest</strong>
         <span>{quest}</span>
        </div>
        <button className="game-button-primary mt-4" type="button" onClick={() => window.alert('Quest starting soon!')}>Start quest</button>
       </div>
      </div>
     </section>
   </main>
  )
}

export default LocationPage
