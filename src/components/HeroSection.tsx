import { ImageWithFallback } from './figma/ImageWithFallback';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Contenido de texto */}
          <div className="space-y-6 order-2 md:order-1">
            <h1 className="text-5xl md:text-6xl lg:text-7xl text-[var(--color-charcoal)] leading-tight">
              Pequeños amigos,
              <br />
              <span className="text-[var(--color-coral)]">grandes abrazos</span>
            </h1>
            
            <p className="text-lg md:text-xl text-[var(--color-charcoal)] opacity-80 max-w-lg">
              Amigurumis tejidos a mano con amor, listos para su nuevo hogar.
            </p>

            {/* CTA Principal con efecto squish */}
            <button className="group relative mt-8 px-8 py-4 bg-[var(--color-coral)] text-white rounded-full shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-medium)] transition-all duration-300 active:scale-95">
              <span className="relative z-10">Explora la Colección</span>
              <div className="absolute inset-0 bg-[#ff9f8f] rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>

            {/* Línea de hilo decorativa */}
            <svg className="absolute -left-10 top-1/2 w-32 h-32 opacity-20 hidden lg:block" viewBox="0 0 100 100">
              <path
                d="M10 50 Q 30 20, 50 50 T 90 50"
                stroke="#FFB5A7"
                strokeWidth="2"
                fill="none"
                strokeDasharray="5,5"
              />
              <circle cx="10" cy="50" r="3" fill="#FFB5A7" />
              <circle cx="50" cy="50" r="3" fill="#FFB5A7" />
              <circle cx="90" cy="50" r="3" fill="#FFB5A7" />
            </svg>
          </div>

          {/* Imagen lifestyle */}
          <div className="order-1 md:order-2 relative">
            <div className="relative rounded-[2rem] overflow-hidden shadow-[var(--shadow-card)] group">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1753370241593-9cc8c17d7434?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbWlndXJ1bWklMjBjcm9jaGV0JTIwdG95cyUyMGNvenl8ZW58MXx8fHwxNzY0NTU3NTAwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Amigurumis acogedores hechos a mano"
                className="w-full h-[500px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              
              {/* Overlay sutil */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>

            {/* Formas decorativas */}
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-[var(--color-mint)] rounded-full opacity-30 blur-2xl" />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-[var(--color-vanilla)] rounded-full opacity-30 blur-2xl" />
          </div>
        </div>
      </div>

      {/* Hilo conductor hacia la siguiente sección */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0.5 h-20 hidden md:block">
        <svg className="w-full h-full" viewBox="0 0 2 80" preserveAspectRatio="none">
          <path
            d="M1 0 Q 1 20, 1 40 Q 1 60, 1 80"
            stroke="#FFB5A7"
            strokeWidth="2"
            fill="none"
            strokeDasharray="5,5"
            opacity="0.4"
          />
        </svg>
      </div>
    </section>
  );
}
