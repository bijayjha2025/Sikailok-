import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'

function PixelSelect({ id, label, value, options, onChange, required = false, disabled = false }) {
  const generatedId = useId()
  const listId = `pixel-select-list-${generatedId}`
  const rootRef = useRef(null)
  const triggerRef = useRef(null)
  const optionRefs = useRef([])
  const [open, setOpen] = useState(false)
  const [placement, setPlacement] = useState('below')
  const [maxHeight, setMaxHeight] = useState(240)
  const selectedIndex = options.findIndex((option) => option.value === value)
  const selectedOption = options[selectedIndex]

  useLayoutEffect(() => {
    if (!open) return undefined

    function updatePlacement() {
      const bounds = triggerRef.current?.getBoundingClientRect()
      if (!bounds) return

      const spaceAbove = bounds.top - 8
      const spaceBelow = window.innerHeight - bounds.bottom - 8
      const opensAbove = spaceBelow < 180 && spaceAbove > spaceBelow
      const availableSpace = opensAbove ? spaceAbove : spaceBelow

      setPlacement(opensAbove ? 'above' : 'below')
      setMaxHeight(Math.max(1, Math.min(240, availableSpace)))
    }

    updatePlacement()
    window.addEventListener('resize', updatePlacement)
    window.addEventListener('scroll', updatePlacement, true)
    return () => {
      window.removeEventListener('resize', updatePlacement)
      window.removeEventListener('scroll', updatePlacement, true)
    }
  }, [open])

  useEffect(() => {
    if (!open) return undefined

    function closeOnOutsideClick(event) {
      if (!rootRef.current?.contains(event.target)) setOpen(false)
    }

    document.addEventListener('pointerdown', closeOnOutsideClick)
    return () => document.removeEventListener('pointerdown', closeOnOutsideClick)
  }, [open])

  useEffect(() => {
    if (open) optionRefs.current[Math.max(0, selectedIndex)]?.focus()
  }, [open, selectedIndex])

  function closePicker(restoreFocus = false) {
    setOpen(false)
    if (restoreFocus) triggerRef.current?.focus()
  }

  function handleTriggerKeyDown(event) {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      setOpen(true)
    }
  }

  function handleOptionsKeyDown(event, index) {
    let nextIndex = index
    if (event.key === 'ArrowDown') nextIndex = Math.min(index + 1, options.length - 1)
    else if (event.key === 'ArrowUp') nextIndex = Math.max(index - 1, 0)
    else if (event.key === 'Home') nextIndex = 0
    else if (event.key === 'End') nextIndex = options.length - 1
    else if (event.key === 'Escape') {
      event.preventDefault()
      closePicker(true)
      return
    } else {
      return
    }

    event.preventDefault()
    optionRefs.current[nextIndex]?.focus()
  }

  return (
   <div ref={rootRef} className="pixel-select" onBlur={(event) => { if (!rootRef.current?.contains(event.relatedTarget)) setOpen(false)}}>
    <button ref={triggerRef} id={id} className="pixel-select-trigger" type="button" role="combobox" aria-label={label} aria-haspopup="listbox" aria-expanded={open} aria-controls={listId} aria-required={required || undefined} disabled={disabled} onClick={() => setOpen((isOpen) => !isOpen)} onKeyDown={handleTriggerKeyDown}>
     <span className="min-w-0 flex-1 truncate">{selectedOption?.label ?? label}</span>
     <ChevronDown size={16} aria-hidden="true" />
    </button>
    
    {open && (
     <div id={listId} className={`pixel-select-menu pixel-select-menu-${placement}`} role="listbox" aria-label={label} style={{ maxHeight }} >
     {options.map((option, index) => (
     <button key={option.value} ref={(element) => { optionRefs.current[index] = element }} className="pixel-select-option" type="button" role="option" aria-selected={option.value === value} onClick={() => { onChange(option.value)
      closePicker(true) }} onKeyDown={(event) => handleOptionsKeyDown(event, index)}>
      {option.label}
     </button>
    ))}
    </div>
    )}
   </div>
  )
}

export default PixelSelect
