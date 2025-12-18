import { useState } from 'react';
import { Mail, Phone, MapPin, Instagram, Facebook, Send, Clock, MessageCircle } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export function ContactPage() {
  const [formData, setFormData] = useState<ContactForm>({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulación de envío
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    toast.success('¡Mensaje enviado! Te responderé lo antes posible 💌');
    setFormData({ name: '', email: '', subject: '', message: '' });
    setIsSubmitting(false);
  };

  const contactMethods = [
    {
      icon: Mail,
      title: "Email",
      value: "eduardorangelserrano18@gmail.com",
      description: "Respondo en 24-48 horas",
      color: "var(--color-coral)",
    },
    {
      icon: Phone,
      title: "WhatsApp",
      value: "+52 55 7478 9357",
      description: "Lun-Vie: 10:00 - 18:00",
      color: "var(--color-mint)",
    },
    {
      icon: MapPin,
      title: "Ubicación",
      value: "Chalco, Mexico",
      description: "Envíos a toda Mexico",
      color: "var(--color-sky)",
    },
  ];

  const faqs = [
    {
      question: '¿Cuánto tiempo tarda un pedido personalizado?',
      answer: 'Los pedidos personalizados suelen tardar entre 2 y 4 semanas, dependiendo de la complejidad del diseño.'
    },
    {
      question: '¿Hacéis envíos internacionales?',
      answer: 'Actualmente envío principalmente a Mexico, pero puedo hacer envíos internacionales bajo consulta.'
    },
    {
      question: '¿Los amigurumis son seguros para bebés?',
      answer: 'Sí, utilizo materiales hipoalergénicos y ojos de seguridad certificados. Sin embargo, recomiendo supervisión en niños menores de 3 años.'
    },
    {
      question: '¿Puedo solicitar un patrón específico?',
      answer: '¡Por supuesto! Me encanta dar vida a ideas únicas. Envíame una descripción o imagen de referencia.'
    }
  ];

  return (
    <div className="min-h-screen py-12">
      {/* Hero section */}
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <div className="text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--color-vanilla)] rounded-full">
            <MessageCircle className="w-4 h-4 text-[var(--color-coral)]" />
            <span className="text-sm text-[var(--color-charcoal)]">
              Estoy aquí para ayudarte
            </span>
          </div>

          <div className="flex flex-col gap-5 items-center justify-center">
            <h1 className="text-5xl md:text-6xl text-[var(--color-charcoal)]">
              ¡Hablemos de tu próximo
              <br />
              <span className="text-[var(--color-coral)]">amigurumi!</span>
            </h1>

            <p className="text-lg text-[var(--color-charcoal)] opacity-70 max-w-2xl mx-auto">
              ¿Tienes alguna pregunta o quieres hacer un pedido? Me encantará
              conocer tu idea y ayudarte a hacerla realidad.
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
        {/* Métodos de contacto */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {contactMethods.map((method, index) => (
            <div
              key={index}
              className="group p-6 bg-white rounded-2xl shadow-sm hover:shadow-[var(--shadow-card)] transition-all duration-300 text-center"
            >
              <div
                className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform"
                style={{ backgroundColor: `${method.color}20` }}
              >
                <method.icon
                  className="w-8 h-8"
                  style={{ color: method.color }}
                />
              </div>
              <h3 className="text-lg text-[var(--color-charcoal)] mb-2">
                {method.title}
              </h3>
              <p className="text-[var(--color-charcoal)] mb-1">
                {method.value}
              </p>
              <p className="text-sm text-[var(--color-charcoal)] opacity-60">
                {method.description}
              </p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Formulario de contacto */}
          <div>
            <div className="bg-white rounded-[2rem] p-8 shadow-[var(--shadow-card)]">
              <div className="mb-6">
                <h2 className="text-3xl text-[var(--color-charcoal)] mb-2">
                  Envíame un mensaje
                </h2>
                <p className="text-[var(--color-charcoal)] opacity-70">
                  Completa el formulario y te responderé lo antes posible
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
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

                <div>
                  <label className="block text-sm text-[var(--color-charcoal)] mb-2">
                    Asunto *
                  </label>
                  <select
                    required
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-[var(--color-coral)] focus:outline-none transition-colors appearance-none bg-white"
                  >
                    <option value="">Selecciona un asunto</option>
                    <option value="pedido">Realizar un pedido</option>
                    <option value="personalizado">
                      Amigurumi personalizado
                    </option>
                    <option value="consulta">Consulta general</option>
                    <option value="seguimiento">Seguimiento de pedido</option>
                    <option value="otro">Otro</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-[var(--color-charcoal)] mb-2">
                    Mensaje *
                  </label>
                  <textarea
                    required
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    rows={6}
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-[var(--color-coral)] focus:outline-none transition-colors resize-none"
                    placeholder="Cuéntame en qué puedo ayudarte..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full flex items-center justify-center gap-3 px-8 py-4 bg-[var(--color-coral)] text-white rounded-full shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-medium)] transition-all duration-300 active:scale-95 ${
                    isSubmitting ? "opacity-50 cursor-not-allowed" : ""
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Enviando...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Enviar mensaje
                    </>
                  )}
                </button>

                <p className="text-xs text-[var(--color-charcoal)] opacity-60 text-center">
                  Respondo todos los mensajes en 24-48 horas 💌
                </p>
              </form>
            </div>

            {/* Redes sociales */}
            <div className="mt-6 p-6 bg-gradient-to-br from-[var(--color-mint)]/30 to-[var(--color-vanilla)]/30 rounded-2xl">
              <h3 className="text-lg text-[var(--color-charcoal)] mb-4 text-center">
                También puedes encontrarme en
              </h3>
              <div className="flex justify-center gap-4">
                {[
                  {
                    icon: Instagram,
                    label: "@hilosyabrazos",
                    color: "#E1306C",
                  },
                  { icon: Facebook, label: "HilosyAbrazos", color: "#1877F2" },
                  { icon: Mail, label: "Newsletter", color: "#FFB5A7" },
                ].map((social, index) => (
                  <a
                    key={index}
                    href="#"
                    className="group flex flex-col items-center gap-2 p-4 bg-white rounded-xl hover:shadow-md transition-all"
                  >
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform"
                      style={{ backgroundColor: `${social.color}15` }}
                    >
                      <social.icon
                        className="w-6 h-6"
                        style={{ color: social.color }}
                      />
                    </div>
                    <span className="text-xs text-[var(--color-charcoal)] opacity-70">
                      {social.label}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* FAQ y horarios */}
          <div className="space-y-6">
            {/* Horario */}
            <div className="p-6 bg-gradient-to-br from-[var(--color-sky)]/30 to-[var(--color-mint)]/30 rounded-2xl">
              <div className="flex items-center gap-3 mb-4">
                <Clock className="w-6 h-6 text-[var(--color-coral)]" />
                <h3 className="text-xl text-[var(--color-charcoal)]">
                  Horario de atención
                </h3>
              </div>
              <div className="space-y-2 text-[var(--color-charcoal)] opacity-80">
                <div className="flex justify-between">
                  <span>Lunes - Viernes</span>
                  <span>10:00 - 18:00</span>
                </div>
                <div className="flex justify-between">
                  <span>Sábados</span>
                  <span>10:00 - 14:00</span>
                </div>
                <div className="flex justify-between opacity-50">
                  <span>Domingos</span>
                  <span>Cerrado</span>
                </div>
              </div>
              <p className="mt-4 text-sm text-[var(--color-charcoal)] opacity-60">
                * Los mensajes recibidos fuera del horario serán respondidos el
                siguiente día laboral
              </p>
            </div>

            {/* FAQ */}
            <div>
              <h3 className="text-2xl text-[var(--color-charcoal)] mb-6">
                Preguntas frecuentes
              </h3>
              <div className="space-y-4">
                {faqs.map((faq, index) => (
                  <details
                    key={index}
                    className="group p-5 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow"
                  >
                    <summary className="cursor-pointer text-[var(--color-charcoal)] list-none flex items-center justify-between">
                      <span className="pr-4">{faq.question}</span>
                      <span className="text-[var(--color-coral)] group-open:rotate-180 transition-transform">
                        ▼
                      </span>
                    </summary>
                    <p className="mt-3 text-sm text-[var(--color-charcoal)] opacity-70 leading-relaxed">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>

              <div className="mt-6 p-4 bg-[var(--color-vanilla)]/50 rounded-xl">
                <p className="text-sm text-[var(--color-charcoal)] opacity-70 text-center">
                  ¿No encuentras la respuesta que buscas?{" "}
                  <button className="text-[var(--color-coral)] hover:underline">
                    Escríbeme
                  </button>
                </p>
              </div>
            </div>

            {/* Mapa (placeholder) */}
            <div className="relative h-64 bg-gradient-to-br from-[var(--color-mint)]/20 to-[var(--color-sky)]/20 rounded-2xl overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-12 h-12 text-[var(--color-coral)] mx-auto mb-3" />
                  <p className="text-lg text-[var(--color-charcoal)] mb-1">
                    Chalco, Mexico
                  </p>
                  <p className="text-sm text-[var(--color-charcoal)] opacity-60">
                    Envíos a toda la península
                  </p>
                </div>
              </div>
              {/* Puntos decorativos simulando un mapa */}
              <div className="absolute top-1/4 left-1/3 w-3 h-3 bg-[var(--color-coral)] rounded-full animate-pulse" />
              <div className="absolute top-1/2 right-1/4 w-2 h-2 bg-[var(--color-mint)] rounded-full opacity-60" />
              <div className="absolute bottom-1/3 left-1/2 w-2 h-2 bg-[var(--color-sky)] rounded-full opacity-60" />
            </div>
          </div>
        </div>

        {/* CTA final */}
        <div className="mt-16 text-center p-8 bg-white rounded-2xl shadow-sm">
          <h3 className="text-2xl text-[var(--color-charcoal)] mb-3">
            ¿Prefieres hablar directamente?
          </h3>
          <p className="text-[var(--color-charcoal)] opacity-70 mb-6">
            Estoy disponible por WhatsApp para consultas rápidas
          </p>
          <a
            href="https://wa.me/34123456789"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#25D366] text-white rounded-full hover:bg-[#128C7E] transition-colors shadow-md hover:shadow-lg"
          >
            <Phone className="w-5 h-5" />
            Abrir WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
