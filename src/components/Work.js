import React from 'react';

export default function Work({ t }) {
  const items = [1,2,3,4];
  return (
    <section id="work" className="work">
      <div className="container">
        <h2>{t.workTitle}</h2>
        <div className="work-grid">
          {items.map(i => (
            <div key={i} className="work-item">Photo {i}</div>
          ))}
        </div>
      </div>
    </section>
  );
}
