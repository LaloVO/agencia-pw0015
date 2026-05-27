import { useState, useMemo } from 'react';
import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import PropertyFilters, { Filters, DEFAULT_FILTERS } from '@/components/map/PropertyFilters';
import PropertyMap from '@/components/map/PropertyMap';
import PropertyCard from '@/components/PropertyCard';
import { useProperties } from '@/hooks/useProperties';
import { useSiteUser } from '@/hooks/useSiteUser';

const MapPage = () => {
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const { properties, isLoading } = useProperties({ limit: 100 });
  const { site, user } = useSiteUser();

  // Token desde useSiteUser() — NUNCA desde import.meta.env directo
  const mapboxToken = (
    site?.platform_config?.mapbox_token ||
    import.meta.env.VITE_MAPBOX_ACCESS_TOKEN ||
    ""
  ).trim();

  const filtered = useMemo(() => {
    return properties.filter((p) => {
      if (filters.priceRange[0] > 0 && p.precio < filters.priceRange[0]) return false;
      if (filters.priceRange[1] < 500_000_000 && p.precio > filters.priceRange[1]) return false;
      if (filters.types.length > 0) {
        const tipo = (p.tipo ?? '').toLowerCase();
        if (!filters.types.some((t) => tipo.includes(t))) return false;
      }
      if (filters.bedrooms !== null && (p.habitaciones ?? 0) < filters.bedrooms) return false;
      return true;
    });
  }, [properties, filters]);

  const mapProperties = useMemo(
    () =>
      filtered
        .filter((p) => p.latitud != null && p.longitud != null)
        .map((p) => ({
          id: p.id,
          title: p.nombre,
          location: p.colonia ?? '',
          area: p.colonia ?? '',
          price: new Intl.NumberFormat('es-MX', {
            style: 'currency',
            currency: 'MXN',
            maximumFractionDigits: 0,
          }).format(p.precio),
          priceValue: p.precio,
          image: p.imagenes_propiedades?.[0]?.image_url ?? '',
          bedrooms: p.habitaciones ?? 0,
          bathrooms: p.banios ?? 0,
          sqm: p.area ?? 0,
          type: (p.tipo ?? 'casa') as 'casa' | 'departamento' | 'penthouse' | 'terreno',
          coordinates: { lat: p.latitud!, lng: p.longitud! },
        })),
    [filtered]
  );

  return (
    <>
      <Helmet>
        <title>
          Mapa de Propiedades | {user?.nombre_usuario ?? 'Héctor Rangel'}
        </title>
        <meta
          name="description"
          content="Explora el catálogo de propiedades en el mapa interactivo. Filtra por precio, tipo y número de habitaciones en Saltillo, Coahuila."
        />
      </Helmet>

      <Navbar />

      {/* pt-[72px] — navbar es fixed h-[72px] */}
      <main className="pt-[72px] h-screen flex overflow-hidden bg-[#0F1E3D]">
        {/* Columna del mapa */}
        <div className="relative flex-1 min-w-0">
          <div className="absolute top-4 left-4 z-10">
            <PropertyFilters
              filters={filters}
              onFiltersChange={setFilters}
              resultCount={filtered.length}
            />
          </div>
          <PropertyMap properties={mapProperties} mapboxToken={mapboxToken} />
        </div>

        {/* Sidebar de propiedades */}
        <aside className="hidden lg:flex flex-col w-96 border-l border-white/10 bg-[#060D1F] shrink-0 overflow-hidden">
          <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between">
            <div>
              <h1 className="font-serif font-bold text-white text-lg">Propiedades</h1>
              <p className="text-xs text-white/40 font-sans mt-0.5">
                {isLoading ? 'Cargando…' : `${filtered.length} resultado${filtered.length !== 1 ? 's' : ''}`}
              </p>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {filtered.map((p) => (
              <PropertyCard key={p.id} property={p} variant="compact" />
            ))}

            {!isLoading && filtered.length === 0 && (
              <div className="text-center py-16">
                <p className="font-serif text-white/40 text-base">Sin resultados</p>
                <p className="text-xs text-white/30 font-sans mt-2">Ajusta los filtros</p>
              </div>
            )}
          </div>
        </aside>
      </main>
    </>
  );
};

export default MapPage;
