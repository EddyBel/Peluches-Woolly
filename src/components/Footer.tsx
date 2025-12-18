import { Instagram, Facebook, Mail, Heart } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner@2.0.3';

export function Footer() {
  const [email, setEmail] = useState('');

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aquí iría la lógica de suscripción
    toast.success('¡Gracias por suscribirte! 💌');
    setEmail('');
  };

  return (
    <footer className="relative mt-20">
      {/* Borde ondulado estilo crochet */}
      <div className="relative w-full overflow-hidden">
        <svg
          className="w-full h-12 md:h-16"
          viewBox="0 0 1200 80"
          preserveAspectRatio="none"
          style={{ display: 'block' }}
        >
          {/* Patrón festoneado */}
          <path
            d="M0,40 Q30,10 60,40 T120,40 T180,40 T240,40 T300,40 T360,40 T420,40 T480,40 T540,40 T600,40 T660,40 T720,40 T780,40 T840,40 T900,40 T960,40 T1020,40 T1080,40 T1140,40 T1200,40 L1200,80 L0,80 Z"
            fill="var(--color-charcoal)"
          />
          {/* Pequeños detalles decorativos */}
          {[...Array(20)].map((_, i) => (
            <circle
              key={i}
              cx={60 * i + 30}
              cy={15}
              r="3"
              fill="#FFB5A7"
              opacity="0.6"
            />
          ))}
        </svg>
      </div>

      <div className="bg-[var(--color-charcoal)] text-white pt-12 pb-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            {/* Newsletter */}
            <div className="md:col-span-2 space-y-4">
              <div className="flex items-center gap-2">
                <Heart className="w-5 h-5 text-[var(--color-coral)]" />
                <h3 className="text-xl">¡Únete a nuestra familia!</h3>
              </div>
              <p className="text-white/70">
                Recibe novedades, promociones exclusivas y tips de cuidado para tus amigurumis.
              </p>
              <form onSubmit={handleNewsletterSubmit} className="flex flex-wrap gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="tu@email.com"
                  className="flex-1 px-4 py-3 rounded-full bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-[var(--color-coral)] transition-colors"
                  required
                />
                <button
                  type="submit"
                  className="px-6 py-3 bg-[var(--color-coral)] rounded-full hover:bg-[#ff9f8f] active:scale-95 transition-all"
                >
                  Suscribirse
                </button>
              </form>
            </div>

            {/* Enlaces rápidos */}
            <div>
              <h4 className="mb-4">Explorar</h4>
              <ul className="space-y-2 text-white/70">
                {['Colección Completa', 'Bebés', 'Animalitos', 'Fantasía', 'Personalizados', 'Ofertas'].map(
                  (link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="hover:text-[var(--color-coral)] transition-colors inline-flex items-center gap-2 group"
                      >
                        <span className="w-1 h-1 rounded-full bg-[var(--color-coral)] opacity-0 group-hover:opacity-100 transition-opacity" />
                        {link}
                      </a>
                    </li>
                  )
                )}
              </ul>
            </div>

            {/* Ayuda */}
            <div>
              <h4 className="mb-4">Ayuda</h4>
              <ul className="space-y-2 text-white/70">
                {['Sobre Mí', 'Envíos', 'Devoluciones', 'Cuidados', 'Contacto', 'FAQ'].map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="hover:text-[var(--color-coral)] transition-colors inline-flex items-center gap-2 group"
                    >
                      <span className="w-1 h-1 rounded-full bg-[var(--color-coral)] opacity-0 group-hover:opacity-100 transition-opacity" />
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Redes sociales y copyright */}
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2 text-white/60">
              <span>Hecho con</span>
              <Heart className="w-4 h-4 fill-[var(--color-coral)] text-[var(--color-coral)] animate-pulse" />
              <span>en España</span>
            </div>

            {/* Iconos de redes sociales redondeados */}
            <div className="flex gap-3">
              {[
                { Icon: Instagram, href: '#', label: 'Instagram' },
                { Icon: Facebook, href: '#', label: 'Facebook' },
                { Icon: Mail, href: '#', label: 'Email' }
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="p-3 bg-white/10 rounded-full hover:bg-[var(--color-coral)] transition-all hover:scale-110 group"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>

            <p className="text-white/60 text-sm">
              © 2024 Hilos & Abrazos. Todos los derechos reservados.
            </p>
          </div>

          {/* Logo pequeño centrado */}
          <div className="mt-8 flex justify-center">
            <div className="flex items-center gap-2 opacity-30">
              <svg viewBox="0 0 40 40" className="w-8 h-8">
                <path
                  d="M20 35C20 35 5 25 5 15C5 8 10 5 15 8C17 9.5 18.5 12 20 12C21.5 12 23 9.5 25 8C30 5 35 8 35 15C35 25 20 35 20 35Z"
                  fill="#FFB5A7"
                />
              </svg>
              <span className="text-sm">Hilos & Abrazos</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
