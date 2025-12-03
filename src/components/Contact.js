import React, { useState } from 'react';

export default function Contact({ t }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(null);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    try {
      // === CHANGE THIS endpoint to your Formspree endpoint after registration ===
      const endpoint = 'https://formspree.io/f/meoyknqy'; // placeholder
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
          phone: t.phone,
          studio: 'Magic Dub'
        })
      });
      if (res.ok) {
        setStatus('success');
        setForm({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2>{t.contactTitle}</h2>
        <p className="muted">{t.contactSubtitle}</p>
        <div className="contact-grid">
          <form onSubmit={handleSubmit} className="contact-form">
            <label>
              <input name="name" placeholder={t.namePlaceholder} value={form.name} onChange={handleChange} required />
            </label>
            <label>
              <input name="email" placeholder={t.emailPlaceholder} value={form.email} onChange={handleChange} required />
            </label>
            <label>
              <textarea name="message" placeholder={t.messagePlaceholder} value={form.message} onChange={handleChange} required />
            </label>
            <button type="submit">{t.sendButton}</button>
            {status === 'success' && <p className="success">{t.successMessage}</p>}
            {status === 'error' && <p className="error">Could not send message. Try email: {t.email}</p>}
          </form>

          <div className="contact-info">
            <h3>Magic Dub</h3>
            <p>{t.email}</p>
            <p>{t.phone}</p>
            <p>Córdoba, Argentina</p>
            <div className="small-note">We reply within 48 hours.</div>
          </div>
        </div>
      </div>
    </section>
  );
}
