import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Work from './components/Work';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { translations } from './translations';

function App() {
  const [lang, setLang] = useState('en');

  return (
    <div className="app">
      <Navbar lang={lang} setLang={setLang} />
      <main>
        <Hero t={translations[lang]} />
        <About t={translations[lang]} />
        <Work t={translations[lang]} />
        <Contact t={translations[lang]} />
      </main>
      <Footer t={translations[lang]} />
    </div>
  );
}

export default App;
