import {useEffect, useRef, useState} from 'react'
import Button from './Button'

export default function MenuButton({
  label,
  icon,
  variant = 'secondary',
  size = 'md',
  shape = 'rounded',
  items = [],
}) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  const toggle = () => setOpen((o) => !o)

  // Ferme le menu en cliquant ailleurs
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
    <div className={`menu-btn ${open ? 'menu-btn--open' : ''}`} ref={ref}>
      <Button
        variant={variant}
        size={size}
        shape={shape}
        icon={icon}
        iconPosition='right'
        onClick={toggle}>
        {label}
      </Button>

      <div className='menu-btn__dropdown'>
        {items.map((item, i) =>
          item.type === 'divider' ? (
            <div key={i} className='menu-btn__divider' />
          ) : (
            <div
              key={i}
              className='menu-btn__item'
              onClick={() => {
                setOpen(false)
                item.onClick && item.onClick()
              }}>
              {item.icon && <span className='menu-btn__icon'>{item.icon}</span>}
              {item.label}
            </div>
          ),
        )}
      </div>
    </div>
  )
}
