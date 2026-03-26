import { motion } from "framer-motion";
import { Sparkles, AlignCenter, Star, Plus } from "lucide-react";

export function Services() {
  const services = [
    {
      icon: Sparkles,
      title: "Limpieza Dental",
      description: "Eliminamos sarro y manchas para una sonrisa radiante y encías saludables.",
    },
    {
      icon: AlignCenter,
      title: "Ortodoncia",
      description: "Brackets y alineadores invisibles para corregir tu mordida y alineación.",
    },
    {
      icon: Star,
      title: "Estética Dental",
      description: "Blanqueamiento y carillas de porcelana para una sonrisa perfecta y natural.",
    },
    {
      icon: Plus,
      title: "Implantes",
      description: "Soluciones definitivas y permanentes para reemplazar dientes perdidos.",
    }
  ];

  return (
    <section id="servicios" className="py-24 bg-slate-50 relative">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:20px_20px]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <h2 className="text-primary font-bold tracking-wide uppercase text-sm mb-3">Nuestros Servicios</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900">
            Cuidado integral para tu salud bucal
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl border border-slate-100 shadow-lg shadow-slate-200/30 hover:shadow-xl hover:shadow-primary/10 hover:border-primary/20 hover:-translate-y-2 transition-all duration-300 group cursor-pointer"
            >
              <div className="w-16 h-16 rounded-2xl bg-sky-50 text-primary flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                <service.icon className="w-8 h-8" strokeWidth={1.5} />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-primary transition-colors">{service.title}</h4>
              <p className="text-slate-600 text-sm leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
