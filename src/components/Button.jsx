// copilot


import { Link, NavLink } from 'react-router-dom'
import {useState} from 'react'

export default function Button({
  children,
  to,
  href,
  as, // "button" | "link" | "navlink" | "a"
  variant = 'primary',
  size = 'md',
  shape = 'rounded',
  icon,
  iconPosition = 'left',
  loading = false,
  disabled = false,
  iconOnly = false,
  onClick,
  ...props
}) {
  const [ripple, setRipple] = useState(false)
  const isDisabled = disabled || loading

  const handleClick = (e) => {
    if (isDisabled) return
    setRipple(true)
    setTimeout(() => setRipple(false), 400)
    if (onClick) onClick(e)
  }

  const classNames = [
    'btn',
    `btn--${variant}`,
    `btn--${size}`,
    `btn--shape-${shape}`,
    ripple ? 'btn--ripple' : '',
    iconOnly ? 'btn--icon-only' : '',
    loading ? 'btn--loading' : '',
    isDisabled ? 'btn--disabled' : '',
  ]
    .filter(Boolean)
    .join(' ')

  const content = (
    <>
      {loading && <span className='btn__spinner' />}

      {!loading && icon && iconPosition === 'left' && (
        <span className='btn__icon'>{icon}</span>
      )}

      {!iconOnly && <span className='btn__label'>{children}</span>}

      {!loading && icon && iconPosition === 'right' && (
        <span className='btn__icon'>{icon}</span>
      )}
    </>
  )

  /* ===========================
     CASE 1 : NavLink
  ============================ */
  if (as === 'navlink' && to) {
    return (
      <NavLink
        to={to}
        className={({isActive}) =>
          classNames + (isActive ? ' btn--active' : '')
        }
        onClick={handleClick}
        {...props}>
        {content}
      </NavLink>
    )
  }

  /* ===========================
     CASE 2 : Link
  ============================ */
  if (as === 'link' && to) {
    return (
      <Link to={to} className={classNames} onClick={handleClick} {...props}>
        {content}
      </Link>
    )
  }

  /* ===========================
     CASE 3 : <a href="">
  ============================ */
  if (as === 'a' && href) {
    return (
      <a href={href} className={classNames} onClick={handleClick} {...props}>
        {content}
      </a>
    )
  }

  /* ===========================
     CASE 4 : <button>
  ============================ */
  return (
    <button
      className={classNames}
      disabled={isDisabled}
      onClick={handleClick}
      {...props}>
      {content}
    </button>
  )
}


// ✔ Bouton normal
// jsx
// <Button>Envoyer</Button>
// ✔ Bouton comme Link (React Router)
// jsx
// <Button as="link" to="/dashboard">
//   Dashboard
// </Button>
// ✔ Bouton comme NavLink (avec état actif)
// jsx
// <Button as="navlink" to="/profil">
//   Profil
// </Button>
// ✔ Bouton comme lien externe
// jsx
// <Button as="a" href="https://google.com" target="_blank">
//   Google
// </Button>
// ✔ Bouton avec icône
// jsx
// <Button icon={<FiSend />}>Envoyer</Button>
// ✔ Icon-only
// jsx
// <Button icon={<FiHeart />} iconOnly />
// ✔ Loading
// jsx
// <Button loading>Chargement…</Button>


// import { useState } from "react";

// export default function Button({
//   children,
//   variant = "primary",
//   size = "md",
//   shape = "rounded",
//   icon,
//   iconPosition = "left",
//   loading = false,
//   disabled = false,
//   iconOnly = false,
//   onClick,
//   ...props
// }) {
//   const [ripple, setRipple] = useState(false);
//   const isDisabled = disabled || loading;

//   const handleClick = (e) => {
//     if (isDisabled) return;
//     setRipple(true);
//     setTimeout(() => setRipple(false), 400);
//     if (onClick) onClick(e);
//   };

//   const classNames = [
//     "btn",
//     `btn--${variant}`,
//     `btn--${size}`,
//     `btn--shape-${shape}`,
//     ripple ? "btn--ripple" : "",
//     iconOnly ? "btn--icon-only" : "",
//     loading ? "btn--loading" : "",
//     isDisabled ? "btn--disabled" : "",
//   ]
//     .filter(Boolean)
//     .join(" ");

//   return (
//     <button
//       className={classNames}
//       disabled={isDisabled}
//       onClick={handleClick}
//       {...props}
//     >
//       {loading && <span className="btn__spinner" />}

//       {!loading && icon && iconPosition === "left" && (
//         <span className="btn__icon">{icon}</span>
//       )}

//       {!iconOnly && <span className="btn__label">{children}</span>}

//       {!loading && icon && iconPosition === "right" && (
//         <span className="btn__icon">{icon}</span>
//       )}
//     </button>
//   );
// }
