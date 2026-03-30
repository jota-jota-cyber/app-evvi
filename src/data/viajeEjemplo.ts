import type { Viaje, Plantilla } from '@/types';

export const viajeEjemplo: Viaje = {
  id: 'evvi-2026-001',
  titulo: 'Descubre Japón - Viaje de Novios',
  tipo: 'novios',
  destinos: ['Tokio', 'Kioto', 'Osaka'],
  fechaInicio: '2026-05-15',
  fechaFin: '2026-05-24',
  duracionDias: 10,
  duracionNoches: 9,
  numViajeros: 2,
  referencia: 'JPN-2026-001',
  imagenHero: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=1920&q=80',
  alojamientos: [
    {
      id: 'hotel-1',
      nombre: 'Hotel Shibuya Excelente',
      destino: 'Tokio',
      imagen: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&q=80',
      categoria: 4,
      regimen: 'AD',
      noches: 4,
      fechaEntrada: '2026-05-15',
      fechaSalida: '2026-05-19',
      servicios: ['WiFi', 'Desayuno', 'Gimnasio', 'Spa'],
      descripcion: 'Hotel moderno ubicado en el corazón de Shibuya, con vistas panorámicas de la ciudad.',
      notas: 'Check-in a partir de las 15:00h'
    },
    {
      id: 'hotel-2',
      nombre: 'Ryokan Gion Hatanaka',
      destino: 'Kioto',
      imagen: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=800&q=80',
      categoria: 5,
      regimen: 'MP',
      noches: 3,
      fechaEntrada: '2026-05-19',
      fechaSalida: '2026-05-22',
      servicios: ['WiFi', 'Cena tradicional', 'Ofuro', 'Kimono'],
      descripcion: 'Ryokan tradicional en el barrio de Gion, experiencia auténtica japonesa con cena kaiseki.',
      notas: 'Cena kaiseki incluida la primera noche'
    },
    {
      id: 'hotel-3',
      nombre: 'Hotel Namba Oriental',
      destino: 'Osaka',
      imagen: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80',
      categoria: 4,
      regimen: 'AD',
      noches: 2,
      fechaEntrada: '2026-05-22',
      fechaSalida: '2026-05-24',
      servicios: ['WiFi', 'Desayuno', 'Restaurante'],
      descripcion: 'Hotel boutique en el vibrante barrio de Namba, cerca de Dotonbori.',
      notas: ''
    }
  ],
  itinerario: [
    {
      dia: 1,
      fecha: '2026-05-15',
      titulo: 'Llegada a Tokio',
      destino: 'Tokio',
      descripcion: 'Llegada al aeropuerto de Narita. Traslado privado al hotel en Shibuya. Resto del día libre para descansar o dar un primer paseo por el barrio.',
      incluido: ['Vuelo internacional', 'Traslado aeropuerto-hotel', 'Alojamiento'],
      excluido: ['Comidas'],
      notas: 'El check-in en el hotel es a partir de las 15:00h. Si llegan antes, pueden dejar las maletas en consigna.',
      actividades: [
        { hora: '09:00', titulo: 'Salida vuelo Madrid-Tokio', descripcion: 'Vuelo directo con Japan Airlines', tipo: 'vuelo' },
        { hora: '17:00', titulo: 'Llegada a Narita', descripcion: 'Recepción en el aeropuerto', tipo: 'traslado' },
        { hora: '19:00', titulo: 'Check-in hotel', descripcion: 'Hotel Shibuya Excelente', tipo: 'hotel' }
      ]
    },
    {
      dia: 2,
      fecha: '2026-05-16',
      titulo: 'Descubriendo Tokio Moderno',
      destino: 'Tokio',
      descripcion: 'Día dedicado a explorar los barrios más modernos de Tokio: Shibuya, Harajuku y Shinjuku. Cruzaremos el famoso cruce de Shibuya, pasearemos por Takeshita Street y disfrutaremos de las vistas desde el mirador del Gobierno Metropolitano.',
      incluido: ['Alojamiento', 'Desayuno'],
      excluido: ['Comidas excepto desayuno', 'Transporte local'],
      actividades: [
        { titulo: 'Cruce de Shibuya', descripcion: 'El cruce peatonal más famoso del mundo', tipo: 'tour' },
        { titulo: 'Takeshita Street', descripcion: 'Calle emblemática de Harajuku', tipo: 'tour' },
        { titulo: 'Mirador Shinjuku', descripcion: 'Vistas panorámicas de Tokio', tipo: 'tour' }
      ]
    },
    {
      dia: 3,
      fecha: '2026-05-17',
      titulo: 'Tokio Tradicional',
      destino: 'Tokio',
      descripcion: 'Visita a los barrios más tradicionales: Asakusa y el Senso-ji, el templo más antiguo de Tokio. Paseo por los jardines del Palacio Imperial y el barrio de Ginza.',
      incluido: ['Alojamiento', 'Desayuno', 'Tour guiado'],
      excluido: ['Comidas excepto desayuno'],
      actividades: [
        { titulo: 'Templo Senso-ji', descripcion: 'Templo budista en Asakusa', tipo: 'tour' },
        { titulo: 'Palacio Imperial', descripcion: 'Jardines del palacio imperial', tipo: 'tour' },
        { titulo: 'Ginza', descripcion: 'Barrio de lujo y compras', tipo: 'libre' }
      ]
    },
    {
      dia: 4,
      fecha: '2026-05-18',
      titulo: 'Día libre en Tokio',
      destino: 'Tokio',
      descripcion: 'Día libre para explorar Tokio a su ritmo. Recomendamos visitar Odaiba, el Museo TeamLab Borderless, o hacer una excursión opcional al Monte Fuji.',
      incluido: ['Alojamiento', 'Desayuno'],
      excluido: ['Comidas excepto desayuno', 'Actividades opcionales'],
      notas: 'Excursión al Monte Fuji disponible con suplemento (150€ por persona)',
      actividades: [
        { titulo: 'Día libre', descripcion: 'Explora Tokio a tu ritmo', tipo: 'libre' }
      ]
    },
    {
      dia: 5,
      fecha: '2026-05-19',
      titulo: 'De Tokio a Kioto',
      destino: 'Kioto',
      descripcion: 'Mañana libre en Tokio. Por la tarde, traslado a la estación y viaje en tren bala Shinkansen a Kioto. Llegada y traslado al ryokan tradicional.',
      incluido: ['Alojamiento', 'Desayuno', 'Tren Shinkansen', 'Traslados'],
      excluido: ['Comidas excepto desayuno y cena ryokan'],
      actividades: [
        { hora: '15:00', titulo: 'Shinkansen a Kioto', descripcion: 'Viaje en tren bala (2h15min)', tipo: 'tren' },
        { hora: '18:00', titulo: 'Check-in ryokan', descripcion: 'Ryokan Gion Hatanaka', tipo: 'hotel' },
        { hora: '19:30', titulo: 'Cena kaiseki', descripcion: 'Cena tradicional japonesa incluida', tipo: 'comida' }
      ]
    },
    {
      dia: 6,
      fecha: '2026-05-20',
      titulo: 'Kioto Imperial',
      destino: 'Kioto',
      descripcion: 'Día dedicado a los templos más importantes de Kioto: Kinkaku-ji (Pabellón Dorado), Kiyomizu-dera y el bosque de bambú de Arashiyama. Paseo por el barrio de Gion.',
      incluido: ['Alojamiento', 'Media pensión', 'Tour guiado'],
      excluido: ['Almuerzo'],
      actividades: [
        { titulo: 'Kinkaku-ji', descripcion: 'Pabellón Dorado', tipo: 'tour' },
        { titulo: 'Kiyomizu-dera', descripcion: 'Templo con vistas a Kioto', tipo: 'tour' },
        { titulo: 'Bosque de bambú', descripcion: 'Arashiyama', tipo: 'tour' },
        { titulo: 'Gion', descripcion: 'Barrio de geishas', tipo: 'tour' }
      ]
    },
    {
      dia: 7,
      fecha: '2026-05-21',
      titulo: 'Fushimi Inari y Nara',
      destino: 'Kioto',
      descripcion: 'Mañana visita al impresionante santuario Fushimi Inari con sus miles de torii rojos. Por la tarde, excursión a Nara para ver el Gran Buda y los ciervos sagrados.',
      incluido: ['Alojamiento', 'Media pensión', 'Excursión a Nara'],
      excluido: ['Almuerzo'],
      actividades: [
        { titulo: 'Fushimi Inari', descripcion: 'Santuario de los torii rojos', tipo: 'tour' },
        { titulo: 'Todai-ji', descripcion: 'Gran Buda de Nara', tipo: 'tour' },
        { titulo: 'Parque de Nara', descripcion: 'Ciervos sagrados', tipo: 'tour' }
      ]
    },
    {
      dia: 8,
      fecha: '2026-05-22',
      titulo: 'De Kioto a Osaka',
      destino: 'Osaka',
      descripcion: 'Mañana libre en Kioto para últimas compras o visitar algún templo pendiente. Por la tarde, traslado a Osaka. Noche libre para disfrutar de la gastronomía de Dotonbori.',
      incluido: ['Alojamiento', 'Desayuno', 'Traslado a Osaka'],
      excluido: ['Comidas excepto desayuno'],
      actividades: [
        { hora: '15:00', titulo: 'Traslado a Osaka', descripcion: 'Tren local (30 min)', tipo: 'tren' },
        { hora: '16:00', titulo: 'Check-in hotel', descripcion: 'Hotel Namba Oriental', tipo: 'hotel' },
        { titulo: 'Dotonbori', descripcion: 'Barrio gastronómico', tipo: 'libre' }
      ]
    },
    {
      dia: 9,
      fecha: '2026-05-23',
      titulo: 'Castillo de Osaka y últimas compras',
      destino: 'Osaka',
      descripcion: 'Visita al imponente Castillo de Osaka y sus jardines. Tarde libre para compras en Shinsaibashi y últimos regalos. Cena de despedida opcional.',
      incluido: ['Alojamiento', 'Desayuno', 'Entrada castillo'],
      excluido: ['Comidas excepto desayuno'],
      actividades: [
        { titulo: 'Castillo de Osaka', descripcion: 'Símbolo de la ciudad', tipo: 'tour' },
        { titulo: 'Shinsaibashi', descripcion: 'Zona comercial', tipo: 'libre' }
      ]
    },
    {
      dia: 10,
      fecha: '2026-05-24',
      titulo: 'Regreso a España',
      destino: 'Osaka',
      descripcion: 'Traslado al aeropuerto de Kansai para vuelo de regreso a Madrid. Fin del viaje.',
      incluido: ['Desayuno', 'Traslado aeropuerto', 'Vuelo internacional'],
      excluido: ['Comidas excepto desayuno'],
      actividades: [
        { hora: '09:00', titulo: 'Traslado a Kansai', descripcion: 'Aeropuerto internacional', tipo: 'traslado' },
        { hora: '12:00', titulo: 'Vuelo Osaka-Madrid', descripcion: 'Vuelo de regreso', tipo: 'vuelo' }
      ]
    }
  ],
  transportes: [
    {
      id: 'vuelo-1',
      tipo: 'vuelo',
      compania: 'Japan Airlines',
      ruta: 'Madrid (MAD) - Tokio Narita (NRT)',
      fecha: '2026-05-15',
      horaSalida: '09:00',
      horaLlegada: '17:00',
      referencia: 'JL708',
      notas: 'Vuelo directo'
    },
    {
      id: 'vuelo-2',
      tipo: 'vuelo',
      compania: 'Japan Airlines',
      ruta: 'Osaka Kansai (KIX) - Madrid (MAD)',
      fecha: '2026-05-24',
      horaSalida: '12:00',
      horaLlegada: '19:30',
      referencia: 'JL709',
      notas: 'Vuelo directo'
    },
    {
      id: 'tren-1',
      tipo: 'tren',
      compania: 'JR Pass',
      ruta: 'Tokio - Kioto',
      fecha: '2026-05-19',
      horaSalida: '15:00',
      horaLlegada: '17:15',
      referencia: 'Shinkansen Hikari',
      notas: 'Asientos reservados incluidos'
    },
    {
      id: 'traslado-1',
      tipo: 'traslado',
      compania: 'Airport Limousine',
      ruta: 'Narita - Hotel Shibuya',
      fecha: '2026-05-15',
      horaSalida: '17:30',
      referencia: 'TR-001',
      notas: 'Traslado privado'
    },
    {
      id: 'traslado-2',
      tipo: 'traslado',
      compania: 'Kioto Transport',
      ruta: 'Hotel Namba - Kansai Airport',
      fecha: '2026-05-24',
      horaSalida: '09:00',
      referencia: 'TR-002',
      notas: 'Traslado privado'
    }
  ],
  precios: [
    { concepto: 'Vuelos internacionales', detalle: 'Madrid-Tokio / Osaka-Madrid', precioUnitario: 950, cantidad: 2, total: 1900 },
    { concepto: 'Alojamiento Tokio', detalle: 'Hotel Shibuya Excelente - 4 noches AD', precioUnitario: 180, cantidad: 4, total: 720 },
    { concepto: 'Alojamiento Kioto', detalle: 'Ryokan Gion Hatanaka - 3 noches MP', precioUnitario: 320, cantidad: 3, total: 960 },
    { concepto: 'Alojamiento Osaka', detalle: 'Hotel Namba Oriental - 2 noches AD', precioUnitario: 150, cantidad: 2, total: 300 },
    { concepto: 'Tren Shinkansen', detalle: 'Tokio-Kioto (JR Pass 7 días)', precioUnitario: 250, cantidad: 2, total: 500 },
    { concepto: 'Traslados', detalle: 'Aeropuertos y hoteles', precioUnitario: 180, cantidad: 2, total: 360 },
    { concepto: 'Tours y entradas', detalle: 'Templos, castillo, Nara', precioUnitario: 200, cantidad: 2, total: 400 },
    { concepto: 'Seguro de viaje', detalle: 'Cobertura completa 10 días', precioUnitario: 80, cantidad: 2, total: 160 }
  ],
  terminos: `**Condiciones de pago:**
- 30% al confirmar la reserva
- 70% 30 días antes de la salida

**Condiciones de cancelación:**
- Más de 30 días: 10% de penalización
- Entre 30 y 15 días: 30% de penalización
- Entre 15 y 7 días: 50% de penalización
- Menos de 7 días: 100% de penalización

**El precio incluye:**
- Vuelos internacionales con Japan Airlines
- Alojamiento según programa
- Régimen de comidas indicado
- Tren Shinkansen Tokio-Kioto
- Traslados aeropuerto-hotel-aeropuerto
- Tours y entradas indicadas
- Seguro de viaje

**El precio no incluye:**
- Comidas no indicadas
- Gastos personales
- Propinas
- Visado (si fuera necesario)
- Cualquier servicio no especificado como incluido

**Notas importantes:**
- Pasaporte con validez mínima de 6 meses
- No se requiere visado para estancias inferiores a 90 días
- Los horarios de vuelo pueden estar sujetos a cambios
- El itinerario puede modificarse por causas de fuerza mayor`,
  informacion: {
    pais: 'Japón',
    idioma: 'Japonés (inglés limitado en zonas turísticas)',
    moneda: 'Yen japonés (JPY) - 1€ ≈ 160 JPY',
    clima: 'Primavera (mayo): 15-23°C. Posibilidad de lluvia.',
    diferenciaHoraria: '+7 horas respecto a España (verano)',
    electricidad: '100V, enchufes tipo A y B (adaptador necesario)',
    consejos: [
      'Llevar calzado cómodo (se descalza mucho en templos y casas)',
      'Transporte público muy eficiente - comprar tarjeta Suica/Pasmo',
      'Efectivo muy utilizado - llevar yenes',
      'No dejar propina (no es costumbre)',
      'Respetar el silencio en transporte público'
    ],
    emergencias: '110 Policía | 119 Bomberos/Ambulancia | 118 Guardacostas'
  },
  documentos: [
    { nombre: 'Pasaporte', requerido: true, descripcion: 'Validez mínima 6 meses', checked: false },
    { nombre: 'Visado', requerido: false, descripcion: 'No necesario para estancias <90 días', checked: true },
    { nombre: 'Seguro de viaje', requerido: true, descripcion: 'Cobertura médica y repatriación', checked: false },
    { nombre: 'Reservas de vuelos', requerido: true, descripcion: 'Billetes electrónicos', checked: false },
    { nombre: 'Reservas de hoteles', requerido: true, descripcion: 'Vouchers de alojamiento', checked: false },
    { nombre: 'JR Pass', requerido: true, descripcion: 'Canjeable en Japón', checked: false },
    { nombre: 'Carnet de vacunación', requerido: false, descripcion: 'Recomendado', checked: false }
  ],
  contacto: {
    nombre: 'Elena Vidal',
    cargo: 'Agente de Viajes Senior',
    telefono: '+34 652 117 789',
    email: 'elena@evvi.eus',
    foto: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80',
    horario: 'Lunes a Viernes: 9:00 - 18:00'
  },
  visitas: 0,
  ultimaModificacion: '2026-02-13T10:00:00Z'
};

export const plantillas: Plantilla[] = [
  {
    id: 'novios-7',
    nombre: 'Viaje de Novios - 7 días',
    tipo: 'novios',
    duracionDias: 7,
    descripcion: 'Escapada romántica de una semana',
    estructura: {
      tipo: 'novios',
      duracionDias: 7,
      duracionNoches: 6,
      numViajeros: 2,
      alojamientos: [],
      itinerario: []
    }
  },
  {
    id: 'novios-10',
    nombre: 'Viaje de Novios - 10 días',
    tipo: 'novios',
    duracionDias: 10,
    descripcion: 'Luna de miel completa',
    estructura: {
      tipo: 'novios',
      duracionDias: 10,
      duracionNoches: 9,
      numViajeros: 2,
      alojamientos: [],
      itinerario: []
    }
  },
  {
    id: 'familia-7',
    nombre: 'Viaje Familiar - 7 días',
    tipo: 'familia',
    duracionDias: 7,
    descripcion: 'Vacaciones en familia',
    estructura: {
      tipo: 'familia',
      duracionDias: 7,
      duracionNoches: 6,
      numViajeros: 4,
      alojamientos: [],
      itinerario: []
    }
  },
  {
    id: 'familia-14',
    nombre: 'Viaje Familiar - 14 días',
    tipo: 'familia',
    duracionDias: 14,
    descripcion: 'Vacaciones largas en familia',
    estructura: {
      tipo: 'familia',
      duracionDias: 14,
      duracionNoches: 13,
      numViajeros: 4,
      alojamientos: [],
      itinerario: []
    }
  },
  {
    id: 'pareja-5',
    nombre: 'Viaje de Pareja - 5 días',
    tipo: 'pareja',
    duracionDias: 5,
    descripcion: 'Escapada romántica corta',
    estructura: {
      tipo: 'pareja',
      duracionDias: 5,
      duracionNoches: 4,
      numViajeros: 2,
      alojamientos: [],
      itinerario: []
    }
  },
  {
    id: 'grupo-5',
    nombre: 'Viaje de Grupo - 5 días',
    tipo: 'grupo',
    duracionDias: 5,
    descripcion: 'Viaje organizado en grupo',
    estructura: {
      tipo: 'grupo',
      duracionDias: 5,
      duracionNoches: 4,
      numViajeros: 10,
      alojamientos: [],
      itinerario: []
    }
  },
  {
    id: 'individual-10',
    nombre: 'Viaje Individual - 10 días',
    tipo: 'individual',
    duracionDias: 10,
    descripcion: 'Viaje en solitario',
    estructura: {
      tipo: 'individual',
      duracionDias: 10,
      duracionNoches: 9,
      numViajeros: 1,
      alojamientos: [],
      itinerario: []
    }
  },
  {
    id: 'blanco',
    nombre: 'En blanco',
    tipo: 'amedida',
    duracionDias: 0,
    descripcion: 'Empezar desde cero',
    estructura: {
      tipo: 'amedida',
      alojamientos: [],
      itinerario: []
    }
  },
  {
    id: 'escapada-relax-mediterraneo',
    nombre: 'Escapada Relax Mediterráneo',
    tipo: 'amedida',
    duracionDias: 5,
    descripcion: 'Descanso, mar y pueblos costeros con encanto.',
    imagenHero: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=1920&q=80',
    destinosBase: ['Costa Brava', 'Pueblos costeros'],
    estructura: {
      tipo: 'amedida',
      duracionDias: 5,
      duracionNoches: 4,
      numViajeros: 2,
      alojamientos: [],
      itinerario: [],
      precios: [],
      documentos: [],
      transportes: []
    }
  },
  {
    id: 'ruta-cultural-capitales',
    nombre: 'Ruta Cultural por Capitales Europeas',
    tipo: 'grupo',
    duracionDias: 8,
    descripcion: 'Selección de capitales europeas con visitas guiadas y tiempo libre.',
    imagenHero: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1920&q=80',
    destinosBase: ['París', 'Bruselas', 'Ámsterdam'],
    estructura: {
      tipo: 'grupo',
      duracionDias: 8,
      duracionNoches: 7,
      numViajeros: 12,
      alojamientos: [],
      itinerario: [],
      precios: [],
      documentos: [],
      transportes: []
    }
  },
  {
    id: 'naturaleza-bienestar-montana',
    nombre: 'Naturaleza y Bienestar en Montaña',
    tipo: 'amedida',
    duracionDias: 6,
    descripcion: 'Paisajes de montaña, aire puro y hoteles con encanto.',
    imagenHero: 'https://images.unsplash.com/photo-1500534314211-0a24cd03f2c0?w=1920&q=80',
    destinosBase: ['Pirineos', 'Valles de montaña'],
    estructura: {
      tipo: 'amedida',
      duracionDias: 6,
      duracionNoches: 5,
      numViajeros: 2,
      alojamientos: [],
      itinerario: [],
      precios: [],
      documentos: [],
      transportes: []
    }
  },
  {
    id: 'city-break-gastronomico',
    nombre: 'City Break Gastronómico',
    tipo: 'pareja',
    duracionDias: 4,
    descripcion: 'Escapada corta para descubrir la ciudad a través de su cocina.',
    imagenHero: 'https://images.unsplash.com/photo-1520256862855-398228c41684?w=1920&q=80',
    destinosBase: ['San Sebastián'],
    estructura: {
      tipo: 'pareja',
      duracionDias: 4,
      duracionNoches: 3,
      numViajeros: 2,
      alojamientos: [],
      itinerario: [],
      precios: [],
      documentos: [],
      transportes: []
    }
  }
];