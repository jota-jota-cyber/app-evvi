import { useState } from 'react';
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { arrayMove, SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy, useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { GripVertical, Plus, Trash2, Star, ImageIcon } from 'lucide-react';
import type { Alojamiento } from '@/types';

interface EditarAlojamientosProps {
  alojamientos: Alojamiento[];
  onChange: (alojamientos: Alojamiento[]) => void;
}

interface SortableAlojamientoProps {
  alojamiento: Alojamiento;
  onUpdate: (alojamiento: Alojamiento) => void;
  onDelete: () => void;
}

function SortableAlojamientoItem({ alojamiento, onUpdate, onDelete }: SortableAlojamientoProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: alojamiento.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const [editando, setEditando] = useState(false);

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
        <img 
          src={alojamiento.imagen} 
          alt={alojamiento.nombre}
          className="w-16 h-16 object-cover rounded-md"
        />
        <div className="flex-1 min-w-0">
          <h4 className="font-medium text-gray-900 truncate">{alojamiento.nombre}</h4>
          <p className="text-sm text-gray-500">{alojamiento.destino} • {alojamiento.noches} noches</p>
          <div className="flex items-center gap-1 mt-1">
            {[...Array(alojamiento.categoria)].map((_, i) => (
              <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
            ))}
          </div>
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
          <h4 className="font-medium">Editar Alojamiento</h4>
          <Button variant="ghost" size="sm" onClick={() => setEditando(false)}>
            Cerrar
          </Button>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Nombre</Label>
            <Input
              value={alojamiento.nombre}
              onChange={(e) => onUpdate({ ...alojamiento, nombre: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label>Destino</Label>
            <Input
              value={alojamiento.destino}
              onChange={(e) => onUpdate({ ...alojamiento, destino: e.target.value })}
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label>Categoría</Label>
            <Select 
              value={alojamiento.categoria.toString()} 
              onValueChange={(v) => onUpdate({ ...alojamiento, categoria: parseInt(v) })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {[1, 2, 3, 4, 5].map((cat) => (
                  <SelectItem key={cat} value={cat.toString()}>
                    {cat} estrellas
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Régimen</Label>
            <Select 
              value={alojamiento.regimen} 
              onValueChange={(v) => onUpdate({ ...alojamiento, regimen: v as any })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="AD">Alojamiento y Desayuno</SelectItem>
                <SelectItem value="MP">Media Pensión</SelectItem>
                <SelectItem value="PC">Pensión Completa</SelectItem>
                <SelectItem value="TI">Todo Incluido</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Noches</Label>
            <Input
              type="number"
              min={1}
              value={alojamiento.noches}
              onChange={(e) => onUpdate({ ...alojamiento, noches: parseInt(e.target.value) || 1 })}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Fecha entrada</Label>
            <Input
              type="date"
              value={alojamiento.fechaEntrada}
              onChange={(e) => onUpdate({ ...alojamiento, fechaEntrada: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label>Fecha salida</Label>
            <Input
              type="date"
              value={alojamiento.fechaSalida}
              onChange={(e) => onUpdate({ ...alojamiento, fechaSalida: e.target.value })}
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label>URL Imagen</Label>
          <Input
            value={alojamiento.imagen}
            onChange={(e) => onUpdate({ ...alojamiento, imagen: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label>Descripción</Label>
          <Textarea
            value={alojamiento.descripcion}
            onChange={(e) => onUpdate({ ...alojamiento, descripcion: e.target.value })}
            rows={2}
          />
        </div>

        <div className="space-y-2">
          <Label>Servicios (separados por coma)</Label>
          <Input
            value={alojamiento.servicios.join(', ')}
            onChange={(e) => onUpdate({ ...alojamiento, servicios: e.target.value.split(',').map(s => s.trim()).filter(Boolean) })}
            placeholder="WiFi, Desayuno, Piscina..."
          />
        </div>

        <div className="space-y-2">
          <Label>Notas</Label>
          <Input
            value={alojamiento.notas || ''}
            onChange={(e) => onUpdate({ ...alojamiento, notas: e.target.value })}
            placeholder="Notas importantes..."
          />
        </div>
      </CardContent>
    </Card>
  );
}

export function EditarAlojamientos({ alojamientos, onChange }: EditarAlojamientosProps) {
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: any) => {
    const { active, over } = event;
    if (active.id !== over.id) {
      const oldIndex = alojamientos.findIndex(a => a.id === active.id);
      const newIndex = alojamientos.findIndex(a => a.id === over.id);
      onChange(arrayMove(alojamientos, oldIndex, newIndex));
    }
  };

  const agregarAlojamiento = () => {
    const nuevo: Alojamiento = {
      id: `hotel-${Date.now()}`,
      nombre: 'Nuevo Hotel',
      destino: '',
      imagen: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&q=80',
      categoria: 4,
      regimen: 'AD',
      noches: 1,
      fechaEntrada: '',
      fechaSalida: '',
      servicios: [],
      descripcion: '',
    };
    onChange([...alojamientos, nuevo]);
  };

  const actualizarAlojamiento = (actualizado: Alojamiento) => {
    onChange(alojamientos.map(a => a.id === actualizado.id ? actualizado : a));
  };

  const eliminarAlojamiento = (id: string) => {
    onChange(alojamientos.filter(a => a.id !== id));
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">
          Arrastra para reordenar • {alojamientos.length} alojamientos
        </p>
        <Button onClick={agregarAlojamiento} className="bg-[#00ADB9] hover:bg-[#008A93]">
          <Plus className="w-4 h-4 mr-2" />
          Añadir alojamiento
        </Button>
      </div>

      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={alojamientos.map(a => a.id)} strategy={verticalListSortingStrategy}>
          <div className="space-y-3">
            {alojamientos.map((alojamiento) => (
              <SortableAlojamientoItem
                key={alojamiento.id}
                alojamiento={alojamiento}
                onUpdate={actualizarAlojamiento}
                onDelete={() => eliminarAlojamiento(alojamiento.id)}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>

      {alojamientos.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          <ImageIcon className="w-12 h-12 mx-auto mb-3 text-gray-300" />
          <p>No hay alojamientos añadidos</p>
          <Button onClick={agregarAlojamiento} variant="outline" className="mt-3">
            Añadir el primero
          </Button>
        </div>
      )}
    </div>
  );
}
