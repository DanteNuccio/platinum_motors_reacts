import { Link } from 'react-router-dom';
import { useState } from 'react';

export default function Header() {
  const [open, setOpen] = useState(false);
  const toggle = () => setOpen(o => !o);

  return (
    <header className="site-header" role="banner">
      <div className="container nav-wrap">
        {/* ✅ Logo ahora usa Link */}
        <Link className="logo" to="/">
          PLATINIUM <span>MOTORS</span>
        </Link>

        {/* ✅ Nav principal con Links */}
        <nav
          id="mainNav"
          className="nav"
          role="navigation"
          aria-label="Principal"
          style={{ display: open ? 'flex' : '' }}
        >
          <Link to="/" aria-current="page">Inicio</Link>
          <Link to="/descubrir">Descubrir modelos</Link>
          <Link to="/drive-test">Agendar Drive Test</Link>
          <Link to="/vip" className="vip-pill">Miembros VIP</Link>
        </nav>

        {/* Botón hamburguesa (mobile) */}
        <button
          id="hamburgerBtn"
          className="hamburger"
          aria-controls="mainNav"
          aria-expanded={open ? 'true' : 'false'}
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          onClick={toggle}
        >
          <span></span><span></span><span></span>
        </button>
      </div>
    </header>
  );
}
