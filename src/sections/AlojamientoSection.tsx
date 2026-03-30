import { MapPin, Star, Wifi, UtensilsCrossed, Dumbbell, Waves, Coffee, Car, Check } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Viaje } from '@/types';

interface AlojamientoSectionProps {
  viaje: Viaje;
}

const serviciosIconos: Record<string, React.ElementType> = {
  'WiFi': Wifi,
  'Desayuno': Coffee,
  'Gimnasio': Dumbbell,
  'Piscina': Waves,
  'Restaurante': UtensilsCrossed,
  'Parking': Car,
  'Spa': Waves,
  'Ofuro': Waves,
  'Cena tradicional': UtensilsCrossed,
  'Kimono': Check,
};

export function AlojamientoSection({ viaje }: AlojamientoSectionProps) {
  const formatFecha = (fecha: string) => {
    return new Date(fecha).toLocaleDateString('es-ES', {
      day: 'numeric',
      month: 'long'
    });
  };

  const getRegimenColor = (regimen: string) => {
    const colors: Record<string, string> = {
      'AD': 'bg-[#00ADB9]',
      'MP': 'bg-green-500',
      'PC': 'bg-orange-500',
      'TI': 'bg-purple-500'
    };
    return colors[regimen] || 'bg-gray-500';
  };

  return (
    <section id="alojamiento" className="py-16 px-4 md:px-8 lg:px-12 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-10">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Alojamientos</h2>
          <p className="text-gray-600">Hoteles seleccionados para tu estancia</p>
        </div>

        {/* Lista de alojamientos */}
        <div className="space-y-6">
          {viaje.alojamientos.map((alojamiento) => (
            <Card key={alojamiento.id} className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
              <div className="flex flex-col lg:flex-row">
                {/* Imagen */}
                <div className="lg:w-2/5 h-64 lg:h-auto relative">
                  <img 
                    src={alojamiento.imagen} 
                    alt={alojamiento.nombre}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className={`${getRegimenColor(alojamiento.regimen)} text-white`}>
                      {alojamiento.regimen}
                    </Badge>
                  </div>
                </div>

                {/* Contenido */}
                <div className="lg:w-3/5 p-6">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-1">{alojamiento.nombre}</h3>
                      <div className="flex items-center gap-2 text-gray-500">
                        <MapPin className="w-4 h-4" />
                        <span className="text-sm">{alojamiento.destino}</span>
                      </div>
                    </div>
                    {/* Estrellas */}
                    <div className="flex items-center gap-1">
                      {[...Array(alojamiento.categoria)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </div>

                  {/* Descripción */}
                  <p className="text-gray-600 text-sm mb-4">
                    {alojamiento.descripcion}
                  </p>

                  {/* Servicios */}
                  <div className="mb-4">
                    <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">
                      Servicios
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {alojamiento.servicios.map((servicio, i) => {
                        const Icon = serviciosIconos[servicio] || Check;
                        return (
                          <span 
                            key={i}
                            className="inline-flex items-center gap-1 px-3 py-1.5 bg-gray-100 text-gray-700 text-sm rounded-md"
                          >
                            <Icon className="w-4 h-4 text-[#00ADB9]" />
                            {servicio}
                          </span>
                        );
                      })}
                    </div>
                  </div>

                  {/* Info de estancia */}
                  <div className="flex flex-wrap items-center gap-4 p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="text-xs text-gray-500">Entrada</p>
                      <p className="font-medium text-sm">{formatFecha(alojamiento.fechaEntrada)}</p>
                    </div>
                    <div className="text-gray-300">→</div>
                    <div>
                      <p className="text-xs text-gray-500">Salida</p>
                      <p className="font-medium text-sm">{formatFecha(alojamiento.fechaSalida)}</p>
                    </div>
                    <div className="ml-auto text-right">
                      <p className="text-xs text-gray-500">Estancia</p>
                      <p className="font-medium text-[#00ADB9]">
                        {alojamiento.noches} {alojamiento.noches === 1 ? 'noche' : 'noches'}
                      </p>
                    </div>
                  </div>

                  {/* Notas */}
                  {alojamiento.notas && (
                    <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-lg">
                      <p className="text-sm text-amber-800">
                        <span className="font-medium">Nota:</span> {alojamiento.notas}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Leyenda de regímenes */}
        <Card className="mt-8">
          <CardContent className="p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Leyenda de Regímenes</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="flex items-center gap-3">
                <Badge className="bg-[#00ADB9]">AD</Badge>
                <span className="text-sm text-gray-600">Alojamiento y Desayuno</span>
              </div>
              <div className="flex items-center gap-3">
                <Badge className="bg-green-500">MP</Badge>
                <span className="text-sm text-gray-600">Media Pensión</span>
              </div>
              <div className="flex items-center gap-3">
                <Badge className="bg-orange-500">PC</Badge>
                <span className="text-sm text-gray-600">Pensión Completa</span>
              </div>
              <div className="flex items-center gap-3">
                <Badge className="bg-purple-500">TI</Badge>
                <span className="text-sm text-gray-600">Todo Incluido</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
