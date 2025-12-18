import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, Heart } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useCart } from '../context/CartContext';

export function CartPage() {
  const { cart, removeFromCart, updateQuantity, getCartTotal, getCartCount } = useCart();

  const subtotal = getCartTotal();
  const shipping = subtotal >= 50 ? 0 : 4.95;
  const total = subtotal + shipping;

  if (cart.length === 0) {
    return (
      <div className="min-h-screen py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="inline-block p-8 bg-gradient-to-br from-[var(--color-mint)]/30 to-[var(--color-vanilla)]/30 rounded-[2rem] mb-8">
            <ShoppingBag className="w-24 h-24 text-[var(--color-coral)] mx-auto mb-4 opacity-50" />
            <h2 className="text-3xl text-[var(--color-charcoal)] mb-4">
              Tu carrito está vacío
            </h2>
            <p className="text-[var(--color-charcoal)] opacity-70 mb-6">
              ¡Descubre nuestros adorables amigurumis y llena tu carrito de amor!
            </p>
            <a
              href="#/coleccion"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[var(--color-coral)] text-white rounded-full hover:bg-[#ff9f8f] transition-all shadow-[var(--shadow-soft)]"
            >
              Explorar colección
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>

          {/* Beneficios */}
          <div className="grid md:grid-cols-3 gap-4 mt-12">
            {[
              { icon: '🚚', text: 'Envío gratis desde MX$50' },
              { icon: '💝', text: 'Envuelto con amor' },
              { icon: '✨', text: 'Hecho a mano' }
            ].map((benefit, index) => (
              <div
                key={index}
                className="p-4 bg-white rounded-xl shadow-sm"
              >
                <span className="text-3xl block mb-2">{benefit.icon}</span>
                <p className="text-sm text-[var(--color-charcoal)] opacity-70">
                  {benefit.text}
                </p>
              </div>
            ))}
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
          <h1 className="text-4xl md:text-5xl text-[var(--color-charcoal)] mb-2">
            Tu <span className="text-[var(--color-coral)]">Carrito</span>
          </h1>
          <p className="text-[var(--color-charcoal)] opacity-70">
            {getCartCount()} {getCartCount() === 1 ? 'producto' : 'productos'} esperando ir a casa contigo
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Lista de productos */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <div
                key={item.id}
                className="relative bg-white rounded-2xl p-6 shadow-[var(--shadow-card)] group"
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
                    rx="16"
                    fill="none"
                    stroke="#FFB5A7"
                    strokeWidth="2"
                    strokeDasharray="8,4"
                    opacity="0.2"
                  />
                </svg>

                <div className="flex flex-col sm:flex-row gap-6">
                  {/* Imagen */}
                  <div className="flex-shrink-0">
                    <a href={`#/producto/${item.id}`}>
                      <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-xl overflow-hidden bg-[var(--color-soft-gray)] group-hover:scale-105 transition-transform">
                        <ImageWithFallback
                          src={item.image ?? (item as any).images?.[0] ?? ''}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </a>
                  </div>

                  {/* Info */}
                  <div className="flex-1 flex flex-col justify-between min-w-0">
                    <div>
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <a
                            href={`#/producto/${item.id}`}
                            className="text-lg sm:text-xl text-[var(--color-charcoal)] hover:text-[var(--color-coral)] transition-colors break-words"
                          >
                            {item.name}
                          </a>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-sm px-2 py-1 bg-[var(--color-vanilla)] rounded-full">
                              {item.size}
                            </span>
                            <span className="text-sm text-[var(--color-charcoal)] opacity-60">
                              {item.category}
                            </span>
                          </div>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="p-2 hover:bg-red-50 rounded-full transition-colors group/delete"
                        >
                          <Trash2 className="w-5 h-5 text-gray-400 group-hover/delete:text-red-500 transition-colors" />
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      {/* Controles de cantidad */}
                      <div className="flex items-center gap-3 bg-[var(--color-soft-gray)] rounded-full p-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white transition-colors"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-8 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Precio */}
                      <div className="text-right mt-2 sm:mt-0">
                        <p className="text-xl sm:text-2xl text-[var(--color-coral)]">
                          MX${(item.priceValue * item.quantity).toFixed(2)}
                        </p>
                        {item.quantity > 1 && (
                          <p className="text-sm text-[var(--color-charcoal)] opacity-60">
                            {item.price} c/u
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Resumen del pedido */}
          <div className="lg:sticky lg:top-24 h-fit">
            <div className="bg-white rounded-[2rem] p-8 shadow-[var(--shadow-card)]">
              <h2 className="text-2xl text-[var(--color-charcoal)] mb-6">
                Resumen del pedido
              </h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-[var(--color-charcoal)]">
                  <span>Subtotal</span>
                  <span>MX${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-[var(--color-charcoal)]">
                  <span>Envío</span>
                  <span className={shipping === 0 ? 'text-[var(--color-mint)]' : ''}>
                    {shipping === 0 ? '¡Gratis!' : `MX$${shipping.toFixed(2)}`}
                  </span>
                </div>

                {subtotal < 50 && subtotal > 0 && (
                  <div className="p-3 bg-[var(--color-mint)]/20 rounded-xl">
                    <p className="text-sm text-[var(--color-charcoal)]">
                      💚 ¡Agrega MX${(50 - subtotal).toFixed(2)} más para envío gratis!
                    </p>
                  </div>
                )}

                <div className="pt-4 border-t-2 border-dashed border-gray-200">
                  <div className="flex justify-between text-xl">
                    <span className="text-[var(--color-charcoal)]">Total</span>
                    <span className="text-[var(--color-coral)]">
                      MX${total.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>

              <a
                href="#/checkout"
                className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-[var(--color-coral)] text-white rounded-full hover:bg-[#ff9f8f] transition-all shadow-[var(--shadow-soft)] active:scale-95 mb-4"
              >
                Proceder a comprar
                <ArrowRight className="w-5 h-5" />
              </a>

              <a
                href="#/coleccion"
                className="block text-center text-[var(--color-coral)] hover:underline"
              >
                Seguir comprando
              </a>

              {/* Garantías */}
              <div className="mt-8 pt-8 border-t border-gray-100 space-y-3">
                {[
                  { icon: '🎁', text: 'Envuelto con amor' },
                  { icon: '🔒', text: 'Pago seguro' },
                  { icon: '💝', text: 'Garantía 30 días' }
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <span className="text-2xl">{item.icon}</span>
                    <span className="text-sm text-[var(--color-charcoal)] opacity-70">
                      {item.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Envío gratis banner */}
            <div className="mt-6 p-6 bg-gradient-to-br from-[var(--color-mint)]/30 to-[var(--color-vanilla)]/30 rounded-2xl text-center">
                <p className="text-sm text-[var(--color-charcoal)] opacity-70">
                🚚 Envío gratis en pedidos superiores a MX$50
              </p>
            </div>
          </div>
        </div>

        {/* Sugerencias */}
        <div className="mt-16">
          <div className="text-center mb-8">
            <h2 className="text-3xl text-[var(--color-charcoal)] mb-2">
              También te podría gustar
            </h2>
            <p className="text-[var(--color-charcoal)] opacity-70">
              Otros amiguitos esperando conocerte
            </p>
          </div>
          {/* Aquí podrían ir productos sugeridos */}
        </div>
      </div>
    </div>
  );
}
