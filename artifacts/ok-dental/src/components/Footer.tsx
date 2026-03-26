import { Instagram, Facebook, MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-900 pt-20 pb-10 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="#inicio" className="flex items-center gap-1 mb-6">
              <span className="font-display font-extrabold text-3xl text-primary tracking-tight">
                OK
              </span>
              <span className="font-display font-bold text-3xl text-white tracking-tight">
                Dental
              </span>
            </a>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Clínica dental especializada en estética y salud bucal. 
              Tecnología moderna y atención humana para tu mejor sonrisa.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-primary hover:text-white transition-all duration-300">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-primary hover:text-white transition-all duration-300">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-bold mb-6">Navegación</h4>
            <ul className="space-y-4">
              <li><a href="#inicio" className="text-slate-400 hover:text-primary transition-colors text-sm">Inicio</a></li>
              <li><a href="#nosotros" className="text-slate-400 hover:text-primary transition-colors text-sm">Sobre Nosotros</a></li>
              <li><a href="#servicios" className="text-slate-400 hover:text-primary transition-colors text-sm">Servicios</a></li>
              <li><a href="#testimonios" className="text-slate-400 hover:text-primary transition-colors text-sm">Testimonios</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold mb-6">Servicios</h4>
            <ul className="space-y-4">
              <li className="text-slate-400 text-sm">Limpieza Dental</li>
              <li className="text-slate-400 text-sm">Ortodoncia</li>
              <li className="text-slate-400 text-sm">Estética Dental</li>
              <li className="text-slate-400 text-sm">Implantes Dentales</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-6">Contacto</h4>
            <ul className="space-y-4">
              <li className="flex gap-3 text-slate-400 text-sm">
                <MapPin className="w-5 h-5 text-primary shrink-0" />
                Calle Principal 123, Colonia Centro, Ciudad, Estado
              </li>
              <li className="flex gap-3 text-slate-400 text-sm items-center">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <a href="tel:+521234567890" className="hover:text-white transition-colors">+52 123 456 7890</a>
              </li>
              <li className="flex gap-3 text-slate-400 text-sm items-center">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <a href="mailto:hola@okdental.com" className="hover:text-white transition-colors">hola@okdental.com</a>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm text-center md:text-left">
            &copy; {new Date().getFullYear()} OK Dental. Todos los derechos reservados.
          </p>
          <div className="flex gap-6 text-sm text-slate-500">
            <a href="#" className="hover:text-white transition-colors">Aviso de Privacidad</a>
            <a href="#" className="hover:text-white transition-colors">Términos y Condiciones</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
