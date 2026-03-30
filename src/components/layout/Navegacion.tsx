import { useState } from 'react';
import { 
  Home, 
  ClipboardList, 
  Euro, 
  MapPin, 
  Hotel, 
  Calendar, 
  Map, 
  Plane, 
  Info, 
  FileText, 
  Phone,
  Menu,
  X,
  Edit3,
  Eye,
  Download,
  Share2,
  Save,
  PlusCircle        // ← NUEVO
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { Viaje } from '@/types';

interface NavegacionProps {
  viaje: Viaje;
  modoEdicion: boolean;
  setModoEdicion: (valor: boolean) => void;
  seccionActiva: string;
  onNavegar: (seccion: string) => void;
  onGenerarPDF: () => void;
  onCompartir: () => void;
  visitas: number;
  onNuevoViaje: () => void;    // ← NUEVO
}

const menuItems = [
  { id: 'inicio', label: 'Inicio', icon: Home },
  { id: 'resumen', label: 'Resumen', icon: ClipboardList },
  { id: 'precio', label: 'Precio & Términos', icon: Euro },
  { id: 'destinos', label: 'Destinos', icon: MapPin },
  { id: 'alojamiento', label: 'Alojamiento', icon: Hotel },
  { id: 'diario', label: 'Información Diaria', icon: Calendar },
  { id: 'mapa', label: 'Mapa', icon: Map },
  { id: 'transporte', label: 'Transporte', icon: Plane },
  { id: 'informacion', label: 'Información', icon: Info },
  { id: 'documentos', label: 'Documentos', icon: FileText },
  { id: 'contacto', label: 'Contacto', icon: Phone },
];

export function Navegacion({ 
  viaje, 
  modoEdicion, 
  setModoEdicion, 
  seccionActiva, 
  onNavegar,
  onGenerarPDF,
  onCompartir,
  visitas,
  onNuevoViaje          // ← NUEVO
}: NavegacionProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavegar = (id: string) => {
    onNavegar(id);
    setMobileOpen(false);
  };

  return (
    <>
      {/* Botón menú móvil */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="fixed top-4 left-4 z-50 lg:hidden bg-white p-3 rounded-full shadow-lg border border-gray-200"
      >
        {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Overlay móvil */}
      {mobileOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside 
        className={`
          fixed left-0 top-0 h-screen bg-white border-r border-gray-200 z-40
          transition-transform duration-300 ease-out
          w-[280px] flex flex-col
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        {/* Logo */}
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-evvi-aqua rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">E</span>
            </div>
            <div>
              <h1 className="font-bold text-lg text-gray-900 leading-tight">Viajes EVVI</h1>
              <p className="text-xs text-gray-500">De Donostia al mundo</p>
            </div>
          </div>
        </div>

        {/* Info del viaje */}
        <div className="px-4 py-3 bg-gray-50 border-b border-gray-100">
          <h3 className="font-semibold text-sm text-gray-900 truncate" title={viaje.titulo}>
            {viaje.titulo}
          </h3>
          <div className="flex items-center gap-2 mt-1 text-xs text-gray-500">
            <span>{viaje.duracionDias} días</span>
            <span>•</span>
            <span>{viaje.numViajeros} viajeros</span>
          </div>
          {modoEdicion && visitas > 0 && (
            <div className="mt-2">
              <Badge variant="secondary" className="text-xs">
                {visitas} {visitas === 1 ? 'visita' : 'visitas'}
              </Badge>
            </div>
          )}
        </div>

        {/* Menú de navegación */}
        <nav className="flex-1 overflow-y-auto py-4 scrollbar-evvi">
          <ul className="space-y-1 px-3">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = seccionActiva === item.id;
              
              return (
                <li key={item.id}>
                  <button
                    onClick={() => handleNavegar(item.id)}
                    className={`
                      w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium
                      transition-all duration-200
                      ${isActive 
                        ? 'bg-[#E6F7F8] text-[#00ADB9] border-l-3 border-[#00ADB9]' 
                        : 'text-gray-600 hover:text-[#00ADB9] hover:bg-gray-50'
                      }
                    `}
                  >
                    <Icon className={`w-4 h-4 ${isActive ? 'text-[#00ADB9]' : 'text-gray-400'}`} />
                    <span>{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Acciones */}
        <div className="p-4 border-t border-gray-100 space-y-2">
          {/* Toggle modo edición/vista */}
          <div className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
            <span className="text-xs text-gray-600">Modo</span>
            <div className="flex gap-1">
              <button
                onClick={() => setModoEdicion(true)}
                className={`p-1.5 rounded ${modoEdicion ? 'bg-[#00ADB9] text-white' : 'text-gray-400 hover:text-gray-600'}`}
                title="Modo Edición"
              >
                <Edit3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setModoEdicion(false)}
                className={`p-1.5 rounded ${!modoEdicion ? 'bg-[#00ADB9] text-white' : 'text-gray-400 hover:text-gray-600'}`}
                title="Modo Vista"
              >
                <Eye className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Botones de acción */}
          <div className="grid grid-cols-2 gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={onCompartir}
              className="flex items-center gap-2 text-xs"
            >
              <Share2 className="w-3 h-3" />
              Compartir
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={onGenerarPDF}
              className="flex items-center gap-2 text-xs"
            >
              <Download className="w-3 h-3" />
              PDF
            </Button>
          </div>

          {modoEdicion && (
            <Button 
              className="w-full bg-white border border-dashed border-[#00ADB9] text-[#00ADB9] hover:bg-[#E6F7F8] text-xs mb-1"
              size="sm"
              onClick={onNuevoViaje}
            >
              <PlusCircle className="w-4 h-4 mr-2" />
              Nuevo viaje
            </Button>
          )}

          {modoEdicion && (
            <Button 
              className="w-full bg-[#00ADB9] hover:bg-[#008A93] text-white"
              size="sm"
            >
              <Save className="w-4 h-4 mr-2" />
              Guardar cambios
            </Button>
          )}
        </div>
      </aside>
    </>
  );
}
