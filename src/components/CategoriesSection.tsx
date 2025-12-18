import { ImageWithFallback } from './figma/ImageWithFallback';

interface Category {
  name: string;
  image: string;
  color: string;
  position: string;
}

const categories: Category[] = [
  {
    name: 'Temporada',
    image: 'https://images.unsplash.com/photo-1588987617819-c04a0d4b0233?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcm9jaGV0JTIwYmFieSUyMHRveXN8ZW58MXx8fHwxNzY0NTU3NTAyfDA&ixlib=rb-4.1.0&q=80&w=1080',
    color: 'var(--color-mint)',
    position: 'top-0 left-0'
  },
  {
    name: 'Animalitos',
    image: 'https://images.unsplash.com/photo-1753370474663-1b0ad622c5fc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcm9jaGV0JTIwYW5pbWFscyUyMHNvZnR8ZW58MXx8fHwxNzY0NTU3NTAxfDA&ixlib=rb-4.1.0&q=80&w=1080',
    color: 'var(--color-sky)',
    position: 'top-0 right-0'
  },
  {
    name: 'Fantasía',
    image: 'https://images.unsplash.com/photo-1649681031705-668f31355b1d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXN0ZWwlMjB5YXJuJTIwYmFsbHN8ZW58MXx8fHwxNzY0NTU3NTAxfDA&ixlib=rb-4.1.0&q=80&w=1080',
    color: 'var(--color-vanilla)',
    position: 'bottom-0 left-1/2 -translate-x-1/2'
  }
];

export function CategoriesSection() {
  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Título de sección */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl text-[var(--color-charcoal)] mb-4">
            El Camino de Lana
          </h2>
          <p className="text-lg text-[var(--color-charcoal)] opacity-70">
            Explora nuestras colecciones únicas
          </p>
        </div>

        {/* SVG del hilo conductor */}
        <svg
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-4xl pointer-events-none hidden lg:block"
          viewBox="0 0 800 400"
          preserveAspectRatio="xMidYMid meet"
        >
          <path
            d="M 200 100 Q 400 50, 600 100 Q 500 200, 400 300"
            stroke="#FFB5A7"
            strokeWidth="3"
            fill="none"
            strokeDasharray="10,8"
            opacity="0.3"
            strokeLinecap="round"
          />
        </svg>

        {/* Grid de categorías con formas orgánicas */}
        <div className="grid md:grid-cols-3 gap-8 relative z-10">
          {categories.map((category, index) => (
            <div
              key={category.name}
              className="group cursor-pointer"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Forma orgánica de fondo */}
              <div className="relative">
                <div
                  className="absolute inset-0 rounded-[40%_60%_70%_30%/60%_30%_70%_40%] transform group-hover:scale-105 transition-transform duration-500"
                  style={{
                    backgroundColor: category.color,
                    opacity: 0.3,
                    filter: 'blur(20px)'
                  }}
                />
                
                <div
                  className="relative rounded-[40%_60%_70%_30%/60%_30%_70%_40%] overflow-hidden p-8 pt-12 pb-16"
                  style={{
                    backgroundColor: category.color,
                    opacity: 0.6
                  }}
                >
                  {/* Imagen del producto flotante */}
                  <div className="relative h-48 mb-6 group-hover:animate-[float_3s_ease-in-out_infinite]">
                    <ImageWithFallback
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover rounded-3xl shadow-[var(--shadow-card)]"
                    />
                  </div>

                  {/* Nombre de categoría */}
                  <h3 className="text-center text-2xl text-[var(--color-charcoal)] relative z-10">
                    {category.name}
                  </h3>
                </div>

                {/* Puntos decorativos de hilo */}
                <div className="absolute -top-4 -right-4 w-3 h-3 bg-[var(--color-coral)] rounded-full opacity-60" />
                <div className="absolute -bottom-4 -left-4 w-2 h-2 bg-[var(--color-dusty-rose)] rounded-full opacity-60" />
              </div>
            </div>
          ))}
        </div>

        {/* Botón para ver todas las categorías */}
        <div className="text-center mt-12">
          <button className="px-6 py-3 border-2 border-[var(--color-coral)] text-[var(--color-coral)] rounded-full hover:bg-[var(--color-coral)] hover:text-white transition-all duration-300">
            Ver Todas las Categorías
          </button>
        </div>
      </div>
    </section>
  );
}
