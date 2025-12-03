import React from 'react';

export default function Footer({ t }) {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>Magic Dub © {new Date().getFullYear()} — Professional Dubbing Studio</div>
        <div className="footer-contact">{t.email} · {t.phone}</div>
      </div>
    </footer>
  );
}
