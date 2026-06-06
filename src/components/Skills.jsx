import { motion } from 'framer-motion';
import { 
  FaReact, FaVuejs, FaAngular, FaBootstrap, FaLaravel, 
  FaNodeJs, FaPhp, FaGitAlt, FaGithub, FaHtml5, FaAws,
  FaCss3Alt // 🆕 Icono de CSS3
} from 'react-icons/fa';
import { 
  SiTailwindcss, SiJavascript, SiMysql, SiFirebase, 
  SiIonic, SiFlutter, SiPostgresql, 
  SiJira, SiConfluence, SiJquery,
  SiLivewire // 🆕 Icono Oficial de Livewire
} from 'react-icons/si';
import { HiOutlineCpuChip, HiOutlineShieldCheck } from 'react-icons/hi2'; // 🆕 ShieldCheck ideal para Jetstream (Seguridad/Auth)
import { techSkills } from '../data/languages';

const iconMap = {
  "React": <FaReact />, 
  "Vue": <FaVuejs />, 
  "Angular": <FaAngular />, 
  "HTML5": <FaHtml5 />,
  "CSS": <FaCss3Alt />, // 🆕 Mapeado
  "Tailwind CSS": <SiTailwindcss />,
  "Bootstrap": <FaBootstrap />, 
  "JavaScript": <SiJavascript />, 
  "Node.js": <FaNodeJs />, 
  "PHP": <FaPhp />,
  "Laravel": <FaLaravel />, 
  "Livewire": <SiLivewire />, // 🆕 Mapeado
  "MySQL": <SiMysql />, 
  "Firebase": <SiFirebase />, 
  "Ionic Framework": <SiIonic />,
  "Flutter": <SiFlutter />, 
  "Git": <FaGitAlt />, 
  "GitHub": <FaGithub />,
  "jQuery": <SiJquery />,
  "AJAX": <SiJavascript />, 
  "MVC": <HiOutlineCpuChip />,
  "PostgreSQL": <SiPostgresql />,
  "AWS": <FaAws />, 
  "Jira": <SiJira />,
  "Confluence": <SiConfluence />,
  "Jetstream": <HiOutlineShieldCheck /> // 🆕 Mapeado (Representa Auth, Equipos y Seguridad)
};

export default function Skills({ t }) {
  return (
    <motion.section 
      id="tecnologias" 
      /* Optimización de animación: entrada limpia sin saltos ni recálculos pesados */
      initial={{ opacity: 0, y: 30 }} 
      whileInView={{ opacity: 1, y: 0 }}
      /* once: true asegura que una vez que aparece, se quede estático y no parpadee al hacer scroll */
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="py-24 px-6 max-w-6xl mx-auto"
    >
      <div className="text-center mb-16">
        <h3 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">{t.title}</h3>
        <p className="text-slate-400 text-xs max-w-md mx-auto">{t.subtitle}</p>
        <div className="h-1 w-20 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full mx-auto mt-4" />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {techSkills.map((tech, idx) => (
          <motion.div 
            key={idx} 
            whileHover={{ y: -5, scale: 1.02 }} 
            className={`group bg-slate-900/40 border border-slate-800/80 p-5 rounded-2xl backdrop-blur-md flex flex-col items-center justify-center text-center transition-all ${tech.color}`}
          >
            <div className="text-4xl mb-3 text-slate-500 transition-colors group-hover:text-inherit">
              {iconMap[tech.nombre]}
            </div>
            <h4 className="text-sm font-bold text-slate-200 tracking-wide mb-0.5">{tech.nombre}</h4>
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider group-hover:text-slate-400">{tech.categoria}</span>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}