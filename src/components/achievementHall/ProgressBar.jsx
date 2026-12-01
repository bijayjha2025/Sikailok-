function ProgressBar({ value, max, label }) {
 const percent = max > 0 ? Math.min(100, Math.round((value /max) * 100)) : 0

 return(
  <div className="h-3 w-full border-2 border-[#1c2b4a] bg-white" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={value}>
    <div className="h-full bg-[#ffd23f]" style={{ width: `${percent}%` }} />
   </div>
 )
    
}

export default ProgressBar