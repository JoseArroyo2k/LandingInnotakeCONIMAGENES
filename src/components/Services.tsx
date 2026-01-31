import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, Smartphone, Database, ShoppingCart, Bot, Layout, Zap } from 'lucide-react';

import desarrolloImg from '../assets/desarrolloimage.png';
import appImg from '../assets/appmovilimage.png';
import crmImg from '../assets/crmimage.png';
import ecommerceImg from '../assets/ecommerceimage.png';
import rpaImg from '../assets/rpaimage.png';

export default function Services() {
  const [selectedService, setSelectedService] = useState<number | null>(null);

  const services = [
    {
      id: 1,
      title: 'Landing Pages',
      shortDesc: 'Tu vendedor digital 24/7',
      fullDesc: 'Diseñamos páginas web de alto impacto, rápidas y enfocadas en una sola cosa: que el cliente te contacte. Incluye hosting, dominio y estructura SEO básica.',
      image: desarrolloImg,
      icon: Layout,
      price: 'S/. 300',
      color: 'from-blue-500 to-blue-600'
    },
    {
      id: 2,
      title: 'Apps Móviles',
      shortDesc: 'Tu negocio en el bolsillo',
      fullDesc: 'Desarrollamos apps nativas o híbridas para iOS y Android. Ideales para catálogos, sistemas de pedidos o reservas. Conecta directamente con tus usuarios.',
      image: appImg,
      icon: Smartphone,
      price: 'Desde S/. 500',
      color: 'from-purple-500 to-purple-600'
    },
    {
      id: 3,
      title: 'CRM Básico',
      shortDesc: 'Organiza tus clientes',
      fullDesc: 'Implementamos sistemas de gestión de clientes (CRM) simples y efectivos. Controla prospectos y ventas desde cualquier lugar.',
      image: crmImg,
      icon: Database,
      price: 'S/. 500',
      color: 'from-green-500 to-green-600'
    },
    {
      id: 4,
      title: 'E-commerce',
      shortDesc: 'Vende 24/7 online',
      fullDesc: 'Tu tienda virtual completa. Configuramos plataformas seguras con pasarelas de pago, gestión de inventario y panel administrativo.',
      image: ecommerceImg,
      icon: ShoppingCart,
      price: 'S/. 700',
      color: 'from-orange-500 to-orange-600'
    },
    {
      id: 5,
      title: 'RPA',
      shortDesc: 'Automatiza tareas',
      fullDesc: 'Robots de software que hacen el trabajo aburrido por ti: pasar datos de Excel a sistemas, enviar correos masivos, generar reportes automáticos.',
      image: rpaImg,
      icon: Bot,
      price: 'Desde S/. 600',
      color: 'from-pink-500 to-pink-600'
    }
  ];

  const selectedServiceData = services.find(s => s.id === selectedService);

  return (
    <section id="servicios" className="relative bg-gradient-to-b from-white via-blue-50/30 to-white dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 py-24 overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-50 dark:bg-slate-800 rounded-full mb-6 border border-blue-100 dark:border-slate-700 shadow-sm">
            <Sparkles className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <span className="text-sm font-black text-blue-700 dark:text-blue-300 uppercase tracking-wider">Nuestras Soluciones</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-slate-900 dark:text-white mb-4 tracking-tight">
            Todo para <span className="text-blue-700 dark:text-blue-400">crecer online</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Haz clic en cualquier servicio para conocer los detalles
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <motion.button
                key={service.id}
                onClick={() => setSelectedService(service.id)}
                whileHover={{ scale: 1.03, y: -4 }}
                whileTap={{ scale: 0.98 }}
                className="relative group bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-md hover:shadow-2xl transition-all duration-300 border-2 border-slate-100 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-500 overflow-hidden"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 dark:group-hover:opacity-10 transition-opacity duration-300`}></div>
                
                <div className="relative z-10">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-4 mx-auto transform group-hover:rotate-6 transition-transform duration-300`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  
                  <h3 className="font-black text-lg text-slate-900 dark:text-white mb-2 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">
                    {service.title}
                  </h3>
                  
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-snug">
                    {service.shortDesc}
                  </p>

                  <div className="mt-4 inline-flex items-center gap-1 text-blue-600 dark:text-blue-400 text-sm font-bold">
                    <span>Ver detalles</span>
                    <Zap className="w-4 h-4" />
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Modal con detalles del servicio */}
      <AnimatePresence>
        {selectedServiceData && (
          <>
            {/* Overlay oscuro */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedService(null)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
            />

            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedService(null)}
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl max-w-2xl w-full overflow-hidden border border-slate-200 dark:border-slate-700"
              >
                {/* Header con gradiente */}
                <div className={`relative bg-gradient-to-br ${selectedServiceData.color} p-8 text-white`}>
                  <button
                    onClick={() => setSelectedService(null)}
                    className="absolute top-4 right-4 p-2 hover:bg-white/20 rounded-full transition-colors"
                  >
                    <X className="w-6 h-6" />
                  </button>

                  <div className="flex items-start gap-6">
                    <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center flex-shrink-0">
                      <selectedServiceData.icon className="w-10 h-10" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-3xl font-black mb-2">
                        {selectedServiceData.title}
                      </h3>
                      <p className="text-white/90 text-lg">
                        {selectedServiceData.shortDesc}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Contenido */}
                <div className="p-8">
                  <div className="flex flex-col md:flex-row gap-8 items-center">
                    <div className="flex-1">
                      <h4 className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3">
                        ¿Qué incluye?
                      </h4>
                      <p className="text-slate-700 dark:text-slate-300 text-base leading-relaxed mb-6">
                        {selectedServiceData.fullDesc}
                      </p>

                      <div className="flex items-center gap-4">
                        <div className={`inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r ${selectedServiceData.color} text-white font-black rounded-full text-xl shadow-lg`}>
                          {selectedServiceData.price}
                        </div>
                      </div>
                    </div>

                    <div className="w-full md:w-48 flex-shrink-0">
                      <div className="bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-800 dark:to-slate-700 rounded-2xl p-6 border-2 border-slate-100 dark:border-slate-600">
                        <img 
                          src={selectedServiceData.image} 
                          alt={selectedServiceData.title}
                          className="w-full h-auto object-contain"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
                    <button
                      onClick={() => setSelectedService(null)}
                      className="w-full py-3 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-white font-bold rounded-xl transition-colors"
                    >
                      Cerrar
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}