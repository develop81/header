import {useState} from 'react'
import PropTypes from 'prop-types'
import {ThemeContext} from '../context'

const ThemeProvider = ({children}) => {
  const [theme, setTheme] = useState('light')

  const toggleTheme = () => {
    // setTheme((prev) => !prev)
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'))
    document.body.classList.toggle('dark')
  }

  return <ThemeContext value={{theme, toggleTheme}}>{children}</ThemeContext>
}
ThemeProvider.propTypes = {
  children: PropTypes.node.isRequired,
}

export default ThemeProvider
