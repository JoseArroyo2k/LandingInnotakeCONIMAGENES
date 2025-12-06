import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, ChevronDown, Smartphone, Database, ShoppingCart, Bot, Layout } from 'lucide-react';

// CORREGIDO: Importaciones .png según tus archivos
import desarrolloImg from '../assets/desarrolloimage.png';
import appImg from '../assets/appmovilimage.png';
import crmImg from '../assets/crmimage.png';
import ecommerceImg from '../assets/ecommerceimage.png';
import rpaImg from '../assets/rpaimage.png';

export default function Services() {
  const [activeService, setActiveService] = useState<number | null>(null);

  const services = [
    {
      id: 1,
      title: 'Landing Pages Profesionales',
      shortDesc: 'Tu vendedor digital 24/7. Optimizadas para convertir.',
      fullDesc: 'Diseñamos páginas web de alto impacto, rápidas y enfocadas en una sola cosa: que el cliente te contacte. Incluye hosting, dominio y estructura SEO básica.',
      image: desarrolloImg,
      icon: Layout,
      price: 'S/. 300'
    },
    {
      id: 2,
      title: 'Aplicaciones Móviles',
      shortDesc: 'Tu negocio en el bolsillo de tus clientes.',
      fullDesc: 'Desarrollamos apps nativas o híbridas para iOS y Android. Ideales para catálogos, sistemas de pedidos o reservas. Conecta directamente con tus usuarios.',
      image: appImg,
      icon: Smartphone,
      price: 'Desde S/. 500'
    },
    {
      id: 3,
      title: 'Sistemas CRM Básicos',
      shortDesc: 'Organiza tus clientes y ventas en la nube.',
      fullDesc: 'Implementamos sistemas de gestión de clientes (CRM) simples y efectivos. Controla prospectos y ventas desde cualquier lugar.',
      image: crmImg,
      icon: Database,
      price: 'S/. 500'
    },
    {
      id: 4,
      title: 'Tiendas E-commerce',
      shortDesc: 'Vende tus productos online 24/7.',
      fullDesc: 'Tu tienda virtual completa. Configuramos plataformas seguras con pasarelas de pago, gestión de inventario y panel administrativo.',
      image: ecommerceImg,
      icon: ShoppingCart,
      price: 'S/. 700'
    },
    {
      id: 5,
      title: 'Automatización (RPA)',
      shortDesc: 'Automatiza tareas repetitivas y ahorra tiempo.',
      fullDesc: 'Robots de software que hacen el trabajo aburrido por ti: pasar datos de Excel a sistemas, enviar correos masivos, generar reportes automáticos.',
      image: rpaImg,
      icon: Bot,
      price: 'Desde S/. 600'
    }
  ];

  return (
    <section id="servicios" className="relative bg-white py-24 overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-64 bg-gradient-to-b from-blue-50 to-transparent pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-50 rounded-full mb-6 border border-blue-100 shadow-sm">
            <Sparkles className="w-5 h-5 text-blue-600" />
            <span className="text-sm font-black text-blue-700 uppercase tracking-wider">Nuestras Soluciones</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-slate-900 mb-4 tracking-tight">
            Todo para <span className="text-blue-700">crecer online</span>
          </h2>
        </div>

        <div className="flex flex-col lg:flex-row gap-4 lg:h-[500px] transition-all duration-500">
          {services.map((service) => {
            const isActive = activeService === service.id;
            const Icon = service.icon;

            return (
              <motion.div
                key={service.id}
                layout
                onClick={() => setActiveService(isActive ? null : service.id)}
                className={`relative rounded-3xl overflow-hidden cursor-pointer transition-all duration-500 ease-in-out border-2
                  ${isActive
                    ? 'lg:flex-[3] bg-blue-50 border-blue-300 shadow-xl'
                    : 'lg:flex-[1] bg-white border-slate-100 hover:border-blue-200 shadow-md hover:shadow-lg'
                  }
                  ${isActive ? 'h-auto' : 'h-32 lg:h-auto'}
                `}
              >
                {isActive && <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-blue-50 z-0"></div>}

                <div className="relative z-10 h-full p-6 flex flex-col lg:flex-row">
                  <div className={`flex items-center lg:items-start gap-4 transition-all duration-300 ${isActive ? 'lg:w-1/3 lg:flex-col' : 'w-full'}`}>
                    <div className={`p-3 rounded-2xl transition-all duration-300 ${isActive ? 'bg-blue-600 text-white mb-4' : 'bg-blue-100 text-blue-600'}`}>
                      <Icon className="w-12 h-12" />
                    </div>
                    <div className={`flex-1 ${isActive ? 'lg:flex-none' : ''}`}>
                      <h3 className={`font-black leading-tight transition-all duration-300 ${isActive ? 'text-2xl text-blue-900 mb-2' : 'text-lg text-slate-800'}`}>
                        {service.title}
                      </h3>
                      {!isActive && (
                        <p className="text-sm text-slate-500 leading-snug hidden lg:block mt-2">{service.shortDesc}</p>
                      )}
                    </div>
                    <div className="w-full max-w-[150px] shrink-0 p-2 bg-white rounded-2xl border border-blue-100 shadow-inner">
                      <img src={service.image} alt={service.title} className="w-full h-auto object-contain" />
                    </div>
                    <ChevronDown className={`w-6 h-6 text-blue-400 lg:hidden transition-transform duration-300 ${isActive ? 'rotate-180' : ''}`} />
                  </div>

                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="mt-6 lg:mt-0 lg:ml-8 lg:w-2/3 flex flex-col lg:flex-row items-center gap-6"
                      >

                        <div className="flex flex-col justify-between h-full py-2">
                          <p className="text-slate-700 text-base leading-relaxed mb-6">{service.fullDesc}</p>
                          <div>
                            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white font-bold rounded-full text-lg shadow-md">
                              {service.price}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
                {!isActive && (
                  <div className="absolute bottom-4 right-4 hidden lg:block bg-blue-100 p-2 rounded-full text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">
                    <ArrowRight className="w-5 h-5" />
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
        <p className="text-center text-slate-500 mt-8 text-sm">Dale clic a cualquier tarjeta para ver los detalles.</p>
      </div>
    </section>
  );
}