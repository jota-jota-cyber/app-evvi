import { useState, useRef, useEffect } from 'react';
import { Toaster, toast } from 'sonner';
import { Navegacion } from '@/components/layout/Navegacion';
import { HeroSection } from '@/sections/HeroSection';
import { ResumenSection } from '@/sections/ResumenSection';
import { PrecioSection } from '@/sections/PrecioSection';
import { DestinosSection } from '@/sections/DestinosSection';
import { AlojamientoSection } from '@/sections/AlojamientoSection';
import { DiarioSection } from '@/sections/DiarioSection';
import { MapaSection } from '@/sections/MapaSection';
import { TransporteSection } from '@/sections/TransporteSection';
import { InformacionSection } from '@/sections/InformacionSection';
import { DocumentosSection } from '@/sections/DocumentosSection';
import { ContactoSection } from '@/sections/ContactoSection';
import { NuevoViajeModal } from '@/components/editor/NuevoViajeModal';
import { PanelEdicion } from '@/components/editor/PanelEdicion';
import { useViaje } from './hooks/useViaje';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Copy, Check, FileDown, Eye, Edit3 } from 'lucide-react';
import type { Viaje, Plantilla } from '@/types';

export default function App() {
  const {
    viaje,
    setViaje,
    modoEdicion,
    setModoEdicion,
    visitas,
    incrementarVisitas,
    cargando,
    calcularTotal,
    calcularTotalPorPersona,
    crearDesdePlantilla,
    plantillas,
  } = useViaje();

  const [seccionActiva, setSeccionActiva] = useState('inicio');
  const [dialogoCompartir, setDialogoCompartir] = useState(false);
  const [dialogoPDF, setDialogoPDF] = useState(false);
  const [dialogoNuevoViaje, setDialogoNuevoViaje] = useState(false);
  const [panelEdicionAbierto, setPanelEdicionAbierto] = useState(false);
  const [linkCopiado, setLinkCopiado] = useState(false);
  const [generandoPDF, setGenerandoPDF] = useState(false);
  const [esAdmin, setEsAdmin] = useState(false);

  // @ts-ignore
  const [seccionesVisibles, setSeccionesVisibles] = useState({
    resumen: true,
    precio: true,
    destinos: true,
    alojamiento: true,
    diario: true,
    mapa: true,
    transporte: true,
    informacion: true,
    documentos: true,
    contacto: true,
  });
  // @ts-ignore
  const [panelSeccionesAbierto, setPanelSeccionesAbierto] = useState(false);

  const [plantillaPendiente, setPlantillaPendiente] = useState<Plantilla | null>(null);

  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const secciones = [
        'inicio', 'resumen', 'precio', 'destinos', 'alojamiento',
        'diario', 'mapa', 'transporte', 'informacion', 'documentos', 'contacto',
      ];
      for (const seccion of secciones) {
        const elemento = document.getElementById(seccion);
        if (elemento) {
          const rect = elemento.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setSeccionActiva(seccion);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!modoEdicion && !cargando) {
      incrementarVisitas();
    }
  }, [modoEdicion, cargando, incrementarVisitas]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const adminParam = params.get('admin');
    const CLAVE_ADMIN = 'evvi2026';
    const esAdminURL = adminParam === CLAVE_ADMIN;
    setEsAdmin(esAdminURL);
    if (!esAdminURL) {
      setModoEdicion(false);
    }
  }, [setModoEdicion]);

  useEffect(() => {
    if (plantillaPendiente && !dialogoNuevoViaje) {
      const timer = setTimeout(() => {
        crearDesdePlantilla(plantillaPendiente);
        setPlantillaPendiente(null);
        setTimeout(() => {
          setPanelEdicionAbierto(true);
          toast.success(`Viaje creado: ${plantillaPendiente.nombre}`);
        }, 50);
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [plantillaPendiente, dialogoNuevoViaje, crearDesdePlantilla]);

  const navegarASeccion = (seccion: string) => {
    const elemento = document.getElementById(seccion);
    if (elemento) {
      elemento.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCompartir = () => {
    setDialogoCompartir(true);
  };

  const copiarLink = () => {
    const url = `${window.location.origin}${window.location.pathname}?viaje=${viaje.id}`;
    navigator.clipboard.writeText(url);
    setLinkCopiado(true);
    toast.success('Link copiado al portapapeles');
    setTimeout(() => setLinkCopiado(false), 2000);
  };

  const handleGenerarPDF = () => {
    setDialogoPDF(true);
  };

  const generarPDF = () => {
    setGenerandoPDF(true);
    setDialogoPDF(false);
    setTimeout(() => {
      window.print();
      setGenerandoPDF(false);
      toast.success('PDF generado correctamente');
    }, 300);
  };

  const handleSeleccionarPlantilla = (plantilla: Plantilla) => {
    setPlantillaPendiente(plantilla);
    setDialogoNuevoViaje(false);
  };

  const handleGuardarViaje = (viajeActualizado: Viaje) => {
    setViaje(viajeActualizado);
    setPanelEdicionAbierto(false);
    toast.success('Viaje guardado correctamente');
  };

  if (cargando) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="w-16 h-16 rounded-full bg-[#00ADB9] flex items-center justify-center mx-auto mb-4 animate-pulse">
            <span className="text-white font-bold text-2xl">E</span>
          </div>
          <p className="text-gray-600">Cargando Viajes EVVI...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">

      <div className="pdf-header">
  <div className="pdf-header-content">
    <img
      src="/evvi-app/dist/logo-evvi.png"
      alt="Viajes EVVI"
      className="pdf-logo"
      onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
    />
    <div className="pdf-header-text">
      <span className="pdf-brand">VIAJES EVVI</span>
      <span className="pdf-tagline">Donostia-San Sebastián</span>
    </div>
  </div>
  <div className="pdf-header-divider" />
</div>

      <div className="no-print">
        <Toaster position="top-right" richColors />
      </div>

      <div className="no-print">
        <Navegacion
          viaje={viaje}
          modoEdicion={modoEdicion}
          setModoEdicion={setModoEdicion}
          seccionActiva={seccionActiva}
          onNavegar={navegarASeccion}
          onGenerarPDF={handleGenerarPDF}
          onCompartir={handleCompartir}
          visitas={visitas}
          onNuevoViaje={() => setDialogoNuevoViaje(true)}
        />
      </div>

      {esAdmin && modoEdicion && (
        <button
          onClick={() => setPanelSeccionesAbierto(!panelSeccionesAbierto)}
          className="no-print fixed top-20 right-4 z-50 bg-[#00ADB9] hover:bg-[#008A93] text-white px-4 py-2 rounded-lg shadow-lg font-medium"
        >
          ⚙️ Configurar Secciones
        </button>
      )}

      {esAdmin && modoEdicion && panelSeccionesAbierto && (
        <div className="no-print fixed top-32 right-4 z-50 bg-white p-4 rounded-lg shadow-xl border w-72">
          <h3 className="font-bold text-lg mb-3">Secciones visibles</h3>
          {Object.entries(seccionesVisibles).map(([key, visible]) => (
            <label key={key} className="flex items-center gap-2 p-2 hover:bg-gray-50 rounded cursor-pointer">
              <input
                type="checkbox"
                checked={visible}
                onChange={() => setSeccionesVisibles({ ...seccionesVisibles, [key]: !visible })}
                className="w-4 h-4"
              />
              <span className="text-sm capitalize">{key}</span>
            </label>
          ))}
          <button onClick={() => setPanelSeccionesAbierto(false)} className="w-full mt-3 bg-gray-200 hover:bg-gray-300 px-3 py-2 rounded text-sm">
            Cerrar
          </button>
        </div>
      )}

      {esAdmin && modoEdicion && (
        <div className="no-print fixed bottom-6 right-6 z-40 flex flex-col gap-3">
          <Button onClick={() => setPanelEdicionAbierto(true)} className="bg-[#00ADB9] hover:bg-[#008A93] shadow-lg" size="lg">
            <Edit3 className="w-5 h-5 mr-2" />
            Editar Viaje
          </Button>
        </div>
      )}

      <main ref={mainRef} className="lg:ml-[280px] min-h-screen">
        <HeroSection viaje={viaje} onScrollToContent={() => navegarASeccion('resumen')} />
        {seccionesVisibles.resumen && <ResumenSection viaje={viaje} />}
        {seccionesVisibles.precio && <PrecioSection viaje={viaje} />}
        {seccionesVisibles.destinos && <DestinosSection viaje={viaje} />}
        {seccionesVisibles.alojamiento && <AlojamientoSection viaje={viaje} />}
        {seccionesVisibles.diario && <DiarioSection viaje={viaje} />}
        {seccionesVisibles.mapa && <MapaSection viaje={viaje} />}
        {seccionesVisibles.transporte && <TransporteSection viaje={viaje} />}
        {seccionesVisibles.informacion && <InformacionSection viaje={viaje} />}
        {seccionesVisibles.documentos && <DocumentosSection viaje={viaje} />}
        {seccionesVisibles.contacto && <ContactoSection />}
        <footer className="py-8 px-4 bg-gray-900 text-white text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-[#00ADB9] flex items-center justify-center">
              <span className="font-bold">E</span>
            </div>
            <div className="text-left">
              <p className="font-bold">Viajes EVVI</p>
              <p className="text-sm text-gray-400">De Donostia al mundo</p>
            </div>
          </div>
          <p className="text-sm text-gray-400">© {new Date().getFullYear()} Viajes EVVI. Todos los derechos reservados.</p>
          <p className="text-xs text-gray-500 mt-2">
            Ref: {viaje.referencia} | Última modificación: {new Date(viaje.ultimaModificacion).toLocaleDateString('es-ES')}
          </p>
        </footer>
      </main>

      <NuevoViajeModal
        abierto={dialogoNuevoViaje}
        onCerrar={() => setDialogoNuevoViaje(false)}
        onSeleccionarPlantilla={handleSeleccionarPlantilla}
        plantillas={plantillas}
      />

      <PanelEdicion
        viaje={viaje}
        abierto={panelEdicionAbierto}
        onCerrar={() => setPanelEdicionAbierto(false)}
        onGuardar={handleGuardarViaje}
      />

      <Dialog open={dialogoCompartir} onOpenChange={setDialogoCompartir}>
        <DialogContent className="no-print sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Compartir Propuesta</DialogTitle>
            <DialogDescription>Comparte este link con tu cliente para que pueda ver la propuesta.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Link de la propuesta</Label>
              <div className="flex gap-2">
                <Input readOnly value={`${window.location.origin}${window.location.pathname}?viaje=${viaje.id}`} className="flex-1" />
                <Button onClick={copiarLink} variant="outline" className="shrink-0">
                  {linkCopiado ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </Button>
              </div>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600 mb-2">Estadísticas</p>
              <div className="flex items-center gap-2">
                <Eye className="w-4 h-4 text-[#00ADB9]" />
                <span className="text-sm">{visitas} {visitas === 1 ? 'visita' : 'visitas'} a esta propuesta</span>
              </div>
            </div>
            <div className="flex gap-2">
              <Button onClick={() => { setModoEdicion(false); setDialogoCompartir(false); toast.info('Ahora estás en modo vista de cliente'); }} variant="outline" className="flex-1">
                <Eye className="w-4 h-4 mr-2" />
                Ver como cliente
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={dialogoPDF} onOpenChange={setDialogoPDF}>
        <DialogContent className="no-print sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Generar PDF</DialogTitle>
            <DialogDescription>Descarga la propuesta en formato PDF para enviarla o imprimirla.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-sm font-medium text-gray-900 mb-2">Información incluida</p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Resumen del viaje</li>
                <li>• Precios y condiciones</li>
                <li>• Destinos y alojamientos</li>
                <li>• Itinerario día a día</li>
                <li>• Información del destino</li>
              </ul>
            </div>
            <div className="p-4 bg-[#E6F7F8] rounded-lg">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Precio total:</span>
                <span className="text-lg font-bold text-[#00ADB9]">{calcularTotal().toLocaleString('es-ES')} €</span>
              </div>
              <div className="flex items-center justify-between mt-1">
                <span className="text-sm text-gray-600">Por persona:</span>
                <span className="font-medium text-gray-900">{calcularTotalPorPersona().toLocaleString('es-ES')} €</span>
              </div>
            </div>
            <Button onClick={generarPDF} disabled={generandoPDF} className="w-full bg-[#00ADB9] hover:bg-[#008A93]">
              {generandoPDF ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                  Generando PDF...
                </>
              ) : (
                <>
                  <FileDown className="w-4 h-4 mr-2" />
                  Descargar PDF
                </>
              )}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}