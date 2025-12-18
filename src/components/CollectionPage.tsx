import { useState } from 'react';
import { Heart, SlidersHorizontal, Grid3x3, List } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useCart } from '../context/CartContext';
import { productos } from '../list_productos';
import { toast } from 'sonner@2.0.3';

const allProducts = productos;

export function CollectionPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const { favorites, toggleFavorite, addToCart } = useCart();
  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null);

  const categories = ['Todos', 'Fantasía', 'Animales', 'Temporal'];

  const filteredProducts = selectedCategory === 'Todos' 
    ? allProducts 
    : allProducts.filter(p => p.category === selectedCategory);

  const handleAddToCart = (e: React.MouseEvent, product: Product) => {
    e.preventDefault();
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

  return (
    <div className="min-h-screen py-12">
      {/* Hero de la colección */}
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center flex-col">
            <h1 className="text-5xl md:text-6xl text-[var(--color-charcoal)]">
              Nuestra{" "}
              <span className="text-[var(--color-coral)]">Colección</span>
            </h1>
            <p className="text-lg text-[var(--color-charcoal)] opacity-70 max-w-2xl m-auto">
              Cada amigurumi es una obra de arte única, tejida con amor y
              dedicación
            </p>
          </div>

          {/* Línea decorativa */}
          <svg className="mx-auto w-32 h-8" viewBox="0 0 120 20">
            <path
              d="M10 10 Q 30 5, 60 10 T 110 10"
              stroke="#FFB5A7"
              strokeWidth="2"
              fill="none"
              strokeDasharray="5,5"
            />
            <circle cx="10" cy="10" r="2" fill="#FFB5A7" />
            <circle cx="60" cy="10" r="2" fill="#FFB5A7" />
            <circle cx="110" cy="10" r="2" fill="#FFB5A7" />
          </svg>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Filtros y controles */}
        <div className="mb-8 space-y-4">
          {/* Categorías */}
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-full transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-[var(--color-coral)] text-white shadow-[var(--shadow-soft)]"
                    : "bg-white text-[var(--color-charcoal)] hover:bg-[var(--color-soft-gray)]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Barra de herramientas */}
          <div className="flex items-center justify-between bg-white rounded-2xl p-4 shadow-sm">
            <p className="text-[var(--color-charcoal)] opacity-70">
              {filteredProducts.length} amiguitos esperando
            </p>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`p-2 rounded-full transition-all ${
                  showFilters
                    ? "bg-[var(--color-coral)] text-white"
                    : "hover:bg-[var(--color-soft-gray)]"
                }`}
              >
                <SlidersHorizontal className="w-5 h-5" />
              </button>
              <div className="h-6 w-px bg-gray-200" />
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 rounded-full transition-all ${
                  viewMode === "grid"
                    ? "bg-[var(--color-coral)] text-white"
                    : "hover:bg-[var(--color-soft-gray)]"
                }`}
              >
                <Grid3x3 className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-2 rounded-full transition-all ${
                  viewMode === "list"
                    ? "bg-[var(--color-coral)] text-white"
                    : "hover:bg-[var(--color-soft-gray)]"
                }`}
              >
                <List className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Grid de productos */}
        <div
          className={`grid gap-6 ${
            viewMode === "grid"
              ? "md:grid-cols-2 lg:grid-cols-3"
              : "grid-cols-1"
          }`}
        >
          {filteredProducts.map((product) => (
            <a
              key={product.id}
              href={`#/producto/${product.id}`}
              className="group"
              onMouseEnter={() => setHoveredProduct(product.id)}
              onMouseLeave={() => setHoveredProduct(null)}
            >
              <div className="relative bg-white rounded-3xl p-6 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-medium)] transition-all duration-300">
                {/* Borde estilo blanket stitch */}
                <svg
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  style={{ padding: "2px" }}
                >
                  <rect
                    x="4"
                    y="4"
                    width="calc(100% - 8px)"
                    height="calc(100% - 8px)"
                    rx="24"
                    fill="none"
                    stroke="#FFB5A7"
                    strokeWidth="2"
                    strokeDasharray="8,4"
                    opacity="0.3"
                  />
                </svg>

                {/* Badges */}
                <div className="absolute top-4 left-4 z-10 flex gap-2">
                  {product.isNew && (
                    <span className="px-3 py-1 bg-[var(--color-mint)] text-[var(--color-charcoal)] rounded-full text-xs">
                      ✨ Nuevo
                    </span>
                  )}
                </div>

                {/* Botón de favorito */}
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    toggleFavorite(product.id);
                  }}
                  className="absolute top-4 right-4 z-10 p-2 bg-white rounded-full shadow-md hover:scale-110 transition-transform"
                >
                  <Heart
                    className={`w-5 h-5 transition-all ${
                      favorites.includes(product.id)
                        ? "fill-[var(--color-coral)] text-[var(--color-coral)]"
                        : "text-gray-400"
                    }`}
                  />
                </button>

                {/* Imagen */}
                <div
                  className={`relative mb-4 rounded-2xl overflow-hidden bg-[var(--color-soft-gray)] ${
                    viewMode === "grid" ? "h-64" : "h-48"
                  }`}
                >
                  <ImageWithFallback
                    src={
                      hoveredProduct === product.id
                        ? product.images[1] ?? product.images[0]
                        : product.images[0]
                    }
                    alt={product.name}
                    className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110"
                  />
                </div>

                {/* Info del producto */}
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-xl text-[var(--color-charcoal)]">
                      {product.name}
                    </h3>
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
                      onClick={(e) => handleAddToCart(e, product)}
                      className="px-4 py-2 bg-[var(--color-coral)] text-white rounded-full hover:bg-[#ff9f8f] active:scale-95 transition-all"
                    >
                      Agregar
                    </button>
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* CTA final */}
        <div className="mt-16 text-center">
          <div className="inline-block p-8 bg-gradient-to-br from-[var(--color-mint)] to-[var(--color-vanilla)] rounded-[2rem] shadow-[var(--shadow-card)]">
            <h3 className="text-2xl md:text-3xl text-[var(--color-charcoal)] mb-4">
              ¿No encuentras lo que buscas?
            </h3>
            <p className="text-[var(--color-charcoal)] opacity-70 mb-6">
              ¡Puedo crear el amigurumi de tus sueños!
            </p>
            <a
              href="#/personalizados"
              className="inline-block px-8 py-4 bg-[var(--color-coral)] text-white rounded-full shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-medium)] transition-all duration-300 active:scale-95"
            >
              Solicitar Personalizado
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}