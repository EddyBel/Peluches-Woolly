import { useState, useEffect } from "react";
import {
  Heart,
  ShoppingCart,
  Sparkles,
  ChevronLeft,
  Star,
  Ruler,
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useCart } from "../context/CartContext";
import { getProductById, Product as ProdType } from "../list_productos";
import { toast } from 'sonner@2.0.3';

export function ProductDetailPage() {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const { favorites, toggleFavorite, addToCart } = useCart();

  const [product, setProduct] = useState<ProdType | null>(null);

  // obtener id del hash (#/producto/:id)
  const readIdFromHash = () => {
    const hash = window.location.hash || "";
    const parts = hash.split("/producto/");
    const id = parts[1] ? Number(parts[1].split(/[/?#]/)[0]) : NaN;
    return Number.isInteger(id) ? id : null;
  };

  useEffect(() => {
    const load = () => {
      const id = readIdFromHash();
      if (id) {
        const p = getProductById(id);
        setProduct(p ?? null);
        setSelectedImage(0);
      } else {
        setProduct(null);
      }
    };

    load();
    window.addEventListener("hashchange", load);
    return () => window.removeEventListener("hashchange", load);
  }, []);

  const isFavorite = product ? favorites.includes(product.id) : false;

  const handleAddToCart = () => {
    if (!product) return;

    const item = {
      id: product.id,
      name: product.name,
      price: product.price,
      priceValue: product.priceValue,
      image: product.images[0],
      category: product.category,
      size: product.size,
    };

    for (let i = 0; i < quantity; i++) {
      addToCart(item);
    }
    toast.success(
      `¡${quantity} ${product.name}${quantity > 1 ? "s" : ""} agregado${
        quantity > 1 ? "s" : ""
      } al carrito! 🧸`
    );
  };

  const handleBuyNow = () => {
    handleAddToCart();
    window.location.hash = "#/checkout";
  };

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-[var(--color-charcoal)] opacity-60 mb-8">
          <a
            href="#/"
            className="hover:text-[var(--color-coral)] transition-colors"
          >
            Inicio
          </a>
          <span>/</span>
          <a
            href="#/coleccion"
            className="hover:text-[var(--color-coral)] transition-colors"
          >
            Colección
          </a>
          <span>/</span>
          <span className="text-[var(--color-coral)]">
            {product ? product.name : "Producto"}
          </span>
        </div>

        {/* Botón volver */}
        <a
          href="#/coleccion"
          className="inline-flex items-center gap-2 mb-8 text-[var(--color-charcoal)] hover:text-[var(--color-coral)] transition-colors group"
        >
          <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          Volver a la colección
        </a>

        <div className="grid lg:grid-cols-2 gap-12">
          {!product && (
            <div className="col-span-full p-8 text-center">
              <h2 className="text-2xl">Producto no encontrado</h2>
              <p className="opacity-70">
                Revisa que el producto exista o regresa a la colección.
              </p>
            </div>
          )}

          {/* APLICACIÓN DE LA CORRECCIÓN: Usamos un Fragmento para envolver las dos columnas cuando 'product' existe. */}
          {product && (
            <>
              {/* Columna 1: Imagen y Miniaturas */}
              <div className="space-y-4">
                {/* Imagen principal */}
                <div className="relative rounded-[2rem] overflow-hidden shadow-[var(--shadow-card)] bg-[var(--color-soft-gray)]">
                  <ImageWithFallback
                    src={product.images[selectedImage]}
                    alt={product.name}
                    className="w-full h-[500px] object-cover"
                  />

                  {/* Badge de stock */}
                  {/* asumimos en stock por defecto */}
                  {product && (
                    <div className="absolute top-6 left-6 px-4 py-2 bg-[var(--color-mint)] rounded-full shadow-md">
                      <span className="text-sm text-[var(--color-charcoal)]">
                        ✨ Disponible
                      </span>
                    </div>
                  )}

                  {/* Botón favorito */}
                  <button
                    onClick={() => product && toggleFavorite(product.id)}
                    className="absolute top-6 right-6 p-3 bg-white rounded-full shadow-md hover:scale-110 transition-transform"
                  >
                    <Heart
                      className={`w-6 h-6 transition-all ${
                        isFavorite
                          ? "fill-[var(--color-coral)] text-[var(--color-coral)]"
                          : "text-gray-400"
                      }`}
                    />
                  </button>
                </div>

                {/* Miniaturas */}
                <div className="grid grid-cols-4 gap-3">
                  {product.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`relative rounded-xl overflow-hidden transition-all ${
                        selectedImage === index
                          ? "ring-4 ring-[var(--color-coral)] scale-105"
                          : "hover:scale-105 opacity-70 hover:opacity-100"
                      }`}
                    >
                      <ImageWithFallback
                        src={image}
                        alt={`Vista ${index + 1}`}
                        className="w-full h-24 object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Columna 2: Información del producto */}
              <div className="space-y-6">
                {/* Header */}
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-3 py-1 bg-[var(--color-vanilla)] rounded-full text-sm text-[var(--color-charcoal)]">
                      {product.category}
                    </span>
                    <span className="text-sm text-[var(--color-charcoal)] opacity-60">
                      {product.size}
                    </span>
                  </div>

                  <h1 className="text-4xl md:text-5xl text-[var(--color-charcoal)] mb-4">
                    {product.name}
                  </h1>

                  {/* Rating */}
                  <p className="text-3xl text-[var(--color-coral)]">
                    {product.price}
                  </p>
                </div>

                {/* Descripción */}
                <div className="p-6 bg-gradient-to-br from-[var(--color-mint)]/30 to-[var(--color-vanilla)]/30 rounded-2xl">
                  <p className="text-[var(--color-charcoal)] leading-relaxed">
                    {product.description}
                  </p>
                </div>

                {/* Características */}
                <div className="space-y-3">
                  <h3 className="text-xl text-[var(--color-charcoal)] flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-[var(--color-coral)]" />
                    Características
                  </h3>

                  <div className="grid md:grid-cols-2 gap-3">
                    <div className="flex items-start gap-3 p-4 bg-white rounded-xl shadow-sm">
                      <div className="p-2 bg-[var(--color-coral)]/10 rounded-lg">
                        <Ruler className="w-5 h-5 text-[var(--color-coral)]" />
                      </div>
                      <div>
                        <p className="text-sm text-[var(--color-charcoal)] opacity-60">
                          Tamaño
                        </p>
                        <p className="text-[var(--color-charcoal)]">
                          {product.size}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-4 bg-white rounded-xl shadow-sm">
                      <div className="p-2 bg-[var(--color-coral)]/10 rounded-lg">
                        <Sparkles className="w-5 h-5 text-[var(--color-coral)]" />
                      </div>
                      <div>
                        <p className="text-sm text-[var(--color-charcoal)] opacity-60">
                          Categoría
                        </p>
                        <p className="text-[var(--color-charcoal)]">
                          {product.category}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Detalles adicionales */}
                <div className="p-6 bg-white rounded-2xl shadow-sm space-y-3">
                  <h4 className="text-lg text-[var(--color-charcoal)]">
                    Detalles del producto
                  </h4>
                  <div className="space-y-2 text-sm text-[var(--color-charcoal)] opacity-70">
                    <p>🧶 Relleno: Relleno premium</p>
                    <p>👁️ Ojos seguros</p>
                    <p>💧 Lavable a mano</p>
                  </div>
                </div>

                {/* Selector de cantidad y agregar al carrito */}
                <div className="space-y-4 pt-4">
                  <div className="flex items-center gap-4">
                    <label className="text-[var(--color-charcoal)]">
                      Cantidad:
                    </label>
                    <div className="flex items-center gap-3 bg-white rounded-full p-2 shadow-sm">
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-[var(--color-soft-gray)] transition-colors"
                      >
                        -
                      </button>
                      <span className="w-8 text-center">{quantity}</span>
                      <button
                        onClick={() => setQuantity(quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-[var(--color-soft-gray)] transition-colors"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <button
                    onClick={handleAddToCart}
                    className="w-full flex items-center justify-center gap-3 px-8 py-4 bg-[var(--color-coral)] text-white rounded-full shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-medium)] transition-all duration-300 active:scale-95"
                  >
                    <ShoppingCart className="w-5 h-5" />
                    Agregar al carrito
                  </button>

                  <button
                    onClick={handleBuyNow}
                    className="w-full px-8 py-4 border-2 border-[var(--color-coral)] text-[var(--color-coral)] rounded-full hover:bg-[var(--color-coral)] hover:text-white transition-all duration-300"
                  >
                    Comprar ahora
                  </button>
                </div>

                {/* Garantías */}
                <div className="grid grid-cols-3 gap-3 pt-4">
                  {[
                    { icon: "🎁", text: "Envuelto con amor" },
                    { icon: "🚚", text: "Envío gratis +MX$50" },
                    { icon: "💝", text: "Garantía 30 días" },
                  ].map((item, index) => (
                    <div
                      key={index}
                      className="text-center p-3 bg-[var(--color-soft-gray)] rounded-xl"
                    >
                      <span className="text-2xl block mb-1">{item.icon}</span>
                      <span className="text-xs text-[var(--color-charcoal)] opacity-70">
                        {item.text}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
          {/* <-- Aquí se cierra el condicional {product && (...)} */}
        </div>

        {/* Sección de cuidados */}
        <div className="mt-16 p-8 bg-gradient-to-br from-[var(--color-sky)]/30 to-[var(--color-mint)]/30 rounded-[2rem]">
          <h3 className="text-2xl text-[var(--color-charcoal)] mb-6 text-center">
            💚 Cuidados y recomendaciones
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "Limpieza",
                text: "Lavar a mano con agua fría y jabón neutro. Dejar secar al aire.",
              },
              {
                title: "Almacenamiento",
                text: "Guardar en lugar seco, alejado de la luz solar directa.",
              },
              {
                title: "Seguridad",
                text: "Adecuado para todas las edades. Supervisión en menores de 3 años.",
              },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <h4 className="text-lg text-[var(--color-charcoal)] mb-2">
                  {item.title}
                </h4>
                <p className="text-sm text-[var(--color-charcoal)] opacity-70">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
