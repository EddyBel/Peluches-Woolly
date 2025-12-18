import { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send } from 'lucide-react';

const faqs: { q: string; a: string }[] = [
  {
    q: '¿Cuánto tarda un pedido personalizado?',
    a: 'Los pedidos personalizados suelen tardar entre 2 y 4 semanas, dependiendo de la complejidad.'
  },
  {
    q: '¿Hacen envíos internacionales?',
    a: 'Principalmente envío dentro de México, pero puedo gestionar envíos internacionales bajo consulta.'
  },
  {
    q: '¿Son seguros para bebés?',
    a: 'Sí, uso materiales hipoalergénicos y cierres seguros; recomiendo supervisión en menores de 3 años.'
  },
  {
    q: '¿Aceptan pedidos personalizados?',
    a: '¡Sí! En la sección de personalizados puedes dejar los detalles y te enviaré un presupuesto.'
  }
];

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<{ sender: 'bot' | 'user'; text: string; ts: number }[]>([
    { sender: 'bot', text: '¡Hola! Soy tu asistente. ¿En qué puedo ayudarte hoy? Puedes elegir una pregunta frecuente abajo.', ts: Date.now() }
  ]);
  const [input, setInput] = useState('');
  const scroller = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: 'smooth' });
  }, [messages, open]);

  const pushUserAndBot = (userText: string, botText: string) => {
    setMessages(prev => [...prev, { sender: 'user', text: userText, ts: Date.now() }]);
    setTimeout(() => {
      setMessages(prev => [...prev, { sender: 'bot', text: botText, ts: Date.now() }]);
    }, 600);
  };

  const handleQuick = (q: string, a: string) => {
    pushUserAndBot(q, a);
  };

  const handleSend = () => {
    const text = input.trim();
    if (!text) return;
    // intenta coincidir con FAQ por palabras clave
    const found = faqs.find(f => text.toLowerCase().includes(f.q.split(' ')[0].toLowerCase()));
    if (found) {
      pushUserAndBot(text, found.a);
    } else {
      pushUserAndBot(text, 'Gracias por tu mensaje. Te responderé lo antes posible. Mientras tanto puedes consultar las preguntas frecuentes.');
    }
    setInput('');
  };

  return (
    <div>
      {/* Botón flotante */}
      <div className="fixed bottom-6 right-6 z-50">
        {open ? (
          <div className="w-80 md:w-96 h-[420px] bg-white rounded-2xl shadow-[var(--shadow-card)] overflow-hidden flex flex-col">
            <div className="flex items-center justify-between px-4 py-3 border-b">
              <div className="flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-[var(--color-coral)]" />
                <div>
                  <div className="text-sm font-medium">Asistencia</div>
                  <div className="text-xs text-gray-500">Servicio al cliente</div>
                </div>
              </div>
              <button onClick={() => setOpen(false)} className="p-2 rounded-full hover:bg-gray-100">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div ref={scroller} className="flex-1 p-3 overflow-y-auto space-y-3 bg-[var(--color-soft-gray)]">
              {messages.map((m, i) => (
                <div key={i} className={`${m.sender === 'bot' ? 'text-left' : 'text-right'}`}>
                  <div className={`inline-block max-w-[80%] px-3 py-2 rounded-lg ${m.sender === 'bot' ? 'bg-white' : 'bg-[var(--color-coral)] text-white'}`}>
                    {m.text}
                  </div>
                </div>
              ))}
            </div>

            <div className="p-3 border-t bg-white">
              <div className="flex gap-2 mb-2 overflow-x-auto">
                {faqs.map((f, idx) => (
                  <button key={idx} onClick={() => handleQuick(f.q, f.a)} className="px-3 py-1 bg-white rounded-full border text-xs hover:bg-gray-50">
                    {f.q}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleSend(); } }}
                  placeholder="Escribe tu pregunta..."
                  className="flex-1 px-3 py-2 rounded-full border-2 border-gray-200 focus:outline-none"
                />
                <button onClick={handleSend} className="px-3 py-2 bg-[var(--color-coral)] text-white rounded-full">
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ) : (
          <button onClick={() => setOpen(true)} className="w-14 h-14 rounded-full bg-[var(--color-coral)] text-white shadow-lg flex items-center justify-center hover:scale-105 transition-transform">
            <MessageSquare className="w-6 h-6" />
          </button>
        )}
      </div>
    </div>
  );
}

export default ChatWidget;
