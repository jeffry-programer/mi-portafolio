import { motion } from 'framer-motion';

export default function Hero({ t }) {
  return (
    <section id="inicio" className="relative h-screen flex flex-col justify-center items-center text-center px-4 overflow-hidden">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] md:w-[500px] md:h-[500px] bg-cyan-500/10 blur-[100px] rounded-full pointer-events-none" />
      
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-cyan-400 font-mono text-xs uppercase tracking-widest mb-3">
        ● {t.badge}
      </motion.p>
      <motion.h2 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.8 }} className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight max-w-4xl leading-tight">
        {t.title1} <br />
        <span className="bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-500 bg-clip-text text-transparent">{t.title2}</span>
      </motion.h2>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="text-slate-400 text-sm md:text-base max-w-2xl mb-10 leading-relaxed">
        {t.subtitle}
      </motion.p>
      <div className="flex gap-4">
        <a href="#proyectos" className="bg-white text-slate-950 font-bold px-6 py-3 rounded-xl text-sm hover:bg-slate-200 transition-all transform hover:-translate-y-0.5">{t.btn1}</a>
        <a href="#contacto" className="bg-slate-900 border border-slate-800 text-slate-200 px-6 py-3 rounded-xl text-sm hover:bg-slate-800 transition-all transform hover:-translate-y-0.5">{t.btn2}</a>
      </div>
    </section>
  );
}