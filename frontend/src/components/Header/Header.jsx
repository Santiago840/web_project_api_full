
import { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../../images/logo.svg";
import burgerIcon from "../../images/burger.svg";
import closeIcon from "../../images/close.svg";

function Header({ linkText, linkTo, onLogout, email }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleMenuToggle = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleLogout = () => {
    setIsMenuOpen(false);
    onLogout();
  };

  return (
    <header className={`header page__section ${isMenuOpen ? "header_menu-open" : ""}`}>
      {onLogout && isMenuOpen && (
        <div className="header__mobile-menu">
          <p className="header__email">{email}</p>

          <button
            className="header__logout"
            type="button"
            onClick={handleLogout}
          >
            Cerrar sesión
          </button>
        </div>
      )}

      <img
        alt="Logotipo Around The U.S."
        className="logo header__logo"
        src={logo}
      />

      {onLogout ? (
        <>
          <div className="header__user">
            <p className="header__email">{email}</p>

            <button
              className="header__logout"
              type="button"
              onClick={onLogout}
            >
              Cerrar sesión
            </button>
          </div>

          <button
            className="header__menu-button"
            type="button"
            onClick={handleMenuToggle}
          >
            <img
              src={isMenuOpen ? closeIcon : burgerIcon}
              alt={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
              className="header__menu-icon"
            />
          </button>
        </>
      ) : (
        linkText && (
          <Link to={linkTo} className="header__auth-link">
            {linkText}
          </Link>
        )
      )}
    </header>
  );
}

export default Header;
