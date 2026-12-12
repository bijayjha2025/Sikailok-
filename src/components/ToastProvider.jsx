import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { AlertTriangle, CheckCircle2, Info, X } from 'lucide-react'
import { ToastContext } from '../hooks/useToast.js'

const MAX_TOASTS = 3

const toastVariants = {
  success: {
    container: 'bg-[#f4faef] text-[#1c2b4a]',
    badge: 'bg-[#4f9e56] text-white',
    icon: CheckCircle2,
  },
  error: {
    container: 'bg-[#fffbeb] text-[#1c2b4a]',
    badge: 'bg-[#d97706] text-white',
    icon: AlertTriangle,
  },
  info: {
    container: 'bg-[#fff8df] text-[#1c2b4a]',
    badge: 'bg-[#ffd23f] text-[#1c2b4a]',
    icon: Info,
  },
}

function ToastItem({ toast, onDismiss }) {
  const variant = toastVariants[toast.kind] || toastVariants.info
  const Icon = variant.icon

  return (
   <motion.div layout role={toast.kind === 'error' ? 'alert' : 'status'} data-motion="managed" aria-live={toast.kind === 'error' ? 'assertive' : 'polite'} initial={{ opacity: 0, y: -14, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -10, scale: 0.96 }} transition={{ type: 'spring', stiffness: 400, damping: 30 }} className={`pointer-events-auto flex items-start gap-2.5 border-2 border-[#1c2b4a] p-3 shadow-[4px_4px_0_#1c2b4a] ${variant.container}`} >
    <span className={`mt-0.5 grid size-7 shrink-0 place-items-center border border-[#1c2b4a] ${variant.badge}`} aria-hidden="true" >
     <Icon size={16} strokeWidth={2.25} />
    </span>
    
    <div className="min-w-0 flex-1 grid gap-0.5">
     {toast.title ? <p className="m-0 text-sm font-extrabold leading-snug">{toast.title}</p> : null}
     {toast.message ? <p className="m-0 text-xs leading-snug text-[#344563]">{toast.message}</p> : null}
    </div>
    
    <button className="game-button game-button-icon shrink-0" type="button" onClick={() => onDismiss(toast.id)} aria-label="Dismiss notification" >
     <X size={15} aria-hidden="true" />
    </button>
   </motion.div>
  )
}

function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])
  const timersRef = useRef(new Map())
  const nextIdRef = useRef(0)

  const dismissToast = useCallback((id) => {
    const timer = timersRef.current.get(id)
    if (timer) {
      window.clearTimeout(timer)
      timersRef.current.delete(id)
    }
    setToasts((current) => current.filter((item) => item.id !== id))
  }, [])

  const showToast = useCallback(({ kind = 'info', title, message, duration }) => {
    const id = ++nextIdRef.current
    const timeoutMs = duration ?? (kind === 'error' ? 5000 : 3800)

    setToasts((current) => {
      const next = [...current, { id, kind, title, message }]
      if (next.length > MAX_TOASTS) {
        const overflow = next.slice(0, next.length - MAX_TOASTS)
        overflow.forEach((removed) => {
          const timer = timersRef.current.get(removed.id)
          if (timer) {
            window.clearTimeout(timer)
            timersRef.current.delete(removed.id)
          }
        })
        return next.slice(-MAX_TOASTS)
      }
      return next
    })

    const timer = window.setTimeout(() => {
      timersRef.current.delete(id)
      setToasts((current) => current.filter((item) => item.id !== id))
    }, timeoutMs)
    timersRef.current.set(id, timer)

    return id
  }, [])

  useEffect(() => {
    const timers = timersRef.current
    return () => {
      timers.forEach((timer) => window.clearTimeout(timer))
      timers.clear()
    }
  }, [])

  const value = useMemo(() => ({ showToast, dismissToast }), [showToast, dismissToast])

  return (
   <ToastContext.Provider value={value}>
    {children}
    <div className="pointer-events-none fixed top-16 right-4 left-4 z-50 flex flex-col gap-2 sm:left-auto sm:w-full sm:max-w-sm" aria-label="Notifications" >
     <AnimatePresence initial={false}>
      {toasts.map((toast) => (
      <ToastItem key={toast.id} toast={toast} onDismiss={dismissToast} />
      ))}
     </AnimatePresence>
    </div>
   </ToastContext.Provider>
  )
}

export default ToastProvider