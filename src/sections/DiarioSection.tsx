import { 
  Plane, 
  Bus, 
  Hotel, 
  Utensils, 
  Camera, 
  Sun,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Clock
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Viaje } from '@/types';

interface DiarioSectionProps {
  viaje: Viaje;
}

const iconosActividad: Record<string, React.ElementType> = {
  'vuelo': Plane,
  'traslado': Bus,
  'hotel': Hotel,
  'comida': Utensils,
  'tour': Camera,
  'libre': Sun,
  'otro': Clock,
};

const coloresActividad: Record<string, string> = {
  'vuelo': 'bg-blue-500',
  'traslado': 'bg-orange-500',
  'hotel': 'bg-purple-500',
  'comida': 'bg-green-500',
  'tour': 'bg-[#00ADB9]',
  'libre': 'bg-yellow-500',
  'otro': 'bg-gray-500',
};

export function DiarioSection({ viaje }: DiarioSectionProps) {
  const formatFecha = (fecha: string) => {
    const date = new Date(fecha);
    return {
      dia: date.toLocaleDateString('es-ES', { weekday: 'long' }),
      fecha: date.toLocaleDateString('es-ES', { day: 'numeric', month: 'long' }),
      completa: date.toLocaleDateString('es-ES', { 
        weekday: 'long', 
        day: 'numeric', 
        month: 'long',
        year: 'numeric'
      })
    };
  };

  return (
    <section id="diario" className="py-16 px-4 md:px-8 lg:px-12 bg-gray-50">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-10">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Información Diaria</h2>
          <p className="text-gray-600">Día a día de tu itinerario</p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Línea vertical */}
          <div className="absolute left-4 md:left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#00ADB9] via-[#00ADB9] to-gray-200" />

          {/* Días */}
          <div className="space-y-8">
            {viaje.itinerario.map((dia) => {
              const fecha = formatFecha(dia.fecha);
              
              return (
                <div key={dia.dia} className="relative pl-12 md:pl-20">
                  {/* Círculo del día */}
                  <div className="absolute left-0 md:left-4 top-0 w-8 h-8 md:w-10 md:h-10 rounded-full bg-[#00ADB9] text-white flex items-center justify-center font-bold text-sm md:text-lg shadow-lg border-4 border-white">
                    {dia.dia}
                  </div>

                  {/* Card del día */}
                  <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
                    {/* Header del día */}
                    <CardHeader className="bg-gradient-to-r from-[#E6F7F8] to-white border-b border-gray-100">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <Badge variant="outline" className="text-[#00ADB9] border-[#00ADB9]">
                              Día {dia.dia}
                            </Badge>
                            <span className="text-sm text-gray-500 capitalize">{fecha.dia}</span>
                          </div>
                          <CardTitle className="text-xl">{dia.titulo}</CardTitle>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-gray-500">{fecha.fecha}</p>
                          <p className="text-sm font-medium text-[#00ADB9]">{dia.destino}</p>
                        </div>
                      </div>
                    </CardHeader>

                    <CardContent className="p-6">
                      {/* Descripción */}
                      <p className="text-gray-700 mb-6 leading-relaxed">
                        {dia.descripcion}
                      </p>

                      {/* Actividades */}
                      {dia.actividades.length > 0 && (
                        <div className="mb-6">
                          <h4 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
                            <Clock className="w-4 h-4 text-[#00ADB9]" />
                            Actividades del día
                          </h4>
                          <div className="space-y-3">
                            {dia.actividades.map((actividad, i) => {
                              const Icon = iconosActividad[actividad.tipo] || Clock;
                              const colorClass = coloresActividad[actividad.tipo] || 'bg-gray-500';
                              
                              return (
                                <div key={i} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                                  <div className={`w-8 h-8 rounded-full ${colorClass} text-white flex items-center justify-center shrink-0`}>
                                    <Icon className="w-4 h-4" />
                                  </div>
                                  <div className="flex-1">
                                    <div className="flex items-center gap-2">
                                      {actividad.hora && (
                                        <span className="text-sm font-medium text-[#00ADB9]">{actividad.hora}</span>
                                      )}
                                      <span className="font-medium text-gray-900">{actividad.titulo}</span>
                                    </div>
                                    <p className="text-sm text-gray-600 mt-1">{actividad.descripcion}</p>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* Incluido / Excluido */}
                      <div className="grid md:grid-cols-2 gap-4">
                        {/* Incluido */}
                        <div className="p-4 bg-green-50 rounded-lg">
                          <h4 className="text-sm font-semibold text-green-800 mb-2 flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4" />
                            Incluido
                          </h4>
                          <ul className="space-y-1">
                            {dia.incluido.map((item, i) => (
                              <li key={i} className="text-sm text-green-700 flex items-start gap-2">
                                <CheckCircle2 className="w-3 h-3 mt-0.5 shrink-0" />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Excluido */}
                        <div className="p-4 bg-gray-50 rounded-lg">
                          <h4 className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                            <XCircle className="w-4 h-4" />
                            No incluido
                          </h4>
                          <ul className="space-y-1">
                            {dia.excluido.map((item, i) => (
                              <li key={i} className="text-sm text-gray-600 flex items-start gap-2">
                                <XCircle className="w-3 h-3 mt-0.5 shrink-0" />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Notas */}
                      {dia.notas && (
                        <div className="mt-4 p-4 bg-amber-50 border border-amber-200 rounded-lg">
                          <p className="text-sm text-amber-800 flex items-start gap-2">
                            <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                            <span><span className="font-medium">Nota importante:</span> {dia.notas}</span>
                          </p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
