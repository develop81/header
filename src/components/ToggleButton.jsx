import {useState} from 'react'

export default function ToggleButton({
  children,
  icon,
  size = 'md',
  variant = 'primary',
  shape = 'rounded',
  defaultOn = false,
  disabled = false,
  onToggle,
  ...props
}) {
  const [on, setOn] = useState(defaultOn)
  const [ripple, setRipple] = useState(false)

  const isDisabled = disabled

  const handleClick = () => {
    if (isDisabled) return

    setRipple(true)
    setTimeout(() => setRipple(false), 400)

    const newState = !on
    setOn(newState)

    if (onToggle) onToggle(newState)
  }

  const classNames = [
    'toggle',
    `toggle--${variant}`,
    `toggle--${size}`,
    `toggle--shape-${shape}`,
    on ? 'toggle--on' : '',
    ripple ? 'toggle--ripple' : '',
    isDisabled ? 'toggle--disabled' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <button
      className={classNames}
      onClick={handleClick}
      disabled={isDisabled}
      {...props}>
      {icon && <span className='toggle__icon'>{icon}</span>}
      <span className='toggle__label'>{children}</span>
    </button>
  )
}
