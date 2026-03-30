// Tipos principales para la aplicación de Viajes EVVI

export interface Viaje {
  id: string;
  titulo: string;
  tipo: TipoViaje;
  destinos: string[];
  fechaInicio: string;
  fechaFin: string;
  duracionDias: number;
  duracionNoches: number;
  numViajeros: number;
  referencia: string;
  imagenHero: string;
  alojamientos: Alojamiento[];
  itinerario: DiaItinerario[];
  transportes: Transporte[];
  precios: Precio[];
  terminos: string;
  informacion: InformacionViaje;
  documentos: Documento[];
  contacto: Contacto;
  visitas: number;
  ultimaModificacion: string;
}

export type TipoViaje = 
  | 'novios' 
  | 'familia' 
  | 'pareja' 
  | 'grupo' 
  | 'individual' 
  | 'amedida';

export interface Alojamiento {
  id: string;
  nombre: string;
  destino: string;
  imagen: string;
  categoria: number; // 1-5 estrellas
  regimen: Regimen;
  noches: number;
  fechaEntrada: string;
  fechaSalida: string;
  servicios: string[];
  descripcion: string;
  notas?: string;
}

export type Regimen = 'AD' | 'MP' | 'PC' | 'TI';

export interface DiaItinerario {
  dia: number;
  fecha: string;
  titulo: string;
  destino: string;
  descripcion: string;
  incluido: string[];
  excluido: string[];
  notas?: string;
  actividades: Actividad[];
}

export interface Actividad {
  hora?: string;
  titulo: string;
  descripcion: string;
  tipo: TipoActividad;
}

export type TipoActividad = 
  | 'vuelo' 
  | 'traslado' 
  | 'hotel' 
  | 'comida' 
  | 'tour' 
  | 'libre' 
  | 'otro'
  | 'tren';

export interface Transporte {
  id: string;
  tipo: TipoTransporte;
  compania: string;
  ruta: string;
  fecha: string;
  horaSalida?: string;
  horaLlegada?: string;
  referencia: string;
  notas?: string;
}

export type TipoTransporte = 
  | 'vuelo' 
  | 'tren' 
  | 'bus' 
  | 'barco' 
  | 'traslado' 
  | 'coche';

export interface Precio {
  concepto: string;
  detalle: string;
  precioUnitario: number;
  cantidad: number;
  total: number;
}

export interface InformacionViaje {
  pais: string;
  idioma: string;
  moneda: string;
  clima: string;
  diferenciaHoraria: string;
  electricidad: string;
  consejos: string[];
  emergencias: string;
}

export interface Documento {
  nombre: string;
  requerido: boolean;
  descripcion: string;
  checked?: boolean;
}

export interface Contacto {
  nombre: string;
  cargo: string;
  telefono: string;
  email: string;
  foto?: string;
  horario: string;
}

export interface Plantilla {
  id: string;
  nombre: string;
  tipo: TipoViaje;
  duracionDias: number;
  descripcion: string;

  // NUEVOS (opcionales)
  imagenHero?: string;      // foto de portada sugerida
  destinosBase?: string[];  // destinos sugeridos

  estructura: Partial<Viaje>;
}

export interface Imagen {
  id: string;
  url: string;
  alt: string;
  autor?: string;
  fuente: 'unsplash' | 'pexels' | 'upload';
}
