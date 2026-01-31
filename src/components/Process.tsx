import { MessageCircle, Palette, Code, Rocket, CheckCircle, Sparkles, Clock } from 'lucide-react';

export default function Process() {
  const steps = [
    {
      icon: MessageCircle,
      title: '1. Consulta Inicial',
      description: 'Conversamos sobre tu negocio, objetivos y necesidades específicas.',
      color: 'from-blue-500 to-cyan-500',
      duration: '30 min',
      emoji: '💬'
    },
    {
      icon: Palette,
      title: '2. Diseño Personalizado',
      description: 'Creamos un diseño moderno y profesional alineado con tu marca.',
      color: 'from-purple-500 to-pink-500',
      duration: '2-3 días',
      emoji: '🎨'
    },
    {
      icon: Code,
      title: '3. Desarrollo React',
      description: 'Construimos tu landing page con tecnología React, optimizada y rápida.',
      color: 'from-green-500 to-emerald-500',
      duration: '3-4 días',
      emoji: '⚡'
    },
    {
      icon: Rocket,
      title: '4. Lanzamiento',
      description: 'Publicamos tu página con dominio, hosting y SSL configurados.',
      color: 'from-orange-500 to-red-500',
      duration: '1 día',
      emoji: '🚀'
    }
  ];

  return (
    <section id="proceso" className="relative bg-gradient-to-b from-white via-blue-50/30 to-white dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 py-24 lg:py-32 overflow-hidden transition-colors duration-300">
      {/* Elementos decorativos */}
      <div className="absolute inset-0 opacity-40 dark:opacity-20 pointer-events-none">
        <div className="absolute top-40 left-20 w-72 h-72 bg-blue-400/30 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-40 right-20 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl animate-pulse-slow" style={{animationDelay: '2s'}}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-20 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-slate-900 dark:to-slate-800 rounded-full mb-6 border-2 border-blue-100 dark:border-slate-700 shadow-lg">
            <Sparkles className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <span className="text-sm font-black text-blue-700 dark:text-blue-300 uppercase tracking-wider">Proceso Transparente</span>
          </div>
          
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white mb-6 tracking-tight">
            Del Concepto al{' '}
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Lanzamiento
              </span>
            </span>
          </h2>
          
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed">
            Un proceso <strong className="text-slate-800 dark:text-white">claro y predecible</strong> para que sepas exactamente qué esperar.
          </p>
        </div>

        {/* Timeline Desktop */}
        <div className="relative hidden lg:block mb-20">
          <div className="absolute top-1/2 left-0 right-0 h-2 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 transform -translate-y-1/2 rounded-full opacity-50"></div>

          <div className="grid grid-cols-4 gap-8 relative">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="relative animate-fade-in-up" style={{ animationDelay: `${index * 0.15}s` }}>
                  <div className="flex flex-col items-center text-center group">
                    {/* Círculo */}
                    <div className={`relative w-24 h-24 bg-gradient-to-br ${step.color} rounded-full flex items-center justify-center mb-6 shadow-2xl transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 border-4 border-white dark:border-slate-800 z-10`}>
                      <Icon className="h-12 w-12 text-white drop-shadow-lg" />
                      <div className="absolute -top-2 -right-2 text-3xl animate-bounce-slow">{step.emoji}</div>
                    </div>

                    {/* Tarjeta */}
                    <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-xl border-2 border-slate-100 dark:border-slate-800 group-hover:border-blue-200 dark:group-hover:border-blue-900 transition-all duration-300">
                      <div className={`absolute top-0 left-0 h-1.5 bg-gradient-to-r ${step.color} w-0 group-hover:w-full transition-all duration-500 rounded-t-2xl`}></div>
                      <h3 className="text-xl font-black text-slate-900 dark:text-white mb-3">{step.title}</h3>
                      <p className="text-slate-600 dark:text-slate-400 text-sm mb-4">{step.description}</p>
                      
                      <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-slate-100 dark:bg-slate-800 rounded-full text-xs font-bold text-slate-700 dark:text-slate-300">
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

        {/* Mobile Version (Abreviada para no repetir todo el bloque, usa la misma lógica de clases dark:) */}
        <div className="lg:hidden space-y-8 mb-16">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="flex gap-6 items-start">
                  <div className="flex flex-col items-center">
                    <div className={`w-16 h-16 bg-gradient-to-br ${step.color} rounded-full flex items-center justify-center shadow-xl border-4 border-white dark:border-slate-800 relative`}>
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                  </div>
                  <div className="flex-1 bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-xl border-2 border-slate-100 dark:border-slate-800">
                    <h3 className="text-xl font-black text-slate-900 dark:text-white mb-3">{step.title}</h3>
                    <p className="text-slate-600 dark:text-slate-400 text-sm mb-4">{step.description}</p>
                  </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <a href="#contacto" className="inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white font-black rounded-full shadow-2xl hover:shadow-blue-500/50 transform hover:scale-110 active:scale-95 transition-all duration-300 text-lg">
            <Rocket className="w-6 h-6" />
            <span>Empezar mi proyecto ahora</span>
          </a>
        </div>
      </div>
    </section>
  );
}