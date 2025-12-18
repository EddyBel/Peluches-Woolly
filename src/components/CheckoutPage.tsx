import { useState, useEffect } from 'react';
import { MapPin, ChevronLeft, CreditCard, Package, CheckCircle, Navigation } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { validateShippingInfo, calculateFinalTotal, ShippingInfo } from '../stripe';
import { toast } from 'sonner@2.0.3';

export function CheckoutPage() {
  const { cart, getCartTotal, shippingAddress, setShippingAddress, clearCart } = useCart();
  const [step, setStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);

  const [formData, setFormData] = useState({
    fullName: shippingAddress?.fullName || '',
    address: shippingAddress?.address || '',
    city: shippingAddress?.city || '',
    postalCode: shippingAddress?.postalCode || '',
    phone: shippingAddress?.phone || '',
    coordinates: shippingAddress?.coordinates || { lat: 40.4168, lng: -3.7038 } // Madrid por defecto
  });

  const [mapCenter, setMapCenter] = useState(formData.coordinates);
  const [useCurrentLocation, setUseCurrentLocation] = useState(false);

  const [payment, setPayment] = useState({
    cardNumber: '',
    cardName: '',
    expiry: '',
    cvc: '',
    bank: ''
  });

  // Simulación de geocodificación
  const geocodeAddress = async () => {
    // En producción, usarías una API real como Google Maps Geocoding
    const cities: Record<string, { lat: number; lng: number }> = {
      'madrid': { lat: 40.4168, lng: -3.7038 },
      'barcelona': { lat: 41.3851, lng: 2.1734 },
      'valencia': { lat: 39.4699, lng: -0.3763 },
      'sevilla': { lat: 37.3891, lng: -5.9845 },
      'bilbao': { lat: 43.2630, lng: -2.9350 }
    };

    const cityLower = formData.city.toLowerCase();
    for (const [city, coords] of Object.entries(cities)) {
      if (cityLower.includes(city)) {
        setMapCenter(coords);
        setFormData(prev => ({ ...prev, coordinates: coords }));
        return;
      }
    }
  };

  useEffect(() => {
    if (formData.city) {
      const timer = setTimeout(() => {
        geocodeAddress();
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [formData.city]);

  const handleGetCurrentLocation = () => {
    setUseCurrentLocation(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const coords = {
            lat: position.coords.latitude,
            lng: position.coords.longitude
          };
          setMapCenter(coords);
          setFormData(prev => ({ ...prev, coordinates: coords }));
          toast.success('¡Ubicación obtenida! 📍');
          setUseCurrentLocation(false);
        },
        (error) => {
          toast.error('No se pudo obtener tu ubicación. Introduce tu dirección manualmente.');
          setUseCurrentLocation(false);
        }
      );
    } else {
      toast.error('Tu navegador no soporta geolocalización.');
      setUseCurrentLocation(false);
    }
  };

  const handleSubmitAddress = (e: React.FormEvent) => {
    e.preventDefault();
    setShippingAddress(formData);
    setStep(2);
  };

  const handleCompletePurchase = async (e: React.FormEvent) => {
    e.preventDefault();
    // Validar información de envío
    const shippingValidation = validateShippingInfo(formData);
    if (!shippingValidation.isValid) {
      toast.error('Por favor corrige los siguientes errores:\n' + shippingValidation.errors.join('\n'));
      return;
    }

    // Validar datos de tarjeta
    if (!payment.cardNumber || !payment.cardName || !payment.expiry || !payment.cvc) {
      toast.error('Por favor completa todos los datos de la tarjeta.');
      return;
    }

    // simple validations
    const cardDigits = payment.cardNumber.replace(/\s+/g, '');
    if (!/^[0-9]{13,19}$/.test(cardDigits)) {
      toast.error('Número de tarjeta inválido.');
      return;
    }
    if (!/^[0-9]{3,4}$/.test(payment.cvc)) {
      toast.error('CVC inválido.');
      return;
    }

    setIsProcessing(true);
    // Simular procesamiento de pago
    setTimeout(() => {
      setIsProcessing(false);
      // limpiar carrito y avanzar a confirmación
      clearCart();
      setStep(3);
    }, 2000);
  };

  const subtotal = getCartTotal();
  const total = calculateFinalTotal(cart);

  // Redirigir si el carrito está vacío
  if (cart.length === 0 && step !== 3) {
    return (
      <div className="min-h-screen py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <Package className="w-24 h-24 text-[var(--color-coral)] mx-auto mb-4 opacity-50" />
          <h2 className="text-3xl text-[var(--color-charcoal)] mb-4">
            Tu carrito está vacío
          </h2>
          <p className="text-[var(--color-charcoal)] opacity-70 mb-6">
            Agrega productos antes de proceder al checkout
          </p>
          <a
            href="#/coleccion"
            className="inline-block px-8 py-4 bg-[var(--color-coral)] text-white rounded-full hover:bg-[#ff9f8f] transition-all"
          >
            Ir a la colección
          </a>
        </div>
      </div>
    );
  }

  // Paso 3: Confirmación
  if (step === 3) {
    return (
      <div className="min-h-screen py-16">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <div className="inline-block p-8 bg-gradient-to-br from-[var(--color-mint)]/30 to-[var(--color-vanilla)]/30 rounded-[3rem] mb-8">
            <CheckCircle className="w-24 h-24 text-[var(--color-coral)] mx-auto mb-6 animate-[float_2s_ease-in-out_infinite]" />
            <h1 className="text-4xl md:text-5xl text-[var(--color-charcoal)] mb-4">
              ¡Pedido confirmado!
            </h1>
            <p className="text-lg text-[var(--color-charcoal)] opacity-70 mb-6">
              Tu pedido ha sido procesado con éxito. 
              Comenzaré a tejer tus amiguitos de inmediato 🧶
            </p>
            
            <div className="p-6 bg-white rounded-2xl shadow-sm text-left mb-6">
              <h3 className="text-lg text-[var(--color-charcoal)] mb-4">
                Detalles del pedido
              </h3>
              <div className="space-y-2 text-sm text-[var(--color-charcoal)] opacity-70">
                <p>📦 Número de pedido: #AMI-{Date.now().toString().slice(-6)}</p>
                <p>💰 Total: MX${total.toFixed(2)}</p>
                <p>📍 Envío a: {formData.city}, {formData.postalCode}</p>
                <p>📅 Tiempo estimado: 2-4 semanas</p>
              </div>
            </div>

            <p className="text-sm text-[var(--color-charcoal)] opacity-70 mb-8">
              Recibirás un email de confirmación con todos los detalles y el seguimiento de tu pedido.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#/"
                className="px-8 py-4 bg-[var(--color-coral)] text-white rounded-full hover:bg-[#ff9f8f] transition-all"
              >
                Volver al inicio
              </a>
              <a
                href="#/coleccion"
                className="px-8 py-4 border-2 border-[var(--color-coral)] text-[var(--color-coral)] rounded-full hover:bg-[var(--color-coral)] hover:text-white transition-all"
              >
                Seguir comprando
              </a>
            </div>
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
          <a
            href="#/carrito"
            className="inline-flex items-center gap-2 mb-4 text-[var(--color-charcoal)] hover:text-[var(--color-coral)] transition-colors group"
          >
            <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            Volver al carrito
          </a>
          <h1 className="text-4xl md:text-5xl text-[var(--color-charcoal)] mb-2">
            Finalizar <span className="text-[var(--color-coral)]">compra</span>
          </h1>
          
          {/* Steps indicator */}
          <div className="flex items-center gap-4 mt-6">
            <div className={`flex items-center gap-2 ${step >= 1 ? 'text-[var(--color-coral)]' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 1 ? 'bg-[var(--color-coral)] text-white' : 'bg-gray-200'}`}>
                1
              </div>
              <span className="hidden sm:inline">Envío</span>
            </div>
            <div className="flex-1 h-0.5 bg-gray-200">
              <div className={`h-full transition-all duration-500 ${step >= 2 ? 'bg-[var(--color-coral)] w-full' : 'w-0'}`} />
            </div>
            <div className={`flex items-center gap-2 ${step >= 2 ? 'text-[var(--color-coral)]' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 2 ? 'bg-[var(--color-coral)] text-white' : 'bg-gray-200'}`}>
                2
              </div>
              <span className="hidden sm:inline">Pago</span>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Formulario */}
          <div className="lg:col-span-2">
            {step === 1 && (
              <div className="bg-white rounded-[2rem] p-8 shadow-[var(--shadow-card)]">
                <div className="flex items-center gap-3 mb-6">
                  <MapPin className="w-6 h-6 text-[var(--color-coral)]" />
                  <h2 className="text-2xl text-[var(--color-charcoal)]">
                    Dirección de envío
                  </h2>
                </div>

                <form onSubmit={handleSubmitAddress} className="space-y-6">
                  {/* Botón ubicación actual */}
                  <button
                    type="button"
                    onClick={handleGetCurrentLocation}
                    disabled={useCurrentLocation}
                    className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-[var(--color-mint)] to-[var(--color-sky)] text-[var(--color-charcoal)] rounded-xl hover:shadow-md transition-all disabled:opacity-50"
                  >
                    <Navigation className="w-5 h-5" />
                    {useCurrentLocation ? 'Obteniendo ubicación...' : 'Usar mi ubicación actual'}
                  </button>

                  <div className="relative">
                    <div className="absolute inset-0 border-t border-gray-200 top-1/2" />
                    <p className="relative text-center text-sm text-[var(--color-charcoal)] opacity-60 bg-white px-4 inline-block left-1/2 -translate-x-1/2">
                      o introduce manualmente
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm text-[var(--color-charcoal)] mb-2">
                      Nombre completo *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-[var(--color-coral)] focus:outline-none transition-colors"
                      placeholder="Ana García"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-[var(--color-charcoal)] mb-2">
                      Dirección *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-[var(--color-coral)] focus:outline-none transition-colors"
                      placeholder="Calle Gran Vía, 45, 3°B"
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-[var(--color-charcoal)] mb-2">
                        Ciudad *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-[var(--color-coral)] focus:outline-none transition-colors"
                        placeholder="Madrid"
                      />
                    </div>

                    <div>
                      <label className="block text-sm text-[var(--color-charcoal)] mb-2">
                        Código postal *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.postalCode}
                        onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-[var(--color-coral)] focus:outline-none transition-colors"
                        placeholder="28013"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm text-[var(--color-charcoal)] mb-2">
                      Teléfono *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-[var(--color-coral)] focus:outline-none transition-colors"
                      placeholder="+34 123 456 789"
                    />
                  </div>

                  {/* Mapa interactivo */}
                  <div>
                    <label className="block text-sm text-[var(--color-charcoal)] mb-2">
                      Verifica tu ubicación en el mapa
                    </label>
                    <div className="relative h-64 bg-gradient-to-br from-[var(--color-mint)]/20 to-[var(--color-sky)]/20 rounded-2xl overflow-hidden border-2 border-gray-200">
                      {/* Simulación de mapa */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center">
                          <MapPin className="w-16 h-16 text-[var(--color-coral)] mx-auto mb-3 animate-bounce" />
                          <p className="text-lg text-[var(--color-charcoal)] mb-1">
                            {formData.city || 'Tu ubicación'}
                          </p>
                          <p className="text-sm text-[var(--color-charcoal)] opacity-60">
                            Lat: {mapCenter.lat.toFixed(4)}, Lng: {mapCenter.lng.toFixed(4)}
                          </p>
                        </div>
                      </div>
                      
                      {/* Grid de simulación de mapa */}
                      <div className="absolute inset-0 opacity-10">
                        {[...Array(8)].map((_, i) => (
                          <div key={i} className="absolute inset-x-0 border-t border-gray-400" style={{ top: `${(i + 1) * 12.5}%` }} />
                        ))}
                        {[...Array(8)].map((_, i) => (
                          <div key={i} className="absolute inset-y-0 border-l border-gray-400" style={{ left: `${(i + 1) * 12.5}%` }} />
                        ))}
                      </div>

                      {/* Puntos decorativos */}
                      <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-[var(--color-mint)] rounded-full opacity-60" />
                      <div className="absolute top-2/3 right-1/3 w-2 h-2 bg-[var(--color-sky)] rounded-full opacity-60" />
                      <div className="absolute bottom-1/4 left-2/3 w-2 h-2 bg-[var(--color-vanilla)] rounded-full opacity-60" />
                    </div>
                    <p className="text-xs text-[var(--color-charcoal)] opacity-60 mt-2">
                      📍 La ubicación se actualiza automáticamente según la ciudad que introduzcas
                    </p>
                  </div>

                  <button
                    type="submit"
                    className="w-full px-8 py-4 bg-[var(--color-coral)] text-white rounded-full hover:bg-[#ff9f8f] transition-all shadow-[var(--shadow-soft)] active:scale-95"
                  >
                    Continuar al pago
                  </button>
                </form>
              </div>
            )}

            {step === 2 && (
              <div className="bg-white rounded-[2rem] p-8 shadow-[var(--shadow-card)]">
                <div className="flex items-center gap-3 mb-6">
                  <CreditCard className="w-6 h-6 text-[var(--color-coral)]" />
                  <h2 className="text-2xl text-[var(--color-charcoal)]">
                    Confirmar pedido
                  </h2>
                </div>

                {/* Dirección confirmada */}
                <div className="mb-6 p-4 bg-[var(--color-mint)]/20 rounded-xl">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm text-[var(--color-charcoal)] opacity-60 mb-1">
                        Enviar a:
                      </p>
                      <p className="text-[var(--color-charcoal)]">{formData.fullName}</p>
                      <p className="text-sm text-[var(--color-charcoal)] opacity-70">
                        {formData.address}, {formData.city}, {formData.postalCode}
                      </p>
                      <p className="text-sm text-[var(--color-charcoal)] opacity-70">
                        📞 {formData.phone}
                      </p>
                    </div>
                    <button
                      onClick={() => setStep(1)}
                      className="text-sm text-[var(--color-coral)] hover:underline"
                    >
                      Editar
                    </button>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="p-6 bg-gradient-to-r from-[var(--color-mint)]/10 to-[var(--color-sky)]/10 rounded-xl">
                    <h3 className="text-lg text-[var(--color-charcoal)] mb-4">
                      💳 Pago con tarjeta
                    </h3>
                    <p className="text-sm text-[var(--color-charcoal)] opacity-70 mb-4">
                      Introduce los datos de tu tarjeta en el formulario. Al pulsar continuar se simulará el procesamiento del pago y recibirás la confirmación.
                    </p>
                    <div className="flex items-center gap-3 text-sm text-[var(--color-charcoal)] opacity-60">
                      <span>🔒</span>
                      <span>Conexión SSL encriptada</span>
                    </div>
                  </div>

                  <form onSubmit={handleCompletePurchase} className="space-y-6">
                    <div className="grid gap-4">
                      <div>
                        <label className="block text-sm text-[var(--color-charcoal)] mb-2">Número de tarjeta</label>
                        <input
                          type="tel"
                          inputMode="numeric"
                          value={payment.cardNumber}
                          onChange={(e) => setPayment({ ...payment, cardNumber: e.target.value })}
                          placeholder="1234 5678 9012 3456"
                          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-[var(--color-coral)] focus:outline-none transition-colors"
                        />
                      </div>

                      <div>
                        <label className="block text-sm text-[var(--color-charcoal)] mb-2">Nombre en la tarjeta</label>
                        <input
                          type="text"
                          value={payment.cardName}
                          onChange={(e) => setPayment({ ...payment, cardName: e.target.value })}
                          placeholder="ANA GARCIA"
                          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-[var(--color-coral)] focus:outline-none transition-colors"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm text-[var(--color-charcoal)] mb-2">Expiración (MM/AA)</label>
                          <input
                            type="text"
                            value={payment.expiry}
                            onChange={(e) => setPayment({ ...payment, expiry: e.target.value })}
                            placeholder="08/26"
                            className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-[var(--color-coral)] focus:outline-none transition-colors"
                          />
                        </div>
                        <div>
                          <label className="block text-sm text-[var(--color-charcoal)] mb-2">CVC</label>
                          <input
                            type="tel"
                            value={payment.cvc}
                            onChange={(e) => setPayment({ ...payment, cvc: e.target.value })}
                            placeholder="123"
                            className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-[var(--color-coral)] focus:outline-none transition-colors"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm text-[var(--color-charcoal)] mb-2">Banco / Entidad (opcional)</label>
                        <input
                          type="text"
                          value={payment.bank}
                          onChange={(e) => setPayment({ ...payment, bank: e.target.value })}
                          placeholder="Nombre del banco"
                          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-[var(--color-coral)] focus:outline-none transition-colors"
                        />
                      </div>
                    </div>
                    <button
                      type="submit"
                      disabled={isProcessing}
                      className={`w-full flex items-center justify-center gap-2 px-8 py-4 bg-[var(--color-coral)] text-white rounded-full hover:bg-[#ff9f8f] transition-all shadow-[var(--shadow-soft)] active:scale-95 ${
                        isProcessing ? 'opacity-50 cursor-not-allowed' : ''
                      }`}
                    >
                      {isProcessing ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          Procesando pago...
                        </>
                      ) : (
                        <>
                          <CreditCard className="w-5 h-5" />
                          Continuar con el pago - MX${total.toFixed(2)}
                        </>
                      )}
                    </button>

                    <p className="text-xs text-center text-[var(--color-charcoal)] opacity-60">
                      🔒 Pago procesado de forma segura por Stripe
                    </p>
                  </form>
                </div>
              </div>
            )}
          </div>

          {/* Resumen del pedido */}
          <div className="lg:sticky lg:top-24 h-fit">
            <div className="bg-white rounded-[2rem] p-6 shadow-[var(--shadow-card)]">
              <h3 className="text-xl text-[var(--color-charcoal)] mb-4">
                Resumen
              </h3>

              <div className="space-y-3 mb-4">
                {cart.map((item) => (
                  <div key={item.id} className="flex gap-3">
                    <div className="w-16 h-16 rounded-lg overflow-hidden bg-[var(--color-soft-gray)] flex-shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-[var(--color-charcoal)] truncate">{item.name}</p>
                      <p className="text-xs text-[var(--color-charcoal)] opacity-60">
                        Cantidad: {item.quantity}
                      </p>
                    </div>
                    <p className="text-sm text-[var(--color-coral)]">
                      MX${(item.priceValue * item.quantity).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-gray-200 space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-[var(--color-charcoal)]">Subtotal</span>
                  <span>MX${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[var(--color-charcoal)]">Envío</span>
                  <span className={subtotal > 100 ? 'text-[var(--color-mint)]' : ''}>
                    {subtotal > 100 ? '¡Gratis!' : 'MX$9.99'}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[var(--color-charcoal)]">Impuestos (16%)</span>
                  <span>MX${(subtotal * 0.16).toFixed(2)}</span>
                </div>
              </div>

              <div className="pt-4 border-t-2 border-dashed border-gray-200">
                <div className="flex justify-between text-xl">
                  <span className="text-[var(--color-charcoal)]">Total</span>
                  <span className="text-[var(--color-coral)]">
                    MX${total.toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="mt-6 space-y-2">
                {[
                  { icon: '🎁', text: 'Envuelto con amor' },
                  { icon: '🔒', text: 'Pago 100% seguro' },
                  { icon: '📦', text: '2-4 semanas de entrega' }
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm text-[var(--color-charcoal)] opacity-70">
                    <span>{item.icon}</span>
                    <span>{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
