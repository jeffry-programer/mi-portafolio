import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowUpRight, FiX } from 'react-icons/fi';

export default function Projects({ t }) {
    const [selectedId, setSelectedId] = useState(null);
    const proyectoAbierto = t.items?.find(p => p.id === selectedId);

    // Animación optimizada sin blur para mejor rendimiento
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

    // Animación para cada tarjeta (efecto cascada)
    const animacionTarjeta = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5, ease: "easeOut" }
        }
    };

    return (
        <motion.section
            id="proyectos"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={animacionSection}
            className="py-24 px-6 max-w-6xl mx-auto relative"
        >
            <div className="flex flex-col items-center mb-16 text-center">
                <motion.h3
                    variants={animacionTarjeta}
                    className="text-3xl md:text-4xl font-bold tracking-tight mb-4 bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent"
                >
                    {t.title}
                </motion.h3>
                <motion.div
                    variants={animacionTarjeta}
                    className="h-1 w-20 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full"
                />
            </div>

            {/* Grid de tarjetas con animación en cascada */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {t.items?.map((proy, index) => (
                    <motion.div
                        key={proy.id}
                        variants={animacionTarjeta}
                        custom={index}
                        whileHover={{ y: -8, transition: { duration: 0.2 } }}
                        onClick={() => setSelectedId(proy.id)}
                        /* Cambiado de h-[360px] a min-h-[380px] h-full para dar flexibilidad al contenido */
                        className="group cursor-pointer bg-gradient-to-br from-slate-900/80 to-slate-900/40 border border-slate-800/50 hover:border-cyan-500/40 p-6 rounded-2xl backdrop-blur-sm flex flex-col justify-between min-h-[380px] h-full transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/10"
                    >
                        <div>
                            {/* Contenedor de imagen */}
                            <div className="h-40 rounded-xl mb-5 overflow-hidden relative border border-slate-800/50">
                                {proy.imagen ? (
                                    <>
                                        <img
                                            src={proy.imagen}
                                            alt={proy.titulo}
                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                            onError={(e) => {
                                                e.target.onerror = null;
                                                e.target.src = 'https://via.placeholder.com/400x200?text=Imagen+no+disponible';
                                            }}
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                    </>
                                ) : (
                                    <div className="w-full h-full bg-gradient-to-br from-slate-800 to-slate-950 flex items-center justify-center">
                                        <span className="text-xs font-mono text-slate-500 group-hover:text-cyan-400 transition-colors">
                                            {t.click || "Ver proyecto"}
                                        </span>
                                    </div>
                                )}
                            </div>

                            <div className="flex justify-between items-start mb-2">
                                <h4 className="text-xl font-bold text-slate-100 group-hover:text-cyan-400 transition-colors">
                                    {proy.titulo}
                                </h4>
                                <FiArrowUpRight className="text-slate-500 group-hover:text-cyan-400 text-xl transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1flex-shrink-0" />
                            </div>
                            {/* Forzamos un máximo de 3 líneas para la descripción para que el espacio sobrante sea de las tecnologías */}
                            <p className="text-slate-400 text-sm leading-relaxed line-clamp-3 mb-4">{proy.desc}</p>
                        </div>

                        {/* Contenedor de tecnologías con margen superior automático para empujarlo siempre abajo */}
                        <div className="flex flex-wrap gap-1.5 pt-4 mt-auto">
                            {proy.tech?.map((tech, idx) => (
                                <span
                                    key={idx}
                                    className="text-[10px] bg-slate-800/80 text-cyan-400 border border-slate-700/30 px-2 py-0.5 rounded font-mono transition-all duration-200 group-hover:bg-cyan-500/10 group-hover:border-cyan-500/30"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Modal de Vista Detallada Mejorado */}
            <AnimatePresence mode="wait">
                {selectedId && proyectoAbierto && (
                    <div className="fixed inset-0 flex items-center justify-center p-4 z-[100]">
                        {/* Fondo oscuro con animación suave */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            onClick={() => setSelectedId(null)}
                            className="fixed inset-0 bg-black/80 backdrop-blur-md cursor-pointer"
                        />

                        {/* Modal con animación mejorada */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 30 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 30 }}
                            transition={{
                                type: "spring",
                                damping: 25,
                                stiffness: 350,
                                mass: 0.8
                            }}
                            className="bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800/50 p-6 md:p-8 rounded-3xl max-w-2xl w-full shadow-2xl relative z-10 max-h-[90vh] overflow-y-auto"
                        >
                            {/* Botón cerrar */}
                            <motion.button
                                whileHover={{ scale: 1.05, rotate: 90 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => setSelectedId(null)}
                                className="absolute top-4 right-4 bg-slate-800/80 hover:bg-slate-700 p-2 rounded-full text-slate-400 hover:text-white transition-all duration-200 cursor-pointer z-20"
                            >
                                <FiX size={18} />
                            </motion.button>

                            {/* Imagen del proyecto en el modal */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                                className="rounded-2xl mb-6 overflow-hidden relative border border-slate-800/50"
                            >
                                {proyectoAbierto.imagen ? (
                                    <img
                                        src={proyectoAbierto.imagen}
                                        alt={proyectoAbierto.titulo}
                                        className="w-full h-auto max-h-64 object-cover"
                                        onError={(e) => {
                                            e.target.onerror = null;
                                            e.target.src = 'https://via.placeholder.com/800x400?text=Imagen+no+disponible';
                                        }}
                                    />
                                ) : (
                                    <div className="h-44 md:h-52 bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-purple-500/10 flex items-center justify-center">
                                        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-blue-500/5 animate-pulse" />
                                        <span className="text-xs font-mono text-cyan-400 z-10">
                                            {t.production || "Proyecto Destacado"}
                                        </span>
                                    </div>
                                )}
                            </motion.div>

                            {/* Contenido del modal con animación escalonada */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.2 }}
                            >
                                <h4 className="text-2xl md:text-3xl font-extrabold text-slate-100 mb-3 bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
                                    {proyectoAbierto.titulo}
                                </h4>
                                <p className="text-slate-300 text-sm md:text-base leading-relaxed mb-6">
                                    {proyectoAbierto.detalle || proyectoAbierto.desc}
                                </p>
                            </motion.div>

                            {/* Tecnologías */}
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                                className="flex flex-wrap gap-2 mb-6"
                            >
                                {proyectoAbierto.tech?.map((techName, idx) => (
                                    <motion.span
                                        key={idx}
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ delay: 0.3 + idx * 0.05 }}
                                        className="text-xs bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 px-3 py-1.5 rounded-lg font-mono backdrop-blur-sm"
                                    >
                                        {techName}
                                    </motion.span>
                                ))}
                            </motion.div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </motion.section>
    );
}