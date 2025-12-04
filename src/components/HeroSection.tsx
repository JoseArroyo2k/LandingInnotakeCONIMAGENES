import React from 'react';
import { ArrowRight, CheckCircle, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
// CORREGIDO: .png
import robotImage from '../assets/crecimientopng.png'; 

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 pb-16 lg:pt-32 overflow-hidden bg-slate-50">
      <motion.div 
        animate={{ scale: [1, 1.1, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-100/60 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"
      />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-blue-200 shadow-sm text-blue-700 text-sm font-bold mb-8">
              <Sparkles className="w-4 h-4 text-blue-500" />
              <span>Oferta Especial MyPEs</span>
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-black text-slate-900 leading-[1.1] mb-8 tracking-tight">
              Tu Negocio Digital, <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-indigo-600">
                Profesional y Visible
              </span>
            </h1>
            
            <p className="text-xl text-slate-600 mb-10 leading-relaxed max-w-xl">
              Diseñamos <strong className="text-slate-900">Landing Pages de alto impacto</strong> que convierten visitantes en clientes. Tecnología moderna, optimizada y sin pagos mensuales.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <motion.a 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#contacto" 
                className="btn-primary flex items-center justify-center gap-3 text-lg bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full font-bold shadow-lg shadow-blue-600/20 transition-all"
              >
                Solicitar por S/. 300
                <ArrowRight className="w-5 h-5" />
              </motion.a>
              <motion.a 
                 whileHover={{ scale: 1.05 }}
                 whileTap={{ scale: 0.95 }}
                 href="#proceso" 
                 className="flex items-center justify-center gap-3 text-lg bg-white text-slate-700 border-2 border-slate-200 px-8 py-4 rounded-full font-bold hover:border-blue-400 hover:text-blue-600 transition-all"
              >
                Ver Proceso
              </motion.a>
            </div>

            <div className="border-t border-slate-200 pt-8 flex flex-wrap gap-6">
              {['Hosting Gratis', 'Dominio .com', 'Certificado SSL'].map((item, i) => (
                <div key={i} className="flex items-center gap-2 font-bold text-slate-700">
                  <CheckCircle className="w-5 h-5 text-blue-600" />
                  {item}
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative flex items-center justify-center"
          >
            <div className="absolute w-[500px] h-[500px] bg-gradient-to-tr from-blue-100 to-indigo-100 rounded-full blur-3xl opacity-70 animate-pulse"></div>
            
            <motion.div 
              whileHover={{ rotate: -1, scale: 1.02 }}
              className="relative z-10 w-full max-w-md bg-white rounded-[3rem] p-6 border-4 border-white shadow-2xl shadow-blue-900/10"
            >
              {/* TARJETA FLOTANTE ELIMINADA */}
              <img 
                src={robotImage}
                alt="Robot Growth" 
                className="w-full h-auto rounded-[2.5rem] bg-slate-50"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;