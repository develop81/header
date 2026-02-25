// // App.jsx
// import {BackToTopButton} from './BackToTopButton'
// import './styles/back-to-top.scss'

// function App() {
//   return (
//     <div>
//       {/* ton contenu long ici */}
//       <BackToTopButton label='Retour en haut' threshold={300} smooth={true} />
//     </div>
//   )
// }

// export default App
// //

// BackToTopButton.jsx
import { useEffect, useState } from "react";

const SCROLL_THRESHOLD = 200;

export default function BackToTopButton({
  label = "Retour en haut",
  threshold = SCROLL_THRESHOLD,
  smooth = true,
}) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > threshold);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // initial

    return () => window.removeEventListener("scroll", handleScroll);
  }, [threshold]);

  const handleClick = () => {
    window.scrollTo({
      top: 0,
      behavior: smooth ? "smooth" : "auto",
    });
  };

  const className = [
    "back-to-top",
    isVisible ? "back-to-top--visible" : "back-to-top--hidden",
  ].join(" ");

  return (
    <button
      type="button"
      className={className}
      onClick={handleClick}
      aria-label={label}
    >
      <span className="back-to-top__icon">↑</span>
      <span className="back-to-top__label">{label}</span>
    </button>
  );
}