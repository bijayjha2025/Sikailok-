import { ArrowLeft } from 'lucide-react'

function CampusPageHeader({ onBack, children }) {
 return (
  <header className="campus-page-header">
   <div className="campus-page-branding">
    <button className="game-button game-button-icon" type="button" onClick={onBack} aria-label="Back to campus">
     <ArrowLeft size={16} aria-hidden="true" />
    </button>
    <div className="campus-page-brand">
     <span className="campus-page-brand-mark" aria-hidden="true">S</span>
     <span>Sikailok Academy</span>
    </div>
   </div>

   <div className="campus-page-actions">
    {children}
   </div>
  </header>
  )
}

export default CampusPageHeader