import { useState, useEffect } from 'react';
import { X, MessageCircle } from 'lucide-react';
// Asegúrate de que esta ruta sea correcta según tus archivos:
import whatsappLogo from '../assets/whtsplogo.png'; 

const FloatingWhatsApp = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  const phoneNumber = '51997499682'; 
  const message = 'Hola InnoTake! 👋 Quiero más información sobre las landing pages profesionales.';
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <>
      <div className={`fixed bottom-6 right-6 z-50 transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
        
        {/* Mini ventana de chat */}
        {isOpen && (
          <div className="absolute bottom-20 right-0 w-80 sm:w-96 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-100 dark:border-slate-700 overflow-hidden mb-4 animate-fade-in-up origin-bottom-right font-sans">
            <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="bg-white/20 p-1.5 rounded-full">
                  <img src={whatsappLogo} alt="WhatsApp" className="w-7 h-7 object-contain filter brightness-0 invert" />
                </div>
                <div>
                  <p className="text-white font-bold text-sm">InnoTake Ventas</p>
                  <p className="text-green-100 text-xs flex items-center gap-1">
                    <span className="w-2 h-2 bg-green-300 rounded-full animate-pulse"></span>
                    En línea
                  </p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-white hover:bg-white/20 p-1.5 rounded-full transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-6 bg-slate-50 dark:bg-slate-950">
              <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm mb-4 relative border border-slate-100 dark:border-slate-700 text-left">
                <div className="absolute -left-2 top-3 w-0 h-0 border-t-8 border-t-transparent border-b-8 border-b-transparent border-r-8 border-r-white dark:border-r-slate-800"></div>
                <p className="text-slate-700 dark:text-slate-200 text-sm leading-relaxed">
                  👋 ¡Hola! ¿Quieres impulsar tu negocio con una web profesional? Escríbenos para asesorarte.
                </p>
              </div>
              
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold py-3 px-6 rounded-xl flex items-center justify-center gap-2 hover:from-green-600 hover:to-emerald-700 transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-1"
              >
                <MessageCircle className="w-5 h-5" />
                Chatear ahora
              </a>
            </div>
          </div>
        )}

        {/* Botón principal */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="group relative"
          aria-label="Contactar por WhatsApp"
        >
          <span className="absolute inset-0 animate-ping-slow">
            <span className="absolute inset-0 rounded-full bg-green-500 opacity-30"></span>
          </span>
          <div className="relative bg-gradient-to-tr from-green-500 to-emerald-500 p-3 rounded-full shadow-xl transform group-hover:scale-110 transition-all duration-300 border-2 border-white dark:border-slate-800">
            <img 
              src={whatsappLogo} 
              alt="WhatsApp Logo" 
              className="w-10 h-10 object-contain filter drop-shadow-sm brightness-0 invert"
            />
          </div>
          
          <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center border-2 border-white animate-bounce">
            1
          </div>
        </button>
      </div>
    </>
  );
};

// ESTA ES LA LÍNEA QUE TE FALTABA:
export default FloatingWhatsApp;