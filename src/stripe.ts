import { loadStripe, Stripe } from '@stripe/stripe-js';
import { Product } from './list_productos';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || '');

export interface CartItem {
  id: number;
  name: string;
  price: string;
  priceValue: number;
  image: string;
  category: string;
  size: string;
  quantity: number;
  stripePriceId?: string;
}

export interface ShippingInfo {
  fullName: string;
  address: string;
  city: string;
  postalCode: string;
  phone: string;
}

// Función para obtener instancia de Stripe
export const getStripe = (): Promise<Stripe | null> => {
  return stripePromise;
};

// Función para verificar si Stripe está configurado
export const isStripeConfigured = (): boolean => {
  const key = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY;
  return !!(key && key !== '');
};

// Función para crear sesión de checkout en Stripe (frontend-only)
export const createCheckoutSession = async (
  cartItems: CartItem[],
  shippingInfo: ShippingInfo,
  successUrl: string,
  cancelUrl: string
): Promise<{ sessionId: string } | null> => {
  try {
    const stripe = await getStripe();
    if (!stripe) {
      throw new Error('Stripe no está configurado correctamente');
    }

    // Crear line_items para Stripe Checkout
    const lineItems = cartItems.map(item => ({
      price_data: {
        currency: 'mxn',
        product_data: {
          name: item.name,
          description: `${item.category} - ${item.size}`,
          images: [item.image],
        },
        unit_amount: Math.round(item.priceValue * 100), // Stripe usa centavos
      },
      quantity: item.quantity,
    }));

    // Crear sesión de checkout
    const { error } = await stripe.redirectToCheckout({
      lineItems,
      mode: 'payment',
      successUrl,
      cancelUrl,
      customerEmail: undefined, // Opcional: email del cliente
      shippingAddressCollection: {
        allowedCountries: ['MX'], // Solo México por ahora
      },
      metadata: {
        shippingInfo: JSON.stringify(shippingInfo),
      },
    });

    if (error) {
      throw error;
    }

    return { sessionId: 'redirected' }; // No necesitamos sessionId cuando redirigimos directamente
  } catch (error) {
    console.error('Error creating checkout session:', error);
    return null;
  }
};

// Función para redirigir a Stripe Checkout
export const redirectToCheckout = async (
  cartItems: CartItem[],
  shippingInfo: ShippingInfo,
  successUrl: string = `${window.location.origin}/success`,
  cancelUrl: string = `${window.location.origin}/checkout`
): Promise<void> => {
  const sessionResult = await createCheckoutSession(cartItems, shippingInfo, successUrl, cancelUrl);

  if (!sessionResult) {
    throw new Error('No se pudo crear la sesión de checkout');
  }
};

// Función para calcular el total del carrito
export const calculateCartTotal = (cartItems: CartItem[]): number => {
  return cartItems.reduce((total, item) => total + item.priceValue * item.quantity, 0);
};

// Función para calcular los impuestos (ejemplo simple)
export const calculateTax = (subtotal: number, taxRate: number = 0.16): number => {
  return subtotal * taxRate;
};

// Función para calcular el costo de envío
export const calculateShipping = (cartItems: CartItem[]): number => {
  const subtotal = calculateCartTotal(cartItems);
  // Envío gratis para compras mayores a $100
  return subtotal > 100 ? 0 : 9.99;
};

// Función para calcular el total final
export const calculateFinalTotal = (cartItems: CartItem[], taxRate: number = 0.16): number => {
  const subtotal = calculateCartTotal(cartItems);
  const tax = calculateTax(subtotal, taxRate);
  const shipping = calculateShipping(cartItems);
  return subtotal + tax + shipping;
};

// Función para validar información de envío
export const validateShippingInfo = (shippingInfo: ShippingInfo): { isValid: boolean; errors: string[] } => {
  const errors: string[] = [];

  if (!shippingInfo.fullName.trim()) {
    errors.push('El nombre completo es requerido');
  }

  if (!shippingInfo.address.trim()) {
    errors.push('La dirección es requerida');
  }

  if (!shippingInfo.city.trim()) {
    errors.push('La ciudad es requerida');
  }

  if (!shippingInfo.postalCode.trim()) {
    errors.push('El código postal es requerido');
  }

  if (!shippingInfo.phone.trim()) {
    errors.push('El teléfono es requerido');
  }

  return {
    isValid: errors.length === 0,
    errors
  };
};

// Función para formatear precio
export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
  }).format(price);
};

// Función para procesar pago con tarjeta (para implementaciones futuras con Elements)
export const processCardPayment = async (
  paymentMethodId: string,
  amount: number,
  currency: string = 'mxn'
): Promise<{ success: boolean; error?: string }> => {
  try {
    const response = await fetch('/api/process-payment', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        paymentMethodId,
        amount,
        currency,
      }),
    });

    const result = await response.json();

    if (!response.ok) {
      return { success: false, error: result.error || 'Error al procesar el pago' };
    }

    return { success: true };
  } catch (error) {
    console.error('Error processing payment:', error);
    return { success: false, error: 'Error al procesar el pago' };
  }
};

// Función para manejar eventos de webhook de Stripe (para confirmaciones de pago)
export const handleWebhookEvent = (event: any): void => {
  switch (event.type) {
    case 'checkout.session.completed':
      console.log('Pago completado:', event.data.object);
      // Aquí puedes manejar la confirmación del pago
      // Por ejemplo: actualizar el estado del pedido, enviar email de confirmación, etc.
      break;

    case 'payment_intent.succeeded':
      console.log('Pago exitoso:', event.data.object);
      break;

    default:
      console.log('Evento no manejado:', event.type);
  }
};
