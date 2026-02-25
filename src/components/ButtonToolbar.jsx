export default function ButtonToolbar({
  children,
  vertical = false,
  grouped = false,
  ...props
}) {
  const classNames = ['btn-toolbar', vertical ? 'btn-toolbar--vertical' : '']
    .filter(Boolean)
    .join(' ')

  // Si grouped = true, on enveloppe les enfants dans un groupe fusionné
  if (grouped) {
    return (
      <div className={classNames} {...props}>
        <div className='btn-toolbar__group'>{children}</div>
      </div>
    )
  }

  return (
    <div className={classNames} {...props}>
      {children}
    </div>
  )
}
