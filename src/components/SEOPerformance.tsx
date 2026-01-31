import { Gauge, Target, BarChart } from 'lucide-react';
import { motion } from 'framer-motion';
import rocketImage from '../assets/crecimientopng.png';

export default function SEOPerformance() {
  return (
    <section className="bg-white dark:bg-slate-950 py-24 overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-6 font-poppins">
              No solo una web, <br/>
              <span className="text-blue-600 dark:text-blue-400">una Máquina de Ventas.</span>
            </h2>
            <p className="text-lg text-slate-500 dark:text-slate-400 mb-10 leading-relaxed">
              Google premia la velocidad. Nuestras webs cargan en milisegundos usando la última tecnología React.
            </p>

            <div className="space-y-6">
              {[
                { icon: Gauge, title: 'Velocidad Ultrarrápida', desc: 'Score de 90+ en Google PageSpeed.' },
                { icon: Target, title: 'SEO Nativo', desc: 'Estructura lista para indexar en buscadores.' },
                { icon: BarChart, title: 'Tecnología React', desc: 'Desarrollo moderno, seguro y escalable.' }
              ].map((item, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.2 }}
                  className="flex gap-5 p-4 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-100 dark:bg-slate-800 rounded-xl flex items-center justify-center text-blue-600 dark:text-blue-400">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">{item.title}</h3>
                    <p className="text-slate-500 dark:text-slate-400 text-sm">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} className="relative flex justify-center">
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-600 to-cyan-400 rounded-[3rem] rotate-3 opacity-10 blur-2xl"></div>
            <img src={rocketImage} alt="Crecimiento SEO InnoTake" className="relative w-full max-w-md rounded-[3rem] shadow-2xl border-4 border-white dark:border-slate-800 bg-white dark:bg-slate-900 object-cover" />
            <motion.div whileHover={{ scale: 1.1 }} className="absolute -bottom-6 -right-2 bg-white dark:bg-slate-800 p-6 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-700 text-center">
              <div className="text-5xl font-black text-green-500 mb-1">100%</div>
              <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Optimizado</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}