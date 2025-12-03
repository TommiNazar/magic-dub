import React from 'react';
import logo from '../logo.png';

export default function Hero({ t }) {
  return (
    <section className="hero">
      <div className="container hero-inner">
        <div className="hero-left">
          <img src={logo} alt="Magic Dub" className="hero-logo" />
        </div>
        <div className="hero-right">
          <h1>{t.heroTitle}</h1>
          <p className="muted">{t.heroSubtitle}</p>
        </div>
      </div>
    </section>
  );
}
