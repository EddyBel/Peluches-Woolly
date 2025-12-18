import { Heart, Award, Sparkles, Mail } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function AboutPage() {
  return (
    <div className="min-h-screen py-12">
      {/* Hero section */}
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Imagen principal */}
          <div className="relative order-2 lg:order-1">
            <div className="relative rounded-[2rem] overflow-hidden shadow-[var(--shadow-card)]">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1735027425955-26c35d7a9f19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGNyYWZ0aW5nJTIwd29ya3NwYWNlfGVufDF8fHx8MTc2NDU1Nzg4MHww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Artesana tejiendo"
                className="w-full h-[600px] object-cover"
              />
              
              {/* Elementos decorativos flotantes */}
              <div className="absolute -top-4 -right-4 bg-[var(--color-coral)] p-4 rounded-full shadow-lg animate-[float_4s_ease-in-out_infinite]">
                <Heart className="w-8 h-8 text-white fill-white" />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-[var(--color-mint)] p-4 rounded-full shadow-lg animate-[float_4s_ease-in-out_infinite] [animation-delay:1s]">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
            </div>

            {/* Forma decorativa de fondo */}
            <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-[var(--color-vanilla)] rounded-full opacity-30 blur-3xl -z-10" />
          </div>

          {/* Contenido de texto */}
          <div className="space-y-6 order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--color-vanilla)] rounded-full">
              <span className="text-sm text-[var(--color-charcoal)]">✨ Hola, soy Ana</span>
            </div>

            <h1 className="text-5xl md:text-6xl text-[var(--color-charcoal)] leading-tight">
              Detrás de cada
              <br />
              <span className="text-[var(--color-coral)]">puntada</span>
            </h1>

            <div className="space-y-4 text-lg text-[var(--color-charcoal)] opacity-80 leading-relaxed">
              <p>
                Hola, soy Ana, la tejedora detrás de Hilos & Abrazos. Mi amor por el 
                crochet comenzó hace más de 8 años, cuando mi abuela me enseñó a tejer 
                mi primera cadena. Desde entonces, no he soltado la aguja.
              </p>
              <p>
                Lo que comenzó como un hobby se convirtió en mi pasión y ahora en mi 
                forma de vida. Cada amigurumi que creo lleva una parte de mi corazón, 
                tejido con paciencia, amor y la esperanza de que traiga alegría a quien 
                lo reciba.
              </p>
            </div>

            {/* Estadísticas */}
            <div className="grid grid-cols-3 gap-4 pt-6">
              {[
                { value: '500+', label: 'Amiguitos creados' },
                { value: '8', label: 'Años de experiencia' },
                { value: '100%', label: 'Hecho a mano' }
              ].map((stat, index) => (
                <div
                  key={index}
                  className="text-center p-4 bg-gradient-to-br from-[var(--color-mint)]/30 to-[var(--color-sky)]/30 rounded-2xl"
                >
                  <p className="text-3xl text-[var(--color-coral)] mb-1">
                    {stat.value}
                  </p>
                  <p className="text-sm text-[var(--color-charcoal)] opacity-70">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mi filosofía */}
      <div className="bg-gradient-to-br from-[var(--color-mint)]/20 to-[var(--color-vanilla)]/20 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl text-[var(--color-charcoal)] mb-4">
              Mi filosofía
            </h2>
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

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Heart,
                title: 'Amor en cada puntada',
                description: 'No es solo tejer, es crear con el corazón. Cada amigurumi recibe la misma atención y cariño que si fuera para mí o para alguien que amo.'
              },
              {
                icon: Sparkles,
                title: 'Calidad artesanal',
                description: 'Solo utilizo materiales premium, hipoalergénicos y seguros. La calidad nunca es negociable, porque cada cliente merece lo mejor.'
              },
              {
                icon: Award,
                title: 'Compromiso sostenible',
                description: 'Trabajo de forma consciente y sostenible. Cada compra apoya el trabajo artesanal y la producción local responsable.'
              }
            ].map((item, index) => (
              <div
                key={index}
                className="group p-8 bg-white rounded-[2rem] shadow-sm hover:shadow-[var(--shadow-card)] transition-all duration-300"
              >
                <div className="w-16 h-16 mb-6 rounded-full bg-gradient-to-br from-[var(--color-coral)] to-[var(--color-dusty-rose)] flex items-center justify-center group-hover:scale-110 transition-transform">
                  <item.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl text-[var(--color-charcoal)] mb-3">
                  {item.title}
                </h3>
                <p className="text-[var(--color-charcoal)] opacity-70 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

        {/* Misión y Visión */}
        <div className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-10 flex flex-col items-center gap-2">
              <h2 className="text-4xl md:text-5xl text-[var(--color-charcoal)] mb-4">Misión y Visión</h2>
              <p className="text-lg text-[var(--color-charcoal)] opacity-70 max-w-2xl m-auto">
                Nuestro propósito y la dirección a la que trabajamos con cada puntada.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="p-8 bg-gradient-to-br from-[var(--color-mint)]/20 to-[var(--color-vanilla)]/20 rounded-2xl">
                <h3 className="text-2xl text-[var(--color-charcoal)] mb-3">Misión</h3>
                <p className="text-[var(--color-charcoal)] opacity-80 leading-relaxed">
                  Crear peluches y amigurumis artesanales de alta calidad que conecten
                  emocionalmente con las personas, ofreciendo productos seguros, sostenibles
                  y hechos con cariño para acompañar momentos especiales y fomentar la
                  creatividad y el juego responsable.
                </p>
              </div>

              <div className="p-8 bg-gradient-to-br from-[var(--color-sky)]/10 to-[var(--color-vanilla)]/10 rounded-2xl">
                <h3 className="text-2xl text-[var(--color-charcoal)] mb-3">Visión</h3>
                <p className="text-[var(--color-charcoal)] opacity-80 leading-relaxed">
                  Ser reconocidos como una marca de referencia en peluches artesanales,
                  impulsar la producción local responsable y llegar a más familias que valoren
                  el trabajo hecho a mano, transformando cada compra en apoyo a la economía
                  creativa y sostenible.
                </p>
              </div>
            </div>
          </div>
        </div>

      {/* El proceso */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl text-[var(--color-charcoal)] mb-4">
              Mi proceso creativo
            </h2>
            <p className="text-lg text-[var(--color-charcoal)] opacity-70 max-w-2xl mx-auto">
              Desde la primera puntada hasta el envoltorio final, cada paso es importante
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Imagen del workspace */}
            <div className="relative rounded-[2rem] overflow-hidden shadow-[var(--shadow-card)]">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1737305457462-57fcd66ccee4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3p5JTIwc3R1ZGlvJTIwd29ya3NwYWNlfGVufDF8fHx8MTc2NDU1Nzg4MXww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Mi espacio de trabajo"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Steps */}
            <div className="space-y-6">
              {[
                {
                  number: '01',
                  title: 'Selección de materiales',
                  description: 'Elijo cuidadosamente cada ovillo, priorizando algodón 100% hipoalergénico de máxima calidad.'
                },
                {
                  number: '02',
                  title: 'Diseño y planificación',
                  description: 'Creo o adapto el patrón según el diseño deseado, planificando colores y detalles especiales.'
                },
                {
                  number: '03',
                  title: 'Tejido artesanal',
                  description: 'Cada puntada es hecha a mano con paciencia y precisión. Un amigurumi puede tomar de 6 a 12 horas.'
                },
                {
                  number: '04',
                  title: 'Ensamblaje y bordado',
                  description: 'Ensamblo cada parte con cuidado y bordo los detalles finales que dan vida a cada pieza.'
                },
                {
                  number: '05',
                  title: 'Control de calidad',
                  description: 'Reviso cada detalle para asegurarme de que cumple con mis estándares de excelencia.'
                },
                {
                  number: '06',
                  title: 'Empaque con amor',
                  description: 'Envuelvo cada amigurumi como un regalo, con papel de seda y una nota personalizada.'
                }
              ].map((step) => (
                <div key={step.number} className="flex gap-4 items-start">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[var(--color-coral)] text-white flex items-center justify-center">
                    {step.number}
                  </div>
                  <div>
                    <h3 className="text-lg text-[var(--color-charcoal)] mb-1">
                      {step.title}
                    </h3>
                    <p className="text-sm text-[var(--color-charcoal)] opacity-70">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Materiales */}
      <div className="bg-[var(--color-soft-gray)] py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl text-[var(--color-charcoal)] mb-4">
              Materiales que uso
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                emoji: '🧶',
                title: 'Algodón Premium',
                description: '100% algodón hipoalergénico certificado'
              },
              {
                emoji: '✨',
                title: 'Relleno de calidad',
                description: 'Fibra premium antialérgica y lavable'
              },
              {
                emoji: '👁️',
                title: 'Ojos seguros',
                description: 'Ojos de seguridad certificados para niños'
              },
              {
                emoji: '🎨',
                title: 'Tintes no tóxicos',
                description: 'Colores vibrantes y seguros para todas las edades'
              }
            ].map((item, index) => (
              <div
                key={index}
                className="text-center p-6 bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow"
              >
                <span className="text-5xl block mb-4">{item.emoji}</span>
                <h3 className="text-lg text-[var(--color-charcoal)] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[var(--color-charcoal)] opacity-70">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Testimonios */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl text-[var(--color-charcoal)] mb-4">
              Lo que dicen mis clientes
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: 'Laura M.',
                text: 'El osito que pedí para mi bebé es absolutamente perfecto. Se nota el amor y dedicación en cada detalle. ¡Gracias Ana!',
                rating: 5
              },
              {
                name: 'Carlos R.',
                text: 'Encargué un unicornio personalizado para mi hija y quedó maravilloso. La atención al detalle es impresionante.',
                rating: 5
              },
              {
                name: 'Sofia G.',
                text: 'Calidad excepcional y un trato muy cercano. Mi conejito es mi tesoro más preciado. 100% recomendable.',
                rating: 5
              }
            ].map((testimonial, index) => (
              <div
                key={index}
                className="p-6 bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-[var(--color-coral)]">★</span>
                  ))}
                </div>
                <p className="text-[var(--color-charcoal)] opacity-80 mb-4 italic">
                  "{testimonial.text}"
                </p>
                <p className="text-sm text-[var(--color-charcoal)]">
                  — {testimonial.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA final */}
      <div className="max-w-4xl mx-auto px-6 pb-16">
        <div className="relative p-12 bg-gradient-to-br from-[var(--color-coral)] to-[var(--color-dusty-rose)] rounded-[2rem] shadow-[var(--shadow-card)] text-center overflow-hidden">
          {/* Elementos decorativos */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-40 h-40 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />

          <div className="relative z-10">
            <Mail className="w-12 h-12 text-white mx-auto mb-4" />
            <h2 className="text-3xl md:text-4xl text-white mb-4">
              ¿Hablamos?
            </h2>
            <p className="text-white/90 mb-8 max-w-lg mx-auto">
              Si tienes alguna pregunta o quieres conocer más sobre mi trabajo, 
              no dudes en contactarme. Me encantará conocerte.
            </p>
            <a
              href="#/contacto"
              className="inline-block px-8 py-4 bg-white text-[var(--color-coral)] rounded-full hover:scale-105 transition-all duration-300 shadow-lg"
            >
              Envíame un mensaje
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
