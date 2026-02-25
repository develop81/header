// Header.jsx
// import ErrorBoundary from "./components/ErrorBoundary";
import {useState, useEffect} from 'react'
import {NavLink, Link} from 'react-router-dom'
import {ThemeSwitcher} from '../components/ThemeSwitcher'
import logo from '../assets/logo.png'
import Button from '../components/Button'
export default function Header() {
  const [open, setOpen] = useState(false)

  // Fermer le menu à l'escape ou au redimensionnement large
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    const onResize = () => window.innerWidth >= 720 && setOpen(false)
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  const close = () => setOpen(false)

  return (
    <header className='header'>
      <div className='header__inner'>
        <div className='header__logo'>
          <Button as='link' to='/' aria-label='Accueil' onClick={close}>
            <img className='logo' src={logo} alt='logo header' />
          </Button>
        </div>

        <button
          className='header__hamburger'
          aria-label='Ouvrir le menu'
          aria-expanded={open}
          onClick={() => setOpen((s) => !s)}>
          <span className={`hamburger ${open ? 'is-open' : ''}`} />
        </button>

        <nav
          className={`header__nav ${open ? 'is-open' : ''}`}
          aria-label='Navigation principale'>
          <ul className='header__list'>
            <li className='header__item'>
              <NavLink
                to='/'
                className={({isActive}) =>
                  'nav-btn' + (isActive ? ' nav-btn--active' : '')
                }
                onClick={close}>
                Accueil
              </NavLink>
            </li>

            <li className='header__item'>
              <Button as='navlink'
                to='/contact'
                className={({isActive}) =>
                  'nav-btn' + (isActive ? ' nav-btn--active' : '')
                }
                onClick={close} size='lg' variant='--btn --btn-primary-bg'>
                Contact
              </Button>
            </li>
          </ul>

          <div className='header__actions'>
            {/* <ErrorBoundary> */}
            <ThemeSwitcher onToggle={close} />
            {/* </ErrorBoundary>  */}
          </div>
        </nav>
      </div>
    </header>
  )
}
