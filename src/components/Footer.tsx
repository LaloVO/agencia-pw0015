import { Link } from 'react-router-dom';
import { MapPin, Phone, Instagram, Facebook } from 'lucide-react';
import { useSiteUser } from '@/hooks/useSiteUser';

const Footer = () => {
  const { user } = useSiteUser();
  const tel = user?.telefono_usuario ?? '844-133-6222';
  const telClean = tel.replace(/\D/g, '');

  return (
    <footer className="bg-[#060D1F] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-[#C9A84C] flex items-center justify-center">
                <MapPin className="w-4 h-4 text-[#060D1F]" />
              </div>
              <div>
                <span className="font-serif font-bold text-sm text-white tracking-widest uppercase block leading-none">
                  {user?.nombre_usuario ?? 'Héctor Rangel'}
                </span>
                <span className="text-[10px] text-[#C9A84C] tracking-[0.15em] uppercase font-sans">
                  Asesor Inmobiliario
                </span>
              </div>
            </div>
            <p className="font-sans text-sm text-white/50 leading-relaxed max-w-xs">
              Renta, venta e inversión inmobiliaria en Saltillo y zona metropolitana de Coahuila.
            </p>
          </div>

          {/* Nav links */}
          <div>
            <h3 className="font-serif font-semibold text-white text-sm uppercase tracking-widest mb-4">
              Navegación
            </h3>
            <ul className="space-y-2">
              {[
                { label: 'Inicio', href: '/' },
                { label: 'Mapa de propiedades', href: '/mapa' },
                { label: 'Solicita tu inmueble', href: '/solicita-inmueble' },
              ].map((l) => (
                <li key={l.href}>
                  <Link
                    to={l.href}
                    className="font-sans text-sm text-white/50 hover:text-[#C9A84C] transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif font-semibold text-white text-sm uppercase tracking-widest mb-4">
              Contacto
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={`tel:${telClean}`}
                  className="flex items-center gap-2 font-sans text-sm text-white/60 hover:text-[#C9A84C] transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  {tel}
                </a>
              </li>
              <li className="flex items-center gap-3 pt-2">
                <a
                  href="https://www.facebook.com/profile.php?id=100077683424220"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#C9A84C] hover:text-[#060D1F] text-white/60 transition-all"
                  aria-label="Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-6" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-2">
          <p className="font-sans text-xs text-white/30">
            © {new Date().getFullYear()} {user?.nombre_usuario ?? 'Héctor Rangel'} — Todos los derechos reservados
          </p>
          <p className="font-sans text-xs text-white/20">
            Saltillo, Coahuila, México
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
