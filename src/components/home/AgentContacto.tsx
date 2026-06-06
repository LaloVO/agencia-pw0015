import { useEffect, useRef, useState } from 'react';
import { MessageCircle, Send } from 'lucide-react';
import { useSiteUser } from '@/hooks/useSiteUser';

// Sección de contacto con formulario liquid-glass
// Fondo oscuro, inputs con focus animado terracota→dorado

const AgentContacto = () => {
  const { user } = useSiteUser();
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [form, setForm] = useState({ nombre: '', telefono: '', mensaje: '' });
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const telClean = (user?.telefono_usuario ?? '528441336222').replace(/\D/g, '');

  const handleWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const text = encodeURIComponent(
      `Hola Asesor Demo, soy ${form.nombre}.\nTel: ${form.telefono}\n${form.mensaje}`
    );
    window.open(`https://wa.me/${telClean}?text=${text}`, '_blank');
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <section ref={ref} id="contacto" className="bg-[#0F1E3D] py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Info */}
          <div
            className={`transition-all duration-700 ${
              visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            <p className="font-sans text-[#C9A84C] text-xs font-semibold tracking-[0.2em] uppercase mb-3">
              Hablemos
            </p>
            <h2 className="font-serif font-black text-white text-3xl md:text-5xl leading-tight mb-6">
              ¿Listo para<br />encontrar tu espacio?
            </h2>
            <p className="font-sans text-white/50 text-sm leading-relaxed mb-8 max-w-md">
              Ya sea que quieras comprar, rentar o invertir en Saltillo, 
              te doy el acompañamiento que necesitas desde la primera consulta.
            </p>

            <a
              href={`https://wa.me/${telClean}?text=${encodeURIComponent('Hola Asesor Demo, me gustaría información sobre propiedades.')}`}
              target="_blank"
              rel="noopener noreferrer"
              id="contacto-whatsapp-directo"
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#25D366] hover:bg-[#1ebe5d] text-white rounded-full font-sans font-semibold transition-all shadow-lg mb-4"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp directo — {user?.telefono_usuario ?? '844-133-6222'}
            </a>
          </div>

          {/* Formulario glassmorphic */}
          <div
            className={`transition-all duration-700 delay-200 ${
              visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            <form
              onSubmit={handleWhatsApp}
              className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
            >
              <h3 className="font-serif font-bold text-white text-xl mb-6">
                Enviarme un mensaje
              </h3>

              <div className="space-y-4">
                <div>
                  <label className="font-sans text-xs text-white/50 uppercase tracking-wider block mb-1.5">
                    Tu nombre
                  </label>
                  <input
                    id="contacto-nombre"
                    type="text"
                    required
                    value={form.nombre}
                    onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                    placeholder="¿Cómo te llamas?"
                    className="w-full px-4 py-3 rounded-xl bg-white/8 border border-white/15 text-white placeholder-white/30 font-sans text-sm outline-none focus:bg-white/12 focus:border-[#C9A84C]/60 transition-all duration-300"
                  />
                </div>

                <div>
                  <label className="font-sans text-xs text-white/50 uppercase tracking-wider block mb-1.5">
                    Tu teléfono
                  </label>
                  <input
                    id="contacto-telefono"
                    type="tel"
                    value={form.telefono}
                    onChange={(e) => setForm({ ...form, telefono: e.target.value })}
                    placeholder="844 000 0000"
                    className="w-full px-4 py-3 rounded-xl bg-white/8 border border-white/15 text-white placeholder-white/30 font-sans text-sm outline-none focus:bg-white/12 focus:border-[#C9A84C]/60 transition-all duration-300"
                  />
                </div>

                <div>
                  <label className="font-sans text-xs text-white/50 uppercase tracking-wider block mb-1.5">
                    ¿Qué buscas?
                  </label>
                  <textarea
                    id="contacto-mensaje"
                    required
                    rows={3}
                    value={form.mensaje}
                    onChange={(e) => setForm({ ...form, mensaje: e.target.value })}
                    placeholder="Cuéntame qué tipo de propiedad necesitas..."
                    className="w-full px-4 py-3 rounded-xl bg-white/8 border border-white/15 text-white placeholder-white/30 font-sans text-sm outline-none focus:bg-white/12 focus:border-[#C9A84C]/60 transition-all duration-300 resize-none"
                  />
                </div>

                <button
                  id="contacto-enviar-btn"
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-3.5 bg-[#C9A84C] hover:bg-[#B8922A] text-[#060D1F] rounded-full font-sans font-semibold text-sm transition-all duration-300 shadow-gold"
                >
                  {sent ? '¡Mensaje enviado!' : (
                    <>
                      <Send className="w-4 h-4" />
                      Enviar por WhatsApp
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AgentContacto;
