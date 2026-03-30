import { ChevronDown, MapPin, Users } from 'lucide-react';
import type { Viaje } from '@/types';

interface HeroSectionProps {
  viaje: Viaje;
  onScrollToContent: () => void;
}

export function HeroSection({ viaje, onScrollToContent }: HeroSectionProps) {
  const formatFecha = (fecha: string) => {
    return new Date(fecha).toLocaleDateString('es-ES', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  return (
    <section 
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Imagen de fondo */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${viaje.imagenHero})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/70" />
      </div>

      {/* Contenido */}
      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        {/* Badge tipo de viaje */}
        <div className="mb-6">
          <span className={`
            inline-block px-4 py-1.5 rounded-full text-sm font-medium uppercase tracking-wide
            ${viaje.tipo === 'novios' ? 'bg-pink-500' : ''}
            ${viaje.tipo === 'familia' ? 'bg-green-500' : ''}
            ${viaje.tipo === 'pareja' ? 'bg-rose-500' : ''}
            ${viaje.tipo === 'grupo' ? 'bg-orange-500' : ''}
            ${viaje.tipo === 'individual' ? 'bg-purple-500' : ''}
            ${viaje.tipo === 'amedida' ? 'bg-[#00ADB9]' : ''}
          `}>
            {viaje.tipo === 'novios' && 'Viaje de Novios'}
            {viaje.tipo === 'familia' && 'Viaje en Familia'}
            {viaje.tipo === 'pareja' && 'Viaje de Pareja'}
            {viaje.tipo === 'grupo' && 'Viaje de Grupo'}
            {viaje.tipo === 'individual' && 'Viaje Individual'}
            {viaje.tipo === 'amedida' && 'Viaje a Medida'}
          </span>
        </div>

        {/* Título */}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight">
          {viaje.titulo}
        </h1>

        {/* Destinos */}
        <div className="flex items-center justify-center gap-2 text-lg md:text-xl mb-8">
          <MapPin className="w-5 h-5" />
          <span>{viaje.destinos.join(' • ')}</span>
        </div>

        {/* Info del viaje (solo viajeros, sin duración) */}
        <div className="flex flex-wrap items-center justify-center gap-6 mb-10 text-sm md:text-base">
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5" />
            <span>
              {viaje.numViajeros}{' '}
              {viaje.numViajeros === 1 ? 'viajero' : 'viajeros'}
            </span>
          </div>
        </div>

        {/* Fechas */}
        <p className="text-lg mb-10 opacity-90">
          {formatFecha(viaje.fechaInicio)} - {formatFecha(viaje.fechaFin)}
        </p>

        {/* CTA */}
        <button
          onClick={onScrollToContent}
          className="inline-flex items-center gap-2 px-8 py-4 bg-[#00ADB9] hover:bg-[#008A93] text-white rounded-full font-semibold text-lg transition-all duration-300 hover:transform hover:scale-105 hover:shadow-lg"
        >
          Descubrir el viaje
          <ChevronDown className="w-5 h-5 animate-bounce" />
        </button>

        {/* Referencia */}
        <p className="mt-8 text-sm opacity-60">
          Ref: {viaje.referencia}
        </p>
      </div>

      {/* Logo en esquina */}
      <div className="absolute top-6 right-6 z-20 hidden md:block">
        <div className="bg-white/10 backdrop-blur-sm rounded-lg px-4 py-2">
          <span className="text-white font-bold">EVVI</span>
        </div>
      </div>
    </section>
  );
}
