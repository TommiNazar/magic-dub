import React from 'react';

export default function About({ t }) {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2>{t.aboutTitle}</h2>
        <div className="about-grid">
          <div className="about-text">
            {t.aboutText.split('\n\n').map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <div className="about-images">
            <div className="img-placeholder">Studio Photo 1</div>
            <div className="img-placeholder">Studio Photo 2</div>
          </div>
        </div>
      </div>
    </section>
  );
}
