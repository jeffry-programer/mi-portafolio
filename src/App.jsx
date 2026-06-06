import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import { translations } from './data/languages';

function App() {
  const [lang, setLang] = useState('es'); // 'es' o 'en'

  const t = translations[lang];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-cyan-500 selection:text-slate-950 scroll-smooth antialiased">
      {/* Fondo de Luces Decorativo */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-blue-500/5 blur-[150px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-purple-500/5 blur-[150px] rounded-full" />
      </div>

      <div className="relative z-10">
        <Navbar lang={lang} setLang={setLang} t={t.nav} />
        <main>
          <Hero t={t.hero} />
          <Skills t={t.skills} />
          <Projects t={t.projects} />
          <Contact t={t.contact} />
        </main>
        <footer className="border-t border-slate-900/60 bg-slate-950/40 backdrop-blur-sm py-10 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} Jeffry Avellaneda. {t.contact.rights}
        </footer>
      </div>
    </div>
  );
}

export default App;