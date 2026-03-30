import { MapPin, Navigation, Layers } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { Viaje } from '@/types';

interface MapaSectionProps {
  viaje: Viaje;
}

// Coordenadas de ejemplo para destinos comunes
const coordenadasDestinos: Record<string, { lat: number; lng: number }> = {
  'Tokio': { lat: 35.6762, lng: 139.6503 },
  'Kioto': { lat: 35.0116, lng: 135.7681 },
  'Osaka': { lat: 34.6937, lng: 135.5023 },
  'Madrid': { lat: 40.4168, lng: -3.7038 },
  'Barcelona': { lat: 41.3851, lng: 2.1734 },
  'París': { lat: 48.8566, lng: 2.3522 },
  'Londres': { lat: 51.5074, lng: -0.1278 },
  'Roma': { lat: 41.9028, lng: 12.4964 },
  'Nueva York': { lat: 40.7128, lng: -74.0060 },
};

export function MapaSection({ viaje }: MapaSectionProps) {
  // Generar URL de Google Maps con los destinos
  const generarMapaURL = () => {
    const destinosConCoords = viaje.destinos
      .map(d => coordenadasDestinos[d])
      .filter(Boolean);
    
    if (destinosConCoords.length === 0) {
      // Mapa genérico del mundo si no hay coordenadas
      return 'https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d26271527.46605861!2d0!3d20!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1ses!2ses!4v1707830400000!5m2!1ses!2ses';
    }
    
    // Usar el primer destino como centro
    const centro = destinosConCoords[0];
    return `https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d10!2d${centro.lng}!3d${centro.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1ses!2ses!4v1707830400000!5m2!1ses!2ses`;
  };

  return (
    <section id="mapa" className="py-16 px-4 md:px-8 lg:px-12 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-10">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Mapa del Viaje</h2>
          <p className="text-gray-600">Visualiza la ruta de tu itinerario</p>
        </div>

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Sidebar con destinos */}
          <div className="lg:col-span-1">
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Navigation className="w-5 h-5 text-[#00ADB9]" />
                  Ruta
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {viaje.destinos.map((destino, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-[#00ADB9] text-white flex items-center justify-center font-bold text-sm shrink-0">
                        {index + 1}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{destino}</p>
                        <p className="text-sm text-gray-500">
                          {viaje.itinerario.filter(d => d.destino === destino).length} días
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Leyenda */}
                <div className="mt-6 pt-6 border-t border-gray-100">
                  <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-3">
                    Leyenda
                  </p>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-[#00ADB9]" />
                      <span className="text-sm text-gray-600">Destino principal</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-gray-300" />
                      <span className="text-sm text-gray-600">Parada intermedia</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-0.5 bg-[#00ADB9]" />
                      <span className="text-sm text-gray-600">Ruta</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Mapa */}
          <div className="lg:col-span-3">
            <Card className="h-full overflow-hidden">
              <div className="relative h-[500px] lg:h-[600px]">
                <iframe
                  src={generarMapaURL()}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0"
                />
                
                {/* Overlay con info */}
                <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg p-4 shadow-lg">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-5 h-5 text-[#00ADB9]" />
                      <span className="font-medium text-gray-900">
                        {viaje.destinos.length} destinos
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Layers className="w-4 h-4 text-gray-500" />
                      <span className="text-sm text-gray-600">
                        {viaje.duracionDias} días de viaje
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Info adicional */}
        <div className="mt-6 grid md:grid-cols-3 gap-4">
          <Card>
            <CardContent className="p-4 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#E6F7F8] flex items-center justify-center">
                <MapPin className="w-6 h-6 text-[#00ADB9]" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Destinos</p>
                <p className="text-2xl font-bold text-gray-900">{viaje.destinos.length}</p>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#E6F7F8] flex items-center justify-center">
                <Navigation className="w-6 h-6 text-[#00ADB9]" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Traslados</p>
                <p className="text-2xl font-bold text-gray-900">{viaje.transportes.length}</p>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#E6F7F8] flex items-center justify-center">
                <Layers className="w-6 h-6 text-[#00ADB9]" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Alojamientos</p>
                <p className="text-2xl font-bold text-gray-900">{viaje.alojamientos.length}</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
