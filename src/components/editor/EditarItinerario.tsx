import { useState } from 'react';
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { arrayMove, SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy, useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger } from '@/components/ui/select';
import { GripVertical, Plus, Trash2, Calendar, Clock, Plane, Bus, Hotel, Utensils, Camera, Sun } from 'lucide-react';
import type { DiaItinerario, Actividad, TipoActividad } from '@/types';

interface EditarItinerarioProps {
  itinerario: DiaItinerario[];
  onChange: (itinerario: DiaItinerario[]) => void;
}

const iconosActividad: Record<TipoActividad, React.ElementType> = {
  'vuelo': Plane,
  'traslado': Bus,
  'hotel': Hotel,
  'comida': Utensils,
  'tour': Camera,
  'libre': Sun,
  'otro': Clock,
  'tren': Bus,
};

interface SortableDiaProps {
  dia: DiaItinerario;
  onUpdate: (dia: DiaItinerario) => void;
  onDelete: () => void;
}

function SortableDiaItem({ dia, onUpdate, onDelete }: SortableDiaProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: dia.dia.toString() });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const [editando, setEditando] = useState(false);

  const agregarActividad = () => {
    const nuevaActividad: Actividad = {
      titulo: 'Nueva actividad',
      descripcion: '',
      tipo: 'otro',
    };
    onUpdate({ ...dia, actividades: [...dia.actividades, nuevaActividad] });
  };

  const actualizarActividad = (index: number, actividad: Actividad) => {
    const nuevasActividades = [...dia.actividades];
    nuevasActividades[index] = actividad;
    onUpdate({ ...dia, actividades: nuevasActividades });
  };

  const eliminarActividad = (index: number) => {
    onUpdate({ ...dia, actividades: dia.actividades.filter((_, i) => i !== index) });
  };

  if (!editando) {
    return (
      <div
        ref={setNodeRef}
        style={style}
        className="flex items-center gap-3 p-3 bg-white border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
      >
        <button {...attributes} {...listeners} className="cursor-grab active:cursor-grabbing">
          <GripVertical className="w-5 h-5 text-gray-400" />
        </button>
        <div className="w-8 h-8 rounded-full bg-[#00ADB9] text-white flex items-center justify-center font-bold text-sm">
          {dia.dia}
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="font-medium text-gray-900">{dia.titulo}</h4>
          <p className="text-sm text-gray-500">{dia.destino} • {dia.actividades.length} actividades</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={() => setEditando(true)}>
            Editar
          </Button>
          <Button variant="ghost" size="icon" onClick={onDelete} className="text-red-500 hover:text-red-700">
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>
    );
  }

  return (
    <Card ref={setNodeRef} style={style} className="border-2 border-[#00ADB9]">
      <CardContent className="p-4 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[#00ADB9] text-white flex items-center justify-center font-bold text-sm">
              {dia.dia}
            </div>
            <h4 className="font-medium">Editar Día {dia.dia}</h4>
          </div>
          <Button variant="ghost" size="sm" onClick={() => setEditando(false)}>
            Cerrar
          </Button>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Título</Label>
            <Input
              value={dia.titulo}
              onChange={(e) => onUpdate({ ...dia, titulo: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label>Destino</Label>
            <Input
              value={dia.destino}
              onChange={(e) => onUpdate({ ...dia, destino: e.target.value })}
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label>Fecha</Label>
          <Input
            type="date"
            value={dia.fecha}
            onChange={(e) => onUpdate({ ...dia, fecha: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label>Descripción</Label>
          <Textarea
            value={dia.descripcion}
            onChange={(e) => onUpdate({ ...dia, descripcion: e.target.value })}
            rows={3}
          />
        </div>

        <div className="space-y-2">
          <Label>Incluido (uno por línea)</Label>
          <Textarea
            value={dia.incluido.join('\n')}
            onChange={(e) => onUpdate({ ...dia, incluido: e.target.value.split('\n').filter(Boolean) })}
            rows={3}
          />
        </div>

        <div className="space-y-2">
          <Label>No incluido (uno por línea)</Label>
          <Textarea
            value={dia.excluido.join('\n')}
            onChange={(e) => onUpdate({ ...dia, excluido: e.target.value.split('\n').filter(Boolean) })}
            rows={2}
          />
        </div>

        <div className="space-y-2">
          <Label>Notas</Label>
          <Input
            value={dia.notas || ''}
            onChange={(e) => onUpdate({ ...dia, notas: e.target.value })}
          />
        </div>

        {/* Actividades */}
        <div className="space-y-3 pt-4 border-t">
          <div className="flex items-center justify-between">
            <Label>Actividades del día</Label>
            <Button onClick={agregarActividad} size="sm" variant="outline">
              <Plus className="w-4 h-4 mr-1" />
              Añadir
            </Button>
          </div>

          {dia.actividades.map((actividad, index) => {
            const Icon = iconosActividad[actividad.tipo];
            return (
              <div key={index} className="flex items-start gap-2 p-3 bg-gray-50 rounded-lg">
                <Select 
                  value={actividad.tipo} 
                  onValueChange={(v) => actualizarActividad(index, { ...actividad, tipo: v as TipoActividad })}
                >
                  <SelectTrigger className="w-24">
                    <Icon className="w-4 h-4" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="vuelo">Vuelo</SelectItem>
                    <SelectItem value="tren">Tren</SelectItem>
                    <SelectItem value="traslado">Traslado</SelectItem>
                    <SelectItem value="hotel">Hotel</SelectItem>
                    <SelectItem value="comida">Comida</SelectItem>
                    <SelectItem value="tour">Tour</SelectItem>
                    <SelectItem value="libre">Libre</SelectItem>
                    <SelectItem value="otro">Otro</SelectItem>
                  </SelectContent>
                </Select>

                <Input
                  placeholder="Hora (opcional)"
                  value={actividad.hora || ''}
                  onChange={(e) => actualizarActividad(index, { ...actividad, hora: e.target.value })}
                  className="w-24"
                />

                <Input
                  placeholder="Título"
                  value={actividad.titulo}
                  onChange={(e) => actualizarActividad(index, { ...actividad, titulo: e.target.value })}
                  className="flex-1"
                />

                <Input
                  placeholder="Descripción"
                  value={actividad.descripcion}
                  onChange={(e) => actualizarActividad(index, { ...actividad, descripcion: e.target.value })}
                  className="flex-1"
                />

                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={() => eliminarActividad(index)}
                  className="text-red-500"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}

export function EditarItinerario({ itinerario, onChange }: EditarItinerarioProps) {
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: any) => {
    const { active, over } = event;
    if (active.id !== over.id) {
      const oldIndex = itinerario.findIndex(d => d.dia.toString() === active.id);
      const newIndex = itinerario.findIndex(d => d.dia.toString() === over.id);
      const nuevoItinerario = arrayMove(itinerario, oldIndex, newIndex);
      // Reenumerar días
      onChange(nuevoItinerario.map((dia, i) => ({ ...dia, dia: i + 1 })));
    }
  };

  const agregarDia = () => {
    const nuevoDia: DiaItinerario = {
      dia: itinerario.length + 1,
      fecha: '',
      titulo: `Día ${itinerario.length + 1}`,
      destino: '',
      descripcion: '',
      incluido: [],
      excluido: [],
      actividades: [],
    };
    onChange([...itinerario, nuevoDia]);
  };

  const actualizarDia = (actualizado: DiaItinerario) => {
    onChange(itinerario.map(d => d.dia === actualizado.dia ? actualizado : d));
  };

  const eliminarDia = (diaNum: number) => {
    const nuevoItinerario = itinerario.filter(d => d.dia !== diaNum);
    onChange(nuevoItinerario.map((dia, i) => ({ ...dia, dia: i + 1 })));
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">
          Arrastra para reordenar • {itinerario.length} días
        </p>
        <Button onClick={agregarDia} className="bg-[#00ADB9] hover:bg-[#008A93]">
          <Plus className="w-4 h-4 mr-2" />
          Añadir día
        </Button>
      </div>

      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={itinerario.map(d => d.dia.toString())} strategy={verticalListSortingStrategy}>
          <div className="space-y-3">
            {itinerario.map((dia) => (
              <SortableDiaItem
                key={dia.dia}
                dia={dia}
                onUpdate={actualizarDia}
                onDelete={() => eliminarDia(dia.dia)}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>

      {itinerario.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          <Calendar className="w-12 h-12 mx-auto mb-3 text-gray-300" />
          <p>No hay días añadidos al itinerario</p>
          <Button onClick={agregarDia} variant="outline" className="mt-3">
            Añadir el primero
          </Button>
        </div>
      )}
    </div>
  );
}
