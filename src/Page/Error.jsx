import React from 'react'
import Main from '../Layout/Main.jsx'
import { Link } from 'react-router-dom'
export default function Error() {
    return (
      <Main>
        <div className='error__page'>
          <div className='error__code'>404</div>
          <div className='error__message'>Page non trouvée</div>
          <Link to="/" className='home__link'>Retour à l'accueil</Link>
        </div>
        </Main>
  )
}
