import React from 'react'
import Main from '../Layout/Main.jsx'
export default function Accueil() {
    return (
      <Main>
        <div className='containeur__accueil'>
          Accueil
          <div className='containeur__accueil__content'>
            Bienvenue sur le site de Develop 81, votre partenaire de confiance
            pour tous vos besoins en développement web et mobile. Nous sommes
            spécialisés dans la création de solutions numériques sur mesure qui
            propulsent votre entreprise vers de nouveaux sommets. Que vous soyez
            une startup ambitieuse ou une entreprise établie, notre équipe
            d'experts est prête à transformer vos idées en réalité.
          </div>
        </div>
      </Main>
    )
}
