import { useState } from 'react';
import { Send, CheckCircle, AlertCircle, Sparkles, MessageSquare } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { motion } from 'framer-motion';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    whatsapp: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    try {
      const { error } = await supabase.from('contact_leads').insert([{
        name: formData.name, email: formData.email, whatsapp: formData.whatsapp, message: formData.message
      }]);
      if (error) throw error;
      setStatus('success');
      setFormData({ name: '', email: '', whatsapp: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    } catch (error) {
      console.error(error);
      setStatus('error');
      setErrorMessage('Hubo un error al enviar. Por favor, intenta nuevamente.');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  return (
    <section id="contact-form" className="relative py-24 overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800">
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

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="bg-white rounded-[2.5rem] shadow-2xl p-8 md:p-10 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>
            {status === 'success' && <div className="mb-6 p-4 bg-green-50 text-green-800 rounded flex gap-2"><CheckCircle /> Enviado con éxito</div>}
            {status === 'error' && <div className="mb-6 p-4 bg-red-50 text-red-800 rounded flex gap-2"><AlertCircle /> {errorMessage}</div>}
            
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Nombre</label>
                <input name="name" required value={formData.name} onChange={handleChange} className="w-full px-5 py-4 bg-slate-50 border-2 border-slate-100 rounded-xl outline-none focus:border-blue-500" placeholder="Juan Pérez" disabled={status === 'loading'} />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Email</label>
                <input name="email" type="email" required value={formData.email} onChange={handleChange} className="w-full px-5 py-4 bg-slate-50 border-2 border-slate-100 rounded-xl outline-none focus:border-blue-500" placeholder="juan@empresa.com" disabled={status === 'loading'} />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">WhatsApp</label>
                <input name="whatsapp" type="tel" required value={formData.whatsapp} onChange={handleChange} className="w-full px-5 py-4 bg-slate-50 border-2 border-slate-100 rounded-xl outline-none focus:border-blue-500" placeholder="+51 999 999 999" disabled={status === 'loading'} />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Mensaje</label>
                <textarea name="message" rows={3} value={formData.message} onChange={handleChange} className="w-full px-5 py-4 bg-slate-50 border-2 border-slate-100 rounded-xl outline-none focus:border-blue-500 resize-none" placeholder="Opcional..." disabled={status === 'loading'} />
              </div>
              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit" disabled={status === 'loading'} className="w-full bg-blue-600 text-white font-black py-4 rounded-xl shadow-lg flex justify-center gap-2">
                {status === 'loading' ? 'Enviando...' : <><Send className="w-5 h-5"/> Solicitar Consulta Gratis</>}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}