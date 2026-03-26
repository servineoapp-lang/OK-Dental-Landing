import { MessageCircle } from "lucide-react";

export function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/521234567890"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-[100] group flex items-center justify-center"
      aria-label="Contactar por WhatsApp"
    >
      {/* Tooltip */}
      <div className="absolute right-full mr-4 hidden md:block opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0 whitespace-nowrap bg-slate-900 text-white text-sm py-2 px-4 rounded-xl shadow-xl pointer-events-none">
        Escríbenos
        {/* Tooltip Arrow */}
        <div className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-3 h-3 bg-slate-900 rotate-45"></div>
      </div>
      
      {/* Button */}
      <div className="bg-emerald-500 hover:bg-emerald-600 text-white p-4 rounded-full shadow-[0_8px_30px_rgb(16,185,129,0.3)] hover:shadow-[0_8px_30px_rgb(16,185,129,0.5)] transition-all duration-300 hover:scale-110 flex items-center justify-center relative">
        <div className="absolute inset-0 rounded-full animate-ping opacity-25 bg-emerald-500"></div>
        <MessageCircle className="w-8 h-8 relative z-10" />
      </div>
    </a>
  );
}
