import { Users, Award, TrendingUp, Star, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import CountUp from 'react-countup';

export default function SocialProof() {
  const stats = [
    { icon: TrendingUp, label: 'Proyectos Entregados', value: 50, suffix: '+' },
    { icon: Users, label: 'Clientes Satisfechos', value: 98, suffix: '%' },
    { icon: Award, label: 'Años de Experiencia', value: 5, suffix: '+' }
  ];

  const clients = [
    { name: 'Bodega Santa Rosa', icon: '🏪' },
    { name: 'Ferretería El Constructor', icon: '🛠️' },
    { name: 'Salón Spa Bella', icon: '💇‍♀️' },
    { name: 'Restaurante Don Lucho', icon: '🍽️' },
    { name: 'Consultorio Dental Sonrisas', icon: '🦷' },
    { name: 'Tienda de Ropa GamarraTop', icon: '👗' }
  ];

  const testimonials = [
    {
      name: 'Carlos Mamani',
      business: 'Pollería El Sabroso',
      text: 'Desde que tenemos la web, los pedidos por WhatsApp aumentaron muchísimo. La inversión se pagó sola en el primer mes.',
      rating: 5,
      image: '👨‍🍳'
    },
    {
      name: 'Ana Lucía Vargas',
      business: 'Estudio Contable Vargas',
      text: 'Muy profesionales. La página es rápida, se ve bien en celulares y me ayuda a dar confianza a nuevos clientes corporativos.',
      rating: 5,
      image: '👩‍💼'
    }
  ];

  return (
    <section id="social-proof" className="relative bg-slate-50 dark:bg-slate-950 py-24 lg:py-32 overflow-hidden transition-colors duration-300">
      {/* Fondo decorativo azulado */}
      <div className="absolute inset-0 opacity-20 dark:opacity-10 pointer-events-none">
        <div className="absolute top-40 right-20 w-96 h-96 bg-blue-200 dark:bg-blue-900 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-40 left-20 w-80 h-80 bg-indigo-200 dark:bg-indigo-900 rounded-full blur-3xl animate-pulse-slow" style={{animationDelay: '2s'}}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                viewport={{ once: true }}
                className="group text-center bg-white dark:bg-slate-900 p-10 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 border-2 border-blue-50 dark:border-slate-800 hover:border-blue-200 dark:hover:border-blue-900"
              >
                <div className="inline-flex items-center justify-center mb-6">
                  <div className="w-20 h-20 bg-blue-50 dark:bg-slate-800 rounded-2xl flex items-center justify-center shadow-inner border-2 border-blue-100 dark:border-slate-700 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="h-10 w-10 text-blue-600 dark:text-blue-400" />
                  </div>
                </div>
                <div className="text-5xl lg:text-6xl font-black text-blue-900 dark:text-white mb-4">
                  <CountUp end={stat.value} duration={2.5} enableScrollSpy scrollSpyOnce />
                  <span className="text-blue-600 dark:text-blue-400">{stat.suffix}</span>
                </div>
                <div className="text-slate-600 dark:text-slate-400 font-bold text-xl mb-2">{stat.label}</div>
              </motion.div>
            );
          })}
        </div>

        {/* Testimonios */}
        <div className="mb-24 animate-fade-in-up">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-50 dark:bg-slate-900 rounded-full mb-6 border border-blue-100 dark:border-slate-800 shadow-sm">
              <Star className="w-5 h-5 text-blue-500 fill-blue-500" />
              <span className="text-sm font-black text-blue-800 dark:text-blue-300 uppercase tracking-wider">Lo que dicen nuestros clientes</span>
            </div>
            <h3 className="text-4xl lg:text-5xl font-black text-slate-900 dark:text-white mb-4">
              Historias de <span className="text-blue-700 dark:text-blue-400">Éxito Real</span> en Perú
            </h3>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.2 }}
                viewport={{ once: true }}
                className="group bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-slate-100 dark:border-slate-800 hover:border-blue-200 dark:hover:border-blue-900"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-blue-100 dark:bg-slate-800 rounded-full flex items-center justify-center text-3xl shadow-sm border-2 border-blue-200 dark:border-slate-700">
                    {testimonial.image}
                  </div>
                  <div>
                    <h4 className="font-black text-slate-900 dark:text-white text-lg">{testimonial.name}</h4>
                    <p className="text-blue-600 dark:text-blue-400 text-sm font-semibold">{testimonial.business}</p>
                  </div>
                </div>
                
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-blue-500 fill-blue-500" />
                  ))}
                </div>
                
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed italic text-base">
                  "{testimonial.text}"
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Clientes */}
        <div className="text-center mb-12 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-white dark:bg-slate-900 rounded-full mb-6 border border-slate-200 dark:border-slate-800 shadow-sm">
            <Sparkles className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <span className="text-sm font-black text-slate-700 dark:text-slate-300 uppercase tracking-wider">Confían en InnoTake</span>
          </div>
          <h3 className="text-3xl lg:text-4xl font-black text-slate-900 dark:text-white mb-3">
            MyPEs que ya están <span className="text-blue-700 dark:text-blue-400">creciendo digitalmente</span>
          </h3>
        </div>

        <div className="flex flex-wrap justify-center gap-4 lg:gap-6 animate-fade-in-up">
          {clients.map((client, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -5, scale: 1.02 }}
              className="bg-white dark:bg-slate-900 px-6 py-4 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 flex items-center gap-3 border border-slate-100 dark:border-slate-800 hover:border-blue-200 dark:hover:border-blue-900"
            >
              <span className="text-2xl">{client.icon}</span>
              <p className="text-sm font-bold text-slate-700 dark:text-slate-300 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors duration-300">
                {client.name}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}