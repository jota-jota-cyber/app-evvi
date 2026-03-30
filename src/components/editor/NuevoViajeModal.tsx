import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Heart, Users, User, Sparkles } from 'lucide-react';
import type { Plantilla, TipoViaje } from '@/types';

interface NuevoViajeModalProps {
  abierto: boolean;
  onCerrar: () => void;
  onSeleccionarPlantilla: (plantilla: Plantilla) => void;
  plantillas: Plantilla[];
}

const iconosTipo: Record<TipoViaje, React.ElementType> = {
  'novios': Heart,
  'familia': Users,
  'pareja': Heart,
  'grupo': Users,
  'individual': User,
  'amedida': Sparkles,
};

const coloresTipo: Record<TipoViaje, string> = {
  'novios': 'bg-pink-500',
  'familia': 'bg-green-500',
  'pareja': 'bg-rose-500',
  'grupo': 'bg-orange-500',
  'individual': 'bg-purple-500',
  'amedida': 'bg-[#00ADB9]',
};

export function NuevoViajeModal({ abierto, onCerrar, onSeleccionarPlantilla, plantillas }: NuevoViajeModalProps) {
  const [plantillaSeleccionada, setPlantillaSeleccionada] = useState<Plantilla | null>(null);

  const handleSeleccionar = () => {
    if (plantillaSeleccionada) {
      const plantilla = plantillaSeleccionada;
      
      // 1. Limpiamos estado local primero
      setPlantillaSeleccionada(null);
      
      // 2. Cerramos el modal (esto dispara la animación de cierre)
      onCerrar();
      
      // 3. Esperamos a que el modal termine de cerrarse antes de crear viaje
      // El Dialog de Radix UI tarda ~200-300ms en cerrar
      setTimeout(() => {
        onSeleccionarPlantilla(plantilla);
      }, 350);
    }
  };

  return (
    <Dialog open={abierto} onOpenChange={onCerrar}>
      <DialogContent className="sm:max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">Crear Nuevo Viaje</DialogTitle>
          <DialogDescription>
            Selecciona una plantilla para comenzar o empieza desde cero
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 py-6">
          {plantillas.map((plantilla) => {
            const Icon = iconosTipo[plantilla.tipo];
            const colorClass = coloresTipo[plantilla.tipo];
            const seleccionada = plantillaSeleccionada?.id === plantilla.id;

            return (
              <Card
                key={plantilla.id}
                onClick={() => setPlantillaSeleccionada(plantilla)}
                className={`
                  cursor-pointer transition-all duration-200 hover:shadow-lg
                  ${seleccionada ? 'ring-2 ring-[#00ADB9] shadow-lg' : 'hover:scale-[1.02]'}
                `}
              >
                <CardContent className="p-4 text-center">
                  <div className={`
                    w-12 h-12 rounded-full ${colorClass} text-white 
                    flex items-center justify-center mx-auto mb-3
                  `}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-semibold text-gray-900 text-sm mb-1">
                    {plantilla.nombre}
                  </h3>
                  <p className="text-xs text-gray-500">
                    {plantilla.duracionDias > 0 ? `${plantilla.duracionDias} días` : 'Personalizable'}
                  </p>
                  {seleccionada && (
                    <div className="mt-2 text-[#00ADB9] text-xs font-medium">
                      ✓ Seleccionado
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="flex justify-end gap-3">
          <Button variant="outline" onClick={onCerrar}>
            Cancelar
          </Button>
          <Button 
            onClick={handleSeleccionar}
            disabled={!plantillaSeleccionada}
            className="bg-[#00ADB9] hover:bg-[#008A93]"
          >
            Crear Viaje
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}