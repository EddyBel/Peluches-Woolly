import CalabazaFrontal from './assets/Calabaza Frontal.png';
import CalabazaLateral from './assets/Calabaza Lateral.png';
import LateralWinnie from './assets/Lateral Winnie.png';
import PolloFrontal from './assets/Pollo Frontal.png';
import RitoLateral from './assets/Rito Lateral.png';
import RitoFrontal from "./assets/Rito Frontal.png";
import WinnieFrontal2 from './assets/WInnie Frontal 2.png';
import WinnieFrontal from './assets/WInnie Frontal.png';
import WinnieTrasera from './assets/Winnie Trasera.png';

export interface Product {
  id: number;
  name: string;
  price: string;
  priceValue: number;
  images: string[]; // array de imágenes (frontal, lateral, trasera...)
  category: string;
  size: string;
  description: string;
  stripePriceId?: string; // Para integración con Stripe
}
export const productos: Product[] = [
  {
    id: 1,
    name: "Calabaza",
    price: "MX$29.99",
    priceValue: 29.99,
    images: [CalabazaFrontal, CalabazaLateral],
    category: "Temporal",
    size: "Grande",
    description:
      "Peluche de calabaza perfecto para temporada: suave y con detalles divertidos. Ideal para Halloween.",
    stripePriceId: "price_calabaza_grande",
  },
  {
    id: 2,
    name: "Pollito Amarillo",
    price: "MX$19.99",
    priceValue: 19.99,
    images: [PolloFrontal],
    category: "Animales",
    size: "Pequeño",
    description:
      "Tierno pollito amarillo suave y adorable. Perfecto para bebés y niños pequeños.",
    stripePriceId: "price_pollo_frontal",
  },
  {
    id: 3,
    name: "Rito",
    price: "MX$27.99",
    priceValue: 27.99,
    images: [RitoFrontal, RitoLateral],
    category: "Fantasía",
    size: "Mediano",
    description:
      "Rito, el simpático personaje para coleccionar. Diseño único y textura extra suave.",
    stripePriceId: "price_rito_lateral",
  },
  {
    id: 4,
    name: "Winnie Pooh",
    price: "MX$39.99",
    priceValue: 39.99,
    images: [WinnieFrontal, WinnieFrontal2, LateralWinnie, WinnieTrasera],
    category: "Fantasía",
    size: "Grande",
    description:
      "El clásico Winnie Pooh en varias vistas. Ideal para fans y coleccionistas. Diferentes ángulos y versiones.",
    stripePriceId: "price_winnie_pooh",
  },
];

// Función para obtener producto por ID
export const getProductById = (id: number): Product | undefined => {
  return productos.find(product => product.id === id);
};

// Función para obtener productos por categoría
export const getProductsByCategory = (category: string): Product[] => {
  return productos.filter(product => product.category === category);
};

// Función para obtener productos destacados (los más caros)
export const getFeaturedProducts = (): Product[] => {
  return productos
    .sort((a, b) => b.priceValue - a.priceValue)
    .slice(0, 4);
};

// Función para buscar productos por nombre
export const searchProducts = (query: string): Product[] => {
  const lowercaseQuery = query.toLowerCase();
  return productos.filter(product =>
    product.name.toLowerCase().includes(lowercaseQuery) ||
    product.description.toLowerCase().includes(lowercaseQuery) ||
    product.category.toLowerCase().includes(lowercaseQuery)
  );
};
