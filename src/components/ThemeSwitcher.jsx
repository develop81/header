import { useTheme } from '../hooks/useTheme'


// import {FaSun as Sun, FaMoon as Moon} from 'react-icons/fa'
import {Sun, Moon} from 'lucide-react'
// import {ThemeContext} from '../context'
// import '../styles/base/_main.scss'
// import { useContext } from 'react'
export const ThemeSwitcher = () => {
  // const {theme, setTheme} = useTheme(ThemeContext)
  
const {theme, toggleTheme} = useTheme()
  const handleToggle = () => {
    toggleTheme()
  }

  return (
    <>
      {/* <form className='langage-selector' title='Sélectionner la langue'>
        <label className='language-selector-select'>langue</label>
        {/* <select className='language-selector-select' aria-label='Sélectionner la langue' name='hl' style ='display:none'> */}
 
      {/* </form> */} 
      <div className='darkModeToggle__containeur'>
        <button
          className='darkModeToggle__button'
          onClick={handleToggle}
          aria-label='Désactiver le mode sombre'>
          {theme === 'light' ? <Moon className='icone' /> : <Sun className='icon' />}
        </button>
        {/* <div className='darkModeToggle'>Désactiver le mode sombre</div> */}
      </div>
      {/* {theme === 'dark' ? (
        <Sun className='sun' />
      ) : (
        <Moon className='w-8 h-8 text-gray-600 transition-all rotate-0' />
      )}
      <div
        className={`flex items-center cursor-pointer transition-transform duration-500
            ${theme === 'dark' ? 'transform rotate-180' : 'rotate-0'}`}
        onClick={() => handleToggle()}>
        {theme === 'dark' ? (
          <Sun className='w-8 h-8 text-yellow-500 transition-all rotate-0' />
        ) : (
          <Moon className='w-8 h-8 text-gray-600 transition-all rotate-0' />
        )}
        Button
      </div> */}
    </>
  )
} 
export default ThemeSwitcher

//

// <>
//   <div className={theme}>
//     <header />
//     {/* <div className={`background ${theme}`} /> */}
//     <div className='background flex'>
//       <h1 className='text'>hello world</h1>

//       <button
//         onClick={() => setTheme(theme === 'light' ? `dark` : 'light')}>
//         Switch Theme
//       </button>
//     </div>
//   </div>
// </>
