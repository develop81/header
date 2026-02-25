export default function ButtonGroup({children, vertical = false}) {
  return (
    <div className={`btn-group ${vertical ? 'btn-group--vertical' : ''}`}>
      {children}
    </div>
  )
}
