import { Link } from 'react-router-dom';
import { Bed, Bath, Square, Car, MapPin } from 'lucide-react';
import { CBFProperty, formatPrice } from '@/lib/cbf';

interface PropertyCardProps {
  property: CBFProperty;
  variant?: 'default' | 'compact';
}

const PropertyCard = ({ property, variant = 'default' }: PropertyCardProps) => {
  const image = property.imagenes_propiedades?.[0]?.image_url
    ?? 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=800&auto=format&fit=crop';
  const badge = property.id_tipo_accion === 2 ? 'Renta' : 'Venta';
  const location = [property.colonia, property.direccion].filter(Boolean)[0] ?? 'Saltillo, Coah.';

  if (variant === 'compact') {
    return (
      <Link
        to={`/properties/${property.id}`}
        className="group flex gap-3 p-3 rounded-2xl bg-[#0F1E3D] border border-white/10 hover:border-[#C9A84C]/40 transition-all duration-300"
      >
        <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0">
          <img
            src={image}
            alt={property.nombre}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </div>
        <div className="flex-1 min-w-0">
          <span className="text-[10px] text-[#C9A84C] font-sans font-medium uppercase tracking-wider">{badge}</span>
          <p className="font-serif font-semibold text-white text-sm truncate">{property.nombre}</p>
          <p className="font-sans text-xs text-white/50 truncate">{location}</p>
          <p className="font-serif font-bold text-[#C9A84C] text-sm mt-1">{formatPrice(property.precio)}</p>
        </div>
      </Link>
    );
  }

  return (
    <Link
      to={`/properties/${property.id}`}
      className="group block rounded-3xl overflow-hidden bg-[#0F1E3D] border border-white/10 hover:border-[#C9A84C]/30 transition-all duration-300 hover:shadow-[0_8px_40px_rgba(201,168,76,0.15)] hover:-translate-y-1"
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={image}
          alt={property.nombre}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F1E3D]/60 to-transparent" />
        <span className="absolute top-3 left-3 px-3 py-1 bg-[#C9A84C] text-[#060D1F] text-[10px] font-sans font-bold uppercase tracking-wider rounded-full">
          {badge}
        </span>
      </div>

      {/* Content */}
      <div className="p-5">
        <p className="font-serif font-bold text-white text-lg leading-snug mb-1 truncate">
          {property.nombre}
        </p>
        {location && (
          <p className="flex items-center gap-1 font-sans text-xs text-white/50 mb-3">
            <MapPin className="w-3 h-3 text-[#C9A84C]" />
            {location}
          </p>
        )}

        {/* Stats */}
        <div className="flex items-center gap-4 mb-4 py-3 border-t border-white/8">
          {property.habitaciones != null && (
            <span className="flex items-center gap-1 font-sans text-xs text-white/60">
              <Bed className="w-3.5 h-3.5 text-[#C9A84C]" />
              {property.habitaciones}
            </span>
          )}
          {property.banios != null && (
            <span className="flex items-center gap-1 font-sans text-xs text-white/60">
              <Bath className="w-3.5 h-3.5 text-[#C9A84C]" />
              {property.banios}
            </span>
          )}
          {property.area != null && (
            <span className="flex items-center gap-1 font-sans text-xs text-white/60">
              <Square className="w-3.5 h-3.5 text-[#C9A84C]" />
              {property.area} m²
            </span>
          )}
          {property.estacionamientos != null && (
            <span className="flex items-center gap-1 font-sans text-xs text-white/60">
              <Car className="w-3.5 h-3.5 text-[#C9A84C]" />
              {property.estacionamientos}
            </span>
          )}
        </div>

        <p className="font-serif font-bold text-[#C9A84C] text-xl">
          {formatPrice(property.precio)}
        </p>
      </div>
    </Link>
  );
};

export default PropertyCard;
