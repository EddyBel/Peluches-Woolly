import { Search, Heart, ShoppingBasket, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '../context/CartContext';

export function Header() {
  const { getCartCount, favorites } = useCart();
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);

  const navigation = [
    { name: 'Inicio', href: '#/' },
    { name: 'Colección', href: '#/coleccion' },
    { name: 'Personalizados', href: '#/personalizados' },
    { name: 'Sobre Mí', href: '#/sobre-mi' },
    { name: 'Contacto', href: '#/contacto' }
  ];

  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-[var(--color-cream)] border-b border-[#F0EDE8] backdrop-blur-sm bg-opacity-95">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#/" className="flex items-center gap-2 group cursor-pointer">
            <div className="relative w-10 h-10">
              {/* Ovillo formando corazón */}
              <svg viewBox="0 0 40 40" className="w-full h-full">
                <path
                  d="M20 35C20 35 5 25 5 15C5 8 10 5 15 8C17 9.5 18.5 12 20 12C21.5 12 23 9.5 25 8C30 5 35 8 35 15C35 25 20 35 20 35Z"
                  fill="#FFB5A7"
                  className="group-hover:fill-[#ff9f8f] transition-colors"
                />
                {/* Líneas de hilo */}
                <circle cx="15" cy="15" r="1" fill="#F4C2C2" />
                <circle cx="20" cy="18" r="1" fill="#F4C2C2" />
                <circle cx="25" cy="15" r="1" fill="#F4C2C2" />
              </svg>
            </div>
            <div>
              <span className="md:text-2xl tracking-tigh text-xl">Woolly</span>
            </div>
          </a>

          {/* Navegación Desktop */}
          <nav className="hidden md:flex items-center gap-8">
            {navigation.map((item) => (
              <div
                key={item.name}
                className="relative"
                onMouseEnter={() => setHoveredLink(item.name)}
                onMouseLeave={() => setHoveredLink(null)}
              >
                <a
                  href={item.href}
                  className="text-[var(--color-charcoal)] hover:text-[var(--color-coral)] transition-colors"
                >
                  {item.name}
                </a>
                {/* Hilo ondulado al hacer hover */}
                {hoveredLink === item.name && (
                  <svg
                    className="absolute -bottom-1 left-0 w-full h-1"
                    viewBox="0 0 100 6"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M0 3 Q 25 0, 50 3 T 100 3"
                      stroke="#FFB5A7"
                      strokeWidth="2"
                      fill="none"
                      strokeLinecap="round"
                    />
                  </svg>
                )}
              </div>
            ))}
          </nav>

          {/* Iconos de acción */}
          <div className="flex items-center gap-4">
            {/* <button className="p-2 hover:bg-[var(--color-soft-gray)] rounded-full transition-all hover:scale-110">
              <Search className="w-5 h-5" />
            </button> */}

            {/* Corazón de hilo - Favoritos */}
            <a
              href="#/favoritos"
              className="relative p-2 hover:bg-[var(--color-soft-gray)] rounded-full transition-all hover:scale-110 group"
            >
              <Heart className="w-5 h-5 group-hover:fill-[var(--color-coral)] group-hover:text-[var(--color-coral)] transition-all" />
              {favorites.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-[var(--color-coral)] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {favorites.length}
                </span>
              )}
            </a>

            {/* Cesta de mimbre estilizada - Carrito */}
            <a
              href="#/carrito"
              className="relative p-2 hover:bg-[var(--color-soft-gray)] rounded-full transition-all hover:scale-110"
            >
              <ShoppingBasket className="w-5 h-5" />
              {getCartCount() > 0 && (
                <span className="absolute -top-1 -right-1 bg-[var(--color-coral)] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {getCartCount()}
                </span>
              )}
            </a>

            {/* Menú móvil */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Abrir menú"
              className="md:hidden p-2 hover:bg-[var(--color-soft-gray)] rounded-full transition-all"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu panel */}
      {mobileOpen && (
        <div className="md:hidden px-6 pb-4">
          <div className="bg-white rounded-2xl shadow-[var(--shadow-card)] p-4 mt-4">
            <nav className="flex flex-col gap-3">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-3 py-2 rounded-md text-[var(--color-charcoal)] hover:bg-[var(--color-soft-gray)]"
                >
                  {item.name}
                </a>
              ))}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}