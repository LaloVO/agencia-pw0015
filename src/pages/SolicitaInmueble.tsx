import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FormularioMultiStep from "@/components/home/FormularioMultiStep";
import { useSiteUser } from "@/hooks/useSiteUser";
import { useEffect, useState } from "react";

export default function SolicitaInmueble() {
  const { user } = useSiteUser();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <>
      <Helmet>
        <title>Búsqueda Inteligente Inmobiliaria | {user?.nombre_usuario ?? "Héctor Rangel"}</title>
        <meta
          name="description"
          content="Define tu perfil de búsqueda inmobiliaria en Saltillo. Héctor Rangel, asesor de confianza, encuentra propiedades exclusivas que se ajustan a tu presupuesto y estilo de vida."
        />
      </Helmet>

      <div className="bg-gradient-to-b from-[#0F1E3D] via-[#09142A] to-[#060D1F] min-h-screen text-white relative overflow-hidden">
        {/* Luces radiales de fondo (Ambient Glows) */}
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-[#C9A84C]/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[20%] right-[-10%] w-[600px] h-[600px] bg-[#1A2F5A]/20 rounded-full blur-[150px] pointer-events-none" />

        <Navbar />

        <main className={`relative z-10 pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto transition-all duration-1000 transform ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          
          {/* Encabezado Editorial Premium */}
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
            <span className="font-sans text-[#C9A84C] text-xs font-bold tracking-[0.25em] uppercase block">
              Servicio de Búsqueda Inteligente
            </span>
            <h1 className="font-serif font-extrabold text-white text-3xl sm:text-4xl md:text-5xl tracking-tight leading-tight">
              Encuentra Tu Propiedad <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#E8ECF4] to-[#C9A84C]">
                Ideal en Saltillo
              </span>
            </h1>
            <p className="font-sans text-white/50 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed pt-2">
              Cuéntame sobre tus necesidades, estilo de vida y presupuesto. 
              Te acompañaré a encontrar la propiedad ideal de manera ágil y profesional.
            </p>
          </div>

          {/* Wrapper Liquid-Glass Premium para el Formulario MultiStep */}
          <div className="max-w-4xl mx-auto relative group">
            {/* Borde sutil y brillo perimetral */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-[#C9A84C]/20 to-blue-500/10 rounded-3xl blur opacity-30 group-hover:opacity-50 transition duration-1000" />
            
            {/* Contenedor principal de vidrio líquido */}
            <div className="relative backdrop-blur-2xl bg-[#060D1F]/60 border border-white/10 shadow-[0_24px_60px_rgba(0,0,0,0.5)] rounded-3xl p-6 sm:p-10 md:p-12 overflow-hidden">
              
              {/* Barra superior de acento dorado */}
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-[#C9A84C]/60 to-transparent" />

              {/* Formulario — Lógica Category A intacta */}
              <FormularioMultiStep />
            </div>
          </div>

        </main>

        <Footer />
      </div>
    </>
  );
}
