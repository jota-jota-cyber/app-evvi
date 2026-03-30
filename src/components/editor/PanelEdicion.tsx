import { useState } from 'react';
import { X, Save, FileText, Hotel, Calendar, Euro, Plane, Globe, FileCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { Viaje } from '@/types';
import { EditarGeneral } from './EditarGeneral';
import { EditarAlojamientos } from './EditarAlojamientos';
import { EditarItinerario } from './EditarItinerario';
import { EditarPrecios } from './EditarPrecios';
import { EditarTransportes } from './EditarTransportes';
import { EditarInformacion } from './EditarInformacion';
import { EditarDocumentos } from './EditarDocumentos';

interface PanelEdicionProps {
  viaje: Viaje;
  abierto: boolean;
  onCerrar: () => void;
  onGuardar: (viaje: Viaje) => void;
}

export function PanelEdicion({ viaje, abierto, onCerrar, onGuardar }: PanelEdicionProps) {
  const [viajeEditado, setViajeEditado] = useState<Viaje>({ ...viaje });
  const [guardando, setGuardando] = useState(false);

  if (!abierto) return null;

  const handleGuardar = async () => {
    setGuardando(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    onGuardar(viajeEditado);
    setGuardando(false);
    onCerrar();
  };

  const actualizarCampo = <K extends keyof Viaje>(campo: K, valor: Viaje[K]) => {
    setViajeEditado(prev => ({ ...prev, [campo]: valor }));
  };

  const textoBoton = guardando ? 'Guardando...' : 'Guardar';

  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="absolute inset-0 bg-black/50" onClick={onCerrar} />
      <div className="relative ml-auto w-full max-w-2xl h-full bg-white shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
        <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-gray-50">
          <div>
            <h2 className="text-xl font-bold text-gray-900">Editar Viaje</h2>
            <p className="text-sm text-gray-500">{viajeEditado.titulo}</p>
          </div>
          <div className="flex items-center gap-2">
            <Button onClick={handleGuardar} disabled={guardando} className="bg-[#00ADB9] hover:bg-[#008A93]">
              <Save className="w-4 h-4 mr-2" />
              {textoBoton}
            </Button>
            <Button variant="ghost" size="icon" onClick={onCerrar}>
              <X className="w-5 h-5" />
            </Button>
          </div>
        </div>
        <Tabs defaultValue="general" className="flex-1 flex flex-col overflow-hidden">
          <TabsList className="flex justify-start px-4 py-2 bg-gray-50 border-b border-gray-200 overflow-x-auto">
            <TabsTrigger value="general" className="flex items-center gap-2"><FileText className="w-4 h-4" /><span className="hidden sm:inline">General</span></TabsTrigger>
            <TabsTrigger value="alojamientos" className="flex items-center gap-2"><Hotel className="w-4 h-4" /><span className="hidden sm:inline">Alojamientos</span></TabsTrigger>
            <TabsTrigger value="itinerario" className="flex items-center gap-2"><Calendar className="w-4 h-4" /><span className="hidden sm:inline">Itinerario</span></TabsTrigger>
            <TabsTrigger value="precios" className="flex items-center gap-2"><Euro className="w-4 h-4" /><span className="hidden sm:inline">Precios</span></TabsTrigger>
            <TabsTrigger value="transportes" className="flex items-center gap-2"><Plane className="w-4 h-4" /><span className="hidden sm:inline">Transporte</span></TabsTrigger>
            <TabsTrigger value="informacion" className="flex items-center gap-2"><Globe className="w-4 h-4" /><span className="hidden sm:inline">Info</span></TabsTrigger>
            <TabsTrigger value="documentos" className="flex items-center gap-2"><FileCheck className="w-4 h-4" /><span className="hidden sm:inline">Docs</span></TabsTrigger>
          </TabsList>
          <div className="flex-1 overflow-y-auto p-4">
            <TabsContent value="general" className="mt-0"><EditarGeneral viaje={viajeEditado} onChange={actualizarCampo} /></TabsContent>
            <TabsContent value="alojamientos" className="mt-0"><EditarAlojamientos alojamientos={viajeEditado.alojamientos} onChange={(v) => actualizarCampo('alojamientos', v)} /></TabsContent>
            <TabsContent value="itinerario" className="mt-0"><EditarItinerario itinerario={viajeEditado.itinerario} onChange={(v) => actualizarCampo('itinerario', v)} /></TabsContent>
            <TabsContent value="precios" className="mt-0"><EditarPrecios precios={viajeEditado.precios} numViajeros={viajeEditado.numViajeros} onChange={(v) => actualizarCampo('precios', v)} /></TabsContent>
            <TabsContent value="transportes" className="mt-0"><EditarTransportes transportes={viajeEditado.transportes} onChange={(v) => actualizarCampo('transportes', v)} /></TabsContent>
            <TabsContent value="informacion" className="mt-0"><EditarInformacion informacion={viajeEditado.informacion} onChange={(v) => actualizarCampo('informacion', v)} /></TabsContent>
            <TabsContent value="documentos" className="mt-0"><EditarDocumentos documentos={viajeEditado.documentos} onChange={(v) => actualizarCampo('documentos', v)} /></TabsContent>
          </div>
        </Tabs>
      </div>
    </div>
  );
}
