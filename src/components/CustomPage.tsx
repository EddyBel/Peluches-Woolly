import { useState } from 'react';
import { Palette, Ruler, MessageCircle, Sparkles, Upload, CheckCircle } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface CustomForm {
  name: string;
  email: string;
  animalType: string;
  size: string;
  colors: string[];
  description: string;
  budget: string;
  deadline: string;
}

export function CustomPage() {
  const [formData, setFormData] = useState<CustomForm>({
    name: '',
    email: '',
    animalType: '',
    size: 'medium',
    colors: [],
    description: '',
    budget: '',
    deadline: ''
  });

  const [step, setStep] = useState(1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('¡Solicitud enviada! Me pondré en contacto contigo pronto 💌');
  };

  const colorOptions = [
    { name: 'Rosa', hex: '#FFB5A7', selected: false },
    { name: 'Azul', hex: '#A7D8F0', selected: false },
    { name: 'Verde', hex: '#D4F1E8', selected: false },
    { name: 'Amarillo', hex: '#FFF9E6', selected: false },
    { name: 'Morado', hex: '#E5D4FF', selected: false },
    { name: 'Café', hex: '#D4B5A0', selected: false },
    { name: 'Gris', hex: '#C4C4C4', selected: false },
    { name: 'Blanco', hex: '#FFFFFF', selected: false }
  ];

  const toggleColor = (colorName: string) => {
    setFormData(prev => ({
      ...prev,
      colors: prev.colors.includes(colorName)
        ? prev.colors.filter(c => c !== colorName)
        : [...prev.colors, colorName]
    }));
  };

  return (
    <div className="min-h-screen py-12">
      {/* Hero section */}
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <div className="text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--color-vanilla)] rounded-full">
            <Sparkles className="w-4 h-4 text-[var(--color-coral)]" />
            <span className="text-sm text-[var(--color-charcoal)]">
              Creación única para ti
            </span>
          </div>

          <div className='flex flex-col items-center'>
            <h1 className="text-5xl md:text-6xl text-[var(--color-charcoal)]">
              Amigurumis{" "}
              <span className="text-[var(--color-coral)]">Personalizados</span>
            </h1>

            <p className="text-lg text-[var(--color-charcoal)] opacity-70 max-w-2xl mx-auto">
              Dale vida a tu imaginación. Crearé el amigurumi de tus sueños,
              tejido especialmente para ti con amor y dedicación.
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
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Columna izquierda - Proceso */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl text-[var(--color-charcoal)] mb-6">
                ¿Cómo funciona?
              </h2>

              <div className="space-y-4">
                {[
                  {
                    step: "01",
                    title: "Cuéntame tu idea",
                    description:
                      "Descríbeme qué tipo de amigurumi te gustaría, colores preferidos y cualquier detalle especial.",
                    icon: MessageCircle,
                  },
                  {
                    step: "02",
                    title: "Diseño y presupuesto",
                    description:
                      "Crearé un boceto y te enviaré un presupuesto personalizado según la complejidad.",
                    icon: Palette,
                  },
                  {
                    step: "03",
                    title: "Creación artesanal",
                    description:
                      "Una vez aprobado, comenzaré a tejer tu amigurumi con todo mi cariño.",
                    icon: Sparkles,
                  },
                  {
                    step: "04",
                    title: "Entrega especial",
                    description:
                      "Recibirás tu amiguito único, envuelto con amor y listo para abrazar.",
                    icon: CheckCircle,
                  },
                ].map((item) => (
                  <div
                    key={item.step}
                    className="flex gap-4 p-5 bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow group"
                  >
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[var(--color-coral)] to-[var(--color-dusty-rose)] flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                        <item.icon className="w-6 h-6" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm text-[var(--color-coral)]">
                          Paso {item.step}
                        </span>
                      </div>
                      <h3 className="text-lg text-[var(--color-charcoal)] mb-1">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[var(--color-charcoal)] opacity-70">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Galería de ejemplos */}
            <div className="p-6 bg-gradient-to-br from-[var(--color-mint)]/30 to-[var(--color-vanilla)]/30 rounded-2xl">
              <h3 className="text-xl text-[var(--color-charcoal)] mb-4">
                ✨ Creaciones anteriores
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {[
                  "https://images.unsplash.com/photo-1753370474663-1b0ad622c5fc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcm9jaGV0JTIwYW5pbWFscyUyMHNvZnR8ZW58MXx8fHwxNzY0NTU3NTAxfDA&ixlib=rb-4.1.0&q=80&w=1080",
                  "https://images.unsplash.com/photo-1649681031705-668f31355b1d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXN0ZWwlMjB5YXJuJTIwYmFsbHN8ZW58MXx8fHwxNzY0NTU3NTAxfDA&ixlib=rb-4.1.0&q=80&w=1080",
                  "https://images.unsplash.com/photo-1588987617819-c04a0d4b0233?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcm9jaGV0JTIwYmFieSUyMHRveXN8ZW58MXx8fHwxNzY0NTU3NTAyfDA&ixlib=rb-4.1.0&q=80&w=1080",
                  "https://images.unsplash.com/photo-1753370241593-9cc8c17d7434?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbWlndXJ1bWklMjBjcm9jaGV0JTIwdG95cyUyMGNvenl8ZW58MXx8fHwxNzY0NTU3NTAwfDA&ixlib=rb-4.1.0&q=80&w=1080",
                ].map((img, index) => (
                  <div
                    key={index}
                    className="relative rounded-xl overflow-hidden group cursor-pointer"
                  >
                    <ImageWithFallback
                      src={img}
                      alt={`Ejemplo ${index + 1}`}
                      className="w-full h-32 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Columna derecha - Formulario */}
          <div className="lg:sticky lg:top-24 h-fit">
            <div className="bg-white rounded-[2rem] p-8 shadow-[var(--shadow-card)]">
              <h2 className="text-2xl text-[var(--color-charcoal)] mb-6">
                Solicita tu amigurumi
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Información personal */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-[var(--color-charcoal)] mb-2">
                      Tu nombre *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-[var(--color-coral)] focus:outline-none transition-colors"
                      placeholder="María García"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-[var(--color-charcoal)] mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-[var(--color-coral)] focus:outline-none transition-colors"
                      placeholder="maria@email.com"
                    />
                  </div>
                </div>

                {/* Tipo de amigurumi */}
                <div>
                  <label className="block text-sm text-[var(--color-charcoal)] mb-2">
                    ¿Qué tipo de amigurumi te gustaría? *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.animalType}
                    onChange={(e) =>
                      setFormData({ ...formData, animalType: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-[var(--color-coral)] focus:outline-none transition-colors"
                    placeholder="Ej: Unicornio, Dragón, Perrito..."
                  />
                </div>

                {/* Tamaño */}
                <div>
                  <label className="block text-sm text-[var(--color-charcoal)] mb-3">
                    Tamaño aproximado
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { value: "small", label: "Pequeño", size: "15-20cm" },
                      { value: "medium", label: "Mediano", size: "25-30cm" },
                      { value: "large", label: "Grande", size: "35-40cm" },
                    ].map((option) => (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() =>
                          setFormData({ ...formData, size: option.value })
                        }
                        className={`p-3 rounded-xl border-2 transition-all text-center ${
                          formData.size === option.value
                            ? "border-[var(--color-coral)] bg-[var(--color-coral)]/10"
                            : "border-gray-200 hover:border-gray-300"
                        }`}
                      >
                        <Ruler className="w-5 h-5 mx-auto mb-1 text-[var(--color-coral)]" />
                        <p className="text-sm text-[var(--color-charcoal)]">
                          {option.label}
                        </p>
                        <p className="text-xs text-[var(--color-charcoal)] opacity-60">
                          {option.size}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Colores */}
                <div>
                  <label className="block text-sm text-[var(--color-charcoal)] mb-3">
                    Colores preferidos (selecciona varios)
                  </label>
                  <div className="grid grid-cols-4 gap-3">
                    {colorOptions.map((color) => (
                      <button
                        key={color.name}
                        type="button"
                        onClick={() => toggleColor(color.name)}
                        className={`relative p-3 rounded-xl transition-all ${
                          formData.colors.includes(color.name)
                            ? "ring-4 ring-[var(--color-coral)] scale-105"
                            : "hover:scale-105"
                        }`}
                        style={{
                          backgroundColor: color.hex,
                          border:
                            color.hex === "#FFFFFF"
                              ? "2px solid #E5E5E5"
                              : "none",
                        }}
                      >
                        {formData.colors.includes(color.name) && (
                          <CheckCircle className="absolute top-1 right-1 w-4 h-4 text-[var(--color-coral)]" />
                        )}
                        <span className="sr-only">{color.name}</span>
                      </button>
                    ))}
                  </div>
                  <p className="text-xs text-[var(--color-charcoal)] opacity-60 mt-2">
                    Seleccionados: {formData.colors.join(", ") || "Ninguno"}
                  </p>
                </div>

                {/* Descripción */}
                <div>
                  <label className="block text-sm text-[var(--color-charcoal)] mb-2">
                    Cuéntame más detalles *
                  </label>
                  <textarea
                    required
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-[var(--color-coral)] focus:outline-none transition-colors resize-none"
                    placeholder="Describe tu idea: características especiales, accesorios, expresión facial, etc."
                  />
                </div>

                {/* Presupuesto y plazo */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-[var(--color-charcoal)] mb-2">
                      Presupuesto aprox.
                    </label>
                    <input
                      type="text"
                      value={formData.budget}
                      onChange={(e) =>
                        setFormData({ ...formData, budget: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-[var(--color-coral)] focus:outline-none transition-colors"
                      placeholder="MX$30-50"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-[var(--color-charcoal)] mb-2">
                      ¿Para cuándo?
                    </label>
                    <input
                      type="date"
                      value={formData.deadline}
                      onChange={(e) =>
                        setFormData({ ...formData, deadline: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-[var(--color-coral)] focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Botón de envío */}
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-3 px-8 py-4 bg-[var(--color-coral)] text-white rounded-full shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-medium)] transition-all duration-300 active:scale-95"
                >
                  <Sparkles className="w-5 h-5" />
                  Enviar solicitud
                </button>

                <p className="text-xs text-[var(--color-charcoal)] opacity-60 text-center">
                  Te responderé en 24-48 horas con un boceto y presupuesto
                  personalizado 💌
                </p>
              </form>
            </div>

            {/* Info adicional */}
            <div className="mt-6 p-6 bg-gradient-to-br from-[var(--color-sky)]/30 to-[var(--color-mint)]/30 rounded-2xl">
              <h4 className="text-lg text-[var(--color-charcoal)] mb-3">
                💡 Información importante
              </h4>
              <ul className="space-y-2 text-sm text-[var(--color-charcoal)] opacity-70">
                <li>• Tiempo de creación: 2-4 semanas según complejidad</li>
                <li>• Precios desde MX$25 hasta MX$60+</li>
                <li>• Se requiere 50% de anticipo para comenzar</li>
                <li>• Envío incluido en España (península)</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
