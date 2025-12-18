import { useState, useEffect } from "react";
import { Heart, ChevronLeft, ChevronRight } from "lucide-react";
import { toast } from "sonner@2.0.3";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useCart } from "../context/CartContext";
import { getFeaturedProducts } from "../list_productos";

const products = getFeaturedProducts();

export function FeaturedProducts() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { favorites, toggleFavorite, addToCart } = useCart();
  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % Math.max(1, products.length - 2));
  };

  const prevSlide = () => {
    setCurrentIndex(
      (prev) =>
        (prev - 1 + Math.max(1, products.length - 2)) %
        Math.max(1, products.length - 2)
    );
  };

  return (
    <section className="py-20 bg-gradient-to-b from-transparent to-[var(--color-soft-gray)]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Título de sección */}
        <div className="text-center mb-16">
          <div className="inline-block relative">
            <h2 className="text-4xl md:text-5xl text-[var(--color-charcoal)] mb-4">
              Recién salidos de la aguja
            </h2>
            {/* Aguja decorativa */}
            <svg
              className="absolute -top-8 -right-12 w-16 h-16 hidden md:block"
              viewBox="0 0 50 50"
            >
              <line
                x1="5"
                y1="45"
                x2="45"
                y2="5"
                stroke="#FFB5A7"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <circle cx="45" cy="5" r="3" fill="#FFB5A7" />
              <path
                d="M 5 45 Q 10 40, 15 45"
                stroke="#FFB5A7"
                strokeWidth="1.5"
                fill="none"
              />
            </svg>
          </div>
          <p className="text-lg text-[var(--color-charcoal)] opacity-70">
            Nuestros últimos amigos esperando un abrazo
          </p>
        </div>

        {/* Carrusel */}
        <div className="relative">
          <div className="overflow-hidden">
            <div
              className="flex gap-6 transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentIndex * (100 / 3)}%)` }}
            >
              {products.map((product) => (
                <div
                  key={product.id}
                  className="min-w-[calc(100%-1.5rem)] md:min-w-[calc(50%-1.5rem)] lg:min-w-[calc(33.333%-1.5rem)]"
                  onMouseEnter={() => setHoveredProduct(product.id)}
                  onMouseLeave={() => setHoveredProduct(null)}
                >
                  {/* Tarjeta con borde de puntada de festón */}
                  <div className="relative bg-white rounded-3xl p-6 shadow-[var(--shadow-card)] group hover:shadow-[var(--shadow-medium)] transition-all duration-300">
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

                    {/* Botón de favorito */}
                    <button
                      onClick={() => toggleFavorite(product.id)}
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

                    {/* Imagen con cambio al hover */}
                    <div className="relative h-64 mb-4 rounded-2xl overflow-hidden bg-[var(--color-soft-gray)]">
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
                      <h3 className="text-xl text-[var(--color-charcoal)]">
                        {product.name}
                      </h3>
                      <div className="flex items-center justify-between">
                        <p className="text-2xl text-[var(--color-coral)]">
                          {product.price}
                        </p>
                        <button
                          className="px-4 py-2 bg-[var(--color-coral)] text-white rounded-full hover:bg-[#ff9f8f] active:scale-95 transition-all"
                          onClick={() => {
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
                          }}
                        >
                          Agregar
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Controles del carrusel */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 p-3 bg-white rounded-full shadow-[var(--shadow-soft)] hover:bg-[var(--color-coral)] hover:text-white transition-all hover:scale-110 hidden lg:block"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 p-3 bg-white rounded-full shadow-[var(--shadow-soft)] hover:bg-[var(--color-coral)] hover:text-white transition-all hover:scale-110 hidden lg:block"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Indicadores */}
        <div className="flex justify-center gap-2 mt-8">
          {[...Array(Math.max(1, products.length - 2))].map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentIndex
                  ? "bg-[var(--color-coral)] w-8"
                  : "bg-gray-300"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
