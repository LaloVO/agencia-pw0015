import { useEffect, useRef, useState } from 'react';

// P3 — Horizontal 4-Stat Strip
// Fondo oscuro azul, números grandes dorados, sin imagen

const STATS = [
  { value: '10+', label: 'Años en el mercado' },
  { value: '200+', label: 'Propiedades gestionadas' },
  { value: '3', label: 'Servicios: Renta · Venta · Inversión' },
  { value: '100%', label: 'Acompañamiento en el proceso' },
];

const StatsRangel = () => {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={ref} id="servicios" className="bg-[#060D1F] py-16 md:py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/8">
          {STATS.map((stat, i) => (
            <div
              key={stat.label}
              className={`px-6 md:px-10 text-center transition-all duration-700 ease-out ${
                visible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              <p className="font-serif font-black text-4xl md:text-6xl text-[#C9A84C] leading-none mb-2">
                {stat.value}
              </p>
              <p className="font-sans text-xs text-white/40 uppercase tracking-widest leading-snug">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsRangel;
