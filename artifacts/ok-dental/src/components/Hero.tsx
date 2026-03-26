import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section id="inicio" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-sky-50/50 to-white -z-10" />
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 -z-10" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-accent/5 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3 -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Clínica Dental Moderna
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 leading-[1.1] mb-6">
              Tu sonrisa,<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-sky-400">
                nuestra prioridad
              </span>
            </h1>
            
            <p className="text-lg lg:text-xl text-slate-600 mb-8 leading-relaxed">
              Descubre una experiencia dental diferente. Combinamos tecnología de vanguardia, 
              estética y un trato humano para devolverte la confianza en tu sonrisa.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="#contacto"
                className="px-8 py-4 rounded-full font-semibold text-white bg-primary shadow-xl shadow-primary/30 hover:shadow-2xl hover:shadow-primary/40 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2 group"
              >
                Agendar Cita
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="#servicios"
                className="px-8 py-4 rounded-full font-semibold text-slate-700 bg-white border-2 border-slate-200 hover:border-primary hover:text-primary hover:bg-slate-50 transition-all duration-300 flex items-center justify-center"
              >
                Ver Servicios
              </a>
            </div>
            
            <div className="mt-10 flex items-center gap-4 text-sm text-slate-500 font-medium">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center overflow-hidden">
                    <img 
                      src={`https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=faces&q=80&auto=format&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&random=${i}`} 
                      alt="Paciente" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
              <p>Más de <span className="text-primary font-bold">1,000+</span> pacientes felices</p>
            </div>
          </motion.div>

          {/* Hero Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative lg:ml-auto w-full max-w-lg"
          >
            <div className="relative aspect-square">
              {/* Decorative elements behind image */}
              <div className="absolute inset-0 bg-gradient-to-tr from-sky-100 to-white rounded-[3rem] rotate-6 scale-105 -z-10 opacity-70"></div>
              <div className="absolute inset-0 bg-gradient-to-bl from-sky-50 to-white rounded-[3rem] -rotate-3 scale-105 -z-10 opacity-70 border border-white/50 shadow-xl shadow-slate-200/50"></div>
              
              <img 
                src={`${import.meta.env.BASE_URL}images/hero-illustration.png`} 
                alt="OK Dental Illustration" 
                className="w-full h-full object-contain relative z-10 drop-shadow-2xl animate-[float_6s_ease-in-out_infinite]"
              />
            </div>
            
            {/* Floating Badge */}
            <div className="absolute -left-8 top-1/4 bg-white p-4 rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 animate-[float_5s_ease-in-out_infinite_reverse]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                  <span className="text-accent font-bold text-lg">⭐</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-800">5.0 / 5.0</p>
                  <p className="text-xs text-slate-500 font-medium">Calificación</p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
