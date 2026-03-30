import { useState, useEffect, useCallback } from 'react';
import type { Viaje, Plantilla } from '@/types';
import { viajeEjemplo, plantillas } from '@/data/viajeEjemplo';

const STORAGE_KEY = 'evvi-viaje-actual';
const VISITAS_KEY = 'evvi-viaje-visitas';

export function useViaje() {
  const [viaje, setViaje] = useState<Viaje>(viajeEjemplo);
  const [modoEdicion, setModoEdicion] = useState(true);
  const [visitas, setVisitas] = useState(0);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const guardado = localStorage.getItem(STORAGE_KEY);
    if (guardado) {
      try { setViaje(JSON.parse(guardado)); } catch { setViaje(viajeEjemplo); }
    }
    const v = localStorage.getItem(VISITAS_KEY);
    if (v) setVisitas(parseInt(v, 10));
    setCargando(false);
  }, []);

  useEffect(() => {
    if (!cargando) localStorage.setItem(STORAGE_KEY, JSON.stringify(viaje));
  }, [viaje, cargando]);

  useEffect(() => {
    localStorage.setItem(VISITAS_KEY, visitas.toString());
  }, [visitas]);

  const incrementarVisitas = useCallback(() => {
    setVisitas((prev) => prev + 1);
  }, []);

  const actualizarViaje = useCallback((campo: keyof Viaje, valor: any) => {
    setViaje((prev) => ({ ...prev, [campo]: valor, ultimaModificacion: new Date().toISOString() }));
  }, []);

  const actualizarAlojamiento = useCallback((id: string, datos: Partial<Viaje['alojamientos'][0]>) => {
    setViaje((prev) => ({
      ...prev,
      alojamientos: prev.alojamientos.map((a) => a.id === id ? { ...a, ...datos } : a),
      ultimaModificacion: new Date().toISOString(),
    }));
  }, []);

  const agregarAlojamiento = useCallback((alojamiento: Viaje['alojamientos'][0]) => {
    setViaje((prev) => ({
      ...prev,
      alojamientos: [...prev.alojamientos, alojamiento],
      ultimaModificacion: new Date().toISOString(),
    }));
  }, []);

  const eliminarAlojamiento = useCallback((id: string) => {
    setViaje((prev) => ({
      ...prev,
      alojamientos: prev.alojamientos.filter((a) => a.id !== id),
      ultimaModificacion: new Date().toISOString(),
    }));
  }, []);

  const actualizarDia = useCallback((dia: number, datos: Partial<Viaje['itinerario'][0]>) => {
    setViaje((prev) => ({
      ...prev,
      itinerario: prev.itinerario.map((d) => d.dia === dia ? { ...d, ...datos } : d),
      ultimaModificacion: new Date().toISOString(),
    }));
  }, []);

  const actualizarPrecio = useCallback((index: number, datos: Partial<Viaje['precios'][0]>) => {
    setViaje((prev) => ({
      ...prev,
      precios: prev.precios.map((p, i) => i === index ? { ...p, ...datos } : p),
      ultimaModificacion: new Date().toISOString(),
    }));
  }, []);
  const calcularTotal = useCallback(() => {
    return (viaje.precios || []).reduce((total, precio) => total + (precio.total || 0), 0);
  }, [viaje.precios]);

  const calcularTotalPorPersona = useCallback(() => {
    const total = calcularTotal();
    return viaje.numViajeros && viaje.numViajeros > 0 ? total / viaje.numViajeros : total;
  }, [calcularTotal, viaje.numViajeros]);

  const crearDesdePlantilla = useCallback((plantilla: Plantilla) => {
    const estructura: any = (plantilla as any).estructura || {};
    const nuevoViaje: Viaje = {
      ...viajeEjemplo, ...estructura,
      id: `evvi-${Date.now()}`,
      titulo: plantilla.nombre,
      tipo: estructura.tipo || plantilla.tipo,
      duracionDias: estructura.duracionDias ?? plantilla.duracionDias,
      duracionNoches: estructura.duracionNoches ?? (plantilla.duracionDias ? plantilla.duracionDias - 1 : 0),
      destinos: estructura.destinos ?? plantilla.destinosBase ?? viajeEjemplo.destinos,
      imagenHero: estructura.imagenHero ?? plantilla.imagenHero ?? viajeEjemplo.imagenHero,
      referencia: `REF-${Date.now().toString(36).toUpperCase()}`,
      precios: [],
      visitas: 0,
      ultimaModificacion: new Date().toISOString(),
    };
    setViaje(nuevoViaje);
    setModoEdicion(true);
    setVisitas(0);
  }, []);

  const exportarViaje = useCallback(() => JSON.stringify(viaje, null, 2), [viaje]);

  const importarViaje = useCallback((json: string) => {
    try { setViaje(JSON.parse(json)); return true; } catch { return false; }
  }, []);

  const resetearViaje = useCallback(() => {
    setViaje(viajeEjemplo);
    setVisitas(0);
  }, []);

  return {
    viaje, setViaje, modoEdicion, setModoEdicion,
    visitas, incrementarVisitas, cargando,
    actualizarViaje, actualizarAlojamiento, agregarAlojamiento,
    eliminarAlojamiento, actualizarDia, actualizarPrecio,
    calcularTotal, calcularTotalPorPersona, crearDesdePlantilla,
    resetearViaje, exportarViaje, importarViaje, plantillas,
  };
}