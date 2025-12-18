import { Heart, ShoppingCart, Trash2 } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useCart } from '../context/CartContext';
import { productos } from '../list_productos';

const allProducts = productos;

export function FavoritesPage() {
  const { favorites, toggleFavorite, addToCart } = useCart();

  const favoriteProducts = allProducts.filter(product => favorites.includes(product.id));

  const handleAddToCart = (product: typeof allProducts[0]) => {
    const itemForCart = {
      id: product.id,
      name: product.name,
      price: product.price,
      priceValue: product.priceValue,
      image: (product as any).images ? (product as any).images[0] : (product as any).image ?? '',
      category: product.category,
      size: product.size
    };
    addToCart(itemForCart);
    toast.success(`¡${product.name} agregado al carrito! 🧸`);
  };

  if (favoriteProducts.length === 0) {
    return (
      <div className="min-h-screen py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="inline-block p-8 bg-gradient-to-br from-[var(--color-dusty-rose)]/30 to-[var(--color-coral)]/20 rounded-[2rem] mb-8">
            <Heart className="w-24 h-24 text-[var(--color-coral)] mx-auto mb-4 opacity-50" />
            <h2 className="text-3xl text-[var(--color-charcoal)] mb-4">
              Aún no tienes favoritos
            </h2>
            <p className="text-[var(--color-charcoal)] opacity-70 mb-6">
              Guarda tus amigurumis favoritos aquí para encontrarlos fácilmente después
            </p>
            <a
              href="#/coleccion"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[var(--color-coral)] text-white rounded-full hover:bg-[#ff9f8f] transition-all shadow-[var(--shadow-soft)]"
            >
              Explorar colección
            </a>
          </div>

          {/* Info */}
          <div className="mt-12 p-6 bg-white rounded-2xl shadow-sm max-w-md mx-auto">
            <h3 className="text-lg text-[var(--color-charcoal)] mb-3">
              💡 ¿Cómo agregar favoritos?
            </h3>
            <p className="text-sm text-[var(--color-charcoal)] opacity-70">
              Haz clic en el icono de corazón ♡ en cualquier producto para guardarlo aquí. 
              ¡Así podrás volver a verlo cuando quieras!
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <Heart className="w-8 h-8 text-[var(--color-coral)] fill-[var(--color-coral)]" />
            <h1 className="text-4xl md:text-5xl text-[var(--color-charcoal)]">
              Mis <span className="text-[var(--color-coral)]">Favoritos</span>
            </h1>
          </div>
          <p className="text-[var(--color-charcoal)] opacity-70">
            {favoriteProducts.length} {favoriteProducts.length === 1 ? 'amiguito' : 'amiguitos'} guardados con amor
          </p>
        </div>

        {/* Grid de favoritos */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {favoriteProducts.map((product) => (
            <div
              key={product.id}
              className="relative bg-white rounded-[2rem] p-6 shadow-[var(--shadow-card)] group hover:shadow-[var(--shadow-medium)] transition-all"
            >
              {/* Borde decorativo */}
              <svg
                className="absolute inset-0 w-full h-full pointer-events-none"
                style={{ padding: '2px' }}
              >
                <rect
                  x="4"
                  y="4"
                  width="calc(100% - 8px)"
                  height="calc(100% - 8px)"
                  rx="28"
                  fill="none"
                  stroke="#FFB5A7"
                  strokeWidth="2"
                  strokeDasharray="8,4"
                  opacity="0.3"
                />
              </svg>

              {/* Botón quitar de favoritos */}
              <button
                onClick={() => toggleFavorite(product.id)}
                className="absolute top-4 right-4 z-10 p-3 bg-white rounded-full shadow-md hover:scale-110 transition-transform group/heart"
              >
                <Heart className="w-5 h-5 fill-[var(--color-coral)] text-[var(--color-coral)] group-hover/heart:scale-125 transition-transform" />
              </button>

              {/* Imagen */}
              <a href={`#/producto/${product.id}`}>
                <div className="relative h-64 mb-4 rounded-2xl overflow-hidden bg-[var(--color-soft-gray)]">
                  <ImageWithFallback
                    src={(product as any).image ?? (product as any).images?.[0] ?? ''}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
              </a>

              {/* Info */}
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <a
                    href={`#/producto/${product.id}`}
                    className="flex-1"
                  >
                    <h3 className="text-xl text-[var(--color-charcoal)] hover:text-[var(--color-coral)] transition-colors">
                      {product.name}
                    </h3>
                  </a>
                  <span className="text-xs px-2 py-1 bg-[var(--color-vanilla)] rounded-full whitespace-nowrap">
                    {product.size}
                  </span>
                </div>

                <p className="text-sm text-[var(--color-charcoal)] opacity-60">
                  {product.category}
                </p>

                <div className="flex items-center justify-between pt-2">
                  <p className="text-2xl text-[var(--color-coral)]">
                    {product.price}
                  </p>
                  <button
                    onClick={() => handleAddToCart(product)}
                    className="flex items-center gap-2 px-4 py-2 bg-[var(--color-coral)] text-white rounded-full hover:bg-[#ff9f8f] active:scale-95 transition-all"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    Agregar
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Acciones rápidas */}
        <div className="mt-12 grid md:grid-cols-2 gap-6">
          <div className="p-8 bg-gradient-to-br from-[var(--color-mint)]/30 to-[var(--color-sky)]/30 rounded-[2rem] text-center">
            <ShoppingCart className="w-12 h-12 text-[var(--color-coral)] mx-auto mb-4" />
            <h3 className="text-xl text-[var(--color-charcoal)] mb-2">
              Agregar todos al carrito
            </h3>
            <p className="text-sm text-[var(--color-charcoal)] opacity-70 mb-4">
              ¿Te encantan todos? ¡Agrégatelos de una vez!
            </p>
            <button
              onClick={() => {
                favoriteProducts.forEach(product => {
                  const itemForCart = {
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    priceValue: product.priceValue,
                    image: (product as any).images ? (product as any).images[0] : (product as any).image ?? '',
                    category: product.category,
                    size: product.size
                  };
                  addToCart(itemForCart);
                });
                toast.success('¡Todos tus favoritos agregados al carrito! 🎉');
              }}
              className="px-6 py-3 bg-[var(--color-coral)] text-white rounded-full hover:bg-[#ff9f8f] transition-all"
            >
              Agregar todos
            </button>
          </div>

          <div className="p-8 bg-gradient-to-br from-[var(--color-vanilla)]/30 to-[var(--color-dusty-rose)]/30 rounded-[2rem] text-center">
            <Heart className="w-12 h-12 text-[var(--color-coral)] mx-auto mb-4" />
            <h3 className="text-xl text-[var(--color-charcoal)] mb-2">
              Compartir mi lista
            </h3>
            <p className="text-sm text-[var(--color-charcoal)] opacity-70 mb-4">
              Comparte tus favoritos con amigos y familia
            </p>
            <button
              onClick={() => toast('¡Función próximamente disponible! 💌')}
              className="px-6 py-3 border-2 border-[var(--color-coral)] text-[var(--color-coral)] rounded-full hover:bg-[var(--color-coral)] hover:text-white transition-all"
            >
              Compartir lista
            </button>
          </div>
        </div>

        {/* CTA para seguir explorando */}
        <div className="mt-12 text-center">
          <a
            href="#/coleccion"
            className="inline-flex items-center gap-2 text-[var(--color-coral)] hover:underline"
          >
            Descubrir más amiguitos
            <span>→</span>
          </a>
        </div>
      </div>
    </div>
  );
}
