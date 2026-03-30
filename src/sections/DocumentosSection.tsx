import { FileText, CheckCircle2, XCircle, AlertCircle, Syringe, Plane, Hotel, Car } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Viaje } from '@/types';

interface DocumentosSectionProps {
  viaje: Viaje;
}

const iconosDocumento: Record<string, React.ElementType> = {
  'Pasaporte': FileText,
  'Visado': FileText,
  'Seguro de viaje': FileText,
  'Reservas de vuelos': Plane,
  'Reservas de hoteles': Hotel,
  'JR Pass': FileText,
  'Carnet de vacunación': Syringe,
  'Licencia de conducir': Car,
};

export function DocumentosSection({ viaje }: DocumentosSectionProps) {
  const documentosRequeridos = viaje.documentos.filter(d => d.requerido);
  const documentosOpcionales = viaje.documentos.filter(d => !d.requerido);

  return (
    <section id="documentos" className="py-16 px-4 md:px-8 lg:px-12 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-10">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Documentos</h2>
          <p className="text-gray-600">Documentación necesaria para tu viaje</p>
        </div>

        {/* Resumen */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <Card>
            <CardContent className="p-4 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                <FileText className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Total documentos</p>
                <p className="text-2xl font-bold text-gray-900">{viaje.documentos.length}</p>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Obligatorios</p>
                <p className="text-2xl font-bold text-gray-900">{documentosRequeridos.length}</p>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Opcionales</p>
                <p className="text-2xl font-bold text-gray-900">{documentosOpcionales.length}</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Documentos obligatorios */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-red-700">
                <AlertCircle className="w-5 h-5" />
                Documentos Obligatorios
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {documentosRequeridos.map((doc, index) => {
                  const Icon = iconosDocumento[doc.nombre] || FileText;
                  
                  return (
                    <div key={index} className="flex items-start gap-4 p-4 bg-red-50 border border-red-100 rounded-lg">
                      <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5 text-red-600" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-semibold text-gray-900">{doc.nombre}</h4>
                          <Badge variant="destructive" className="text-xs">Obligatorio</Badge>
                        </div>
                        <p className="text-sm text-gray-600">{doc.descripcion}</p>
                      </div>
                      <div className="shrink-0">
                        {doc.checked ? (
                          <CheckCircle2 className="w-6 h-6 text-green-500" />
                        ) : (
                          <XCircle className="w-6 h-6 text-gray-300" />
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Documentos opcionales */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-green-700">
                <CheckCircle2 className="w-5 h-5" />
                Documentos Recomendados
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {documentosOpcionales.map((doc, index) => {
                  const Icon = iconosDocumento[doc.nombre] || FileText;
                  
                  return (
                    <div key={index} className="flex items-start gap-4 p-4 bg-green-50 border border-green-100 rounded-lg">
                      <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5 text-green-600" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-semibold text-gray-900">{doc.nombre}</h4>
                          <Badge variant="secondary" className="text-xs">Recomendado</Badge>
                        </div>
                        <p className="text-sm text-gray-600">{doc.descripcion}</p>
                      </div>
                      <div className="shrink-0">
                        {doc.checked ? (
                          <CheckCircle2 className="w-6 h-6 text-green-500" />
                        ) : (
                          <XCircle className="w-6 h-6 text-gray-300" />
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Checklist */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Checklist de Documentos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              {viaje.documentos.map((doc, index) => (
                <div key={index} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg">
                  <div className={`w-5 h-5 rounded border-2 flex items-center justify-center ${doc.checked ? 'bg-[#00ADB9] border-[#00ADB9]' : 'border-gray-300'}`}>
                    {doc.checked && <CheckCircle2 className="w-3 h-3 text-white" />}
                  </div>
                  <span className={`text-sm ${doc.checked ? 'text-gray-500 line-through' : 'text-gray-700'}`}>
                    {doc.nombre}
                  </span>
                  {doc.requerido && (
                    <Badge variant="destructive" className="ml-auto text-[10px]">Obligatorio</Badge>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-amber-800 mb-1">Importante</p>
                  <p className="text-sm text-amber-700">
                    Asegúrate de llevar copias digitales y físicas de todos los documentos importantes. 
                    Guarda una copia en la nube y otra en un lugar seguro separado de los originales.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
