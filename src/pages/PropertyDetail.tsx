import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, Bed, Bath, Square, Car, MapPin, MessageCircle, Sparkles } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { fetchProperty, formatPrice } from '@/lib/cbf';
import { useSiteUser } from '@/hooks/useSiteUser';

const PropertyDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { user } = useSiteUser();

  const { data: property, isLoading, error } = useQuery({
    queryKey: ['property', id],
    queryFn: () => fetchProperty(id!),
    enabled: !!id,
  });

  const whatsappNumber = user?.telefono_usuario?.replace(/\D/g, '') ?? '528441336222';
  const whatsappMsg = property
    ? encodeURIComponent(`Hola Asesor Demo, me interesa la propiedad: ${property.nombre}`)
    : '';
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMsg}`;

  if (isLoading) {
    return (
      <>
        <Navbar />
        <main className="pt-24 min-h-screen bg-[#0F1E3D] px-6 md:px-12 max-w-7xl mx-auto animate-pulse">
          <div className="h-8 bg-white/10 rounded-xl w-1/3 mb-8" />
          <div className="aspect-video bg-white/10 rounded-3xl mb-8" />
          <div className="h-10 bg-white/10 rounded-xl w-1/2 mb-4" />
          <div className="h-4 bg-white/10 rounded-xl w-1/3" />
        </main>
        <Footer />
      </>
    );
  }

  if (error || !property) {
    return (
      <>
        <Navbar />
        <main className="pt-24 min-h-screen bg-[#0F1E3D] flex items-center justify-center">
          <div className="text-center">
            <p className="font-serif text-2xl text-white/40 mb-4">Propiedad no encontrada</p>
            <Link to="/mapa" className="text-sm text-[#C9A84C] underline hover:text-[#E8C96A] transition-colors">
              Ver todas las propiedades
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const images = property.imagenes_propiedades ?? [];
  const mainImage = images[0]?.image_url
    ?? 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1200&auto=format&fit=crop';
  const badge = property.id_tipo_accion === 2 ? 'Renta' : 'Venta';
  const location = [property.colonia, property.direccion].filter(Boolean).join(', ');

  return (
    <>
      <Helmet>
        <title>{property.nombre} | {user?.nombre_usuario ?? 'Asesor Demo'}</title>
        <meta name="description" content={property.descripcion ?? property.nombre} />
      </Helmet>

      <Navbar />

      <main className="pt-20 min-h-screen bg-[#0F1E3D]">
        {/* Back */}
        <div className="px-6 md:px-12 py-6 max-w-7xl mx-auto">
          <Link
            to="/mapa"
            className="inline-flex items-center gap-2 text-sm text-white/40 hover:text-[#C9A84C] transition-colors font-sans"
          >
            <ArrowLeft className="w-4 h-4" />
            Volver al mapa
          </Link>
        </div>

        {/* Images — grid editorial */}
        <div className="px-6 md:px-12 max-w-7xl mx-auto mb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 rounded-3xl overflow-hidden">
            <div className="aspect-[4/3] md:aspect-auto md:row-span-2 overflow-hidden">
              <img
                src={mainImage}
                alt={property.nombre}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            {images.slice(1, 3).map((img, i) => (
              <div key={i} className="aspect-[4/3] overflow-hidden">
                <img
                  src={img.image_url}
                  alt={`${property.nombre} ${i + 2}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="px-6 md:px-12 max-w-7xl mx-auto pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Detalles */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 bg-[#C9A84C] text-[#060D1F] text-xs font-sans font-bold uppercase tracking-wider rounded-full">
                  {badge}
                </span>
                {property.tipo && (
                  <span className="px-3 py-1 bg-white/10 text-white/60 text-xs font-sans rounded-full capitalize">
                    {property.tipo}
                  </span>
                )}
              </div>

              <h1 className="font-serif font-black text-white text-3xl md:text-4xl mb-3">
                {property.nombre}
              </h1>

              {location && (
                <p className="flex items-center gap-1.5 text-white/40 font-sans text-sm mb-6">
                  <MapPin className="w-4 h-4 text-[#C9A84C]" />
                  {location}
                </p>
              )}

              {/* Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
                {property.habitaciones != null && (
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-4 text-center">
                    <Bed className="w-5 h-5 mx-auto mb-1 text-[#C9A84C]" />
                    <p className="font-serif font-bold text-white text-xl">{property.habitaciones}</p>
                    <p className="text-xs text-white/40 font-sans">Recámaras</p>
                  </div>
                )}
                {property.banios != null && (
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-4 text-center">
                    <Bath className="w-5 h-5 mx-auto mb-1 text-[#C9A84C]" />
                    <p className="font-serif font-bold text-white text-xl">{property.banios}</p>
                    <p className="text-xs text-white/40 font-sans">Baños</p>
                  </div>
                )}
                {property.area != null && (
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-4 text-center">
                    <Square className="w-5 h-5 mx-auto mb-1 text-[#C9A84C]" />
                    <p className="font-serif font-bold text-white text-xl">{property.area}</p>
                    <p className="text-xs text-white/40 font-sans">m²</p>
                  </div>
                )}
                {property.estacionamientos != null && (
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-4 text-center">
                    <Car className="w-5 h-5 mx-auto mb-1 text-[#C9A84C]" />
                    <p className="font-serif font-bold text-white text-xl">{property.estacionamientos}</p>
                    <p className="text-xs text-white/40 font-sans">Estacionamientos</p>
                  </div>
                )}
              </div>

              {property.descripcion && (
                <div>
                  <h2 className="font-serif font-bold text-white text-xl mb-3">Descripción</h2>
                  <p className="font-sans text-white/50 leading-relaxed whitespace-pre-line">
                    {property.descripcion}
                  </p>
                </div>
              )}
            </div>

            {/* Contact card */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-6 shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
                <p className="font-serif font-black text-[#C9A84C] text-3xl mb-1">
                  {formatPrice(property.precio)}
                </p>
                <p className="text-xs text-white/40 font-sans mb-6">
                  {badge === 'Renta' ? 'por mes' : 'precio total'}
                </p>

                {user && (
                  <div className="flex items-center gap-3 mb-6 pb-6 border-b border-white/10">
                    {user.imagen_perfil_usuario ? (
                      <img
                        src={user.imagen_perfil_usuario}
                        alt={user.nombre_usuario}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-full bg-[#C9A84C] flex items-center justify-center font-serif font-bold text-[#060D1F] text-lg">
                        {user.nombre_usuario[0]}
                      </div>
                    )}
                    <div>
                      <p className="font-sans font-semibold text-white text-sm">{user.nombre_usuario}</p>
                      <p className="font-sans text-xs text-white/40">Asesor Inmobiliario</p>
                    </div>
                  </div>
                )}

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="detail-whatsapp-btn"
                  className="flex items-center justify-center gap-2 w-full py-3.5 bg-[#25D366] hover:bg-[#1ebe5d] text-white rounded-full font-sans font-semibold text-sm transition-colors mb-3"
                >
                  <MessageCircle className="w-4 h-4" />
                  Contactar por WhatsApp
                </a>

                <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent my-4" />

                <div className="space-y-3">
                  <h4 className="font-serif font-bold text-white text-base">¿No es lo que buscas?</h4>
                  <p className="font-sans text-xs text-white/40 leading-relaxed">
                    Cuéntame qué necesitas y busco opciones personalizadas para ti en Saltillo.
                  </p>
                  <Link
                    to="/solicita-inmueble"
                    id="detail-busqueda-inteligente-btn"
                    className="flex items-center justify-center gap-2 w-full py-3 border border-[#C9A84C]/40 text-[#C9A84C] hover:bg-[#C9A84C] hover:text-[#060D1F] rounded-full font-sans font-semibold text-xs transition-all duration-300"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    Búsqueda Inteligente
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default PropertyDetail;
