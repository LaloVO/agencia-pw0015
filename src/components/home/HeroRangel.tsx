import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ChevronDown } from 'lucide-react';
import { useSiteUser } from '@/hooks/useSiteUser';

// P1 — Full-Bleed Cinematic Nocturno
// Imagen de ciudad nocturna de Saltillo como fondo total
// Texto centrado anclado al tercio inferior
// Buscador horizontal glassmorphic

const HeroRangel = () => {
  const { user } = useSiteUser();
  const navigate = useNavigate();
  const [tipo, setTipo] = useState<'comprar' | 'rentar'>('comprar');
  const [query, setQuery] = useState('');
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  const handleSearch = () => {
    navigate('/mapa');
  };

  return (
    <section
      id="inicio"
      ref={ref}
      className="relative h-screen w-full overflow-hidden"
    >
      {/* Fondo — ciudad nocturna de Saltillo / Cerro de la Silla */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?q=80&w=2070&auto=format&fit=crop"
          alt="Vista nocturna de Saltillo"
          className="w-full h-full object-cover scale-105"
          style={{ objectPosition: 'center 40%' }}
        />
      </div>

      {/* Gradientes superpuestos */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#060D1F] via-[#0F1E3D]/40 to-[#0F1E3D]/20" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#060D1F]/30 via-transparent to-transparent" />

      {/* Contenido — anclado al tercio inferior */}
      <div
        className={`absolute bottom-0 left-0 right-0 pb-20 px-6 md:px-12 transition-all duration-1000 ease-out ${
          visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="max-w-4xl mx-auto">
          {/* Nombre del asesor (solo si disponible desde API) */}
          <p className="font-sans text-[#C9A84C] text-sm font-medium tracking-[0.25em] uppercase mb-3">
            {user?.nombre_usuario ?? 'Héctor Rangel'} · Saltillo, Coahuila
          </p>

          {/* Headline — sin badge, sin pill */}
          <h1 className="font-serif font-black text-white text-4xl md:text-6xl lg:text-7xl leading-[1.05] mb-3">
            Renta · Venta<br />
            <span className="text-gold-gradient">· Inversión</span>
          </h1>

          <p className="font-sans text-white/60 text-base md:text-lg mb-8 max-w-lg">
            Encuentra tu próxima propiedad en Saltillo con quien conoce cada colonia.
          </p>

          {/* Buscador glassmorphic horizontal */}
          <div className="flex flex-col sm:flex-row gap-0 sm:gap-0 max-w-2xl">
            {/* Toggle Comprar/Rentar */}
            <div className="flex rounded-t-2xl sm:rounded-l-2xl sm:rounded-tr-none overflow-hidden border border-white/15 border-b-0 sm:border-b sm:border-r-0">
              <button
                id="hero-tipo-comprar"
                onClick={() => setTipo('comprar')}
                className={`flex-1 px-5 py-3 text-sm font-sans font-semibold transition-all ${
                  tipo === 'comprar'
                    ? 'bg-[#C9A84C] text-[#060D1F]'
                    : 'bg-white/5 text-white/60 hover:bg-white/10'
                }`}
              >
                Comprar
              </button>
              <button
                id="hero-tipo-rentar"
                onClick={() => setTipo('rentar')}
                className={`flex-1 px-5 py-3 text-sm font-sans font-semibold transition-all ${
                  tipo === 'rentar'
                    ? 'bg-[#C9A84C] text-[#060D1F]'
                    : 'bg-white/5 text-white/60 hover:bg-white/10'
                }`}
              >
                Rentar
              </button>
            </div>

            {/* Input de búsqueda */}
            <div className="flex flex-1 backdrop-blur-xl bg-white/8 border border-white/15 rounded-b-2xl sm:rounded-r-2xl sm:rounded-bl-none overflow-hidden">
              <input
                id="hero-search-input"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                placeholder="Colonia, zona o tipo de propiedad..."
                className="flex-1 px-4 py-3.5 bg-transparent text-white placeholder-white/40 text-sm font-sans outline-none"
              />
              <button
                id="hero-search-btn"
                onClick={handleSearch}
                className="px-5 bg-[#C9A84C] hover:bg-[#B8922A] text-[#060D1F] transition-colors"
                aria-label="Buscar"
              >
                <Search className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 right-8 flex flex-col items-center gap-1 text-white/30 animate-float">
        <ChevronDown className="w-5 h-5" />
      </div>
    </section>
  );
};

export default HeroRangel;
