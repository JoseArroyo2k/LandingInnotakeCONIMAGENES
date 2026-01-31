import { useState, useRef } from 'react';
import { Send, CheckCircle, AlertCircle, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
// Importamos EmailJS
import emailjs from '@emailjs/browser';

export default function ContactForm() {
  const form = useRef<HTMLFormElement>(null);

  // Estados del formulario
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    // CREDENCIALES EXACTAS (Según tus capturas)
    const SERVICE_ID = 'service_g155gpe';
    const TEMPLATE_ID = 'template_bmt9rjd';
    const PUBLIC_KEY = 'BWI4EasGV-voESPmL';

    if (form.current) {
      emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form.current, PUBLIC_KEY)
        .then((result) => {
            console.log("Enviado:", result.text);
            setStatus('success');
            // Limpiar el formulario
            form.current?.reset(); 
        }, (error) => {
            console.error("Error EmailJS:", error);
            setStatus('error');
            setErrorMessage('Hubo un error al enviar. Revisa la consola (F12) para más detalles.');
        });
    }
  };

  return (
    <section id="contacto" className="relative py-24 overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 dark:from-slate-900 dark:via-blue-900 dark:to-slate-900 transition-colors duration-300">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-opacity-10 opacity-10"></div>
        <motion.div animate={{ y: [0, -20, 0] }} transition={{ duration: 5, repeat: Infinity }} className="absolute top-20 right-20 w-64 h-64 bg-purple-500/30 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-white space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20">
              <Sparkles className="w-5 h-5 text-yellow-300" />
              <span className="font-bold tracking-wide text-sm">AGENDA TU CONSULTA</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-black leading-tight">¿Listo para vender más?</h2>
            <p className="text-xl text-blue-100">Te contactaremos en menos de 24 horas.</p>
          </div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-2xl p-8 md:p-10 relative overflow-hidden transition-colors duration-300">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>
            
            {status === 'success' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-6 p-4 bg-green-50 text-green-800 rounded-xl flex gap-2 items-center font-bold">
                <CheckCircle className="text-green-600" /> 
                ¡Mensaje enviado! Te escribiremos pronto.
              </motion.div>
            )}
            
            {status === 'error' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-6 p-4 bg-red-50 text-red-800 rounded-xl flex gap-2 items-center font-bold">
                <AlertCircle className="text-red-600" /> 
                {errorMessage}
              </motion.div>
            )}
            
            <form ref={form} onSubmit={sendEmail} className="space-y-5">
              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Nombre</label>
                <input 
                    name="name" 
                    type="text"
                    required 
                    className="w-full px-5 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 text-slate-900 dark:text-white rounded-xl outline-none focus:border-blue-500 dark:focus:border-blue-500 transition-colors" 
                    placeholder="Juan Pérez" 
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Email</label>
                <input 
                    name="email" 
                    type="email" 
                    required 
                    className="w-full px-5 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 text-slate-900 dark:text-white rounded-xl outline-none focus:border-blue-500 dark:focus:border-blue-500 transition-colors" 
                    placeholder="juan@empresa.com" 
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">WhatsApp</label>
                <input 
                    name="phone"  // CAMBIADO PARA COINCIDIR CON TU PLANTILLA {{phone}}
                    type="tel" 
                    required 
                    className="w-full px-5 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 text-slate-900 dark:text-white rounded-xl outline-none focus:border-blue-500 dark:focus:border-blue-500 transition-colors" 
                    placeholder="+51 999 999 999" 
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Mensaje</label>
                <textarea 
                    name="message" 
                    rows={3} 
                    className="w-full px-5 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 text-slate-900 dark:text-white rounded-xl outline-none focus:border-blue-500 dark:focus:border-blue-500 resize-none transition-colors" 
                    placeholder="Opcional..." 
                />
              </div>
              
              <motion.button 
                whileHover={{ scale: 1.02 }} 
                whileTap={{ scale: 0.98 }} 
                type="submit" 
                disabled={status === 'loading'} 
                className={`w-full font-black py-4 rounded-xl shadow-lg flex justify-center gap-2 text-white transition-all
                  ${status === 'loading' ? 'bg-slate-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-500'}`}
              >
                {status === 'loading' ? 'Enviando...' : <><Send className="w-5 h-5"/> Solicitar Consulta Gratis</>}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}