import { motion } from "framer-motion";
import { ArrowRight, CalendarCheck } from "lucide-react";

export function Cta() {
  return (
    <section id="contacto" className="relative py-24 overflow-hidden">
      {/* Deep Blue Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary to-sky-700 -z-20" />
      
      {/* Decorative Overlays */}
      <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] -z-10" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 -z-10" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-emerald-400/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 -z-10" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="w-16 h-16 mx-auto bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center mb-8 border border-white/20">
            <CalendarCheck className="w-8 h-8 text-white" />
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 tracking-tight">
            Agenda tu cita hoy
          </h2>
          <p className="text-xl text-sky-100 mb-10 max-w-2xl mx-auto leading-relaxed">
            Da el primer paso hacia la sonrisa que siempre soñaste. 
            Déjanos tus datos o contáctanos directamente para agendar tu valoración.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a 
              href="https://wa.me/521234567890" 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-full font-bold text-primary bg-white shadow-xl shadow-black/10 hover:shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center gap-2 group"
            >
              Agendar por WhatsApp
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="tel:+521234567890"
              className="px-8 py-4 rounded-full font-bold text-white bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-sm transition-all duration-300 flex items-center justify-center"
            >
              Llamar Ahora
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
