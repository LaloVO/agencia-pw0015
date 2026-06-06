import { Helmet } from 'react-helmet-async';
import { useSiteUser } from '@/hooks/useSiteUser';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AgentHero from '@/components/home/AgentHero';
import AgentStats from '@/components/home/AgentStats';
import AgentServicios from '@/components/home/AgentServicios';
import AgentPropiedades from '@/components/home/AgentPropiedades';
import AgentPerfil from '@/components/home/AgentPerfil';
import AgentContacto from '@/components/home/AgentContacto';

const Index = () => {
  const { user } = useSiteUser();

  return (
    <>
      <Helmet>
        <title>
          {user?.nombre_usuario ?? 'Asesor Demo'} — Asesor Inmobiliario en Saltillo
        </title>
        <meta
          name="description"
          content="Renta, venta e inversión inmobiliaria en Saltillo, Coahuila. Asesor Demo, tu asesor de confianza con más de 10 años en el mercado local."
        />
      </Helmet>

      <Navbar />

      <main>
        {/* P1 — Full-bleed cinematic nocturno */}
        <AgentHero />

        {/* P3 — 4-stat strip horizontal */}
        <AgentStats />

        {/* P8 — Diagonal interactiva Compradores / Vendedores */}
        <AgentServicios />

        {/* P4 — Bento grid de propiedades */}
        <AgentPropiedades />

        {/* P5 — Immersive background perfil asesor */}
        <AgentPerfil />

        {/* Formulario de contacto glassmorphic */}
        <AgentContacto />
      </main>

      <Footer />
    </>
  );
};

export default Index;
