import { MapPin, Camera, Star, Image as ImageIcon } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { useState } from 'react';
import type { Viaje } from '@/types';

interface DestinosSectionProps {
  viaje: Viaje;
}

const UNSPLASH_ACCESS_KEY = 'L6P6AO9nNsSs8p-J7ReMUJnNUqmwHiMOTHf75xsFxTQ';

const buscarImagenesDestino = async (destino: string, cantidad: number = 9) => {
  try {
    const respuesta = await fetch(
      `https://api.unsplash.com/search/photos?query=${destino} travel destination&per_page=${cantidad}&client_id=${UNSPLASH_ACCESS_KEY}`
    );
    const datos = await respuesta.json();
    
    return datos.results.map((img: any) => ({
      id: img.id,
      url: img.urls.regular,
      urlPequeña: img.urls.small,
      descripcion: img.alt_description || destino,
      autor: img.user.name,
      enlaceAutor: img.user.links.html
    }));
  } catch (error) {
    console.error('Error al buscar imágenes:', error);
    return [];
  }
};

const imagenesDestinos: Record<string, string> = {
  'Tokio': 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80',
  'Kioto': 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&q=80',
  'Osaka': 'https://images.unsplash.com/photo-1590559899731-a382839e5549?w=800&q=80',
};

const highlightsPorDestino: Record<string, string[]> = {
  'Tokio': ['Cruce de Shibuya', 'Templo Senso-ji', 'Torre de Tokio', 'Harajuku'],
  'Kioto': ['Fushimi Inari', 'Pabellón Dorado', 'Barrio Gion', 'Bosque de bambú'],
  'Osaka': ['Castillo de Osaka', 'Dotonbori', 'Universal Studios', 'Kuromon Market'],
};

export function DestinosSection({ viaje }: DestinosSectionProps) {
  const [imagenesPersonalizadas, setImagenesPersonalizadas] = useState<Record<string, string>>({});
  const [buscandoImagenes, setBuscandoImagenes] = useState<string | null>(null);
  const [opcionesImagenes, setOpcionesImagenes] = useState<any[]>([]);
  const [modalAbierto, setModalAbierto] = useState(false);
  const [destinoActual, setDestinoActual] = useState('');

  const contarDiasPorDestino = (destino: string) => {
    return viaje.itinerario.filter(dia => dia.destino === destino).length;
  };

  const buscarImagenes = async (destino: string) => {
    setBuscandoImagenes(destino);
    setDestinoActual(destino);
    try {
      const imagenes = await buscarImagenesDestino(destino, 9);
      setOpcionesImagenes(imagenes);
      setModalAbierto(true);
    } catch (error) {
      console.error('Error buscando imágenes:', error);
      alert('Error al buscar imágenes. Verifica tu Access Key de Unsplash.');
    } finally {
      setBuscandoImagenes(null);
    }
  };

  const seleccionarImagen = (url: string) => {
    setImagenesPersonalizadas(prev => ({
      ...prev,
      [destinoActual]: url
    }));
    setModalAbierto(false);
    setOpcionesImagenes([]);
  };

  return (
    <>
      <section id="destinos" className="py-16 px-4 md:px-8 lg:px-12 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Destinos</h2>
            <p className="text-gray-600">Descubre los lugares que visitarás en tu viaje</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {viaje.destinos.map((destino, index) => {
              const dias = contarDiasPorDestino(destino);
              const imagenPersonalizada = imagenesPersonalizadas[destino];
              const imagen = imagenPersonalizada || imagenesDestinos[destino] || `https://source.unsplash.com/800x600/?${encodeURIComponent(destino)}`;
              const highlights = highlightsPorDestino[destino] || ['Puntos de interés', 'Cultura local', 'Gastronomía'];

              return (
                <Card key={index} className="overflow-hidden group hover:shadow-lg transition-shadow duration-300">
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={imagen} 
                      alt={destino}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    
                    <button
                      onClick={() => buscarImagenes(destino)}
                      disabled={buscandoImagenes === destino}
                      className="absolute top-4 right-4 p-2 bg-white/90 hover:bg-white rounded-full shadow-lg transition-all disabled:opacity-50"
                      title="Buscar imágenes"
                    >
                      {buscandoImagenes === destino ? (
                        <div className="w-5 h-5 border-2 border-[#00ADB9] border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <ImageIcon className="w-5 h-5 text-[#00ADB9]" />
                      )}
                    </button>
                    
                    <div className="absolute bottom-4 left-4">
                      <span className="px-3 py-1 bg-[#00ADB9] text-white text-sm font-medium rounded-full">
                        {dias} {dias === 1 ? 'día' : 'días'}
                      </span>
                    </div>
                  </div>

                  <CardContent className="p-5">
                    <div className="flex items-center gap-2 mb-3">
                      <MapPin className="w-5 h-5 text-[#00ADB9]" />
                      <h3 className="text-xl font-bold text-gray-900">{destino}</h3>
                    </div>

                    <p className="text-gray-600 text-sm mb-4">
                      Explora {destino} con sus principales atracciones y experiencias únicas 
                      que te esperan durante tu estancia.
                    </p>

                    <div className="space-y-2">
                      <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                        Highlights
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {highlights.map((highlight, i) => (
                          <span 
                            key={i}
                            className="inline-flex items-center gap-1 px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-md"
                          >
                            <Star className="w-3 h-3 text-[#00ADB9]" />
                            {highlight}
                          </span>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <Card className="mt-8">
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <Camera className="w-5 h-5 text-[#00ADB9]" />
                <h3 className="font-semibold text-gray-900">Ruta del viaje</h3>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {viaje.destinos.map((destino, index) => (
                  <div key={index} className="flex items-center">
                    <span className="px-4 py-2 bg-[#00ADB9] text-white rounded-full font-medium">
                      {index + 1}. {destino}
                    </span>
                    {index < viaje.destinos.length - 1 && (
                      <span className="mx-2 text-gray-400">→</span>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {modalAbierto && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setModalAbierto(false)}>
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[80vh] overflow-auto" onClick={(e) => e.stopPropagation()}>
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold">Selecciona una imagen para {destinoActual}</h3>
                <button 
                  onClick={() => setModalAbierto(false)}
                  className="text-gray-500 hover:text-gray-700 text-2xl"
                >
                  ×
                </button>
              </div>
              <div className="grid grid-cols-3 gap-4">
                {opcionesImagenes.map((img) => (
                  <div key={img.id} className="relative group cursor-pointer" onClick={() => seleccionarImagen(img.url)}>
                    <img 
                      src={img.urlPequeña} 
                      alt={img.descripcion}
                      className="w-full h-48 object-cover rounded-lg group-hover:opacity-75 transition"
                    />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                      <span className="bg-[#00ADB9] text-white px-4 py-2 rounded-full">Seleccionar</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
