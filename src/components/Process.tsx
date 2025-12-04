import { MessageCircle, Palette, Code, Rocket, CheckCircle, Sparkles, Clock } from 'lucide-react';

export default function Process() {
  const steps = [
    {
      icon: MessageCircle,
      title: '1. Consulta Inicial',
      description: 'Conversamos sobre tu negocio, objetivos y necesidades específicas. Definimos juntos la estrategia ideal para tu landing page.',
      color: 'from-blue-500 to-cyan-500',
      duration: '30 min',
      emoji: '💬'
    },
    {
      icon: Palette,
      title: '2. Diseño Personalizado',
      description: 'Creamos un diseño moderno y profesional alineado con tu marca. Te mostramos propuestas visuales para tu aprobación.',
      color: 'from-purple-500 to-pink-500',
      duration: '2-3 días',
      emoji: '🎨'
    },
    {
      icon: Code,
      title: '3. Desarrollo React',
      description: 'Construimos tu landing page con tecnología React, optimizada para velocidad y SEO. Código limpio y profesional.',
      color: 'from-green-500 to-emerald-500',
      duration: '3-4 días',
      emoji: '⚡'
    },
    {
      icon: Rocket,
      title: '4. Lanzamiento',
      description: 'Publicamos tu página con dominio, hosting y SSL configurados. Incluye soporte técnico durante el primer mes.',
      color: 'from-orange-500 to-red-500',
      duration: '1 día',
      emoji: '🚀'
    }
  ];

  return (
    <section id="proceso" className="relative bg-gradient-to-b from-white via-blue-50/30 to-white py-24 lg:py-32 overflow-hidden">
      {/* Elementos decorativos */}
      <div className="absolute inset-0 opacity-40 pointer-events-none">
        <div className="absolute top-40 left-20 w-72 h-72 bg-blue-400/30 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-40 right-20 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl animate-pulse-slow" style={{animationDelay: '2s'}}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-20 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-50 to-purple-50 rounded-full mb-6 border-2 border-blue-100 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
            <Sparkles className="w-5 h-5 text-blue-600" />
            <span className="text-sm font-black text-blue-700 uppercase tracking-wider">Proceso Transparente</span>
          </div>
          
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 mb-6 tracking-tight">
            Del Concepto al{' '}
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Lanzamiento
              </span>
              <svg className="absolute -bottom-2 left-0 w-full" height="12" viewBox="0 0 200 12" fill="none">
                <path d="M2 10C60 2 140 2 198 10" stroke="url(#processGradient)" strokeWidth="3" strokeLinecap="round"/>
                <defs>
                  <linearGradient id="processGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#3B82F6" />
                    <stop offset="50%" stopColor="#9333EA" />
                    <stop offset="100%" stopColor="#EC4899" />
                  </linearGradient>
                </defs>
              </svg>
            </span>
          </h2>
          
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Un proceso <strong className="text-slate-800">claro y predecible</strong> para que sepas exactamente qué esperar en cada etapa de tu proyecto.
          </p>
        </div>

        {/* Línea de tiempo desktop */}
        <div className="relative hidden lg:block mb-20">
          <div className="absolute top-1/2 left-0 right-0 h-2 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 transform -translate-y-1/2 rounded-full"></div>

          <div className="grid grid-cols-4 gap-8 relative">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div
                  key={index}
                  className="relative animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.15}s` }}
                >
                  <div className="flex flex-col items-center text-center group">
                    {/* Círculo del icono */}
                    <div className={`relative w-24 h-24 bg-gradient-to-br ${step.color} rounded-full flex items-center justify-center mb-6 shadow-2xl transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 border-4 border-white z-10`}>
                      <Icon className="h-12 w-12 text-white drop-shadow-lg" />
                      
                      {/* Badge emoji */}
                      <div className="absolute -top-2 -right-2 text-3xl animate-bounce-slow">
                        {step.emoji}
                      </div>
                    </div>

                    {/* Contenido */}
                    <div className="bg-white rounded-2xl p-6 shadow-xl border-2 border-slate-100 group-hover:border-blue-200 transition-all duration-300 group-hover:shadow-2xl group-hover:-translate-y-2">
                      <div className={`absolute top-0 left-0 h-1.5 bg-gradient-to-r ${step.color} w-0 group-hover:w-full transition-all duration-500 rounded-t-2xl`}></div>
                      
                      <h3 className="text-xl font-black text-slate-900 mb-3">
                        {step.title}
                      </h3>
                      <p className="text-slate-600 leading-relaxed text-sm mb-4">
                        {step.description}
                      </p>
                      
                      {/* Badge de duración */}
                      <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-slate-100 rounded-full text-xs font-bold text-slate-700">
                        <Clock className="w-3.5 h-3.5" />
                        {step.duration}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Versión mobile/tablet */}
        <div className="lg:hidden space-y-8 mb-16">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={index}
                className="relative animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex gap-6 items-start">
                  {/* Icono y línea */}
                  <div className="flex flex-col items-center">
                    <div className={`w-16 h-16 bg-gradient-to-br ${step.color} rounded-full flex items-center justify-center shadow-xl border-4 border-white relative`}>
                      <Icon className="h-8 w-8 text-white" />
                      <div className="absolute -top-1 -right-1 text-xl">
                        {step.emoji}
                      </div>
                    </div>
                    {index < steps.length - 1 && (
                      <div className={`w-1 h-full bg-gradient-to-b ${step.color} min-h-[80px] rounded-full mt-2`}></div>
                    )}
                  </div>

                  {/* Contenido */}
                  <div className="flex-1 bg-white rounded-2xl p-6 shadow-xl border-2 border-slate-100 hover:border-blue-200 transition-all duration-300 hover:shadow-2xl">
                    <div className={`absolute top-0 left-0 h-1.5 bg-gradient-to-r ${step.color} w-full rounded-t-2xl`}></div>
                    
                    <h3 className="text-xl font-black text-slate-900 mb-3">
                      {step.title}
                    </h3>
                    <p className="text-slate-600 leading-relaxed text-sm mb-4">
                      {step.description}
                    </p>
                    
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-slate-100 rounded-full text-xs font-bold text-slate-700">
                      <Clock className="w-3.5 h-3.5" />
                      {step.duration}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Info adicional */}
        <div className="bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 rounded-3xl p-8 lg:p-12 shadow-2xl text-white animate-fade-in-up" style={{animationDelay: '0.6s'}}>
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl lg:text-4xl font-black mb-4 flex items-center gap-3">
                <CheckCircle className="w-10 h-10" />
                Garantía de Tiempo
              </h3>
              <p className="text-blue-100 text-lg leading-relaxed mb-6">
                Nos comprometemos con fechas claras y comunicación constante durante todo el proceso. 
                Tu satisfacción es nuestra prioridad.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                  <span className="text-2xl">⏱️</span>
                  <span className="font-bold">7-10 días hábiles</span>
                </div>
                <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                  <span className="text-2xl">✅</span>
                  <span className="font-bold">Revisiones incluidas</span>
                </div>
              </div>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border-2 border-white/30">
              <h4 className="text-xl font-black mb-4">📋 Lo que incluye:</h4>
              <ul className="space-y-3">
                {[
                  'Reunión inicial de descubrimiento',
                  'Propuesta de diseño personalizado',
                  'Desarrollo con tecnología React',
                  'Optimización SEO completa',
                  'Configuración de hosting y dominio',
                  'Capacitación de uso',
                  'Soporte técnico 30 días'
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-white">
                    <CheckCircle className="w-5 h-5 flex-shrink-0 text-green-300" />
                    <span className="text-sm font-semibold">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center animate-fade-in-up" style={{animationDelay: '0.8s'}}>
          <a 
            href="#contacto" 
            className="inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white font-black rounded-full shadow-2xl hover:shadow-blue-500/50 transform hover:scale-110 active:scale-95 transition-all duration-300 text-lg"
          >
            <Rocket className="w-6 h-6" />
            <span>Empezar mi proyecto ahora</span>
          </a>
        </div>
      </div>
    </section>
  );
}