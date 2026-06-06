import { motion } from 'framer-motion';
import { FiMail, FiSend, FiLinkedin } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';

export default function Contact({ t }) {
  // Animación suave y optimizada
  const animacionSection = {
    hidden: { opacity: 0, y: 60 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        duration: 0.7, 
        ease: [0.25, 0.1, 0.25, 1],
        staggerChildren: 0.1
      } 
    }
  };

  // Animación para elementos hijos
  const animacionItem = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  return (
    <motion.section 
      id="contacto" 
      initial="hidden" 
      whileInView="visible" 
      viewport={{ once: true, amount: 0.1 }} // 👈 Cambiado a true
      variants={animacionSection}
      className="py-24 px-6 max-w-5xl mx-auto relative"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-slate-900/30 border border-slate-800/80 p-8 md:p-12 rounded-3xl backdrop-blur-md">
        
        {/* Columna Izquierda */}
        <motion.div variants={animacionItem}>
          <h3 className="text-3xl md:text-4xl font-extrabold mb-4 tracking-tight">
            {t.title} <br />
            <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
              {t.title2}
            </span>
          </h3>
          <p className="text-slate-400 text-sm leading-relaxed max-w-sm mb-8">
            {t.subtitle}
          </p>

          <div className="space-y-4 font-mono text-xs text-slate-300">
            <motion.a 
              whileHover={{ x: 5, color: "#06b6d4" }}
              href="mailto:jeffryavellaneda@gmail.com" 
              className="flex items-center gap-3 hover:text-cyan-400 transition-all duration-300"
            >
              <FiMail className="text-cyan-400 text-base" />
              <span>jeffryavellaneda@gmail.com</span>
            </motion.a>
            
            <motion.a 
              whileHover={{ x: 5, color: "#06b6d4" }}
              href="https://www.linkedin.com/in/jeffry-avellaneda-00a18821b" 
              target="_blank" 
              rel="noreferrer" 
              className="flex items-center gap-3 hover:text-cyan-400 transition-all duration-300"
            >
              <FiLinkedin className="text-cyan-400 text-base" />
              <span>linkedin.com/in/jeffry-avellaneda</span>
            </motion.a>
          </div>
        </motion.div>

        {/* Columna Derecha */}
        <motion.div variants={animacionItem} className="space-y-5">
          <motion.form 
            variants={animacionItem}
            className="space-y-4" 
            onSubmit={(e) => e.preventDefault()}
          >
            <motion.div variants={animacionItem}>
              <label className="block text-[10px] font-mono uppercase text-slate-400 mb-1.5">
                {t.name}
              </label>
              <motion.input 
                whileFocus={{ scale: 1.01 }}
                type="text" 
                placeholder={t.placeholderName} 
                className="w-full bg-slate-950/60 border border-slate-800 focus:border-cyan-500 rounded-xl px-4 py-3 text-xs text-slate-200 outline-none transition-all duration-300"
              />
            </motion.div>
            
            <motion.div variants={animacionItem}>
              <label className="block text-[10px] font-mono uppercase text-slate-400 mb-1.5">
                {t.msg}
              </label>
              <motion.textarea 
                whileFocus={{ scale: 1.01 }}
                rows="3" 
                placeholder={t.placeholderMsg} 
                className="w-full bg-slate-950/60 border border-slate-800 focus:border-cyan-500 rounded-xl px-4 py-3 text-xs text-slate-200 outline-none transition-all duration-300 resize-none"
              />
            </motion.div>
            
            <motion.button 
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-slate-950 font-bold py-3 rounded-xl flex items-center justify-center gap-2 text-xs cursor-pointer shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <span>{t.btnMail}</span>
              <FiSend className="transition-transform group-hover:translate-x-1" />
            </motion.button>
          </motion.form>

          <motion.div variants={animacionItem} className="flex items-center my-4">
            <div className="flex-1 h-[1px] bg-gradient-to-r from-transparent to-slate-800"></div>
            <div className="flex-1 h-[1px] bg-gradient-to-l from-transparent to-slate-800"></div>
          </motion.div>

          <motion.a 
            variants={animacionItem}
            href="https://wa.me/584247459277?text=Hola%20Jeffry,%20vi%20tu%20portafolio%20y%20me%20gustaría%20conversar%20contigo."
            target="_blank" 
            rel="noreferrer"
            whileHover={{ scale: 1.02, y: -3 }}
            whileTap={{ scale: 0.98 }}
            className="w-full bg-emerald-500/10 hover:bg-emerald-500 border border-emerald-500/30 hover:border-emerald-400 text-emerald-400 hover:text-slate-950 font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 text-xs transition-all duration-300 shadow-xl group"
          >
            <FaWhatsapp className="text-base transition-transform group-hover:scale-110" />
            <span>{t.btnWhatsapp}</span>
          </motion.a>
        </motion.div>
      </div>
    </motion.section>
  );
}