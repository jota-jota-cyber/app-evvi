import { Euro, CreditCard, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Viaje } from '@/types';

interface PrecioSectionProps {
  viaje: Viaje;
}

export function PrecioSection({ viaje }: PrecioSectionProps) {
  const calcularTotal = () => {
    return viaje.precios.reduce((total, precio) => total + precio.total, 0);
  };

  const total = calcularTotal();
  const totalPorPersona = viaje.numViajeros > 0 ? total / viaje.numViajeros : total;

  return (
    <section id="precio" className="py-16 px-4 md:px-8 lg:px-12 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-10">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Precio & Términos</h2>
          <p className="text-gray-600">Detalle de precios y condiciones del viaje</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Tabla de precios */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Euro className="w-5 h-5 text-[#00ADB9]" />
                  Desglose de Precios
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-[#00ADB9] text-white">
                        <th className="text-left p-3 rounded-tl-lg">Concepto</th>
                        <th className="text-left p-3">Detalle</th>
                        <th className="text-right p-3">P. Unit.</th>
                        <th className="text-center p-3">Cant.</th>
                        <th className="text-right p-3 rounded-tr-lg">Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      {viaje.precios.map((precio, index) => (
                        <tr 
                          key={index} 
                          className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
                        >
                          <td className="p-3 font-medium">{precio.concepto}</td>
                          <td className="p-3 text-sm text-gray-600">{precio.detalle}</td>
                          <td className="p-3 text-right">{precio.precioUnitario.toLocaleString('es-ES')} €</td>
                          <td className="p-3 text-center">{precio.cantidad}</td>
                          <td className="p-3 text-right font-medium">{precio.total.toLocaleString('es-ES')} €</td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot>
                      <tr className="bg-[#E6F7F8] font-bold text-[#00ADB9]">
                        <td colSpan={4} className="p-3 text-right rounded-bl-lg">TOTAL VIAJE:</td>
                        <td className="p-3 text-right text-lg rounded-br-lg">{total.toLocaleString('es-ES')} €</td>
                      </tr>
                    </tfoot>
                  </table>
                </div>

                {/* Precio por persona */}
                <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Precio por persona:</span>
                    <span className="text-2xl font-bold text-[#00ADB9]">{totalPorPersona.toLocaleString('es-ES')} €</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Columna derecha - Condiciones */}
          <div className="space-y-6">
            {/* Condiciones de pago */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-[#00ADB9]" />
                  Condiciones de Pago
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#00ADB9] text-white flex items-center justify-center text-sm font-bold shrink-0">
                    30%
                  </div>
                  <div>
                    <p className="font-medium">Al confirmar la reserva</p>
                    <p className="text-sm text-gray-500">{(total * 0.3).toLocaleString('es-ES')} €</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#00ADB9] text-white flex items-center justify-center text-sm font-bold shrink-0">
                    70%
                  </div>
                  <div>
                    <p className="font-medium">30 días antes de la salida</p>
                    <p className="text-sm text-gray-500">{(total * 0.7).toLocaleString('es-ES')} €</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Cancelación */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-[#00ADB9]" />
                  Cancelación
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">+30 días</span>
                  <Badge variant="secondary">10%</Badge>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">30-15 días</span>
                  <Badge variant="secondary">30%</Badge>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">15-7 días</span>
                  <Badge variant="secondary">50%</Badge>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">-7 días</span>
                  <Badge variant="destructive">100%</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Términos y condiciones completos */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Términos y Condiciones</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="prose prose-sm max-w-none text-gray-600 whitespace-pre-line">
              {viaje.terminos}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
