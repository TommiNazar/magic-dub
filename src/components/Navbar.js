import React, { useState } from 'react';
import logo from '../logo.png';

export default function Navbar({ lang, setLang }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <div className="brand">
          <a href="#top">
          <img src={logo} alt="Magic Dub" className="logo" />
          </a>
          <div className="brand-text">Magic Dub</div>
          
        </div>

        {/* botón hamburger visible solo en pantallas pequeñas */}
        <button
          className={`hamburger ${open ? 'is-open' : ''}`}
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`nav-links ${open ? 'open' : ''}`}>
          <a href="#about" onClick={() => setOpen(false)}>About</a>
          <a href="#work" onClick={() => setOpen(false)}>Work</a>
          <a href="#contact" onClick={() => setOpen(false)}>Contact</a>
          <div className="lang-switch">
            <button className={lang === 'en' ? 'active' : ''} onClick={() => { setLang('en'); setOpen(false); }}>EN</button>
            <button className={lang === 'es' ? 'active' : ''} onClick={() => { setLang('es'); setOpen(false); }}>ES</button>
          </div>
        </nav>
      </div>
    </header>
  );
}
