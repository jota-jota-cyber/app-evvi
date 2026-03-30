import { 
  Globe, 
  Languages, 
  Coins, 
  CloudSun, 
  Clock, 
  Zap, 
  Lightbulb,
  Phone,
  Info,
  AlertTriangle
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { Viaje } from '@/types';

interface InformacionSectionProps {
  viaje: Viaje;
}

export function InformacionSection({ viaje }: InformacionSectionProps) {
  const { informacion } = viaje;

  return (
    <section id="informacion" className="py-16 px-4 md:px-8 lg:px-12 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-10">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Información del Destino</h2>
          <p className="text-gray-600">Todo lo que necesitas saber sobre {informacion.pais}</p>
        </div>

        {/* Grid de información básica */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {/* País */}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#E6F7F8] flex items-center justify-center shrink-0">
                  <Globe className="w-6 h-6 text-[#00ADB9]" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">País</p>
                  <p className="text-lg font-semibold text-gray-900">{informacion.pais}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Idioma */}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#E6F7F8] flex items-center justify-center shrink-0">
                  <Languages className="w-6 h-6 text-[#00ADB9]" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">Idioma</p>
                  <p className="text-lg font-semibold text-gray-900">{informacion.idioma}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Moneda */}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#E6F7F8] flex items-center justify-center shrink-0">
                  <Coins className="w-6 h-6 text-[#00ADB9]" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">Moneda</p>
                  <p className="text-lg font-semibold text-gray-900">{informacion.moneda}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Clima */}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#E6F7F8] flex items-center justify-center shrink-0">
                  <CloudSun className="w-6 h-6 text-[#00ADB9]" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">Clima</p>
                  <p className="text-lg font-semibold text-gray-900">{informacion.clima}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Diferencia horaria */}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#E6F7F8] flex items-center justify-center shrink-0">
                  <Clock className="w-6 h-6 text-[#00ADB9]" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">Diferencia horaria</p>
                  <p className="text-lg font-semibold text-gray-900">{informacion.diferenciaHoraria}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Electricidad */}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#E6F7F8] flex items-center justify-center shrink-0">
                  <Zap className="w-6 h-6 text-[#00ADB9]" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">Electricidad</p>
                  <p className="text-lg font-semibold text-gray-900">{informacion.electricidad}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Consejos y recomendaciones */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Consejos */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-[#00ADB9]" />
                Consejos de Viaje
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {informacion.consejos.map((consejo, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-[#00ADB9] text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                      {index + 1}
                    </div>
                    <p className="text-gray-700">{consejo}</p>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Emergencias */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Phone className="w-5 h-5 text-[#00ADB9]" />
                Teléfonos de Emergencia
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-red-800 mb-1">Números de emergencia</p>
                    <p className="text-red-700">{informacion.emergencias}</p>
                  </div>
                </div>
              </div>

              <div className="mt-4 space-y-3">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-gray-600">Embajada de España</span>
                  <span className="font-medium text-[#00ADB9]">Consultar en destino</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-gray-600">Teléfono Europa</span>
                  <span className="font-medium text-[#00ADB9]">112</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Info adicional */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Info className="w-5 h-5 text-[#00ADB9]" />
              Información Adicional
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Seguridad</h4>
                <p className="text-sm text-gray-600">
                  {informacion.pais} es generalmente un destino seguro para los turistas. 
                  Se recomienda tomar las precauciones habituales: no dejar objetos de valor 
                  a la vista, estar atentos en lugares concurridos y llevar copias de los 
                  documentos importantes.
                </p>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Salud</h4>
                <p className="text-sm text-gray-600">
                  No se requieren vacunas obligatorias para viajar a {informacion.pais}. 
                  Se recomienda viajar con un seguro médico que cubra repatriación. 
                  Llevar medicamentos habituales y recetas médicas.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
