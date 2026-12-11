import { useEffect, useRef, useState } from 'react'

export function Dropdown({ trigger, children, align = 'right', className = '' }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <div ref={ref} className={`relative inline-block ${className}`}>
      <div onClick={() => setOpen((prev) => !prev)}>{trigger}</div>
      {open && (
        <div
          onClick={() => setOpen(false)}
          className={`absolute z-40 mt-2 min-w-[180px] rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-surface)] p-1.5 shadow-[var(--shadow-float)] animate-modal-in ${
            align === 'left' ? 'left-0' : 'right-0'
          }`}
        >
          {children}
        </div>
      )}
    </div>
  )
}
