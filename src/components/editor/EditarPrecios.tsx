
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { arrayMove, SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy, useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { GripVertical, Plus, Trash2, Euro, Calculator } from 'lucide-react';
import type { Precio } from '@/types';

interface EditarPreciosProps {
  precios: Precio[];
  numViajeros: number;
  onChange: (precios: Precio[]) => void;
}

interface SortablePrecioProps {
  precio: Precio;
  index: number;
  onUpdate: (precio: Precio) => void;
  onDelete: () => void;
}

function SortablePrecioItem({ precio, index, onUpdate, onDelete }: SortablePrecioProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: `precio-${index}` });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const total = precio.precioUnitario * precio.cantidad;

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="flex items-center gap-3 p-3 bg-white border border-gray-200 rounded-lg"
    >
      <button {...attributes} {...listeners} className="cursor-grab active:cursor-grabbing">
        <GripVertical className="w-5 h-5 text-gray-400" />
      </button>
      
      <div className="flex-1 grid grid-cols-12 gap-3">
        <div className="col-span-3">
          <Input
            placeholder="Concepto"
            value={precio.concepto}
            onChange={(e) => onUpdate({ ...precio, concepto: e.target.value })}
            className="text-sm"
          />
        </div>
        <div className="col-span-4">
          <Input
            placeholder="Detalle"
            value={precio.detalle}
            onChange={(e) => onUpdate({ ...precio, detalle: e.target.value })}
            className="text-sm"
          />
        </div>
        <div className="col-span-2">
          <Input
            type="number"
            placeholder="Precio"
            value={precio.precioUnitario || ''}
            onChange={(e) => onUpdate({ ...precio, precioUnitario: parseFloat(e.target.value) || 0 })}
            className="text-sm"
          />
        </div>
        <div className="col-span-1">
          <Input
            type="number"
            placeholder="Cant."
            value={precio.cantidad || ''}
            onChange={(e) => onUpdate({ ...precio, cantidad: parseInt(e.target.value) || 0 })}
            className="text-sm text-center"
          />
        </div>
        <div className="col-span-2 flex items-center justify-end">
          <span className="font-semibold text-[#00ADB9]">{total.toLocaleString('es-ES')} €</span>
        </div>
      </div>

      <Button variant="ghost" size="icon" onClick={onDelete} className="text-red-500 hover:text-red-700">
        <Trash2 className="w-4 h-4" />
      </Button>
    </div>
  );
}

export function EditarPrecios({ precios, numViajeros, onChange }: EditarPreciosProps) {
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: any) => {
    const { active, over } = event;
    if (active.id !== over.id) {
      const oldIndex = parseInt(active.id.split('-')[1]);
      const newIndex = parseInt(over.id.split('-')[1]);
      onChange(arrayMove(precios, oldIndex, newIndex));
    }
  };

  const agregarPrecio = () => {
    const nuevo: Precio = {
      concepto: 'Nuevo concepto',
      detalle: '',
      precioUnitario: 0,
      cantidad: numViajeros,
      total: 0,
    };
    onChange([...precios, nuevo]);
  };

  const actualizarPrecio = (index: number, actualizado: Precio) => {
    const nuevosPrecios = [...precios];
    nuevosPrecios[index] = {
      ...actualizado,
      total: actualizado.precioUnitario * actualizado.cantidad,
    };
    onChange(nuevosPrecios);
  };

  const eliminarPrecio = (index: number) => {
    onChange(precios.filter((_, i) => i !== index));
  };

  const totalGeneral = precios.reduce((sum, p) => sum + (p.precioUnitario * p.cantidad), 0);
  const totalPorPersona = numViajeros > 0 ? totalGeneral / numViajeros : 0;

  return (
    <div className="space-y-4">
      {/* Resumen */}
      <Card className="bg-[#E6F7F8] border-[#00ADB9]">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Calculator className="w-5 h-5 text-[#00ADB9]" />
              <span className="font-medium text-gray-700">Total del viaje:</span>
            </div>
            <span className="text-2xl font-bold text-[#00ADB9]">{totalGeneral.toLocaleString('es-ES')} €</span>
          </div>
          <div className="flex items-center justify-between mt-2 text-sm">
            <span className="text-gray-600">Por persona ({numViajeros} viajeros):</span>
            <span className="font-semibold text-gray-700">{totalPorPersona.toLocaleString('es-ES')} €</span>
          </div>
        </CardContent>
      </Card>

      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">
          Arrastra para reordenar • {precios.length} conceptos
        </p>
        <Button onClick={agregarPrecio} className="bg-[#00ADB9] hover:bg-[#008A93]">
          <Plus className="w-4 h-4 mr-2" />
          Añadir concepto
        </Button>
      </div>

      {/* Header */}
      <div className="flex items-center gap-3 px-3 py-2 bg-gray-100 rounded-lg text-sm font-medium text-gray-600">
        <div className="w-5" /> {/* Espacio para el grip */}
        <div className="flex-1 grid grid-cols-12 gap-3">
          <div className="col-span-3">Concepto</div>
          <div className="col-span-4">Detalle</div>
          <div className="col-span-2">Precio €</div>
          <div className="col-span-1 text-center">Cant.</div>
          <div className="col-span-2 text-right">Total</div>
        </div>
        <div className="w-8" /> {/* Espacio para el botón eliminar */}
      </div>

      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={precios.map((_, i) => `precio-${i}`)} strategy={verticalListSortingStrategy}>
          <div className="space-y-2">
            {precios.map((precio, index) => (
              <SortablePrecioItem
                key={`precio-${index}`}
                precio={precio}
                index={index}
                onUpdate={(p) => actualizarPrecio(index, p)}
                onDelete={() => eliminarPrecio(index)}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>

      {precios.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          <Euro className="w-12 h-12 mx-auto mb-3 text-gray-300" />
          <p>No hay precios añadidos</p>
          <Button onClick={agregarPrecio} variant="outline" className="mt-3">
            Añadir el primero
          </Button>
        </div>
      )}
    </div>
  );
}
