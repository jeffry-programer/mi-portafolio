import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { FiGlobe } from 'react-icons/fi';

export default function Navbar({ lang, setLang, t }) {
  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 w-full z-50 bg-slate-900/70 backdrop-blur-md border-b border-slate-800/60 py-4 px-6 md:px-12 flex justify-between items-center"
    >
      <h1 className="text-xl font-bold bg-gradient-to-r from-cyan-400 via-indigo-400 to-blue-500 bg-clip-text text-transparent tracking-wider">
        JeffDev
      </h1>
      
      <div className="hidden md:flex space-x-8 text-sm font-medium text-slate-300">
        <a href="#inicio" className="hover:text-cyan-400 transition-colors">{t.inicio}</a>
        <a href="#tecnologias" className="hover:text-cyan-400 transition-colors">{t.tech}</a>
        <a href="#proyectos" className="hover:text-cyan-400 transition-colors">{t.proyectos}</a>
        <a href="#contacto" className="hover:text-cyan-400 transition-colors">{t.contacto}</a>
      </div>

      <div className="flex items-center space-x-6">
        {/* BOTÓN SELECTOR DE IDIOMA */}
        <button 
          onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
          className="flex items-center gap-2 bg-slate-800/80 border border-slate-700/50 hover:border-cyan-500/40 text-slate-200 px-3 py-1.5 rounded-xl text-xs font-semibold font-mono transition-all cursor-pointer"
        >
          <FiGlobe className="text-cyan-400 text-sm animate-spin-slow" />
          <span>{lang === 'es' ? 'English' : 'Español'}</span>
        </button>

        <div className="flex items-center space-x-4 text-lg text-slate-400 border-l border-slate-800 pl-4">
          <a href="https://github.com/jeffry-programer" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
            <FaGithub />
          </a>
          <a href="https://www.linkedin.com/in/jeffry-avellaneda-00a18821b" target="_blank" rel="noreferrer" className="hover:text-cyan-400 transition-colors">
            <FaLinkedin />
          </a>
        </div>
      </div>
    </motion.nav>
  );
}