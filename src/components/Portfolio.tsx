import { ExternalLink, Sparkles, TrendingUp } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'framer-motion';

import robotLaptop from '../assets/desarrolloimage.png';
import robotPointing from '../assets/appmovilimage.png';
import robotPhone from '../assets/crmimage.png';
import robotCart from '../assets/ecommerceimage.png';

export default function Portfolio() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const projects = [
    {
      title: 'Restaurante Gourmet Perú',
      category: 'Gastronomía',
      description: 'Landing page con menú interactivo y sistema de reservas integrado.',
      image: robotLaptop,
      color: 'from-orange-500 via-red-500 to-pink-500',
      stats: '+200% reservas',
      icon: '🍽️'
    },
    {
      title: 'Estudio Legal & Asociados',
      category: 'Servicios Profesionales',
      description: 'Sitio corporativo con formulario de consultas y área de especialidades.',
      image: robotPointing,
      color: 'from-blue-500 via-indigo-600 to-purple-600',
      stats: '+180% consultas',
      icon: '⚖️'
    },
    {
      title: 'Fitness Center Pro',
      category: 'Salud y Bienestar',
      description: 'Página con planes de entrenamiento y registro online.',
      image: robotPhone,
      color: 'from-green-500 via-emerald-500 to-teal-500',
      stats: '+150% inscripciones',
      icon: '💪'
    },
    {
      title: 'Inmobiliaria Horizonte',
      category: 'Bienes Raíces',
      description: 'Catálogo de propiedades con filtros avanzados y contacto directo.',
      image: robotCart,
      color: 'from-yellow-500 via-orange-500 to-red-500',
      stats: '+220% conversiones',
      icon: '🏠'
    }
  ];

  return (
    <section id="portfolio" className="relative bg-slate-50 dark:bg-slate-950 py-24 lg:py-32 overflow-hidden transition-colors duration-300">
      {/* Grid decorativo */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.03)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(59,130,246,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.05)_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-white dark:bg-slate-900 rounded-full mb-6 border border-slate-200 dark:border-slate-800 shadow-sm">
            <Sparkles className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <span className="text-sm font-black text-slate-700 dark:text-slate-300 uppercase tracking-wider">Portafolio Destacado</span>
          </div>
          
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white mb-6 tracking-tight">
            Proyectos que <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 dark:from-blue-400 dark:via-purple-400 dark:to-pink-400">
              Generan Resultados
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="group relative bg-white dark:bg-slate-900 rounded-[2.5rem] overflow-hidden shadow-xl border-4 border-white dark:border-slate-800 transition-all duration-500 hover:shadow-2xl hover:border-blue-100 dark:hover:border-blue-900"
            >
              {/* Imagen */}
              <div className="relative h-80 overflow-hidden bg-slate-100 dark:bg-slate-800">
                <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500 z-10`}></div>
                
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-contain p-8 transform group-hover:scale-110 group-hover:rotate-2 transition-all duration-700"
                />
                
                {/* Stats badge */}
                <div className="absolute bottom-6 left-6 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-4 py-2 rounded-full text-sm font-black text-slate-800 dark:text-white shadow-lg z-20 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-green-600 dark:text-green-400" />
                  {project.stats}
                </div>
              </div>

              {/* Contenido */}
              <div className="p-8 relative">
                <div className={`absolute top-0 left-0 h-1.5 bg-gradient-to-r ${project.color} w-0 group-hover:w-full transition-all duration-700`}></div>
                
                <div className="flex justify-between items-start mb-4">
                   <h3 className="text-2xl font-black text-slate-900 dark:text-white leading-tight">
                    {project.title}
                  </h3>
                  <div className="text-2xl">{project.icon}</div>
                </div>
                
                <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                  {project.description}
                </p>
                
                <button className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-black group-hover:gap-3 transition-all">
                  <span>Ver detalles</span>
                  <ExternalLink className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}