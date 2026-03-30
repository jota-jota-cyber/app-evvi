import { useState } from 'react';
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { arrayMove, SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy, useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { GripVertical, Plus, Trash2, Plane, Train, Bus, Ship, Car } from 'lucide-react';
import type { Transporte, TipoTransporte } from '@/types';

interface EditarTransportesProps {
  transportes: Transporte[];
  onChange: (transportes: Transporte[]) => void;
}

const iconosTransporte: Record<TipoTransporte, React.ElementType> = {
  'vuelo': Plane,
  'tren': Train,
  'bus': Bus,
  'barco': Ship,
  'traslado': Car,
  'coche': Car,
};

const coloresTransporte: Record<TipoTransporte, string> = {
  'vuelo': 'bg-blue-500',
  'tren': 'bg-green-500',
  'bus': 'bg-orange-500',
  'barco': 'bg-cyan-500',
  'traslado': 'bg-purple-500',
  'coche': 'bg-gray-500',
};

interface SortableTransporteProps {
  transporte: Transporte;
  onUpdate: (transporte: Transporte) => void;
  onDelete: () => void;
}

function SortableTransporteItem({ transporte, onUpdate, onDelete }: SortableTransporteProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: transporte.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const [editando, setEditando] = useState(false);
  const Icon = iconosTransporte[transporte.tipo];
  const colorClass = coloresTransporte[transporte.tipo];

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
        <div className={`w-10 h-10 rounded-lg ${colorClass} text-white flex items-center justify-center`}>
          <Icon className="w-5 h-5" />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="font-medium text-gray-900">{transporte.ruta}</h4>
          <p className="text-sm text-gray-500">{transporte.compania} • {transporte.referencia}</p>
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
            <div className={`w-8 h-8 rounded-lg ${colorClass} text-white flex items-center justify-center`}>
              <Icon className="w-4 h-4" />
            </div>
            <h4 className="font-medium">Editar Transporte</h4>
          </div>
          <Button variant="ghost" size="sm" onClick={() => setEditando(false)}>
            Cerrar
          </Button>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Tipo</Label>
            <Select 
              value={transporte.tipo} 
              onValueChange={(v) => onUpdate({ ...transporte, tipo: v as TipoTransporte })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="vuelo">Vuelo</SelectItem>
                <SelectItem value="tren">Tren</SelectItem>
                <SelectItem value="bus">Autobús</SelectItem>
                <SelectItem value="barco">Barco</SelectItem>
                <SelectItem value="traslado">Traslado privado</SelectItem>
                <SelectItem value="coche">Coche de alquiler</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Compañía</Label>
            <Input
              value={transporte.compania}
              onChange={(e) => onUpdate({ ...transporte, compania: e.target.value })}
              placeholder="Ej: Japan Airlines"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label>Ruta</Label>
          <Input
            value={transporte.ruta}
            onChange={(e) => onUpdate({ ...transporte, ruta: e.target.value })}
            placeholder="Ej: Madrid - Tokio"
          />
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label>Fecha</Label>
            <Input
              type="date"
              value={transporte.fecha}
              onChange={(e) => onUpdate({ ...transporte, fecha: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label>Hora salida</Label>
            <Input
              type="time"
              value={transporte.horaSalida || ''}
              onChange={(e) => onUpdate({ ...transporte, horaSalida: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label>Hora llegada</Label>
            <Input
              type="time"
              value={transporte.horaLlegada || ''}
              onChange={(e) => onUpdate({ ...transporte, horaLlegada: e.target.value })}
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label>Referencia/Número</Label>
          <Input
            value={transporte.referencia}
            onChange={(e) => onUpdate({ ...transporte, referencia: e.target.value })}
            placeholder="Ej: JL708"
          />
        </div>

        <div className="space-y-2">
          <Label>Notas</Label>
          <Input
            value={transporte.notas || ''}
            onChange={(e) => onUpdate({ ...transporte, notas: e.target.value })}
            placeholder="Notas adicionales..."
          />
        </div>
      </CardContent>
    </Card>
  );
}

export function EditarTransportes({ transportes, onChange }: EditarTransportesProps) {
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: any) => {
    const { active, over } = event;
    if (active.id !== over.id) {
      const oldIndex = transportes.findIndex(t => t.id === active.id);
      const newIndex = transportes.findIndex(t => t.id === over.id);
      onChange(arrayMove(transportes, oldIndex, newIndex));
    }
  };

  const agregarTransporte = () => {
    const nuevo: Transporte = {
      id: `trans-${Date.now()}`,
      tipo: 'vuelo',
      compania: '',
      ruta: '',
      fecha: '',
      referencia: '',
    };
    onChange([...transportes, nuevo]);
  };

  const actualizarTransporte = (actualizado: Transporte) => {
    onChange(transportes.map(t => t.id === actualizado.id ? actualizado : t));
  };

  const eliminarTransporte = (id: string) => {
    onChange(transportes.filter(t => t.id !== id));
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">
          Arrastra para reordenar • {transportes.length} transportes
        </p>
        <Button onClick={agregarTransporte} className="bg-[#00ADB9] hover:bg-[#008A93]">
          <Plus className="w-4 h-4 mr-2" />
          Añadir transporte
        </Button>
      </div>

      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={transportes.map(t => t.id)} strategy={verticalListSortingStrategy}>
          <div className="space-y-3">
            {transportes.map((transporte) => (
              <SortableTransporteItem
                key={transporte.id}
                transporte={transporte}
                onUpdate={actualizarTransporte}
                onDelete={() => eliminarTransporte(transporte.id)}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>

      {transportes.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          <Plane className="w-12 h-12 mx-auto mb-3 text-gray-300" />
          <p>No hay transportes añadidos</p>
          <Button onClick={agregarTransporte} variant="outline" className="mt-3">
            Añadir el primero
          </Button>
        </div>
      )}
    </div>
  );
}
