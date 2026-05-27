import { Helmet } from 'react-helmet-async';
import { useSiteUser } from '@/hooks/useSiteUser';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import HeroRangel from '@/components/home/HeroRangel';
import StatsRangel from '@/components/home/StatsRangel';
import ServiciosRangel from '@/components/home/ServiciosRangel';
import PropiedadesRangel from '@/components/home/PropiedadesRangel';
import PerfilRangel from '@/components/home/PerfilRangel';
import ContactoRangel from '@/components/home/ContactoRangel';

const Index = () => {
  const { user } = useSiteUser();

  return (
    <>
      <Helmet>
        <title>
          {user?.nombre_usuario ?? 'Héctor Rangel'} — Asesor Inmobiliario en Saltillo
        </title>
        <meta
          name="description"
          content="Renta, venta e inversión inmobiliaria en Saltillo, Coahuila. Héctor Rangel, tu asesor de confianza con más de 10 años en el mercado local."
        />
      </Helmet>

      <Navbar />

      <main>
        {/* P1 — Full-bleed cinematic nocturno */}
        <HeroRangel />

        {/* P3 — 4-stat strip horizontal */}
        <StatsRangel />

        {/* P8 — Diagonal interactiva Compradores / Vendedores */}
        <ServiciosRangel />

        {/* P4 — Bento grid de propiedades */}
        <PropiedadesRangel />

        {/* P5 — Immersive background perfil asesor */}
        <PerfilRangel />

        {/* Formulario de contacto glassmorphic */}
        <ContactoRangel />
      </main>

      <Footer />
    </>
  );
};

export default Index;
