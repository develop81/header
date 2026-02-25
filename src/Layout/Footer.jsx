
import logo from '../assets/logo.png'
import { NavLink } from 'react-router-dom'
export default function Footer() {
  return (
    <div className='footer'>
      Footer est le pied de page visible sur toutes les pages.
      <div className='footer__content'>
        <div className='footer__logo'>
          <img
            src={logo}
            alt='Logo Develop 81'
            className='footer-logo__image'
          />
        </div>
        <nav className='footer__nav' aria-label='Navigation du pied de page'>
        <ul className='footer__list'>
          <li className='footer__item'>
            <NavLink to='/mentionsLegales' className='footer__link'>
              Mentions Légales
            </NavLink>
          </li>
        </ul>
        &copy; 2024 Develop 81. Tous droits réservés.
      </nav></div>
    </div>
  )
}
