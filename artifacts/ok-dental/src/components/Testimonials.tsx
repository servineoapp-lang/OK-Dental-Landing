import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

export function Testimonials() {
  const testimonials = [
    {
      name: "María González",
      role: "Paciente de Ortodoncia",
      text: "Excelente atención, el consultorio es muy moderno y el equipo altamente profesional. ¡Mi sonrisa nunca estuvo mejor!",
    },
    {
      name: "Carlos Hernández",
      role: "Paciente de Implantes",
      text: "El Dr. me explicó todo el proceso con mucha paciencia y quedé encantado con mis implantes. 100% recomendado.",
    },
    {
      name: "Ana López",
      role: "Paciente de Limpieza",
      text: "La limpieza fue rápida, minuciosa e indolora. Me sentí muy cómoda y segura desde el primer momento en recepción.",
    }
  ];

  return (
    <section id="testimonios" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <h2 className="text-primary font-bold tracking-wide uppercase text-sm mb-3">Testimonios</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900">
            Lo que dicen nuestros pacientes
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-3xl border border-slate-100 shadow-lg shadow-slate-200/40 relative"
            >
              <div className="absolute -top-5 left-8 w-10 h-10 bg-primary rounded-full flex items-center justify-center shadow-lg shadow-primary/30">
                <Quote className="w-5 h-5 text-white" fill="currentColor" />
              </div>
              
              <div className="flex gap-1 mb-6 mt-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" />
                ))}
              </div>
              
              <p className="text-slate-700 italic mb-8 relative z-10 leading-relaxed">
                "{testimonial.text}"
              </p>
              
              <div className="mt-auto">
                <p className="font-bold text-slate-900">{testimonial.name}</p>
                <p className="text-sm text-slate-500">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
