import { useState } from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ImageIcon, Search } from 'lucide-react';
import type { Viaje, TipoViaje } from '@/types';

interface EditarGeneralProps {
  viaje: Viaje;
  onChange: <K extends keyof Viaje>(campo: K, valor: Viaje[K]) => void;
}

const tiposViaje: { value: TipoViaje; label: string }[] = [
  { value: 'novios', label: 'Viaje de Novios' },
  { value: 'familia', label: 'Viaje en Familia' },
  { value: 'pareja', label: 'Viaje de Pareja' },
  { value: 'grupo', label: 'Viaje de Grupo' },
  { value: 'individual', label: 'Viaje Individual' },
  { value: 'amedida', label: 'Viaje a Medida' },
];

export function EditarGeneral({ viaje, onChange }: EditarGeneralProps) {
  const [buscandoImagen, setBuscandoImagen] = useState(false);
  const [queryImagen, setQueryImagen] = useState('');

  // Simulación de búsqueda de imágenes
  const imagenesEjemplo = [
    'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400&q=80',
    'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=400&q=80',
    'https://images.unsplash.com/photo-1590559899731-a382839e5549?w=400&q=80',
    'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400&q=80',
    'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=400&q=80',
    'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=400&q=80',
  ];

  const calcularDuracion = (inicio: string, fin: string) => {
    if (!inicio || !fin) return { dias: 0, noches: 0 };
    const start = new Date(inicio);
    const end = new Date(fin);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return { dias: diffDays + 1, noches: diffDays };
  };

  const handleFechaChange = (tipo: 'inicio' | 'fin', valor: string) => {
    const nuevaFechaInicio = tipo === 'inicio' ? valor : viaje.fechaInicio;
    const nuevaFechaFin = tipo === 'fin' ? valor : viaje.fechaFin;
    
    onChange(tipo === 'inicio' ? 'fechaInicio' : 'fechaFin', valor);
    
    const duracion = calcularDuracion(nuevaFechaInicio, nuevaFechaFin);
    if (duracion.dias > 0) {
      onChange('duracionDias', duracion.dias);
      onChange('duracionNoches', duracion.noches);
    }
  };

  return (
    <div className="space-y-6">
      {/* Imagen Hero */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <ImageIcon className="w-5 h-5 text-[#00ADB9]" />
            Imagen Principal
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="relative h-48 rounded-lg overflow-hidden">
            <img 
              src={viaje.imagenHero} 
              alt="Hero"
              className="w-full h-full object-cover"
            />
          </div>
          
          <div className="flex gap-2">
            <Input
              value={viaje.imagenHero}
              onChange={(e) => onChange('imagenHero', e.target.value)}
              placeholder="URL de la imagen"
            />
            <Button 
              variant="outline" 
              onClick={() => setBuscandoImagen(!buscandoImagen)}
            >
              <Search className="w-4 h-4" />
            </Button>
          </div>

          {buscandoImagen && (
            <div className="space-y-2">
              <Input
                value={queryImagen}
                onChange={(e) => setQueryImagen(e.target.value)}
                placeholder="Buscar imágenes..."
              />
              <div className="grid grid-cols-3 gap-2">
                {imagenesEjemplo.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      onChange('imagenHero', img);
                      setBuscandoImagen(false);
                    }}
                    className="relative h-20 rounded-lg overflow-hidden hover:ring-2 hover:ring-[#00ADB9]"
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Información básica */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Información Básica</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Título del viaje</Label>
            <Input
              value={viaje.titulo}
              onChange={(e) => onChange('titulo', e.target.value)}
              placeholder="Ej: Descubre Japón - Viaje de Novios"
            />
          </div>

       <div className="space-y-2">
  <Label>Tipo de viaje</Label>
  <select
    value={viaje.tipo}
    onChange={(e) => onChange('tipo', e.target.value as TipoViaje)}
    className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
  >
    {tiposViaje.map((tipo) => (
      <option key={tipo.value} value={tipo.value}>
        {tipo.label}
      </option>
    ))}
  </select>
</div>


          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Fecha de inicio</Label>
              <Input
                type="date"
                value={viaje.fechaInicio}
                onChange={(e) => handleFechaChange('inicio', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Fecha de fin</Label>
              <Input
                type="date"
                value={viaje.fechaFin}
                onChange={(e) => handleFechaChange('fin', e.target.value)}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Número de viajeros</Label>
              <Input
                type="number"
                min={1}
                value={viaje.numViajeros}
                onChange={(e) => onChange('numViajeros', parseInt(e.target.value) || 1)}
              />
            </div>
            <div className="space-y-2">
              <Label>Referencia</Label>
              <Input
                value={viaje.referencia}
                onChange={(e) => onChange('referencia', e.target.value)}
                placeholder="REF-2026-001"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-3 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-500">Duración</p>
              <p className="text-lg font-semibold text-[#00ADB9]">
                {viaje.duracionDias} días / {viaje.duracionNoches} noches
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Destinos */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Destinos</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Destinos (separados por coma)</Label>
            <Input
              value={viaje.destinos.join(', ')}
              onChange={(e) => onChange('destinos', e.target.value.split(',').map(d => d.trim()).filter(Boolean))}
              placeholder="Tokio, Kioto, Osaka"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {viaje.destinos.map((destino, i) => (
              <span key={i} className="px-3 py-1 bg-[#E6F7F8] text-[#00ADB9] rounded-full text-sm">
                {destino}
              </span>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Términos y condiciones */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Términos y Condiciones</CardTitle>
        </CardHeader>
        <CardContent>
          <Textarea
            value={viaje.terminos}
            onChange={(e) => onChange('terminos', e.target.value)}
            rows={10}
            placeholder="Condiciones de pago, cancelación, etc."
          />
        </CardContent>
      </Card>
    </div>
  );
}
