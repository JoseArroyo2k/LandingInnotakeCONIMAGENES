import { Search, Server, Smartphone, Shield, Zap, Palette, MessageCircle, Headphones, Sparkles, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ValueProposition() {
  const benefits = [
    {
      icon: Server,
      title: 'Hosting y Dominio .com GRATIS (1 año)',
      description: 'Te ahorras más de S/. 250 el primer año. Tu nombre en internet y el alojamiento corren por nuestra cuenta.',
      highlight: true,
      color: 'bg-blue-600', // Paleta azul
      emoji: '🎁'
    },
    {
      icon: Search,
      title: 'Aparece en Google (SEO Básico)',
      description: 'Configuramos tu web para que Google sepa que existes y los clientes puedan encontrarte.',
      color: 'from-blue-400 to-blue-600',
      emoji: '🔍'
    },
    {
      icon: Smartphone,
      title: 'Se ve perfecta en celulares',
      description: 'El 80% de tus clientes usa móvil. Tu web se adaptará automáticamente a cualquier pantalla.',
      color: 'from-indigo-400 to-blue-500',
      emoji: '📱'
    },
    {
      icon: Zap,
      title: 'Carga ultrarrápida',
      description: 'Usamos tecnología moderna (React) para que tu web cargue al instante y no pierdas clientes por espera.',
      color: 'from-sky-400 to-cyan-500',
      emoji: '⚡'
    },
    {
      icon: Shield,
      title: 'Seguridad SSL Incluida',
      description: 'El candadito verde de seguridad. Transmite confianza y protege los datos de tus visitantes.',
      color: 'from-blue-500 to-indigo-500',
      emoji: '🔒'
    },
    {
      icon: Palette,
      title: 'Diseño Profesional Moderno',
      description: 'Nada de plantillas antiguas. Un diseño limpio y actual enfocado en vender tu servicio.',
      color: 'from-cyan-500 to-blue-500',
      emoji: '🎨'
    },
    {
      icon: MessageCircle,
      title: 'Botón de WhatsApp Directo',
      description: 'Facilita que los interesados te contacten con un solo clic para cerrar ventas más rápido.',
      color: 'from-sky-500 to-indigo-400',
      emoji: '💬'
    },
    {
      icon: Headphones,
      title: 'Soporte el Primer Mes',
      description: '¿Dudas? ¿Quieres cambiar una foto? Te ayudamos durante los primeros 30 días sin costo extra.',
      color: 'from-indigo-400 to-blue-400',
      emoji: '🎧'
    }
  ];

  return (
    <section id="beneficios" className="relative bg-white py-24 lg:py-32 overflow-hidden">
      {/* Grid decorativo sutil */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Encabezado */}
        <div className="text-center mb-20 max-w-4xl mx-auto animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-50 rounded-full mb-6 border border-blue-100 shadow-sm">
            <Sparkles className="w-5 h-5 text-blue-600" />
            <span className="text-sm font-black text-blue-700 uppercase tracking-wider">Todo Incluido</span>
            <CheckCircle className="w-5 h-5 text-blue-600" />
          </div>
          
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 mb-6 tracking-tight leading-tight">
            ¿Qué recibes exactamente por tus <span className="text-blue-700">S/. 300</span>?
          </h2>
          
          <p className="text-xl text-slate-600 leading-relaxed">
            Sin letras chiquitas ni costos ocultos. Te entregamos una <strong className="text-blue-900">herramienta de venta completa</strong> lista para usar desde el primer día.
          </p>
        </div>

        {/* Grid de Beneficios */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`group relative p-8 rounded-3xl border-2 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl
                  ${benefit.highlight 
                    ? 'bg-blue-700 border-blue-700 text-white shadow-lg shadow-blue-700/20' 
                    : 'bg-white border-slate-100 text-slate-600 hover:border-blue-200 shadow-sm'
                  }`}
              >
                {/* Badge destacado */}
                {benefit.highlight && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-900 text-white px-4 py-1.5 rounded-full text-xs font-black shadow-md border-2 border-blue-700 z-10">
                    ⭐ LO MÁS VALIOSO
                  </div>
                )}

                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-all duration-300 relative
                  ${benefit.highlight 
                    ? 'bg-blue-800/50 text-white' 
                    : `bg-gradient-to-br ${benefit.color} text-white shadow-sm`
                  }`}
                >
                  <Icon className="h-8 w-8" />
                  <div className="absolute -top-2 -right-2 text-2xl">
                    {benefit.emoji}
                  </div>
                </div>
                
                <h3 className={`text-lg font-black mb-4 leading-tight ${benefit.highlight ? 'text-white' : 'text-slate-900'}`}>
                  {benefit.title}
                </h3>
                
                <p className={`text-sm leading-relaxed ${benefit.highlight ? 'text-blue-100' : 'text-slate-500'}`}>
                  {benefit.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Banner de Precio Final */}
        <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative flex justify-center"
        >
          <div className="bg-blue-50 px-8 py-6 rounded-3xl border-2 border-blue-200 flex flex-col sm:flex-row items-center gap-4 shadow-lg text-center sm:text-left">
            <div className="bg-blue-100 p-3 rounded-full">
                <CheckCircle className="w-8 h-8 text-blue-600" />
            </div>
            <div>
                <p className="text-lg font-bold text-blue-900 leading-tight">
                Pago único de <span className="text-3xl font-black text-blue-700">S/. 300</span>
                </p>
                <p className="text-blue-600 font-medium">
                Sin mensualidades el primer año. Renovación anual de hosting/dominio económica.
                </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}