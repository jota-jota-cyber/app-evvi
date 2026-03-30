import { Clock, MapPin, Hotel, FileText } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Viaje } from '@/types';

interface ResumenSectionProps {
  viaje: Viaje;
}

export function ResumenSection({ viaje }: ResumenSectionProps) {
  const formatFecha = (fecha: string) => {
    return new Date(fecha).toLocaleDateString('es-ES', {
      day: 'numeric',
      month: 'short'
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
    <section id="resumen" className="py-16 px-4 md:px-8 lg:px-12 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-10">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Resumen del Viaje</h2>
          <p className="text-gray-600">Vista general de tu itinerario</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Columna izquierda - Timeline */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-[#00ADB9]" />
                  Itinerario
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="relative">
                  {/* Línea vertical */}
                  <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-[#00ADB9]" />
                  
                  {/* Items del timeline */}
                  <div className="space-y-6">
                    {viaje.alojamientos.map((alojamiento) => (
                      <div key={alojamiento.id} className="relative pl-12">
                        {/* Círculo */}
                        <div className="absolute left-2 top-1 w-5 h-5 rounded-full bg-[#00ADB9] border-4 border-white shadow" />
                        
                        {/* Contenido */}
                        <div className="bg-gray-50 rounded-lg p-4">
                          <div className="flex flex-wrap items-center gap-2 mb-2">
                            <span className="text-sm font-semibold text-[#00ADB9]">
                              {formatFecha(alojamiento.fechaEntrada)} - {formatFecha(alojamiento.fechaSalida)}
                            </span>
                            <Badge className={`${getRegimenColor(alojamiento.regimen)} text-white text-xs`}>
                              {alojamiento.regimen}
                            </Badge>
                          </div>
                          <h4 className="font-semibold text-gray-900">{alojamiento.nombre}</h4>
                          <p className="text-sm text-gray-500 flex items-center gap-1 mt-1">
                            <MapPin className="w-3 h-3" />
                            {alojamiento.destino}
                          </p>
                          <p className="text-sm text-gray-600 mt-2">
                            {alojamiento.noches} {alojamiento.noches === 1 ? 'noche' : 'noches'}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Columna derecha - Info general */}
          <div className="space-y-6">
            {/* Info básica */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-[#00ADB9]" />
                  Datos Básicos
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-500">Duración</span>
                  <span className="font-medium">{viaje.duracionDias} días / {viaje.duracionNoches} noches</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-500">Viajeros</span>
                  <span className="font-medium">{viaje.numViajeros}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-500">Referencia</span>
                  <span className="font-medium text-[#00ADB9]">{viaje.referencia}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-500">Salida</span>
                  <span className="font-medium">{formatFecha(viaje.fechaInicio)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-500">Regreso</span>
                  <span className="font-medium">{formatFecha(viaje.fechaFin)}</span>
                </div>
              </CardContent>
            </Card>

            {/* Destinos */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-[#00ADB9]" />
                  Destinos
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {viaje.destinos.map((destino, index) => (
                    <Badge key={index} variant="secondary" className="text-sm">
                      {destino}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Alojamientos destacados */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Hotel className="w-5 h-5 text-[#00ADB9]" />
                  Alojamientos
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {viaje.alojamientos.map((alojamiento) => (
                  <div key={alojamiento.id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                    <img 
                      src={alojamiento.imagen} 
                      alt={alojamiento.nombre}
                      className="w-16 h-16 object-cover rounded-md"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-sm truncate">{alojamiento.nombre}</h4>
                      <p className="text-xs text-gray-500">{alojamiento.destino}</p>
                      <div className="flex items-center gap-1 mt-1">
                        <Badge className={`${getRegimenColor(alojamiento.regimen)} text-white text-[10px]`}>
                          {alojamiento.regimen}
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
