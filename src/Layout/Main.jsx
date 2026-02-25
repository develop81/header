// Main.jsx
import PropTypes from 'prop-types'

// le composant Main englobe les différents composants entre le header et le Footer
function Main({children}) {
  return <div className='main'>{children}</div>
}
Main.propTypes = {
  children: PropTypes.node.isRequired,
}

export default Main
