import { Plane, Train, Bus, Ship, Car, Clock, Calendar } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Viaje } from '@/types';

interface TransporteSectionProps {
  viaje: Viaje;
}

const iconosTransporte: Record<string, React.ElementType> = {
  'vuelo': Plane,
  'tren': Train,
  'bus': Bus,
  'barco': Ship,
  'traslado': Car,
  'coche': Car,
};

const coloresTransporte: Record<string, string> = {
  'vuelo': 'bg-blue-500',
  'tren': 'bg-green-500',
  'bus': 'bg-orange-500',
  'barco': 'bg-cyan-500',
  'traslado': 'bg-purple-500',
  'coche': 'bg-gray-500',
};

const labelsTransporte: Record<string, string> = {
  'vuelo': 'Vuelo',
  'tren': 'Tren',
  'bus': 'Autobús',
  'barco': 'Barco',
  'traslado': 'Traslado',
  'coche': 'Coche de alquiler',
};

export function TransporteSection({ viaje }: TransporteSectionProps) {
  const formatFecha = (fecha: string) => {
    return new Date(fecha).toLocaleDateString('es-ES', {
      weekday: 'short',
      day: 'numeric',
      month: 'short'
    });
  };

  // Agrupar transportes por tipo
  const transportesPorTipo = viaje.transportes.reduce((acc, transporte) => {
    if (!acc[transporte.tipo]) {
      acc[transporte.tipo] = [];
    }
    acc[transporte.tipo].push(transporte);
    return acc;
  }, {} as Record<string, typeof viaje.transportes>);

  return (
    <section id="transporte" className="py-16 px-4 md:px-8 lg:px-12 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-10">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Transporte</h2>
          <p className="text-gray-600">Todos los traslados y transportes de tu viaje</p>
        </div>

        {/* Resumen por tipo */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          {Object.entries(transportesPorTipo).map(([tipo, transportes]) => {
            const Icon = iconosTransporte[tipo] || Car;
            const colorClass = coloresTransporte[tipo] || 'bg-gray-500';
            
            return (
              <Card key={tipo} className="text-center">
                <CardContent className="p-4">
                  <div className={`w-10 h-10 rounded-full ${colorClass} text-white flex items-center justify-center mx-auto mb-2`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <p className="text-xs text-gray-500 capitalize">{labelsTransporte[tipo]}</p>
                  <p className="text-lg font-bold text-gray-900">{transportes.length}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Lista detallada */}
        <div className="space-y-6">
          {viaje.transportes.map((transporte) => {
            const Icon = iconosTransporte[transporte.tipo] || Car;
            const colorClass = coloresTransporte[transporte.tipo] || 'bg-gray-500';
            
            return (
              <Card key={transporte.id} className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-0">
                  <div className="flex flex-col md:flex-row">
                    {/* Icono y tipo */}
                    <div className={`md:w-24 ${colorClass} text-white flex flex-col items-center justify-center p-4`}>
                      <Icon className="w-8 h-8 mb-2" />
                      <span className="text-xs font-medium uppercase">{labelsTransporte[transporte.tipo]}</span>
                    </div>

                    {/* Contenido */}
                    <div className="flex-1 p-6">
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        {/* Ruta */}
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-lg font-bold text-gray-900">{transporte.ruta}</h3>
                            <Badge variant="outline" className="text-[#00ADB9] border-[#00ADB9]">
                              {transporte.referencia}
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-500">{transporte.compania}</p>
                        </div>

                        {/* Fecha y hora */}
                        <div className="text-right">
                          <div className="flex items-center gap-2 text-gray-600 mb-1">
                            <Calendar className="w-4 h-4" />
                            <span className="text-sm">{formatFecha(transporte.fecha)}</span>
                          </div>
                          {(transporte.horaSalida || transporte.horaLlegada) && (
                            <div className="flex items-center gap-2 text-[#00ADB9]">
                              <Clock className="w-4 h-4" />
                              <span className="text-sm font-medium">
                                {transporte.horaSalida && `${transporte.horaSalida}`}
                                {transporte.horaSalida && transporte.horaLlegada && ' → '}
                                {transporte.horaLlegada && `${transporte.horaLlegada}`}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Notas */}
                      {transporte.notas && (
                        <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                          <p className="text-sm text-gray-600">
                            <span className="font-medium">Nota:</span> {transporte.notas}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Info adicional */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="text-lg">Información sobre Transporte</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Equipaje</h4>
                <p className="text-sm text-gray-600">
                  Se recomienda consultar las políticas de equipaje de cada compañía aérea. 
                  Generalmente se incluye 1 maleta facturada de 23kg y 1 equipaje de mano.
                </p>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Documentación</h4>
                <p className="text-sm text-gray-600">
                  Presentarse en el aeropuerto con al menos 2 horas de antelación para vuelos 
                  internacionales y 1 hora para vuelos nacionales.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
