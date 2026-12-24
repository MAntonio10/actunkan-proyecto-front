// Tipos para el sistema de tickets del Parque Regional Municipal Actún Kan

// Enums
export type Nacionalidad = 
  | 'guatemalteco'
  | 'mexicano'
  | 'estadounidense'
  | 'europeo'
  | 'centroamericano'
  | 'sudamericano'
  | 'otro'

export type TipoRecorrido = 'corto' | 'largo'

export type RolUsuario = 'administrador' | 'taquillero' | 'supervisor' | 'guardia'

export type EstadoTicket = 'activo' | 'usado' | 'cancelado' | 'vencido'

export type TipoActividad = 
  | 'login'
  | 'logout'
  | 'emision_ticket'
  | 'cancelacion_ticket'
  | 'registro_entrada'
  | 'registro_salida'
  | 'cierre_caja'
  | 'sincronizacion'
  | 'modificacion_usuario'

export type EstadoConexion = 'online' | 'offline' | 'sincronizando'

// Interfaces principales
export interface Usuario {
  id: string
  nombre: string
  rol: RolUsuario
  taquilla?: number
  avatar?: string
  email?: string
  activo: boolean
  ultimo_acceso?: Date
}

export interface TipoAcceso {
  id: string
  nombre: string
  precio: number
  precio_extranjero?: number
  descripcion?: string
  duracion_horas?: number
  incluye_guia?: boolean
}

export interface Ticket {
  id: string
  numero_ticket: string
  nombre_visitante_grupo: string
  tipo_acceso: TipoAcceso
  cantidad_personas: number
  nacionalidad?: Nacionalidad
  tipo_recorrido?: TipoRecorrido
  aporte_reforestacion: boolean
  monto_base: number
  monto_aporte: number
  monto_total: number
  fecha_emision: Date
  fecha_visita: Date
  hora_entrada?: Date
  hora_salida?: Date
  estado: EstadoTicket
  usuario_emisor_id: string
  codigo_qr: string
  sincronizado: boolean
}

export interface Visitante {
  id: string
  nombre_grupo: string
  nacionalidad: Nacionalidad
  cantidad_personas: number
  tipo_recorrido: TipoRecorrido
  fecha_registro: Date
  ticket_id?: string
  notas?: string
}

export interface EntradaSalida {
  id: string
  ticket_id: string
  nombre_grupo: string
  tipo_recorrido: TipoRecorrido
  cantidad_personas: number
  hora_entrada: Date
  hora_salida?: Date
  estado: 'dentro' | 'fuera'
  registrado_por: string
}

export interface RegistroAuditoria {
  id: string
  usuario_id: string
  usuario_nombre: string
  tipo_actividad: TipoActividad
  descripcion: string
  fecha_hora: Date
  ip_address?: string
  datos_adicionales?: Record<string, unknown>
}

export interface BitacoraBackend {
  id: number
  idUsuario: number
  usuarioNombre: string
  accion: string
  modulo: string
  descripcion: string
  fecha: string
  usuario?: {
    id: number
    nombre: string
    correo: string
    puesto?: {
      id: number
      nombre: string
    }
  }
}

// Los cinco listados de abajo devuelven el sobre `{ datos, total, pagina,
// limite }`, igual que `RespuestaHistorialCierres` y compañía. `total` es el
// conjunto filtrado completo, no el tamaño de la página. Los catálogos
// (`/puestos`, `/acciones`, `/modulos`, `/modulos/mis-modulos`, `/sectores`,
// `/tarifas` vigentes, `/tickets/catalogos`, `/auth/sesiones`) siguen siendo
// arreglo plano: no los envuelva.
export interface RespuestaBitacora {
  datos: BitacoraBackend[]
  total: number
  pagina: number
  limite: number
}

export interface FiltrosBitacora {
  idUsuario?: number
  /**
   * Búsqueda parcial. Cubre `descripcion`, `accion`, `modulo`, `usuarioNombre`
   * y el correo del ejecutor; basta que uno coincida. Se combina con los demás
   * filtros en vez de reemplazarlos, y `total` la respeta.
   */
  buscar?: string
  modulo?: string
  accion?: string
  fechaInicio?: string
  fechaFin?: string
  /**
   * Sentido del orden por fecha; `desc` por omisión. Lo resuelve el servidor:
   * invertir acá el arreglo recibido solo reordenaría la página visible.
   */
  orden?: 'asc' | 'desc'
  pagina?: number
  /** Tope del backend: 200. Un 0 o algo mayor responde 400. */
  limite?: number
}

export interface CierreDiario {
  id: string
  fecha: Date
  total_tickets: number
  total_visitantes: number
  total_recaudado: number
  total_aportes: number
  total_efectivo: number
  total_tarjeta: number
  desglose_por_tipo: DesgloseTipoAcceso[]
  usuario_cierre_id: string
  usuario_cierre_nombre: string
  hora_cierre: Date
  estado: 'pendiente' | 'cerrado' | 'revisado'
  notas?: string
}

export interface DesgloseTipoAcceso {
  tipo_acceso_id: string
  tipo_acceso_nombre: string
  cantidad_tickets: number
  cantidad_personas: number
  monto: number
}

export interface OperacionPendiente {
  id: string
  tipo: 'crear_ticket' | 'actualizar_entrada' | 'registrar_salida' | 'cierre_caja'
  datos: Record<string, unknown>
  fecha_creacion: Date
  intentos: number
  ultimo_intento?: Date
  error?: string
}

export interface EstadoSincronizacion {
  conectado: boolean
  ultima_sincronizacion?: Date
  operaciones_pendientes: number
  sincronizando: boolean
}

export interface ModuloSistema {
  id: string
  nombre: string
  descripcion: string
  icono: string
  ruta: string
  activo: boolean
  requiere_rol?: RolUsuario[]
}

export interface EstadisticasDiarias {
  fecha: Date
  visitantes: number
  ingresos: number
  tickets_emitidos: number
}

// Demo users for the Users Management module
export const USUARIOS_DEMO: Usuario[] = [
  {
    id: '1',
    nombre: 'Luis Ramos',
    email: 'luis.ramos@actunkan.gt',
    rol: 'taquillero',
    taquilla: 1,
    activo: true,
    ultimo_acceso: new Date('2026-03-08T09:15:00'),
  },
  {
    id: '2',
    nombre: 'Maria Gonzalez',
    email: 'maria.gonzalez@actunkan.gt',
    rol: 'administrador',
    activo: true,
    ultimo_acceso: new Date('2026-03-08T07:30:00'),
  },
  {
    id: '3',
    nombre: 'Carlos Mendez',
    email: 'carlos.mendez@actunkan.gt',
    rol: 'supervisor',
    activo: true,
    ultimo_acceso: new Date('2026-03-07T18:45:00'),
  },
  {
    id: '4',
    nombre: 'Ana Lopez',
    email: 'ana.lopez@actunkan.gt',
    rol: 'guardia',
    activo: true,
    ultimo_acceso: new Date('2026-03-08T06:00:00'),
  },
  {
    id: '5',
    nombre: 'Jorge Hernandez',
    email: 'jorge.hernandez@actunkan.gt',
    rol: 'taquillero',
    taquilla: 2,
    activo: false,
    ultimo_acceso: new Date('2026-02-20T14:30:00'),
  },
  {
    id: '6',
    nombre: 'Rosa Martinez',
    email: 'rosa.martinez@actunkan.gt',
    rol: 'guardia',
    activo: true,
    ultimo_acceso: new Date('2026-03-08T05:45:00'),
  },
]

export const ROLES_USUARIO: { valor: RolUsuario; etiqueta: string; descripcion: string }[] = [
  { valor: 'administrador', etiqueta: 'Administrador', descripcion: 'Acceso completo al sistema' },
  { valor: 'supervisor', etiqueta: 'Supervisor', descripcion: 'Supervision y reportes' },
  { valor: 'taquillero', etiqueta: 'Taquillero', descripcion: 'Emision de tickets' },
  { valor: 'guardia', etiqueta: 'Guardia', descripcion: 'Control de acceso' },
]

// Registro de Actividades del Parque
export type SectorParque =
  | 'cavernas_principales'
  | 'sendero_norte'
  | 'sendero_sur'
  | 'zona_arqueologica'
  | 'area_administrativa'
  | 'estacionamiento'
  | 'taquilla'
  | 'area_picnic'
  | 'otro'

export const SECTORES_PARQUE: { valor: SectorParque; etiqueta: string }[] = [
  { valor: 'cavernas_principales', etiqueta: 'Cavernas Principales' },
  { valor: 'sendero_norte', etiqueta: 'Sendero Norte' },
  { valor: 'sendero_sur', etiqueta: 'Sendero Sur' },
  { valor: 'zona_arqueologica', etiqueta: 'Zona Arqueologica' },
  { valor: 'area_administrativa', etiqueta: 'Area Administrativa' },
  { valor: 'estacionamiento', etiqueta: 'Estacionamiento' },
  { valor: 'taquilla', etiqueta: 'Taquilla' },
  { valor: 'area_picnic', etiqueta: 'Area de Picnic' },
  { valor: 'otro', etiqueta: 'Otro' },
]

export interface ActividadParque {
  id: string
  nombre_actividad: string
  sector: SectorParque
  fecha_realizacion: Date
  descripcion: string
  planificacion?: string
  responsable: string
  imagen_url?: string
  fecha_registro: Date
  usuario_registro_id: string
}

// Demo
export const ACTIVIDADES_DEMO: ActividadParque[] = [
  {
    id: '1',
    nombre_actividad: 'Limpieza de sendero norte',
    sector: 'sendero_norte',
    fecha_realizacion: new Date('2026-03-05'),
    descripcion: 'Limpieza general del sendero norte, retiro de ramas caidas y mantenimiento de senalizacion.',
    planificacion: 'Programado cada primer miercoles del mes.',
    responsable: 'Carlos Mendez',
    fecha_registro: new Date('2026-03-05T09:00:00'),
    usuario_registro_id: '1',
  },
  {
    id: '2',
    nombre_actividad: 'Inspeccion cavernas principales',
    sector: 'cavernas_principales',
    fecha_realizacion: new Date('2026-03-06'),
    descripcion: 'Revision de iluminacion, seguridad de caminos internos y estado de estalactitas en zona A.',
    responsable: 'Ana Lopez',
    fecha_registro: new Date('2026-03-06T08:30:00'),
    usuario_registro_id: '1',
  },
  {
    id: '3',
    nombre_actividad: 'Taller de educacion ambiental',
    sector: 'area_picnic',
    fecha_realizacion: new Date('2026-03-07'),
    descripcion: 'Taller educativo para visitantes escolares sobre la flora y fauna del parque.',
    planificacion: 'Actividad mensual coordinada con el Ministerio de Educacion.',
    responsable: 'Luis Ramos',
    fecha_registro: new Date('2026-03-07T10:00:00'),
    usuario_registro_id: '1',
  },
]

// Datos de ejemplo / constantes
export const NACIONALIDADES: { valor: Nacionalidad; etiqueta: string }[] = [
  { valor: 'guatemalteco', etiqueta: 'Guatemalteco' },
  { valor: 'mexicano', etiqueta: 'Mexicano' },
  { valor: 'estadounidense', etiqueta: 'Estadounidense' },
  { valor: 'europeo', etiqueta: 'Europeo' },
  { valor: 'centroamericano', etiqueta: 'Centroamericano' },
  { valor: 'sudamericano', etiqueta: 'Sudamericano' },
  { valor: 'otro', etiqueta: 'Otro' },
]

export const TIPOS_RECORRIDO: { valor: TipoRecorrido; etiqueta: string; descripcion: string }[] = [
  { valor: 'corto', etiqueta: 'Recorrido Corto', descripcion: 'Aproximadamente 45 minutos' },
  { valor: 'largo', etiqueta: 'Recorrido Largo', descripcion: 'Aproximadamente 2 horas' },
]

// Origen y categoria del visitante (definen el precio del ticket)
export type OrigenVisitante = 'nacional' | 'extranjero'
export type CategoriaVisitante = 'adulto' | 'nino' | 'nino_menor' | 'centro_educativo'
export type AtraccionVisitante = 'cuevas' | 'mariposario'

export const ORIGENES_VISITANTE: { valor: OrigenVisitante; etiqueta: string }[] = [
  { valor: 'nacional', etiqueta: 'Nacional' },
  { valor: 'extranjero', etiqueta: 'Extranjero' },
]

// El nombre visible de cada atracción lo sirve GET /tickets/catalogos; esta
// lista quedó sin uso tras conectar el módulo y solo se mantiene como
// referencia de los códigos. 'mariposario' es la clave estable en base de
// datos aunque la atracción se llame ahora Biblioteca Ambiental.
export const ATRACCIONES_VISITANTE: { valor: AtraccionVisitante; etiqueta: string; descripcion: string }[] = [
  { valor: 'cuevas', etiqueta: 'Cuevas Actún Kan', descripcion: 'Recorrido en cavernas naturales' },
  { valor: 'mariposario', etiqueta: 'Biblioteca Ambiental', descripcion: 'Espacio de educación ambiental' },
]

export const CATEGORIAS_VISITANTE: { valor: CategoriaVisitante; etiqueta: string; descripcion: string }[] = [
  { valor: 'adulto', etiqueta: 'Adulto', descripcion: 'Mayor de edad' },
  { valor: 'nino', etiqueta: 'Niño (6 años o más)', descripcion: 'Tarifa infantil' },
  { valor: 'nino_menor', etiqueta: 'Niño menor de 5 años', descripcion: 'Entrada gratuita (Q0.00)' },
  { valor: 'centro_educativo', etiqueta: 'Centro Educativo', descripcion: 'Nivel primario' },
]

// Precio en Quetzales por persona segun atracción + origen + categoria
export const PRECIOS_VISITANTE: Record<OrigenVisitante, Record<CategoriaVisitante, number>> = {
  nacional: { adulto: 20, nino: 10, nino_menor: 0, centro_educativo: 5 },
  extranjero: { adulto: 25, nino: 25, nino_menor: 0, centro_educativo: 5 },
}

export const PRECIOS_MARIPOSARIO: Record<OrigenVisitante, Record<CategoriaVisitante, number>> = {
  nacional: { adulto: 20, nino: 10, nino_menor: 0, centro_educativo: 5 },
  extranjero: { adulto: 25, nino: 25, nino_menor: 0, centro_educativo: 5 },
}

export interface TicketEmitido {
  id: string
  numero_ticket: string
  nombre_visitante: string
  atraccion: AtraccionVisitante
  origen: OrigenVisitante
  pais_id?: number
  pais?: string
  tipo_recorrido: 'corto' | 'largo'
  cantidad_personas: number
  monto_total: number
  metodo_pago: MetodoPago
  nombre_guia?: string
  tiene_carnet_guia?: boolean
  monto_guia?: number
  metodo_pago_guia?: MetodoPago
  fecha: Date
}

export const TICKETS_EMITIDOS_DEMO: TicketEmitido[] = [
  {
    id: 't-101',
    numero_ticket: 'TCK-2026-001',
    nombre_visitante: 'Familia Morales',
    atraccion: 'cuevas',
    origen: 'nacional',
    tipo_recorrido: 'largo',
    cantidad_personas: 3,
    monto_total: 50,
    metodo_pago: 'efectivo',
    nombre_guia: 'Juan Tecún',
    tiene_carnet_guia: true,
    fecha: new Date('2026-03-08T09:15:00'),
  },
  {
    id: 't-102',
    numero_ticket: 'TCK-2026-002',
    nombre_visitante: 'John Smith & Group',
    atraccion: 'mariposario',
    origen: 'extranjero',
    tipo_recorrido: 'corto',
    cantidad_personas: 2,
    monto_total: 50,
    metodo_pago: 'tarjeta',
    fecha: new Date('2026-03-08T10:45:00'),
  },
  {
    id: 't-103',
    numero_ticket: 'TCK-2026-003',
    nombre_visitante: 'Delegación Escolar Petén',
    atraccion: 'cuevas',
    origen: 'nacional',
    tipo_recorrido: 'corto',
    cantidad_personas: 12,
    monto_total: 60,
    metodo_pago: 'efectivo',
    nombre_guia: 'Pedro Ak\'abal',
    tiene_carnet_guia: false,
    monto_guia: 15,
    metodo_pago_guia: 'efectivo',
    fecha: new Date('2026-03-08T11:30:00'),
  },
]

export const TIPOS_ACCESO: TipoAcceso[] = [
  { id: '1', nombre: 'Entrada General', precio: 15, precio_extranjero: 25, descripcion: 'Acceso general al parque', duracion_horas: 4 },
  { id: '2', nombre: 'Entrada Estudiante', precio: 10, precio_extranjero: 15, descripcion: 'Con carnet de estudiante', duracion_horas: 4 },
  { id: '3', nombre: 'Entrada Tercera Edad', precio: 8, precio_extranjero: 12, descripcion: 'Mayores de 65 anos', duracion_horas: 4 },
  { id: '4', nombre: 'Entrada Ninos', precio: 5, precio_extranjero: 8, descripcion: 'Menores de 12 anos', duracion_horas: 4 },
  { id: '5', nombre: 'Tour Guiado', precio: 35, precio_extranjero: 50, descripcion: 'Incluye guia especializado', duracion_horas: 3, incluye_guia: true },
]

export const PRECIO_APORTE_REFORESTACION = 2
export const PRECIO_TICKET_GUIA_SIN_CARNET = 15

export interface Guia {
  id: string
  nombre: string
  numero_carnet?: string
  tiene_carnet: boolean
}

export const GUIAS_DEMO: Guia[] = [
  { id: 'g1', nombre: 'Juan Tecún', numero_carnet: 'GT-2024-001', tiene_carnet: true },
  { id: 'g2', nombre: 'María Chajón', numero_carnet: 'GT-2023-045', tiene_carnet: true },
  { id: 'g3', nombre: 'Pedro Ak\'abal', numero_carnet: '', tiene_carnet: false },
]

// País de origen del visitante extranjero.
// PAISES_DEMO es un catálogo temporal en el frontend: el backend debe exponer
// un catálogo real de países (tabla propia) y este listado debe reemplazarse
// por una llamada a ese endpoint (ver docs/modulo-emision-tickets.md).
export interface PaisBackend {
  id: number
  nombre: string
  codigoIso?: string
}

export const PAISES_DEMO: PaisBackend[] = [
  { id: 1, nombre: 'Afganistán' },
  { id: 2, nombre: 'Albania' },
  { id: 3, nombre: 'Alemania' },
  { id: 4, nombre: 'Andorra' },
  { id: 5, nombre: 'Angola' },
  { id: 6, nombre: 'Antigua y Barbuda' },
  { id: 7, nombre: 'Arabia Saudita' },
  { id: 8, nombre: 'Argelia' },
  { id: 9, nombre: 'Argentina' },
  { id: 10, nombre: 'Armenia' },
  { id: 11, nombre: 'Australia' },
  { id: 12, nombre: 'Austria' },
  { id: 13, nombre: 'Azerbaiyán' },
  { id: 14, nombre: 'Bahamas' },
  { id: 15, nombre: 'Baréin' },
  { id: 16, nombre: 'Bangladés' },
  { id: 17, nombre: 'Barbados' },
  { id: 18, nombre: 'Bélgica' },
  { id: 19, nombre: 'Belice' },
  { id: 20, nombre: 'Benín' },
  { id: 21, nombre: 'Bielorrusia' },
  { id: 22, nombre: 'Birmania (Myanmar)' },
  { id: 23, nombre: 'Bolivia' },
  { id: 24, nombre: 'Bosnia y Herzegovina' },
  { id: 25, nombre: 'Botsuana' },
  { id: 26, nombre: 'Brasil' },
  { id: 27, nombre: 'Brunéi' },
  { id: 28, nombre: 'Bulgaria' },
  { id: 29, nombre: 'Burkina Faso' },
  { id: 30, nombre: 'Burundi' },
  { id: 31, nombre: 'Bután' },
  { id: 32, nombre: 'Cabo Verde' },
  { id: 33, nombre: 'Camboya' },
  { id: 34, nombre: 'Camerún' },
  { id: 35, nombre: 'Canadá' },
  { id: 36, nombre: 'Catar' },
  { id: 37, nombre: 'Chad' },
  { id: 38, nombre: 'Chile' },
  { id: 39, nombre: 'China' },
  { id: 40, nombre: 'Chipre' },
  { id: 41, nombre: 'Colombia' },
  { id: 42, nombre: 'Comoras' },
  { id: 43, nombre: 'Corea del Norte' },
  { id: 44, nombre: 'Corea del Sur' },
  { id: 45, nombre: 'Costa de Marfil' },
  { id: 46, nombre: 'Costa Rica' },
  { id: 47, nombre: 'Croacia' },
  { id: 48, nombre: 'Cuba' },
  { id: 49, nombre: 'Dinamarca' },
  { id: 50, nombre: 'Dominica' },
  { id: 51, nombre: 'Ecuador' },
  { id: 52, nombre: 'Egipto' },
  { id: 53, nombre: 'El Salvador' },
  { id: 54, nombre: 'Emiratos Árabes Unidos' },
  { id: 55, nombre: 'Eritrea' },
  { id: 56, nombre: 'Eslovaquia' },
  { id: 57, nombre: 'Eslovenia' },
  { id: 58, nombre: 'España' },
  { id: 59, nombre: 'Estados Unidos' },
  { id: 60, nombre: 'Estonia' },
  { id: 61, nombre: 'Esuatini (Suazilandia)' },
  { id: 62, nombre: 'Etiopía' },
  { id: 63, nombre: 'Filipinas' },
  { id: 64, nombre: 'Finlandia' },
  { id: 65, nombre: 'Fiyi' },
  { id: 66, nombre: 'Francia' },
  { id: 67, nombre: 'Gabón' },
  { id: 68, nombre: 'Gambia' },
  { id: 69, nombre: 'Georgia' },
  { id: 70, nombre: 'Ghana' },
  { id: 71, nombre: 'Granada' },
  { id: 72, nombre: 'Grecia' },
  { id: 73, nombre: 'Guatemala' },
  { id: 74, nombre: 'Guinea' },
  { id: 75, nombre: 'Guinea-Bisáu' },
  { id: 76, nombre: 'Guinea Ecuatorial' },
  { id: 77, nombre: 'Guyana' },
  { id: 78, nombre: 'Haití' },
  { id: 79, nombre: 'Honduras' },
  { id: 80, nombre: 'Hungría' },
  { id: 81, nombre: 'India' },
  { id: 82, nombre: 'Indonesia' },
  { id: 83, nombre: 'Irak' },
  { id: 84, nombre: 'Irán' },
  { id: 85, nombre: 'Irlanda' },
  { id: 86, nombre: 'Islandia' },
  { id: 87, nombre: 'Islas Marshall' },
  { id: 88, nombre: 'Islas Salomón' },
  { id: 89, nombre: 'Israel' },
  { id: 90, nombre: 'Italia' },
  { id: 91, nombre: 'Jamaica' },
  { id: 92, nombre: 'Japón' },
  { id: 93, nombre: 'Jordania' },
  { id: 94, nombre: 'Kazajistán' },
  { id: 95, nombre: 'Kenia' },
  { id: 96, nombre: 'Kirguistán' },
  { id: 97, nombre: 'Kiribati' },
  { id: 98, nombre: 'Kosovo' },
  { id: 99, nombre: 'Kuwait' },
  { id: 100, nombre: 'Laos' },
  { id: 101, nombre: 'Lesoto' },
  { id: 102, nombre: 'Letonia' },
  { id: 103, nombre: 'Líbano' },
  { id: 104, nombre: 'Liberia' },
  { id: 105, nombre: 'Libia' },
  { id: 106, nombre: 'Liechtenstein' },
  { id: 107, nombre: 'Lituania' },
  { id: 108, nombre: 'Luxemburgo' },
  { id: 109, nombre: 'Madagascar' },
  { id: 110, nombre: 'Malasia' },
  { id: 111, nombre: 'Malaui' },
  { id: 112, nombre: 'Maldivas' },
  { id: 113, nombre: 'Malí' },
  { id: 114, nombre: 'Malta' },
  { id: 115, nombre: 'Marruecos' },
  { id: 116, nombre: 'Mauricio' },
  { id: 117, nombre: 'Mauritania' },
  { id: 118, nombre: 'México' },
  { id: 119, nombre: 'Micronesia' },
  { id: 120, nombre: 'Moldavia' },
  { id: 121, nombre: 'Mónaco' },
  { id: 122, nombre: 'Mongolia' },
  { id: 123, nombre: 'Montenegro' },
  { id: 124, nombre: 'Mozambique' },
  { id: 125, nombre: 'Namibia' },
  { id: 126, nombre: 'Nauru' },
  { id: 127, nombre: 'Nepal' },
  { id: 128, nombre: 'Nicaragua' },
  { id: 129, nombre: 'Níger' },
  { id: 130, nombre: 'Nigeria' },
  { id: 131, nombre: 'Noruega' },
  { id: 132, nombre: 'Nueva Zelanda' },
  { id: 133, nombre: 'Omán' },
  { id: 134, nombre: 'Países Bajos' },
  { id: 135, nombre: 'Pakistán' },
  { id: 136, nombre: 'Palaos' },
  { id: 137, nombre: 'Palestina' },
  { id: 138, nombre: 'Panamá' },
  { id: 139, nombre: 'Papúa Nueva Guinea' },
  { id: 140, nombre: 'Paraguay' },
  { id: 141, nombre: 'Perú' },
  { id: 142, nombre: 'Polonia' },
  { id: 143, nombre: 'Portugal' },
  { id: 144, nombre: 'Reino Unido' },
  { id: 145, nombre: 'República Centroafricana' },
  { id: 146, nombre: 'República Checa' },
  { id: 147, nombre: 'República del Congo' },
  { id: 148, nombre: 'República Democrática del Congo' },
  { id: 149, nombre: 'República Dominicana' },
  { id: 150, nombre: 'Ruanda' },
  { id: 151, nombre: 'Rumanía' },
  { id: 152, nombre: 'Rusia' },
  { id: 153, nombre: 'Samoa' },
  { id: 154, nombre: 'San Cristóbal y Nieves' },
  { id: 155, nombre: 'San Marino' },
  { id: 156, nombre: 'San Vicente y las Granadinas' },
  { id: 157, nombre: 'Santa Lucía' },
  { id: 158, nombre: 'Santo Tomé y Príncipe' },
  { id: 159, nombre: 'Senegal' },
  { id: 160, nombre: 'Serbia' },
  { id: 161, nombre: 'Seychelles' },
  { id: 162, nombre: 'Sierra Leona' },
  { id: 163, nombre: 'Singapur' },
  { id: 164, nombre: 'Siria' },
  { id: 165, nombre: 'Somalia' },
  { id: 166, nombre: 'Sri Lanka' },
  { id: 167, nombre: 'Sudáfrica' },
  { id: 168, nombre: 'Sudán' },
  { id: 169, nombre: 'Sudán del Sur' },
  { id: 170, nombre: 'Suecia' },
  { id: 171, nombre: 'Suiza' },
  { id: 172, nombre: 'Surinam' },
  { id: 173, nombre: 'Tailandia' },
  { id: 174, nombre: 'Taiwán' },
  { id: 175, nombre: 'Tanzania' },
  { id: 176, nombre: 'Tayikistán' },
  { id: 177, nombre: 'Timor Oriental' },
  { id: 178, nombre: 'Togo' },
  { id: 179, nombre: 'Tonga' },
  { id: 180, nombre: 'Trinidad y Tobago' },
  { id: 181, nombre: 'Túnez' },
  { id: 182, nombre: 'Turkmenistán' },
  { id: 183, nombre: 'Turquía' },
  { id: 184, nombre: 'Tuvalu' },
  { id: 185, nombre: 'Ucrania' },
  { id: 186, nombre: 'Uganda' },
  { id: 187, nombre: 'Uruguay' },
  { id: 188, nombre: 'Uzbekistán' },
  { id: 189, nombre: 'Vanuatu' },
  { id: 190, nombre: 'Vaticano' },
  { id: 191, nombre: 'Venezuela' },
  { id: 192, nombre: 'Vietnam' },
  { id: 193, nombre: 'Yemen' },
  { id: 194, nombre: 'Yibuti' },
  { id: 195, nombre: 'Zambia' },
  { id: 196, nombre: 'Zimbabue' },
]

export type MetodoPago = 'efectivo' | 'tarjeta'

export interface Donacion {
  id: string
  numero_recibo: string
  nombre_donante: string
  monto: number
  metodo_pago: MetodoPago
  fecha: Date
  notas?: string
}

export const DONACIONES_DEMO: Donacion[] = [
  { id: '1', numero_recibo: 'DON-2026-001', nombre_donante: 'Asociación Ecológica Petén', monto: 500, metodo_pago: 'efectivo', fecha: new Date('2026-03-05T10:30:00'), notas: 'Donativo para conservación de flora' },
  { id: '2', numero_recibo: 'DON-2026-002', nombre_donante: 'Carlos Mendoza', monto: 200, metodo_pago: 'tarjeta', fecha: new Date('2026-03-07T14:15:00') },
  { id: '3', numero_recibo: 'DON-2026-003', nombre_donante: 'Familia Ramírez', monto: 150, metodo_pago: 'efectivo', fecha: new Date('2026-03-08T09:00:00') },
]

export const MODULOS_SISTEMA: ModuloSistema[] = [
  {
    id: 'autenticacion',
    nombre: 'Autenticacion y Acceso',
    descripcion: 'Inicio de sesion y registro de auditoria',
    icono: 'shield',
    ruta: '/autenticacion',
    activo: true,
  },
  {
    id: 'registro-visitantes',
    nombre: 'Registro de Visitantes',
    descripcion: 'Registrar nuevos visitantes y grupos',
    icono: 'user-plus',
    ruta: '/registro-visitantes',
    activo: true,
  },
  {
    id: 'donaciones',
    nombre: 'Módulo de Donaciones',
    descripcion: 'Registro de donativos y emisión de recibos',
    icono: 'heart',
    ruta: '/donaciones',
    activo: true,
  },
  {
    id: 'punto-emision',
    nombre: 'Punto de Venta y Tickets',
    descripcion: 'Emitir tickets y pases de acceso',
    icono: 'ticket',
    ruta: '/punto-emision',
    activo: true,
  },
  {
    id: 'control-acceso',
    nombre: 'Control Entrada/Salida',
    descripcion: 'Registro de entradas y salidas en tiempo real',
    icono: 'scan-line',
    ruta: '/control-acceso',
    activo: true,
  },
  {
    id: 'cierre-diario',
    nombre: 'Cierre Contable Diario',
    descripcion: 'Resumen financiero y cierre de caja',
    icono: 'calculator',
    ruta: '/cierre-diario',
    activo: true,
  },
  {
    id: 'reportes',
    nombre: 'Reportes y Estadisticas',
    descripcion: 'Graficos, tendencias y exportacion de datos',
    icono: 'bar-chart-3',
    ruta: '/reportes',
    activo: true,
  },
  {
    id: 'sincronizacion',
    nombre: 'Sincronizacion Offline',
    descripcion: 'Estado de conexion y cola de sincronizacion',
    icono: 'cloud-sync',
    ruta: '/sincronizacion',
    activo: true,
  },
]

export const USUARIO_DEMO: Usuario = {
  id: '1',
  nombre: 'Luis Ramos',
  rol: 'taquillero',
  taquilla: 1,
  avatar: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-CeA0n6tM6IRk1zb1BxFVuP4L5JGQyV.png',
  activo: true,
}

// Datos de ejemplo para desarrollo
export const ENTRADAS_SALIDAS_DEMO: EntradaSalida[] = [
  {
    id: '1',
    ticket_id: 'TKT-001',
    nombre_grupo: 'Familia Rodriguez',
    tipo_recorrido: 'largo',
    cantidad_personas: 4,
    hora_entrada: new Date(Date.now() - 1000 * 60 * 45),
    estado: 'dentro',
    registrado_por: '1',
  },
  {
    id: '2',
    ticket_id: 'TKT-002',
    nombre_grupo: 'Tour Escolar San Jose',
    tipo_recorrido: 'corto',
    cantidad_personas: 25,
    hora_entrada: new Date(Date.now() - 1000 * 60 * 30),
    estado: 'dentro',
    registrado_por: '1',
  },
  {
    id: '3',
    ticket_id: 'TKT-003',
    nombre_grupo: 'Pareja Martinez',
    tipo_recorrido: 'largo',
    cantidad_personas: 2,
    hora_entrada: new Date(Date.now() - 1000 * 60 * 90),
    hora_salida: new Date(Date.now() - 1000 * 60 * 15),
    estado: 'fuera',
    registrado_por: '1',
  },
]

export const AUDITORIA_DEMO: RegistroAuditoria[] = [
  {
    id: '1',
    usuario_id: '1',
    usuario_nombre: 'Luis Ramos',
    tipo_actividad: 'login',
    descripcion: 'Inicio de sesion exitoso',
    fecha_hora: new Date(Date.now() - 1000 * 60 * 120),
  },
  {
    id: '2',
    usuario_id: '1',
    usuario_nombre: 'Luis Ramos',
    tipo_actividad: 'emision_ticket',
    descripcion: 'Emision de ticket TKT-001 para Familia Rodriguez (4 personas)',
    fecha_hora: new Date(Date.now() - 1000 * 60 * 100),
  },
  {
    id: '3',
    usuario_id: '1',
    usuario_nombre: 'Luis Ramos',
    tipo_actividad: 'registro_entrada',
    descripcion: 'Registro de entrada para ticket TKT-001',
    fecha_hora: new Date(Date.now() - 1000 * 60 * 45),
  },
]

// ==========================================
// Interfaces Backend para API REST Aktun Kan
// ==========================================

export interface PuestoBackend {
  id: number
  nombre: string
  descripcion: string
  anulado: boolean
  fechaCreacion: string
  fechaActualizacion: string
  _count?: {
    usuarios: number
  }
}

export interface AccionBackend {
  id: number
  nombre: string
}

export interface ModuloBackend {
  id: number
  nombre: string
  anulado: boolean
  fechaCreacion: string
  fechaActualizacion: string
  // Los módulos de infraestructura (Modulos, Acciones) tienen esAsignable=false:
  // existen para armar el menú y la pantalla de permisos, pero el backend
  // rechaza con 400 cualquier intento de concederlos a un usuario.
  esAsignable?: boolean
  idModuloPadre?: number | null
  moduloPadre?: { id: number; nombre: string } | null
  moduloAcciones?: ModuloAccionBackend[]
}

// Respuesta de GET /modulos/mis-modulos: un elemento por módulo accesible,
// con las acciones efectivamente concedidas al usuario de la sesión.
export interface ModuloMenu {
  id: number
  nombre: string
  esAsignable: boolean
  idModuloPadre: number | null
  moduloPadre?: { id: number; nombre: string } | null
  acciones: string[]
}

export interface ModuloAccionBackend {
  id: number
  idModulo: number
  idAccion: number
  modulo?: ModuloBackend
  accion?: AccionBackend
}

export interface PermisoBackend {
  id: number
  idUsuario: number
  idModuloAccion: number
  moduloAccion?: ModuloAccionBackend
}

export interface UsuarioBackend {
  id: number
  idPuesto: number
  nombre: string
  correo: string
  telefono: string
  fechaCreacion: string
  fechaActualizacion: string
  anulado: boolean
  puesto?: PuestoBackend
  permiso?: PermisoBackend[]
}

export interface RespuestaUsuarios {
  datos: UsuarioBackend[]
  total: number
  pagina: number
  limite: number
}

export interface RespuestaTokens {
  access_token: string
  refresh_token: string
  token_type: string
  expires_in: string
  refresh_expira: string
  /** El usuario fue dado de baja mientras su dispositivo estaba sin conexión.
   *  El token solo sirve para subir y conciliar las ventas offline pendientes;
   *  cualquier otro endpoint responde 401. Ver DOCUMENTACION_ENDPOINTS.md 18.6. */
  solo_sincronizacion?: boolean
  aviso?: string
}

export interface RespuestaLogin extends RespuestaTokens {
  usuario: UsuarioBackend
}

export interface SesionBackend {
  id: number
  fechaCreacion: string
  fechaExpira: string
  ip?: string
  dispositivo?: string
  esActual?: boolean
}

// ==========================================
// Emisión de Tickets (módulo EmisionTickets)
// ==========================================

// Los catálogos usan `codigo` como clave estable de negocio; `nombre` es solo
// presentación. Las reglas dependen del codigo, nunca del nombre.
export interface CatalogoCodificado {
  id: number
  codigo: string
  nombre: string
}

export interface PaisCatalogo {
  id: number
  nombre: string
  codigoIso?: string
}

export interface OpcionPagoCatalogo {
  id: number
  nombre: string
  esEfectivo: boolean
}

export interface GuiaCatalogo {
  id: number
  nombre: string
  tieneCarnet: boolean
}

// El catálogo de /guias no tiene alta propia: un guía nuevo se registra dentro
// de POST /tickets/emitir. Estos endpoints sirven para consultar, corregir y
// dar de baja. El número de carnet nunca se imprime en el pase.
export interface GuiaBackend extends GuiaCatalogo {
  numeroCarnet?: string | null
  anulado: boolean
  fechaCreacion?: string
  fechaActualizacion?: string
  _count?: { tickets: number }
}

/**
 * Taquilla registrada: el dispositivo que firma sus propios pases.
 *
 * Reemplaza al modelo de lotes pre-firmados. Antes el QR era
 * `HMAC(folio, secreto-del-servidor)`, así que una taquilla sin red no podía
 * firmar y había que reservarle folios por adelantado. Con un par de llaves por
 * dispositivo la taquilla firma sola y los lotes sobran.
 *
 * `llavePublica` viaja en SPKI codificado en base64; la privada nunca sale del
 * dispositivo — se genera no extraíble y vive en IndexedDB.
 */
export interface DispositivoTaquilla {
  id: number
  /** Identificador que el propio dispositivo genera y conserva. */
  idDispositivo: string
  nombre?: string | null
  /** Prefijo del folio de esta taquilla: 'D01', 'D02'... */
  serie: string
  ultimoCorrelativo: number
  /** Último número oficial por serie: `{ ERC: 4, 'TCK-2026': 45 }`. */
  correlativos?: Record<string, number>
  revocado: boolean
  /**
   * La caja del turno contra la que esta taquilla va a cuadrar.
   *
   * Viene en la respuesta del alta a propósito: pedirla aparte con
   * `GET /cajas/actual` es un segundo viaje que puede fallar justo cuando ya no
   * hay red, y el equipo quedaría armado sin saber contra qué cuadra.
   *
   * `fechaCreacion` es **hora de pared**, como todo lo que viene de la API: no
   * se le aplica conversión de zona. Ver `lib/fecha_guatemala.ts`.
   */
  caja?: { id: number; fechaCreacion: string } | null
  /**
   * Folios que la taquilla numeró y de los que nadie respondió: ni ticket
   * subido ni descarte declarado.
   *
   * Es la única señal que delata un cobro desviado. Declarar es voluntario y el
   * servidor no puede obligar, pero el silencio deja marca acá.
   */
  foliosSinRendir?: number
}

export interface RespuestaGuias {
  datos: GuiaBackend[]
  total: number
  pagina: number
  limite: number
}

export interface TarifaBackend {
  idAtraccion: number
  idOrigen: number
  idTipoVisitante: number
  /** null = general de la atracción; con recorrido le gana a la general. */
  idTipoRecorrido?: number | null
  precio: string
}

/** Usuario activo al que se le puede cambiar la contraseña (`GET /configuracion/usuarios`). */
export interface UsuarioParaContrasena {
  id: number
  nombre: string
  correo: string
}

/** Contador de una serie de folios de las cuevas (`GET /configuracion/correlativos`). */
export interface CorrelativoSerie {
  serie: 'ERC' | 'ERL' | 'NRC' | 'NRL'
  ultimoNumero: number
  siguiente: number
}

/** Solo el histórico (`/tarifas/historico`) viene paginado; `/tarifas`, que
 *  devuelve las vigentes, sigue siendo un arreglo plano. */
export interface RespuestaHistorialTarifas {
  datos: TarifaBackend[]
  total: number
  pagina: number
  limite: number
}

export interface CatalogosTickets {
  atracciones: CatalogoCodificado[]
  origenes: CatalogoCodificado[]
  paises: PaisCatalogo[]
  tiposVisitante: CatalogoCodificado[]
  tiposRecorrido: CatalogoCodificado[]
  opcionesPago: OpcionPagoCatalogo[]
  guias: GuiaCatalogo[]
  tarifas: TarifaBackend[]
  precioTicketGuia: string
  // Opcional: un catálogo guardado sin conexión antes de que existiera no lo trae.
  duracionesRecorrido?: { idAtraccion: number; idTipoRecorrido: number; minutos: number }[]
}

export interface VisitantePorTicket {
  idTipoVisitante: number
  cantidad: number
  precioUnitario: string
  subtotal: string
  /** El backend lo incluye; la venta sin conexión lo copia del catálogo. */
  tipoVisitantes?: { nombre: string }
}

export interface TicketPago {
  idOpcionPago: number
  monto: string
}

export interface TicketBackend {
  id: number
  // Comparten idGrupoEmision el ticket del visitante y el de su guía sin carnet
  idGrupoEmision?: number
  idGuia?: number | null
  numeroTicket: string
  tipoTicket: 'VISITANTE' | 'GUIA'
  nombre?: string | null
  cantidadPersonas: number
  montoTotal: string
  observaciones?: string | null
  // `qr` es la cadena exacta que debe codificarse en el código QR impreso.
  qr?: string
  qrFirma?: string
  atraccion?: CatalogoCodificado
  origen?: CatalogoCodificado
  pais?: PaisCatalogo | null
  tipoRecorrido?: CatalogoCodificado | null
  // El guía llega como objeto, no como campos planos, y viene poblado tanto en
  // el ticket del visitante como en el de tipo GUIA. Es null si no hubo guía.
  guia?: GuiaCatalogo | null
  usuario?: { id: number; nombre: string; correo?: string }
  fechaCreacion?: string
  fechaActualizacion?: string
  fechaUso?: string | null
  idUsuarioUso?: number | null
  anulado?: boolean
  visitantePorTickets?: VisitantePorTicket[]
  ticketPagos?: TicketPago[]
  // Emitido sin conexión y todavía no confirmado por el backend. Su `id` es
  // local y negativo: no sirve para pedir el PDF ni para anular.
  origenOffline?: boolean
  // Pasarela de Pagos (Recurrente / Tarjeta)
  estadoPago?: 'PENDIENTE' | 'PAGADO' | 'CANCELADO' | string
  checkoutUrl?: string | null
  checkout_url?: string | null
  idCheckout?: string | null
}

export interface RespuestaEmisionTicket {
  idGrupoEmision: number
  montoVisitantes: string
  montoGuia: string
  montoTotalGeneral: string
  tickets: TicketBackend[]
  checkoutUrl?: string | null
  checkout_url?: string | null
  idCheckout?: string | null
  estadoPago?: string
}


/**
 * Lo que devuelve `GET /pagos/checkout/:idCheckout`, el endpoint público de solo
 * lectura que consulta la página de éxito.
 *
 * Es deliberadamente escueto: al ser público, no expone el QR ni su firma —con eso
 * cualquiera podría fabricarse un pase— ni el nombre del grupo, la atracción o
 * cuántas personas son, que identifican a una persona ante quien tenga el id del
 * checkout. Solo viaja lo que el pagador necesita ver de su propio cobro.
 */
export interface RespuestaEstadoCheckout {
  pagado: boolean
  estadoPago: 'PAGADO' | 'Pago pendiente' | 'CANCELADO' | string
  monto: string
  folio: string
  fechaPago: string | null
  anulado: boolean
}

export interface RespuestaPagoTicket {
  id?: number
  idTicket?: number
  estado?: 'PENDIENTE' | 'PAGADO' | 'CANCELADO' | string
  estadoPago?: 'PENDIENTE' | 'PAGADO' | 'CANCELADO' | string
  checkoutUrl?: string | null
  checkout_url?: string | null
  idCheckout?: string | null
  monto?: number | string
  ticket?: TicketBackend
  [key: string]: unknown
}

export interface GuiaEmision {
  modo: 'existente' | 'nuevo'
  idGuia?: number
  nombre?: string
  tieneCarnet?: boolean
  numeroCarnet?: string
  idOpcionPagoGuia?: number
}

export interface PayloadEmisionTicket {
  nombreGrupo: string
  idAtraccion: number
  idOrigen: number
  idPais: number | null
  /** Solo en las cuevas; en las demás atracciones se omite. */
  idTipoRecorrido?: number
  cantidades: { idTipoVisitante: number; cantidad: number }[]
  idOpcionPago: number
  notas?: string
  guia?: GuiaEmision
}

export interface FiltrosTickets {
  buscar?: string
  idAtraccion?: number
  idOpcionPago?: number
  idOrigen?: number
  idPais?: number
  fechaInicio?: string
  fechaFin?: string
  incluirAnulados?: boolean
  pagina?: number
  limite?: number
}

export interface MetricasTickets {
  totalTickets: number
  totalPersonas: number
  montoRecaudado: string
}

export interface RespuestaHistorialTickets {
  datos: TicketBackend[]
  total: number
  pagina: number
  limite: number
  metricas: MetricasTickets
}

export interface RespuestaValidacionTicket {
  valido: boolean
  mensaje: string
  ticket?: TicketBackend
}

// ==========================================
// Cajas y Gastos (módulo Cajas + sub-módulo Gastos)
// ==========================================

// Los montos llegan como cadena decimal desde el backend (ej. "500.0000").
export interface EstadoCaja {
  id: number
  nombre: string
}

export interface CierreCajaBackend {
  id: number
  idApertura: number
  fechaCierre: string
  montoFinal: string
  montoEsperado: string
  diferencia: string
  observaciones?: string
  anulado: boolean
}

export interface TipoGastoBackend {
  id: number
  nombre: string
  anulado: boolean
  _count?: { gastos: number }
}

export interface GastoBackend {
  id: number
  idTipoGasto: number
  idAperturaCaja: number
  idUsuario: number
  descripcion: string
  monto: string
  anulado: boolean
  fechaCreacion: string
  fechaActualizacion: string
  tipoGasto?: TipoGastoBackend
}

export interface AperturaCajaBackend {
  id: number
  idUsuario: number
  montoInicial: string
  observaciones?: string
  anulado: boolean
  fechaCreacion: string
  fechaActualizacion: string
  usuario?: { id: number; nombre: string; correo: string }
  estado?: EstadoCaja
  cierresCaja?: CierreCajaBackend[]
  gastos?: GastoBackend[]
}

// GET /cajas/actual devuelve un envoltorio, no la caja directamente: el estado
// "no hay caja abierta" queda explícito en lugar de llegar como null.
export interface RespuestaCajaActual {
  hayCajaAbierta: boolean
  caja: AperturaCajaBackend | null
}

// Los importes pueden llegar como número o como cadena Decimal ("1600.0000"),
// según cómo serialice cada endpoint: conviértalos antes de operar con ellos.
// montoEsperado = montoInicial + ventasEfectivo + totalDonaciones − totalGastos
export interface ArqueoCaja {
  idApertura: number
  montoInicial: number | string
  ventasEfectivo: number | string
  totalDonaciones?: number | string
  totalGastos: number | string
  montoEsperado: number | string
}

// ==========================================
// Donaciones (módulo Donaciones)
// ==========================================

// Solo se aceptan en efectivo y suman al arqueo de la caja abierta. El recibo
// no se edita, solo se anula: por eso el módulo no usa la acción 'Editar'.
export interface DonacionBackend {
  id: number
  numeroRecibo: string
  idAperturaCaja: number
  idUsuario: number
  /** Sin nombre, el recibo sale a nombre de "Donante anónimo". */
  nombreDonante?: string | null
  monto: string
  observaciones?: string | null
  anulado: boolean
  motivoAnulacion?: string | null
  fechaCreacion: string
  fechaActualizacion?: string
  usuario?: { id: number; nombre: string; correo?: string }
  aperturaCaja?: { id: number; fechaCreacion?: string }
}

export interface MetricasDonaciones {
  totalRecibos: number
  montoRecaudado: string
}

export interface RespuestaHistorialDonaciones {
  datos: DonacionBackend[]
  total: number
  pagina: number
  limite: number
  metricas: MetricasDonaciones
}

export interface FiltrosDonaciones {
  buscar?: string
  idUsuario?: number
  idAperturaCaja?: number
  fechaInicio?: string
  fechaFin?: string
  incluirAnulados?: boolean
  pagina?: number
  limite?: number
}

export interface RespuestaCierreCaja {
  apertura: AperturaCajaBackend
  cierre: CierreCajaBackend
}

export interface RespuestaAperturasCajas {
  datos: AperturaCajaBackend[]
  total: number
  pagina: number
  limite: number
}

export interface FiltrosCajas {
  estado?: string
  fechaInicio?: string
  fechaFin?: string
  incluirAnulados?: boolean
  pagina?: number
  /** Tope del backend: 200. Un 0 o algo mayor responde 400. */
  limite?: number
}

// Historial de cierres: vista de supervisión (Cajas/Editar). Incluye los
// anulados, que son la señal de que una caja se reabrió para corregir un monto.
export interface CierreCajaHistorial extends CierreCajaBackend {
  aperturaCaja?: {
    id: number
    montoInicial: string
    usuario?: { id: number; nombre: string; correo?: string }
    estado?: EstadoCaja
  }
}

export interface MetricasCierres {
  totalCierres: number
  totalContado: string
  totalEsperado: string
  /** Negativa es faltante acumulado; positiva, sobrante. */
  diferenciaAcumulada: string
}

export interface RespuestaHistorialCierres {
  datos: CierreCajaHistorial[]
  total: number
  pagina: number
  limite: number
  metricas: MetricasCierres
}

export interface FiltrosCierres {
  idUsuario?: number
  fechaInicio?: string
  fechaFin?: string
  soloAnulados?: boolean
  incluirAnulados?: boolean
  pagina?: number
  limite?: number
}


// ==========================================
// Actividades del Parque (módulo ActividadesParque)
// ==========================================

// La autoría manda sobre el permiso: editar, anular y administrar imágenes son
// exclusivos del autor, aunque otro usuario tenga la acción concedida.
// Catálogo gobernado por el módulo ActividadesParque, no por uno propio.
// Anular un sector lo retira del selector, pero las actividades ya publicadas
// conservan el suyo.
export interface SectorParqueBackend {
  id: number
  nombre: string
  anulado?: boolean
  fechaCreacion?: string
  fechaActualizacion?: string
  _count?: { actividades: number }
}

export interface ImagenActividad {
  id: number
  archivo: string
  nombreOriginal: string
  mimeType: string
  tamanoBytes?: number
  orden: number
}

export interface ActividadParqueBackend {
  id: number
  idUsuarioAutor: number
  idUsuarioResponsable?: number | null
  idSectorParque?: number | null
  nombreActividad: string
  descripcionActividad: string
  fechaInicio: string
  /** Sin fechaFin la publicación no expira. */
  fechaFin?: string | null
  fechaCreacion: string
  fechaActualizacion?: string
  anulado: boolean

  // Calculados por el servidor: no recalcular comparando fechas en el cliente,
  // porque se evalúan contra la hora real del servidor.
  vigente: boolean
  expirada: boolean
  programada: boolean
  /** Ayuda para la interfaz; el servidor igual verifica la autoría. */
  esAutor: boolean

  autor?: { id: number; nombre: string; correo?: string }
  responsable?: { id: number; nombre: string; correo?: string } | null
  sector?: SectorParqueBackend | null
  imagenes?: ImagenActividad[]
}

export interface PayloadActividad {
  nombreActividad: string
  descripcionActividad: string
  fechaInicio: string
  /** null quita la expiración; undefined la deja como está. */
  fechaFin?: string | null
  idSectorParque?: number | null
  idUsuarioResponsable?: number | null
}

export interface FiltrosActividades {
  buscar?: string
  idSectorParque?: number
  idUsuarioAutor?: number
  soloMias?: boolean
  /** Solo aplica a las propias: las ajenas expiradas nunca se muestran. */
  incluirExpiradas?: boolean
  incluirAnuladas?: boolean
  /** Papelera: solo las anuladas. Tiene prioridad sobre incluirAnuladas. */
  soloAnuladas?: boolean
  pagina?: number
  /**
   * OJO: `/actividades` NO usa el tope general de 200. Va con su propio preset
   * (`PAGINACION_ACTIVIDADES`): por omisión 20 y **máximo 100**. Pedirle 200,
   * como hacen los combos de los otros listados, responde 400.
   */
  limite?: number
}

export interface RespuestaHistorialActividades {
  datos: ActividadParqueBackend[]
  total: number
  pagina: number
  limite: number
}

// ==========================================
// Emisión offline (módulo EmisionTickets)
// ==========================================
// Contrato completo en ESPECIFICACION_OFFLINE.md. La taquilla reserva folios
// pre-firmados mientras hay red y los consume sin conexión: el visitante recibe
// un QR válido en el momento de la venta, no cuando la venta logra subir.

/** Folio reservado. `qr` es la cadena exacta a codificar; la arma el servidor
 *  para que el frontend no tenga que replicar el formato. */
export interface FolioReservado {
  numeroTicket: string
  firma: string
  qr: string
  /** Conteo propio de la taquilla (1, 2, 3…). No se imprime: con él el servidor
   *  detecta folios emitidos que nadie rindió. */
  secuencia?: number
}

export type EstadoLoteOffline = 'ACTIVO' | 'CONCILIADO' | 'INVALIDADO'

export interface LoteOfflineBackend {
  idLote: number
  idAperturaCaja: number
  idUsuario: number
  idDispositivo: string
  estado: EstadoLoteOffline
  fechaCreacion: string
  expiraEn: string
  /** Vencido. Sus folios siguen en RESERVADO y las ventas pendientes todavía
   *  pueden subirse, pero ya no bloquea reservar un lote nuevo. */
  expirado?: boolean
  folios: FolioReservado[]
}

export interface RespuestaLoteActivo {
  hayLoteActivo: boolean
  lote: LoteOfflineBackend | null
}

/** Una venta hecha sin conexión, tal como se sube. Extiende el payload normal
 *  de emisión con lo que el servidor no puede deducir después: qué folio se
 *  usó, cuándo se vendió y cuánto entró de verdad al cajón. */
export interface VentaOffline extends PayloadEmisionTicket {
  /** UUID generado en el dispositivo. Clave de idempotencia: reintentar con el
   *  mismo valor devuelve el ticket ya creado en vez de duplicarlo. */
  idLocal: string
  numeroTicket: string
  /** Solo cuando hay guía sin carnet, que consume un segundo folio. */
  numeroTicketGuia?: string
  fechaEmision: string
  montoCobrado: string
  /**
   * Firma del folio con la llave de esta taquilla, en base64. Solo en modo
   * dispositivo; en modo lote el servidor no la mira. Es `@IsOptional()` en el
   * DTO, así que mandarla de más no rompe `forbidNonWhitelisted`.
   */
  firma?: string
  /** Lo mismo para el segundo folio, el del guía sin carnet. */
  firmaGuia?: string
  /** Conteo propio de la taquilla del folio del visitante; el del guía es el
   *  siguiente. Ver `FolioReservado.secuencia`. */
  secuencia?: number
}
// No agregue campos acá sin que existan en DOCUMENTACION_ENDPOINTS.md 18.3. El
// ValidationPipe del backend usa `forbidNonWhitelisted`: un solo campo de más
// devuelve 400 y tumba la tanda entera, hasta 50 ventas ya cobradas.
// En particular, el ingreso validado sin conexión NO viaja acá: se sella con
// POST /tickets/validar, que además verifica la firma, rechaza reingresos con
// 409 y deja rastro en Bitácora. Aceptar una fecha de uso enviada por el
// dispositivo pondría el control de acceso en manos del cliente.

export type EstadoResultadoVenta = 'CREADO' | 'DUPLICADO_IGNORADO' | 'RECHAZADO'

export type CodigoRechazoVenta =
  | 'FOLIO_NO_RESERVADO'
  /** El dispositivo gastó dos veces el mismo folio: hay una venta cobrada que
   *  se pierde. Es el rechazo más grave; exige revisión humana. */
  | 'FOLIO_YA_EMITIDO'
  | 'FOLIO_DE_OTRO_LOTE'
  | 'LOTE_INVALIDADO'
  | 'PAGO_NO_EFECTIVO'
  | 'CATALOGO_INVALIDO'
  // --- Del modo por dispositivo, que reemplaza a los lotes ---
  /** El folio no pertenece a la serie de esta taquilla. */
  | 'FOLIO_DE_OTRA_SERIE'
  /** La firma no corresponde a la llave pública registrada del dispositivo. */
  | 'FIRMA_INVALIDA'
  /**
   * La caja de origen ya se cerró y esta venta llegó después.
   *
   * Es el otro rechazo que significa dinero a la vista: el cobro existe, el
   * arqueo ya se congeló sin él, y solo un supervisor puede registrarlo como
   * ajuste posterior. Se rechaza en vez de entrar en silencio a un arqueo
   * cerrado, que dejaría un cierre que no cuadra y sin rastro de por qué.
   */
  | 'CAJA_YA_CERRADA'
  /**
   * El servidor falló por su cuenta: no hay nada malo en la venta.
   *
   * **Es el único rechazo que se reintenta**, y por eso existe aparte. Antes
   * cualquier fallo no previsto del backend salía como `CATALOGO_INVALIDO`, que
   * manda a revisar la atracción y el país de una venta que estaba bien — y
   * como un rechazo del servidor no se reintenta, invitaba a **descartar dinero
   * ya cobrado por un bug ajeno**. Pasó: un `folioReservado.update()` con
   * `id: null` dejó toda la emisión firmada por taquilla sin poder subir, y se
   * reportaba como catálogo inválido.
   *
   * El detalle del fallo va al log del servidor, no al cuerpo: adentro no hay
   * nada que el taquillero pueda arreglar.
   */
  | 'ERROR_INTERNO'

/** Lo cobrado en taquilla no coincide con la tarifa vigente en `fechaEmision`.
 *  La venta se registra igual; la diferencia queda visible en el arqueo. */
export interface DiscrepanciaMonto {
  montoCobrado: string
  montoRecalculado: string
  diferencia: string
}

export interface ResultadoVentaOffline {
  idLocal: string
  estado: EstadoResultadoVenta
  ticket?: TicketBackend
  codigo?: CodigoRechazoVenta
  mensaje?: string
  discrepancia?: DiscrepanciaMonto | null
}

/** Éxito parcial: una venta rechazada no arrastra a las demás del lote. */
export interface RespuestaEmisionOffline {
  procesadas: number
  resultados: ResultadoVentaOffline[]
}

export interface AdvertenciaConciliacion {
  numeroTicket: string
  detalle: string
}

export interface RespuestaConciliacionLote {
  idLote: number
  estado: EstadoLoteOffline
  emitidos: number
  noUtilizados: number
  advertencias: AdvertenciaConciliacion[]
}

// ---- Estructuras locales (Dexie). No viajan al backend tal cual. ----

/**
 * Folio que se numeró pero nunca va a ser ticket, declarado al servidor.
 *
 * Un folio emitido por la taquilla tiene que terminar rendido de una de dos
 * formas: como ticket subido, o como descarte declarado. Lo que no llega de
 * ninguna manera queda en `foliosSinRendir` del dispositivo, que es lo que
 * delata un cobro desviado sin que nadie tenga que sospechar primero.
 *
 * Por eso hay que declarar los dos casos en que un folio muere localmente: la
 * venta anulada en taquilla y la rechazada que el operador descarta.
 */
export interface DescarteOffline {
  numeroTicket: string
  /** Conteo propio de la taquilla para ese folio. */
  secuencia?: number
  /** La firma del propio folio. Sin ella cualquier taquilla podría declarar
   *  folios de otra y ensuciarle el cuadre. */
  firma: string
  montoCobrado: string
  fechaDescarte: string
  /**
   * Qué clase de muerte tuvo el folio. Los dos lo liberan y cuentan como
   * rendido; lo que cambia es la acción que queda en bitácora, para poder
   * filtrarlas sin leer cada descripción.
   *
   * - `DESCARTADO`: un cobro ya hecho que se tira. Alguien tiene que explicarlo.
   * - `ANULADO`: una venta que no llegó a existir.
   *
   * El servidor asume `DESCARTADO` si falta, o sea el caso grave. Es a
   * propósito: si el valor por omisión fuera el benigno, omitir el campo sería
   * la forma de esconder un descarte.
   *
   * Importa separarlos porque anular es mucho más frecuente: mezclados, una
   * taquilla con veinte anulaciones normales se vería igual que una con veinte
   * cobros desviados, y la cifra dejaría de señalar nada.
   */
  tipo?: 'DESCARTADO' | 'ANULADO'
  motivo?: string
}

export type EstadoResultadoDescarte = 'REGISTRADO' | 'DUPLICADO_IGNORADO' | 'RECHAZADO'

export interface ResultadoDescarteOffline {
  numeroTicket: string
  estado: EstadoResultadoDescarte
  codigo?: 'FIRMA_INVALIDA' | 'FOLIO_YA_EMITIDO'
  mensaje?: string
}

export interface RespuestaDescartesOffline {
  declarados: number
  resultados: ResultadoDescarteOffline[]
}

/** Fila local: el descarte esperando a que haya red para declararse. */
export interface DescartePendienteLocal extends DescarteOffline {
  /** La venta de la que salió, para poder rastrearlo. */
  idLocal: string
  /** 0/1, no booleano: IndexedDB no admite booleanos como clave de índice. */
  declarado: 0 | 1
  intentos: number
  ultimoError?: string
}

export type EstadoVentaLocal =
  | 'pendiente'
  /** El operador decidió no subirla por ahora. Sigue siendo dinero cobrado que
   *  no está en el sistema, así que bloquea el cierre de caja igual que una
   *  pendiente; la diferencia es que la cola la salta en vez de reintentarla. */
  | 'retenida'
  | 'enviando'
  | 'sincronizada'
  | 'rechazada'
  /** Anulada en taquilla antes de subirse. Estado terminal y local: la venta
   *  nunca viaja al servidor. Su folio se declara no utilizado al conciliar, lo
   *  que lo cierra del lado del backend y hace que el pase deje de validar. */
  | 'anulada'

/** Fila de la cola de subida. Guarda además lo necesario para imprimir el pase
 *  y para mostrar el historial sin conexión, que el backend todavía no conoce. */
/**
 * Ingreso sellado sin conexión, por folio.
 *
 * Es por folio y no por venta porque una venta con guía sin carnet emite DOS
 * pases, y cada uno entra por su cuenta: puede pasar el visitante y el guía
 * quedarse afuera, o al revés.
 */
export interface UsoLocalDeFolio {
  fechaUso: string
  /** Ya se selló contra el servidor. */
  sincronizado?: boolean
  /** Intentos fallidos de sellarlo, para no reintentar para siempre. */
  intentosSello?: number
  /** Por qué falló el último intento, cuando el sello quedó sin poner. */
  errorSello?: string
}

export interface VentaPendienteLocal {
  idLocal: string
  venta: VentaOffline
  estado: EstadoVentaLocal
  intentos: number
  ultimoError?: string
  codigoRechazo?: CodigoRechazoVenta
  /**
   * Ingresos sellados sin conexión, indexados por `numeroTicket`.
   *
   * Reemplaza a `fechaUsoLocal`, que era uno solo para toda la venta. Con dos
   * pases eso fallaba de tres formas a la vez: al entrar el visitante, el pase
   * del guía figuraba usado y no podía pasar; al sincronizar se sellaba siempre
   * el del visitante aunque hubiera entrado el guía; y el que no se sellaba
   * quedaba libre para volver a entrar.
   */
  usosLocales?: Record<string, UsoLocalDeFolio>
  /** Devuelta por el backend al subir: se cobró distinto de la tarifa vigente. */
  discrepancia?: DiscrepanciaMonto | null
  /**
   * Lote del que salieron los folios. **Vestigial: el front ya no lo escribe.**
   *
   * Decidía por cuál de los dos caminos subía la venta, cuando había dos. Hoy
   * el front solo emite firmando con el dispositivo, así que ninguna venta nueva
   * lleva este campo; sobrevive para las filas que puedan quedar en el IndexedDB
   * de un equipo que vendió antes del cambio.
   *
   * El servidor sigue aceptando `idLote` **o** `dispositivo`, nunca los dos
   * —mandar ambos da 400—, porque cada modo asigna la venta a una caja distinta
   * y dejarlo ambiguo pondría en manos del cliente a qué arqueo entra el dinero.
   */
  idLote?: number
  /** Taquilla que firmó estos folios. Solo en ventas del modelo nuevo. */
  dispositivo?: string
  /** Folios consumidos: uno, o dos si hubo guía sin carnet. Solo en modo lote. */
  folios: FolioReservado[]
  /** Etiquetas resueltas desde catálogos al vender, para el historial offline. */
  resumen: {
    nombreGrupo: string
    atraccion: string
    totalPersonas: number
    montoTotal: string
  }
  /**
   * Datos de la anulación hecha en taquilla. La venta no se sube: sin ticket en
   * el servidor no hay nada que dar de baja, así que tampoco hace falta el
   * permiso `EmisionTickets / Anular`, que un taquillero normalmente no tiene.
   *
   * El folio consumido **no se reutiliza nunca**: el visitante puede seguir con
   * el impreso en la mano y reemitirlo le daría el mismo pase a dos personas.
   * Por eso el correlativo tampoco retrocede.
   *
   * Que ese número quede quemado se declara con `POST /tickets/descartes-offline`.
   * Sin esa declaración, un folio numerado del que nadie responde es
   * indistinguible de un cobro desviado — es la única señal que tiene el
   * servidor. Antes esto lo cerraba la conciliación del lote, que ya no existe.
   *
   * En la caja no entró ni salió dinero.
   */
  fechaAnulacion?: string
  motivoAnulacion?: string
  usuarioAnulacion?: string
  /** Sellado localmente si el pase se validó en la puerta sin conexión. */
  fechaUsoLocal?: string
  /**
   * **Muerto: cero escrituras en todo el front.** Lo reemplazó `usosLocales`,
   * que lleva el sello por folio y no por venta — con dos pases, uno solo para
   * toda la venta fallaba de tres formas (ver el comentario de `usosLocales`).
   * Se conserva declarado para no romper la lectura de filas viejas.
   */
  usoSincronizado?: boolean
  fechaCreacion: string
  fechaSincronizacion?: string
}

/**
 * Ticket que existe solo en este dispositivo porque su venta todavía no subió.
 * Se mezcla con el historial del backend para que el taquillero vea la jornada
 * completa; el campo extra es lo que permite marcarlo como local en la tabla.
 */
export interface TicketLocalNoSincronizado extends TicketBackend {
  estadoSincronizacion: Exclude<EstadoVentaLocal, 'sincronizada'>
  motivoRechazo?: string
}

/** Verificador de contraseña para iniciar sesión sin conexión. Nunca guarda la
 *  contraseña: solo el digest PBKDF2 y su salt. La misma derivación produce la
 *  llave que cifra el refresh token y los folios. */
export interface CredencialOffline {
  correo: string
  idUsuario: number
  /** Base64. */
  saltVerificador: string
  /** Base64 del digest PBKDF2 de la contraseña. */
  digest: string
  iteraciones: number
  /** Base64. Salt separado para la llave AES-GCM, nunca el mismo del digest. */
  saltLlave: string
  usuario: UsuarioBackend
  modulosPermitidos: ModuloMenu[]
  /** Vencida la ventana offline, se exige entrar con conexión. */
  fechaUltimoLoginOnline: string
  intentosFallidos: number
  bloqueada: boolean
}

/** Blob cifrado con AES-GCM bajo la llave derivada de la contraseña. */
export interface SecretoCifrado {
  clave: string
  iv: string
  datos: string
}

// ===========================================================================
// Reportes (módulo Reportes)
//
// Espejo de `src/reportes/contratos.ts` del backend y del catálogo que arma
// `ReportesService.listarCatalogo`. Ver `REPORTES_FRONTEND.md`.
//
// La estructura es deliberadamente genérica: un solo componente de tabla sirve
// para los 18 reportes porque `columnas` dice cómo pintar cada celda. Por eso
// aquí no hay ni un tipo por reporte ni ninguna clave de columna escrita a
// mano — las del reporte de permisos se generan de la base (`modulo_3`,
// `modulo_7`…) y las del arqueo desaparecen para quien no supervisa.
// ===========================================================================

export type FormatoColumnaReporte =
  | 'texto'
  | 'entero'
  | 'decimal'
  | 'moneda'
  | 'porcentaje'
  | 'fecha'
  | 'fechaHora'

export type AlineacionColumnaReporte = 'izquierda' | 'centro' | 'derecha'

export interface ColumnaReporte {
  clave: string
  titulo: string
  formato: FormatoColumnaReporte
  /** Sin valor: derecha para los formatos numéricos, izquierda para el resto. */
  alineacion?: AlineacionColumnaReporte
  /** Fracción del ancho útil (0-1). */
  ancho?: number
  /** En puntos de PDF. En web es solo una pista relativa. */
  anchoMinimo?: number
  decimales?: number
  /** Ausente = la columna no lleva total. */
  total?: 'suma' | 'promedio' | 'conteo'
  soloSupervisor?: boolean
}

/** El dinero viaja como cadena decimal (`"215.0000"`), nunca como número. */
export type ValorCeldaReporte = string | number | boolean | null
export type FilaReporte = Record<string, ValorCeldaReporte>

export interface SeccionReporte {
  titulo?: string
  descripcion?: string
  columnas: ColumnaReporte[]
  filas: FilaReporte[]
  /** Solo trae las claves de las columnas que declaran `total`. Puede faltar. */
  totales?: FilaReporte | null
  saltoDePaginaAntes?: boolean
  filasDisponibles?: number
}

export interface KpiReporte {
  etiqueta: string
  /** Ya viene formateado desde el backend: se pinta tal cual. */
  valor: string
  detalle?: string
  soloSupervisor?: boolean
}

export interface ResultadoReporte {
  clave: string
  titulo: string
  subtitulo?: string
  periodo?: { desde: string; hasta: string; etiqueta: string }
  /** Constancia de con qué se generó; se imprime aunque venga vacío. */
  filtrosAplicados: Array<{ etiqueta: string; valor: string }>
  kpis: KpiReporte[]
  secciones: SeccionReporte[]
  orientacion: 'vertical' | 'horizontal'
  notas?: string[]
  generadoEn: string
  generadoPor: string
  /** Se alcanzó el tope de filas; el motivo viene como primera nota. */
  truncado: boolean
}

export type TipoFiltroReporte =
  | 'rangoFechas'
  | 'usuario'
  | 'atraccion'
  | 'origen'
  | 'pais'
  | 'guia'
  | 'tipoVisitante'
  | 'tipoRecorrido'
  | 'opcionPago'
  | 'aperturaCaja'
  | 'sector'
  | 'modulo'
  | 'accion'
  | 'booleano'
  /** Lista cerrada; los valores admitidos vienen en `opciones`. */
  | 'opciones'
  | 'numero'

export interface EsquemaFiltroReporte {
  /** Identifica el control en el formulario. */
  clave: string
  etiqueta: string
  tipo: TipoFiltroReporte
  descripcion: string
  requerido?: boolean
  /**
   * Valores admitidos cuando el filtro es una lista cerrada.
   *
   * Vienen del catálogo, no escritos acá: así una dimensión nueva del reporte a
   * medida aparece en el formulario sin tocar esta pantalla, igual que un
   * reporte nuevo aparece en el menú.
   */
  opciones?: Array<{ valor: string; etiqueta: string }>
  /**
   * Nombres reales de la query string. **Es lo que hay que usar para armar la
   * URL**, no `clave`: el rango de fechas es un control y dos parámetros
   * (`periodo` → `desde`, `hasta`), y mandar `periodo=` devuelve 400.
   */
  parametros: string[]
}

export type CategoriaReporte =
  | 'Tickets'
  | 'Cajas'
  | 'Donaciones'
  | 'Bitácora'
  | 'Usuarios'
  | 'Actividades'

export interface DefinicionReporte {
  clave: string
  titulo: string
  descripcion: string
  categoria: CategoriaReporte
  moduloOrigen: string
  soloSupervisor: boolean
  orientacion: 'vertical' | 'horizontal'
  filtros: EsquemaFiltroReporte[]
  formatos: Array<'json' | 'pdf' | 'excel'>
}

export interface RespuestaCatalogoReportes {
  /** Ya viene filtrado por los permisos del usuario: no hay que gatearlo otra vez. */
  datos: DefinicionReporte[]
  total: number
  /** `false` = no hay clave de IA configurada; la vía a medida daría 503 siempre. */
  interpretacionDisponible: boolean
}

export interface RespuestaInterpretacionReporte {
  instruccion: string
  /** Frase en español lista para pintar: qué entendió el servidor. */
  interpretacion: string
  especificacion: { clave: string; filtros: Record<string, string> }
  formato: 'pdf' | 'excel'
  /** Ya es una URL de la vía predeterminada: descargarla no vuelve a gastar IA. */
  urlDescarga: string
  resultado: ResultadoReporte
}

/** Valores del formulario de filtros, indexados por nombre de parámetro. */
export type ValoresFiltrosReporte = Record<string, string>

// ===========================================================================
// Panel de gráficas (GET /reportes/dashboard)
//
// Espejo de `src/reportes/dashboard/dashboard.contratos.ts`. Es otra forma de
// datos, no un reporte: series listas para dibujar en vez de tablas con
// columnas. Los puntos traen `valor` numérico porque una gráfica convierte a
// píxeles; el total exacto viene aparte y ya formateado, para que nadie lo
// obtenga sumando puntos.
// ===========================================================================

export type TipoGraficaSugerido = 'linea' | 'barra' | 'dona' | 'embudo'

/**
 * Cada cuánto se agrupan las series temporales del panel. Un año por días son
 * 365 puntos: ilegible y pesado para nada.
 */
export type GranoTemporal = 'dia' | 'semana' | 'mes'
export type FormatoValorDashboard = 'moneda' | 'entero' | 'decimal' | 'porcentaje'

export interface PuntoSerie {
  etiqueta: string
  valor: number
  /** Clave cruda (fecha ISO, id): sirve para ordenar sin releer la etiqueta. */
  clave?: string
}

export interface SerieDashboard {
  clave: string
  titulo: string
  descripcion?: string
  tipoSugerido: TipoGraficaSugerido
  formato: FormatoValorDashboard
  /** Qué se mide, para la leyenda del tooltip. */
  unidad: string
  puntos: PuntoSerie[]
  /** Suma exacta, ya formateada. */
  total: string
  /** Reporte del catálogo que muestra lo mismo en tabla. */
  urlDetalle?: string
}

export interface VariacionKpi {
  /** Fracción: 0.18 es 18 %. */
  porcentaje: number
  direccion: 'sube' | 'baja' | 'igual'
  etiqueta: string
}

export interface KpiDashboard {
  clave: string
  etiqueta: string
  valor: string
  formato: FormatoValorDashboard
  /** Falta cuando el período anterior estuvo en cero: no hay porcentaje posible. */
  variacion?: VariacionKpi
}

export interface Dashboard {
  periodo: { desde: string; hasta: string; etiqueta: string }
  /** Grano de las series temporales: cambia lo que significa un punto. */
  grano: GranoTemporal
  /** `true` si lo eligió el servidor por la duración del período. */
  granoAutomatico: boolean
  comparadoCon: { desde: string; hasta: string; etiqueta: string }
  kpis: KpiDashboard[]
  series: SerieDashboard[]
  /** Paneles no armados por falta de permiso, con su motivo. */
  omitidos: Array<{ panel: string; motivo: string }>
  generadoEn: string
  generadoPor: string
}
