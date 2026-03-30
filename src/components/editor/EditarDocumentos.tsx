
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { arrayMove, SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy, useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { GripVertical, Plus, Trash2, FileText, AlertCircle, CheckCircle2 } from 'lucide-react';
import type { Documento } from '@/types';

interface EditarDocumentosProps {
  documentos: Documento[];
  onChange: (documentos: Documento[]) => void;
}

interface SortableDocumentoProps {
  documento: Documento;
  index: number;
  onUpdate: (documento: Documento) => void;
  onDelete: () => void;
}

function SortableDocumentoItem({ documento, index, onUpdate, onDelete }: SortableDocumentoProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: `doc-${index}` });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="flex items-center gap-3 p-3 bg-white border border-gray-200 rounded-lg"
    >
      <button {...attributes} {...listeners} className="cursor-grab active:cursor-grabbing">
        <GripVertical className="w-5 h-5 text-gray-400" />
      </button>
      
      <Checkbox
        checked={documento.checked}
        onCheckedChange={(checked) => onUpdate({ ...documento, checked: checked as boolean })}
      />

      <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${documento.requerido ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
        {documento.requerido ? <AlertCircle className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4" />}
      </div>

      <div className="flex-1 grid grid-cols-12 gap-3">
        <div className="col-span-4">
          <Input
            placeholder="Nombre del documento"
            value={documento.nombre}
            onChange={(e) => onUpdate({ ...documento, nombre: e.target.value })}
            className="text-sm"
          />
        </div>
        <div className="col-span-6">
          <Input
            placeholder="Descripción"
            value={documento.descripcion}
            onChange={(e) => onUpdate({ ...documento, descripcion: e.target.value })}
            className="text-sm"
          />
        </div>
        <div className="col-span-2 flex items-center gap-2">
          <Checkbox
            id={`req-${index}`}
            checked={documento.requerido}
            onCheckedChange={(checked) => onUpdate({ ...documento, requerido: checked as boolean })}
          />
          <Label htmlFor={`req-${index}`} className="text-xs cursor-pointer">Obligatorio</Label>
        </div>
      </div>

      <Button variant="ghost" size="icon" onClick={onDelete} className="text-red-500 hover:text-red-700">
        <Trash2 className="w-4 h-4" />
      </Button>
    </div>
  );
}

export function EditarDocumentos({ documentos, onChange }: EditarDocumentosProps) {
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
      onChange(arrayMove(documentos, oldIndex, newIndex));
    }
  };

  const agregarDocumento = () => {
    const nuevo: Documento = {
      nombre: 'Nuevo documento',
      requerido: true,
      descripcion: '',
      checked: false,
    };
    onChange([...documentos, nuevo]);
  };

  const actualizarDocumento = (index: number, actualizado: Documento) => {
    const nuevosDocumentos = [...documentos];
    nuevosDocumentos[index] = actualizado;
    onChange(nuevosDocumentos);
  };

  const eliminarDocumento = (index: number) => {
    onChange(documentos.filter((_, i) => i !== index));
  };

  const documentosRequeridos = documentos.filter(d => d.requerido).length;
  const documentosOpcionales = documentos.filter(d => !d.requerido).length;

  return (
    <div className="space-y-4">
      {/* Resumen */}
      <div className="flex gap-4">
        <Card className="flex-1 bg-red-50 border-red-200">
          <CardContent className="p-3 flex items-center gap-3">
            <AlertCircle className="w-5 h-5 text-red-600" />
            <div>
              <p className="text-sm text-red-600">Obligatorios</p>
              <p className="text-xl font-bold text-red-700">{documentosRequeridos}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="flex-1 bg-green-50 border-green-200">
          <CardContent className="p-3 flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-green-600" />
            <div>
              <p className="text-sm text-green-600">Opcionales</p>
              <p className="text-xl font-bold text-green-700">{documentosOpcionales}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">
          Arrastra para reordenar • {documentos.length} documentos
        </p>
        <Button onClick={agregarDocumento} className="bg-[#00ADB9] hover:bg-[#008A93]">
          <Plus className="w-4 h-4 mr-2" />
          Añadir documento
        </Button>
      </div>

      {/* Header */}
      <div className="flex items-center gap-3 px-3 py-2 bg-gray-100 rounded-lg text-sm font-medium text-gray-600">
        <div className="w-5" />
        <div className="w-4" /> {/* Checkbox */}
        <div className="w-8" /> {/* Icono */}
        <div className="flex-1 grid grid-cols-12 gap-3">
          <div className="col-span-4">Documento</div>
          <div className="col-span-6">Descripción</div>
          <div className="col-span-2">Tipo</div>
        </div>
        <div className="w-8" />
      </div>

      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={documentos.map((_, i) => `doc-${i}`)} strategy={verticalListSortingStrategy}>
          <div className="space-y-2">
            {documentos.map((documento, index) => (
              <SortableDocumentoItem
                key={`doc-${index}`}
                documento={documento}
                index={index}
                onUpdate={(d) => actualizarDocumento(index, d)}
                onDelete={() => eliminarDocumento(index)}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>

      {documentos.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          <FileText className="w-12 h-12 mx-auto mb-3 text-gray-300" />
          <p>No hay documentos añadidos</p>
          <Button onClick={agregarDocumento} variant="outline" className="mt-3">
            Añadir el primero
          </Button>
        </div>
      )}
    </div>
  );
}
