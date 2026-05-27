import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, MapPin } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Inicio', href: '/#inicio' },
  { label: 'Servicios', href: '/#servicios' },
  { label: 'Propiedades', href: '/mapa' },
  { label: 'Sobre mí', href: '/#perfil' },
  { label: 'Contacto', href: '/#contacto' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setOpen(false);
    if (href.startsWith('/#')) {
      const hash = href.slice(1);
      if (location.pathname !== '/') {
        navigate('/');
        setTimeout(() => {
          document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      } else {
        document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate(href);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'py-2'
          : 'py-4'
      }`}
    >
      <div
        className={`mx-auto transition-all duration-500 ${
          scrolled
            ? 'max-w-[92%] rounded-full px-6 py-3 backdrop-blur-xl bg-[#060D1F]/80 border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.5)]'
            : 'max-w-7xl px-6 py-2 bg-transparent'
        }`}
      >
        <nav className="flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => handleNavClick('/#inicio')}
            className="flex items-center gap-2 group"
          >
            <div className="w-8 h-8 rounded-full bg-[#C9A84C] flex items-center justify-center shadow-gold">
              <MapPin className="w-4 h-4 text-[#060D1F]" />
            </div>
            <div className="text-left">
              <span className="font-serif font-bold text-sm text-white tracking-widest uppercase block leading-none">
                Héctor Rangel
              </span>
              <span className="text-[10px] text-[#C9A84C] tracking-[0.15em] uppercase font-sans">
                Asesor Inmobiliario
              </span>
            </div>
          </button>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <button
                  onClick={() => handleNavClick(link.href)}
                  className="px-4 py-2 text-sm font-sans font-medium text-white/70 hover:text-white hover:bg-white/8 rounded-full transition-all duration-200"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>

          {/* CTA desktop */}
          <a
            href="https://wa.me/528441336222?text=Hola%20H%C3%A9ctor,%20me%20interesa%20una%20propiedad"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex items-center gap-2 px-5 py-2.5 bg-[#C9A84C] hover:bg-[#B8922A] text-[#060D1F] text-sm font-sans font-semibold rounded-full transition-all duration-200 shadow-gold"
          >
            844-133-6222
          </a>

          {/* Mobile hamburger */}
          <button
            id="navbar-menu-toggle"
            onClick={() => setOpen(!open)}
            className="md:hidden w-9 h-9 flex items-center justify-center rounded-full bg-white/10 text-white"
            aria-label="Abrir menú"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </nav>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden mt-2 mx-4 rounded-2xl backdrop-blur-xl bg-[#0F1E3D]/95 border border-white/10 shadow-elegant p-4">
          <ul className="flex flex-col gap-1 mb-4">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <button
                  onClick={() => handleNavClick(link.href)}
                  className="w-full text-left px-4 py-3 text-sm font-sans text-white/80 hover:text-white hover:bg-white/8 rounded-xl transition-all"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
          <a
            href="https://wa.me/528441336222?text=Hola%20H%C3%A9ctor,%20me%20interesa%20una%20propiedad"
            target="_blank"
            rel="noopener noreferrer"
            className="block text-center py-3 bg-[#C9A84C] text-[#060D1F] font-sans font-semibold text-sm rounded-full"
          >
            Contactar — 844-133-6222
          </a>
        </div>
      )}
    </header>
  );
};

export default Navbar;
