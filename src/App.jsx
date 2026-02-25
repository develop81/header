import {useLayoutEffect} from 'react'
import {BrowserRouter, Routes, Route, useLocation} from 'react-router-dom'

import Accueil from './Page/Accueil.jsx'
import Contact from './Page/Contact.jsx'
import MentionsLegales from './Page/MentionsLegales.jsx'
import Error from './Page/Error.jsx'
import Header from './Layout/Header.jsx'
import Footer from './Layout/Footer.jsx'
// import ThemeProvider from './components/ThemeContext'
import ThemeProvider from './provider/ThemeProvider.jsx'
import BackToTopButton from './components/BackToTopButton.jsx'
// import './i18n'
// import {Suspense} from 'react'
// import {useTranslation} from 'react-i18next'


const Wrapper = ({ children }) => {
  const location = useLocation()
  //Faire défiler vers le haut de la page lors du changement de route
  useLayoutEffect(() => {
    // window.scrollTo(0, 0);
    window.scrollTo({top: 0, left: 0, behavior: 'instant'})
  }, [location.pathname])
  return children
}
function App() {
  return (
    <>
      <BrowserRouter>
        <ThemeProvider>
          <Header />
          <Wrapper>
            <BackToTopButton />
            <Routes>
              <Route path='/' element={<Accueil />} />
              {/* // path='/' est la route par défaut, la page d'accueil */}
              <Route path='/Contact' element={<Contact />} />
              <Route path='/MentionsLegales' element={<MentionsLegales />} />
              <Route path='*' element={<Error />} />
              {/* // reçoit les routes dont le path ne correspond à aucune route déclarée, redirigées vers 404 */}
            </Routes>
          </Wrapper>
          <Footer />
        </ThemeProvider>
      </BrowserRouter>
    </>
  )
}

export default App

// import { useMediaQuery } from "../hooks/mq.hook";

// function App() {
//     const isMobile = useMediaQuery("(max-width: 768px)");

//     return (
//         <div>
//             {isMobile ? <h1>"Mobile"</h1> : <h1>"Desktop"</h1>}
//         </div>
//     )
// }

// export default App;

// export default App

// import {useState} from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href='https://vite.dev' target='_blank'>
//           <img src={viteLogo} className='logo' alt='Vite logo' />
//         </a>
//         <a href='https://react.dev' target='_blank'>
//           <img src={reactLogo} className='logo react' alt='React logo' />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className='card'>
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className='read-the-docs'>
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }
