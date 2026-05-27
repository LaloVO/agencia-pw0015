import { useEffect, useRef, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { useSiteUser } from '@/hooks/useSiteUser';

// P5 — Immersive Background Strip (Perfil Asesor)
// Foto del asesor como fondo completo de la sección
// Gradient oscuro, texto y CTAs centrados encima

const PerfilRangel = () => {
  const { user } = useSiteUser();
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const telClean = (user?.telefono_usuario ?? '528441336222').replace(/\D/g, '');
  const whatsappUrl = `https://wa.me/${telClean}?text=${encodeURIComponent('Hola Héctor, me gustaría saber más sobre tus propiedades.')}`;

  // Foto real del asesor — si API devuelve imagen, se usa; si no, la foto profesional de los materiales
  const profileImage = user?.imagen_perfil_usuario
    ?? 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1200&auto=format&fit=crop';

  return (
    <section
      ref={ref}
      id="perfil"
      className="relative h-[70vh] min-h-[500px] overflow-hidden"
    >
      {/* Foto del asesor como background */}
      <img
        src={profileImage}
        alt={user?.nombre_usuario ?? 'Héctor Rangel'}
        className="absolute inset-0 w-full h-full object-cover object-top"
      />

      {/* Gradiente oscuro */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#060D1F]/95 via-[#060D1F]/50 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#060D1F]/40 to-transparent" />

      {/* Contenido centrado en la parte inferior */}
      <div
        className={`relative h-full flex flex-col items-center justify-end pb-14 text-center px-6 transition-all duration-700 ${
          visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        {/* Línea dorada decorativa */}
        <div className="w-12 h-px bg-[#C9A84C] mb-5" />

        <h2 className="font-serif font-black text-white text-3xl md:text-5xl mb-2">
          {user?.nombre_usuario ?? 'Héctor Rangel'}
        </h2>
        <p className="font-sans text-[#C9A84C] text-sm font-medium tracking-[0.2em] uppercase mb-4">
          Asesor Inmobiliario · Saltillo, Coahuila
        </p>
        <p className="font-sans text-white/60 text-sm md:text-base max-w-lg leading-relaxed mb-8">
          Con más de una década en el mercado inmobiliario de Saltillo, te acompaño en cada 
          paso: desde la primera visita hasta la firma del contrato.
        </p>

        <div className="flex flex-col sm:flex-row gap-3">
          <a
            id="perfil-whatsapp-btn"
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 px-8 py-3.5 bg-[#25D366] hover:bg-[#1ebe5d] text-white rounded-full font-sans font-semibold text-sm transition-all shadow-lg"
          >
            <MessageCircle className="w-4 h-4" />
            Escribirme por WhatsApp
          </a>
          <a
            id="perfil-tel-btn"
            href={`tel:${telClean}`}
            className="flex items-center justify-center gap-2 px-8 py-3.5 border border-[#C9A84C]/50 text-[#C9A84C] hover:bg-[#C9A84C] hover:text-[#060D1F] rounded-full font-sans font-semibold text-sm transition-all"
          >
            {user?.telefono_usuario ?? '844-133-6222'}
          </a>
        </div>
      </div>
    </section>
  );
};

export default PerfilRangel;
