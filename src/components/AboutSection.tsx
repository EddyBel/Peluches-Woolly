import { ImageWithFallback } from './figma/ImageWithFallback';
import { Sparkles } from 'lucide-react';

export function AboutSection() {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Imagen de manos tejiendo */}
          <div className="relative order-2 md:order-1">
            <div className="relative rounded-[2rem] overflow-hidden shadow-[var(--shadow-card)] group">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1762955911310-f068a0622703?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kcyUyMGtuaXR0aW5nJTIweWFybiUyMGNyYWZ0c3xlbnwxfHx8fDE3NjQ1NTc1MDB8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Manos tejiendo con amor"
                className="w-full h-[500px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              
              {/* Marco decorativo con puntadas */}
              <div className="absolute inset-0 border-4 border-white/20 rounded-[2rem] pointer-events-none" 
                   style={{
                     borderStyle: 'dashed',
                     borderWidth: '3px'
                   }}
              />
            </div>

            {/* Elementos decorativos flotantes */}
            <div className="absolute -top-4 -left-4 bg-[var(--color-mint)] p-4 rounded-full shadow-[var(--shadow-soft)] animate-[float_4s_ease-in-out_infinite]">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div className="absolute -bottom-4 -right-4 bg-[var(--color-coral)] p-4 rounded-full shadow-[var(--shadow-soft)] animate-[float_4s_ease-in-out_infinite] [animation-delay:1s]">
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 2C12 2 8 6 8 10C8 12.2091 9.79086 14 12 14C14.2091 14 16 12.2091 16 10C16 6 12 2 12 2Z"
                  fill="white"
                />
                <path
                  d="M12 14C12 14 8 18 8 22"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <circle cx="12" cy="22" r="1" fill="white" />
              </svg>
            </div>
          </div>

          {/* Contenido de texto */}
          <div className="space-y-6 order-1 md:order-2">
            <div className="inline-block px-4 py-2 bg-[var(--color-vanilla)] rounded-full">
              <p className="text-sm text-[var(--color-charcoal)]">✨ Hecho con amor desde 2018</p>
            </div>

            <h2 className="text-4xl md:text-5xl text-[var(--color-charcoal)] leading-tight">
              Cada puntada cuenta
              <br />
              una <span className="text-[var(--color-coral)]">historia</span>
            </h2>

            <div className="space-y-4 text-lg text-[var(--color-charcoal)] opacity-80">
              <p>
                Detrás de cada amigurumi hay horas de dedicación, atención al detalle y 
                mucho cariño tejido en cada puntada. Utilizo solo materiales de la más 
                alta calidad, seguros para los más pequeños y suaves al tacto.
              </p>
              <p>
                Cada muñeco es único, hecho completamente a mano con técnicas 
                tradicionales de crochet. No hay dos exactamente iguales, 
                lo que hace que tu amigo sea verdaderamente especial.
              </p>
            </div>

            {/* Características destacadas */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              {[
                { icon: '🧶', text: 'Materiales premium' },
                { icon: '💚', text: '100% hechos a mano' },
                { icon: '🌟', text: 'Hipoalergénicos' },
                { icon: '🎁', text: 'Envueltos con amor' }
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-3 bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow"
                >
                  <span className="text-2xl">{item.icon}</span>
                  <span className="text-sm">{item.text}</span>
                </div>
              ))}
            </div>

            {/* CTA secundario */}
            <a
              href="#/sobre-mi"
              className="mt-6 inline-block px-6 py-3 border-2 border-[var(--color-coral)] text-[var(--color-coral)] rounded-full hover:bg-[var(--color-coral)] hover:text-white transition-all duration-300 text-center"
            >
              Leer más sobre mí
            </a>
          </div>
        </div>
      </div>

      {/* Hilo decorativo de conexión */}
      <svg
        className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1 h-16 opacity-30 hidden md:block"
        viewBox="0 0 2 64"
      >
        <path
          d="M1 0 L1 64"
          stroke="#FFB5A7"
          strokeWidth="2"
          strokeDasharray="5,5"
        />
      </svg>
    </section>
  );
}
