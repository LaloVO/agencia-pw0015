import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Home, TrendingUp, ArrowRight } from 'lucide-react';

// P8 — Diagonal Transition: Compradores / Vendedores
// clip-path diagonal divide la pantalla en dos zonas
// Diagonal diferente a yolanda-morales: esta es /  (diagonal ascendente de izq a der)

const ServiciosRangel = () => {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState<'left' | 'right' | null>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      id="servicios-split"
      className={`relative h-[70vh] min-h-[480px] overflow-hidden transition-all duration-700 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* PANEL IZQUIERDO — Compradores */}
      <div
        className="absolute inset-0 cursor-pointer transition-all duration-500 ease-in-out"
        style={{
          clipPath: hovered === 'right'
            ? 'polygon(0 0, 40% 0, 25% 100%, 0 100%)'
            : hovered === 'left'
            ? 'polygon(0 0, 70% 0, 55% 100%, 0 100%)'
            : 'polygon(0 0, 55% 0, 40% 100%, 0 100%)',
        }}
        onMouseEnter={() => setHovered('left')}
        onMouseLeave={() => setHovered(null)}
      >
        <img
          src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1200&auto=format&fit=crop"
          alt="Compra de propiedad"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0F1E3D]/90 to-[#0F1E3D]/50" />
        <div className="absolute inset-0 flex flex-col justify-center pl-10 md:pl-16 pr-24">
          <div className={`transition-all duration-500 ${hovered === 'left' ? 'translate-x-2' : ''}`}>
            <Home className="w-8 h-8 text-[#C9A84C] mb-4" />
            <p className="font-sans text-[#C9A84C] text-xs font-semibold tracking-[0.2em] uppercase mb-2">
              01
            </p>
            <h2 className="font-serif font-black text-white text-2xl md:text-4xl leading-tight mb-4">
              Quiero<br />comprar
            </h2>
            <p className="font-sans text-white/60 text-sm max-w-xs leading-relaxed mb-6">
              Analizo el mercado y encuentro opciones que se ajustan a tu presupuesto y estilo de vida.
            </p>
            <Link
              to="/solicita-inmueble"
              id="servicio-comprar-btn"
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#C9A84C] hover:bg-[#B8922A] text-[#060D1F] rounded-full font-sans font-semibold text-sm transition-all"
            >
              Solicitar inmueble
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* PANEL DERECHO — Vendedores */}
      <div
        className="absolute inset-0 cursor-pointer transition-all duration-500 ease-in-out"
        style={{
          clipPath: hovered === 'left'
            ? 'polygon(55% 0, 100% 0, 100% 100%, 70% 100%)'
            : hovered === 'right'
            ? 'polygon(25% 0, 100% 0, 100% 100%, 40% 100%)'
            : 'polygon(40% 0, 100% 0, 100% 100%, 55% 100%)',
        }}
        onMouseEnter={() => setHovered('right')}
        onMouseLeave={() => setHovered(null)}
      >
        <img
          src="https://images.unsplash.com/photo-1582407947304-fd86f028f716?q=80&w=1200&auto=format&fit=crop"
          alt="Venta de propiedad"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-bl from-[#060D1F]/90 to-[#1A2F5A]/60" />
        <div className="absolute inset-0 flex flex-col justify-center items-end pr-10 md:pr-16 pl-24">
          <div className={`text-right transition-all duration-500 ${hovered === 'right' ? '-translate-x-2' : ''}`}>
            <TrendingUp className="w-8 h-8 text-[#C9A84C] mb-4 ml-auto" />
            <p className="font-sans text-[#C9A84C] text-xs font-semibold tracking-[0.2em] uppercase mb-2">
              02
            </p>
            <h2 className="font-serif font-black text-white text-2xl md:text-4xl leading-tight mb-4">
              Quiero<br />vender
            </h2>
            <p className="font-sans text-white/60 text-sm max-w-xs leading-relaxed mb-6 ml-auto">
              Precio justo basado en análisis de mercado real y promoción en los canales correctos.
            </p>
            <Link
              to="/solicita-inmueble"
              id="servicio-vender-btn"
              className="inline-flex items-center gap-2 px-6 py-2.5 border border-[#C9A84C]/50 text-[#C9A84C] hover:bg-[#C9A84C] hover:text-[#060D1F] rounded-full font-sans font-semibold text-sm transition-all"
            >
              Hablemos
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiciosRangel;
