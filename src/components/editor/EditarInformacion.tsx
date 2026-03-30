import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Plus, Trash2, Globe, Lightbulb, Phone } from 'lucide-react';
import type { InformacionViaje } from '@/types';

interface EditarInformacionProps {
  informacion: InformacionViaje;
  onChange: (informacion: InformacionViaje) => void;
}

export function EditarInformacion({ informacion, onChange }: EditarInformacionProps) {
  const actualizarCampo = <K extends keyof InformacionViaje>(campo: K, valor: InformacionViaje[K]) => {
    onChange({ ...informacion, [campo]: valor });
  };

  const agregarConsejo = () => {
    onChange({ ...informacion, consejos: [...informacion.consejos, ''] });
  };

  const actualizarConsejo = (index: number, valor: string) => {
    const nuevosConsejos = [...informacion.consejos];
    nuevosConsejos[index] = valor;
    onChange({ ...informacion, consejos: nuevosConsejos });
  };

  const eliminarConsejo = (index: number) => {
    onChange({ ...informacion, consejos: informacion.consejos.filter((_, i) => i !== index) });
  };

  return (
    <div className="space-y-6">
      {/* Información básica */}
      <Card>
        <CardContent className="p-4 space-y-4">
          <h3 className="font-medium flex items-center gap-2">
            <Globe className="w-5 h-5 text-[#00ADB9]" />
            Información del País
          </h3>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>País</Label>
              <Input
                value={informacion.pais}
                onChange={(e) => actualizarCampo('pais', e.target.value)}
                placeholder="Ej: Japón"
              />
            </div>
            <div className="space-y-2">
              <Label>Idioma</Label>
              <Input
                value={informacion.idioma}
                onChange={(e) => actualizarCampo('idioma', e.target.value)}
                placeholder="Ej: Japonés"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Moneda</Label>
              <Input
                value={informacion.moneda}
                onChange={(e) => actualizarCampo('moneda', e.target.value)}
                placeholder="Ej: Yen japonés (JPY)"
              />
            </div>
            <div className="space-y-2">
              <Label>Clima</Label>
              <Input
                value={informacion.clima}
                onChange={(e) => actualizarCampo('clima', e.target.value)}
                placeholder="Ej: Primavera: 15-23°C"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Diferencia horaria</Label>
              <Input
                value={informacion.diferenciaHoraria}
                onChange={(e) => actualizarCampo('diferenciaHoraria', e.target.value)}
                placeholder="Ej: +7 horas respecto a España"
              />
            </div>
            <div className="space-y-2">
              <Label>Electricidad</Label>
              <Input
                value={informacion.electricidad}
                onChange={(e) => actualizarCampo('electricidad', e.target.value)}
                placeholder="Ej: 100V, enchufes tipo A y B"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Consejos */}
      <Card>
        <CardContent className="p-4 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-medium flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-[#00ADB9]" />
              Consejos de Viaje
            </h3>
            <Button onClick={agregarConsejo} size="sm" variant="outline">
              <Plus className="w-4 h-4 mr-1" />
              Añadir
            </Button>
          </div>

          <div className="space-y-2">
            {informacion.consejos.map((consejo, index) => (
              <div key={index} className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#00ADB9] text-white flex items-center justify-center text-xs font-bold shrink-0">
                  {index + 1}
                </span>
                <Input
                  value={consejo}
                  onChange={(e) => actualizarConsejo(index, e.target.value)}
                  placeholder="Escribe un consejo..."
                />
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={() => eliminarConsejo(index)}
                  className="text-red-500 hover:text-red-700 shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>

          {informacion.consejos.length === 0 && (
            <p className="text-center text-gray-500 py-4">
              No hay consejos añadidos
            </p>
          )}
        </CardContent>
      </Card>

      {/* Emergencias */}
      <Card>
        <CardContent className="p-4 space-y-4">
          <h3 className="font-medium flex items-center gap-2">
            <Phone className="w-5 h-5 text-red-500" />
            Teléfonos de Emergencia
          </h3>

          <div className="space-y-2">
            <Label>Números de emergencia</Label>
            <Input
              value={informacion.emergencias}
              onChange={(e) => actualizarCampo('emergencias', e.target.value)}
              placeholder="Ej: 110 Policía | 119 Bomberos"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
