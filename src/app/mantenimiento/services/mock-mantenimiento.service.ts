import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export type TipoCliente    = 'Natural' | 'Jurídica';
export type Nacionalidad   = 'Nacional' | 'Extranjero';
export type EstadoItem     = 'Activo' | 'Inactivo';
export type TipoPago       = 'Abono a Cuenta' | 'Crédito' | 'Cheque' | 'Contado';
export type TipoDocumento  = 'RUC' | 'DNI' | 'Pasaporte' | 'Carnet de Extranjería';
export type TipoDireccion  = 'Propia' | 'Trabajo';
export type TipoServicioTipo = 'Judicial' | 'Administrativo';

export interface Contacto {
  id: number;
  nombres: string;
  apellidos: string;
  email: string;
  telefono: string;
  cargo: string;
}
export interface SubClienteEntry {
  id: number;
  nombre: string;
  telefono: string;
  direccion: string;
}
export interface ReferenciaBancaria {
  id: number; banco: string; numeroCuenta: string; tipoCuenta: string; moneda: string;
}
export interface CondicionCobranza {
  tipoPago: TipoPago;
  formaPago: string;
  cantidad: number;
  monedaFactura: string;
  descripcionAdicional: string;
}
export interface Cliente {
  id: number;
  tipoCliente: TipoCliente;
  nacionalidad: Nacionalidad;
  pais: string;
  nombreCompleto: string;
  nombreComercial: string;
  email: string;
  rubro: string;
  tipoDocumento: TipoDocumento;
  numeroDocumento: string;
  movil: string;
  telefono: string;
  paginaWeb: string;
  tipoDireccion: TipoDireccion;
  direccion: string;
  departamento: string;
  provincia: string;
  distrito: string;
  facturador: string;
  estado: EstadoItem;
  contactos: Contacto[];
  subClientes: SubClienteEntry[];
  referenciasBancarias: ReferenciaBancaria[];
  condicionCobranza: CondicionCobranza;
}
export interface TipoServicio {
  id: number; codigo: string; nombre: string; tipo: TipoServicioTipo;
  descripcion: string; moneda: string; montoReferencial: number | null; estado: EstadoItem;
}
export interface CarteraUsuario {
  id: number; usuario: string; cantidadClientes: number; ultimaActualizacion: string;
  clientes: ClienteAsignado[];
}
export interface ClienteAsignado {
  id: number; nombre: string; tipoCliente: TipoCliente;
}

const COND_DEFAULT: CondicionCobranza = {
  tipoPago: 'Contado', formaPago: 'Efectivo', cantidad: 0,
  monedaFactura: 'PEN', descripcionAdicional: '',
};

const CLIENTES_MOCK: Cliente[] = [
  {
    id: 1, tipoCliente: 'Jurídica', nacionalidad: 'Nacional', pais: 'Perú',
    nombreCompleto: 'Constructora Torres Andinas S.A.C.', nombreComercial: 'Torres Andinas',
    email: 'gerencia@torresandinas.pe', rubro: 'Construcción',
    tipoDocumento: 'RUC', numeroDocumento: '20501234567',
    movil: '987654321', telefono: '014556789', paginaWeb: 'www.torresandinas.pe',
    tipoDireccion: 'Propia', direccion: 'Av. Javier Prado Este 1234',
    departamento: 'Lima', provincia: 'Lima', distrito: 'San Isidro',
    facturador: 'Ana García', estado: 'Activo',
    contactos: [
      { id: 1, nombres: 'Roberto', apellidos: 'Torres', email: 'r.torres@torresandinas.pe', telefono: '014556790', cargo: 'Gerente General' },
    ],
    subClientes: [
      { id: 1, nombre: 'Torres Andinas Lima Norte S.A.C.', telefono: '014556791', direccion: 'Av. Túpac Amaru 890, SMP' },
    ],
    referenciasBancarias: [
      { id: 1, banco: 'BCP', numeroCuenta: '191-1234567-0-55', tipoCuenta: 'Corriente', moneda: 'PEN' },
    ],
    condicionCobranza: { tipoPago: 'Crédito', formaPago: 'Transferencia bancaria', cantidad: 30, monedaFactura: 'PEN', descripcionAdicional: 'Pago a 30 días' },
  },
  {
    id: 2, tipoCliente: 'Natural', nacionalidad: 'Nacional', pais: 'Perú',
    nombreCompleto: 'Juan Carlos Mendoza Ríos', nombreComercial: '',
    email: 'jmendoza@gmail.com', rubro: 'Servicios Profesionales',
    tipoDocumento: 'DNI', numeroDocumento: '45678901',
    movil: '956789012', telefono: '', paginaWeb: '',
    tipoDireccion: 'Trabajo', direccion: 'Jr. Lampa 123',
    departamento: 'Lima', provincia: 'Lima', distrito: 'Cercado de Lima',
    facturador: 'Carmen Huanca', estado: 'Activo',
    contactos: [], subClientes: [], referenciasBancarias: [],
    condicionCobranza: { ...COND_DEFAULT },
  },
  {
    id: 3, tipoCliente: 'Jurídica', nacionalidad: 'Extranjero', pais: 'Estados Unidos',
    nombreCompleto: 'Global Mining Corporation Ltd.', nombreComercial: 'GMC',
    email: 'legal@globalmining.com', rubro: 'Minería',
    tipoDocumento: 'Pasaporte', numeroDocumento: 'US-987654321',
    movil: '+1 305 5551234', telefono: '+1 305 5555678', paginaWeb: 'www.globalmining.com',
    tipoDireccion: 'Trabajo', direccion: 'Av. El Derby 254',
    departamento: 'Lima', provincia: 'Lima', distrito: 'Santiago de Surco',
    facturador: 'Luis Mamani', estado: 'Activo',
    contactos: [
      { id: 1, nombres: 'James', apellidos: 'Smith', email: 'j.smith@globalmining.com', telefono: '+1 305 5559999', cargo: 'Legal Manager' },
    ],
    subClientes: [],
    referenciasBancarias: [
      { id: 1, banco: 'BBVA', numeroCuenta: '0011-0174-0100123456', tipoCuenta: 'Corriente', moneda: 'USD' },
    ],
    condicionCobranza: { tipoPago: 'Crédito', formaPago: 'Swift', cantidad: 45, monedaFactura: 'USD', descripcionAdicional: 'Facturación en USD como exportación de servicios' },
  },
  {
    id: 4, tipoCliente: 'Jurídica', nacionalidad: 'Nacional', pais: 'Perú',
    nombreCompleto: 'Banco de Crédito del Perú S.A.', nombreComercial: 'BCP',
    email: 'legal@bcp.com.pe', rubro: 'Banca y Finanzas',
    tipoDocumento: 'RUC', numeroDocumento: '20100047218',
    movil: '', telefono: '014221400', paginaWeb: 'www.viabcp.com',
    tipoDireccion: 'Propia', direccion: 'Av. Centenario 156, La Molina',
    departamento: 'Lima', provincia: 'Lima', distrito: 'La Molina',
    facturador: 'Luis Mamani', estado: 'Activo',
    contactos: [
      { id: 1, nombres: 'Carla', apellidos: 'Rivas', email: 'c.rivas@bcp.com.pe', telefono: '014221401', cargo: 'Apoderada Legal' },
    ],
    subClientes: [],
    referenciasBancarias: [],
    condicionCobranza: { tipoPago: 'Crédito', formaPago: 'Transferencia', cantidad: 30, monedaFactura: 'PEN', descripcionAdicional: '' },
  },
  {
    id: 5, tipoCliente: 'Jurídica', nacionalidad: 'Nacional', pais: 'Perú',
    nombreCompleto: 'Inmobiliaria Los Pinos E.I.R.L.', nombreComercial: 'Inmobiliaria Los Pinos',
    email: 'admin@lospinos.pe', rubro: 'Inmobiliaria',
    tipoDocumento: 'RUC', numeroDocumento: '20601234568',
    movil: '943210987', telefono: '017654321', paginaWeb: '',
    tipoDireccion: 'Propia', direccion: 'Av. Universitaria 890',
    departamento: 'Lima', provincia: 'Lima', distrito: 'San Martín de Porres',
    facturador: 'Ana García', estado: 'Inactivo',
    contactos: [], subClientes: [], referenciasBancarias: [],
    condicionCobranza: { ...COND_DEFAULT },
  },
];

const TIPOS_SERVICIO_MOCK: TipoServicio[] = [
  { id: 1, codigo: 'TJ0001', nombre: 'Asesoría Legal Corporativa',          tipo: 'Judicial',       descripcion: 'Asesoría en derecho corporativo y societario', moneda: 'PEN', montoReferencial: 3500,  estado: 'Activo' },
  { id: 2, codigo: 'TJ0002', nombre: 'Defensa Penal',                       tipo: 'Judicial',       descripcion: 'Patrocinio en proceso penal',                 moneda: 'PEN', montoReferencial: 5000,  estado: 'Activo' },
  { id: 3, codigo: 'TJ0003', nombre: 'Arbitraje Comercial',                 tipo: 'Judicial',       descripcion: 'Representación en procesos arbitrales',       moneda: 'USD', montoReferencial: 8000,  estado: 'Activo' },
  { id: 4, codigo: 'TA0001', nombre: 'Trámite ante SUNARP',                 tipo: 'Administrativo', descripcion: 'Inscripciones y levantamiento de cargas',     moneda: 'PEN', montoReferencial: 850,   estado: 'Activo' },
  { id: 5, codigo: 'TA0002', nombre: 'Licencia Municipal',                  tipo: 'Administrativo', descripcion: 'Gestión de licencias de funcionamiento',      moneda: 'PEN', montoReferencial: 1200,  estado: 'Activo' },
  { id: 6, codigo: 'TJ0004', nombre: 'Proceso Contencioso Administrativo',  tipo: 'Judicial',       descripcion: '',                                            moneda: 'PEN', montoReferencial: null,  estado: 'Inactivo' },
  { id: 7, codigo: 'TA0003', nombre: 'Asesoría Tributaria SUNAT',           tipo: 'Administrativo', descripcion: 'Representación y consultas ante SUNAT',       moneda: 'PEN', montoReferencial: 2000,  estado: 'Activo' },
];

const CARTERA_MOCK: CarteraUsuario[] = [
  { id: 1, usuario: 'Ana García',    cantidadClientes: 2, ultimaActualizacion: '15/06/2026', clientes: [{ id: 1, nombre: 'Constructora Torres Andinas S.A.C.', tipoCliente: 'Jurídica' }, { id: 5, nombre: 'Inmobiliaria Los Pinos E.I.R.L.', tipoCliente: 'Jurídica' }] },
  { id: 2, usuario: 'Luis Mamani',   cantidadClientes: 2, ultimaActualizacion: '10/06/2026', clientes: [{ id: 3, nombre: 'Global Mining Corporation Ltd.', tipoCliente: 'Jurídica' }, { id: 4, nombre: 'Banco de Crédito del Perú S.A.', tipoCliente: 'Jurídica' }] },
  { id: 3, usuario: 'Carmen Huanca', cantidadClientes: 1, ultimaActualizacion: '18/06/2026', clientes: [{ id: 2, nombre: 'Juan Carlos Mendoza Ríos', tipoCliente: 'Natural' }] },
];

export const DEPARTAMENTOS = ['Lima', 'Arequipa', 'Cusco', 'La Libertad', 'Piura'];
export const PROVINCIAS: Record<string, string[]> = {
  'Lima':        ['Lima', 'Barranca', 'Cañete', 'Huaral'],
  'Arequipa':    ['Arequipa', 'Camaná', 'Caravelí'],
  'Cusco':       ['Cusco', 'Calca', 'Canchis'],
  'La Libertad': ['Trujillo', 'Ascope', 'Chepén'],
  'Piura':       ['Piura', 'Paita', 'Sullana'],
};
export const DISTRITOS: Record<string, string[]> = {
  'Lima':      ['Cercado de Lima', 'Miraflores', 'San Isidro', 'San Borja', 'Santiago de Surco', 'San Martín de Porres', 'La Molina', 'Surquillo', 'Barranco'],
  'Barranca':  ['Barranca', 'Paramonga', 'Pativilca'],
  'Cañete':    ['San Vicente de Cañete', 'Mala'],
  'Arequipa':  ['Arequipa', 'Cayma', 'Cerro Colorado', 'Yanahuara'],
  'Cusco':     ['Cusco', 'San Jerónimo', 'San Sebastián'],
  'Trujillo':  ['Trujillo', 'Víctor Larco Herrera', 'Florencia de Mora'],
  'Piura':     ['Piura', 'Castilla', 'Catacaos'],
};
export const RUBROS        = ['Construcción', 'Inmobiliaria', 'Minería', 'Comercio', 'Manufactura', 'Servicios Profesionales', 'Consultoría', 'Educación', 'Salud', 'Tecnología', 'Banca y Finanzas'];
export const MONEDAS_OPT   = ['PEN', 'USD', 'EUR'];
export const BANCOS_OPT    = ['BCP', 'BBVA', 'Interbank', 'Scotiabank', 'BanBif', 'Banco de la Nación'];
export const TIPOS_CUENTA  = ['Corriente', 'Ahorros'];
export const TIPOS_PAGO: TipoPago[] = ['Abono a Cuenta', 'Crédito', 'Cheque', 'Contado'];
export const TIPOS_DOCS: TipoDocumento[] = ['RUC', 'DNI', 'Pasaporte', 'Carnet de Extranjería'];
export const FACTURADORES  = ['Ana García', 'Luis Mamani', 'Carmen Huanca'];
export const PAISES        = ['Perú', 'Estados Unidos', 'Francia', 'Colombia', 'Chile', 'Argentina', 'Brasil', 'España', 'Alemania', 'China', 'Japón', 'Reino Unido', 'Canadá', 'México', 'Italia'];
export const CURRENT_USER_ROLE: string = 'Administrador';
export const CURRENT_USER_NAME: string = 'Admin Sigcomt';

@Injectable({ providedIn: 'root' })
export class MockMantenimientoService {
  private clientes       = CLIENTES_MOCK.map(c => ({ ...c }));
  private tiposServicio  = [...TIPOS_SERVICIO_MOCK];
  private cartera        = CARTERA_MOCK.map(c => ({ ...c, clientes: [...c.clientes] }));

  getClientes(): Observable<Cliente[]>           { return of(this.clientes); }
  getTiposServicio(): Observable<TipoServicio[]> { return of(this.tiposServicio); }
  getCartera(): Observable<CarteraUsuario[]>     { return of(this.cartera); }

  getSinAsignar(): ClienteAsignado[] {
    const asignados = new Set(this.cartera.flatMap(c => c.clientes.map(x => x.id)));
    return this.clientes
      .filter(c => !asignados.has(c.id))
      .map(c => ({ id: c.id, nombre: c.nombreCompleto, tipoCliente: c.tipoCliente }));
  }
}
