import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useProperties } from '@/hooks/useProperties';
import PropertyCard from '@/components/PropertyCard';

// P4 — Bento Grid de Propiedades
// 1 grande (col-span-2 row-span-2) + tarjetas normales al costado

const PropiedadesRangel = () => {
  const { properties, isLoading } = useProperties({ limit: 5 });
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={ref} className="bg-[#0F1E3D] py-20 md:py-28" id="propiedades">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div
          className={`flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div>
            <p className="font-sans text-[#C9A84C] text-xs font-semibold tracking-[0.2em] uppercase mb-2">
              Portafolio activo
            </p>
            <h2 className="font-serif font-black text-white text-3xl md:text-5xl leading-tight">
              Propiedades<br />disponibles
            </h2>
          </div>
          <Link
            to="/mapa"
            id="ver-todas-propiedades-btn"
            className="inline-flex items-center gap-2 px-6 py-3 border border-[#C9A84C]/40 text-[#C9A84C] hover:bg-[#C9A84C] hover:text-[#060D1F] rounded-full font-sans font-semibold text-sm transition-all duration-300 whitespace-nowrap"
          >
            Ver todas
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Bento Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 h-96 animate-pulse">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className={`bg-[#1A2F5A] rounded-3xl ${i === 0 ? 'md:col-span-2 md:row-span-2' : ''}`}
              />
            ))}
          </div>
        ) : properties.length === 0 ? (
          <div className="text-center py-20 text-white/40 font-sans">
            Cargando propiedades...
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-[260px] gap-4">
            {properties.slice(0, 1).map((p) => (
              <div
                key={p.id}
                className={`md:col-span-2 md:row-span-2 transition-all duration-700 ${
                  visible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                }`}
                style={{ transitionDelay: '0ms' }}
              >
                <PropertyCard property={p} />
              </div>
            ))}
            {properties.slice(1, 5).map((p, i) => (
              <div
                key={p.id}
                className={`transition-all duration-700 ${
                  visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${(i + 1) * 100}ms` }}
              >
                <PropertyCard property={p} />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default PropiedadesRangel;
