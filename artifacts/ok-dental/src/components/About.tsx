import { motion } from "framer-motion";
import { Shield, Cpu, Heart } from "lucide-react";

export function About() {
  const points = [
    {
      icon: Shield,
      title: "Atención Profesional",
      description: "Especialistas altamente capacitados y en constante actualización.",
      color: "text-blue-500",
      bg: "bg-blue-50"
    },
    {
      icon: Cpu,
      title: "Equipos Modernos",
      description: "Tecnología de última generación para diagnósticos precisos.",
      color: "text-indigo-500",
      bg: "bg-indigo-50"
    },
    {
      icon: Heart,
      title: "Ambiente Seguro",
      description: "Estrictos protocolos de higiene y esterilización clínica.",
      color: "text-emerald-500",
      bg: "bg-emerald-50"
    }
  ];

  return (
    <section id="nosotros" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-primary font-bold tracking-wide uppercase text-sm mb-3">Sobre Nosotros</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6">
            Experiencia y calidez en cada visita
          </h3>
          <p className="text-lg text-slate-600 leading-relaxed">
            En <span className="font-bold text-slate-800">OK Dental</span>, nos dedicamos a transformar sonrisas con un enfoque integral. 
            Nuestra clínica combina años de experiencia clínica con instalaciones de primer nivel, 
            garantizando que cada tratamiento sea cómodo, seguro y duradero.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {points.map((point, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/20 hover:shadow-2xl hover:shadow-slate-200/40 hover:-translate-y-1 transition-all duration-300"
            >
              <div className={`w-14 h-14 rounded-2xl ${point.bg} flex items-center justify-center mb-6`}>
                <point.icon className={`w-7 h-7 ${point.color}`} strokeWidth={2} />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">{point.title}</h4>
              <p className="text-slate-600 leading-relaxed">{point.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
