import { motion } from "framer-motion";
import { MapPin, Clock, Phone, Mail } from "lucide-react";

export function Location() {
  return (
    <section id="ubicacion" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <h2 className="text-primary font-bold tracking-wide uppercase text-sm mb-3">Visítanos</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900">
            Ubicación y Horarios
          </h3>
        </motion.div>

        <div className="bg-white rounded-3xl overflow-hidden shadow-2xl shadow-slate-200/50 border border-slate-100 flex flex-col lg:flex-row">
          
          {/* Map Placeholder */}
          <div className="lg:w-1/2 min-h-[400px] relative bg-slate-200 flex items-center justify-center overflow-hidden">
            {/* Fake map texture */}
            <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/grid-me.png')]"></div>
            <div className="relative z-10 flex flex-col items-center animate-pulse">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mb-2">
                <MapPin className="w-8 h-8 text-primary" />
              </div>
              <div className="bg-white px-4 py-2 rounded-xl shadow-lg font-semibold text-slate-700 text-sm">
                OK Dental
              </div>
            </div>
          </div>

          {/* Info Side */}
          <div className="lg:w-1/2 p-8 lg:p-12 flex flex-col justify-center">
            <div className="space-y-8">
              
              <div>
                <div className="flex items-center gap-3 mb-4 text-primary">
                  <MapPin className="w-6 h-6" />
                  <h4 className="text-xl font-bold text-slate-900">Dirección</h4>
                </div>
                <p className="text-slate-600 ml-9">
                  Calle Principal 123<br />
                  Colonia Centro, C.P. 50000<br />
                  Ciudad, Estado
                </p>
              </div>

              <div className="w-full h-px bg-slate-100" />

              <div>
                <div className="flex items-center gap-3 mb-4 text-primary">
                  <Clock className="w-6 h-6" />
                  <h4 className="text-xl font-bold text-slate-900">Horarios</h4>
                </div>
                <ul className="text-slate-600 ml-9 space-y-2">
                  <li className="flex justify-between max-w-xs">
                    <span>Lunes - Viernes:</span>
                    <span className="font-semibold text-slate-800">9:00 AM - 7:00 PM</span>
                  </li>
                  <li className="flex justify-between max-w-xs">
                    <span>Sábado:</span>
                    <span className="font-semibold text-slate-800">9:00 AM - 2:00 PM</span>
                  </li>
                  <li className="flex justify-between max-w-xs text-slate-400">
                    <span>Domingo:</span>
                    <span>Cerrado</span>
                  </li>
                </ul>
              </div>

              <div className="w-full h-px bg-slate-100" />

              <div className="flex flex-col sm:flex-row gap-6 ml-9">
                <a href="tel:+521234567890" className="flex items-center gap-2 text-slate-600 hover:text-primary transition-colors font-medium">
                  <Phone className="w-5 h-5 text-primary" />
                  +52 123 456 7890
                </a>
                <a href="mailto:hola@okdental.com" className="flex items-center gap-2 text-slate-600 hover:text-primary transition-colors font-medium">
                  <Mail className="w-5 h-5 text-primary" />
                  hola@okdental.com
                </a>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
