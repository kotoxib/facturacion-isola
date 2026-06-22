import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export type EstadoItem = 'Activo' | 'Inactivo';

export interface Moneda {
  id: number; codigo: string; nombre: string; simbolo: string;
  tipoCambio: number | null; estado: EstadoItem;
}
export interface Detraccion {
  id: number; codigoBien: string; descripcion: string; porcentaje: number;
  montoMinimo: number; cuentaDetraccion: string; estado: EstadoItem;
}
export interface IgvConfig {
  id: number; porcentaje: number; fechaDesde: string; estado: EstadoItem;
}
export interface Serie {
  id: number; serie: string; tipoDocumento: string;
  correlativoActual: number; sucursal: string; estado: EstadoItem;
}
export interface TipoClienteParam {
  id: number; nombre: string; fijo: boolean; estado: EstadoItem;
}
export interface TipoDocIdentidad {
  id: number; nombre: string; estado: EstadoItem;
}
export interface Rubro {
  id: number; nombre: string; estado: EstadoItem;
}
export interface MotivoCobertura {
  id: number; nombre: string; estado: EstadoItem;
}

const MONEDAS: Moneda[] = [
  { id: 1, codigo: 'PEN', nombre: 'Sol Peruano',    simbolo: 'S/',  tipoCambio: 1,      estado: 'Activo' },
  { id: 2, codigo: 'USD', nombre: 'Dólar Americano',simbolo: '$',   tipoCambio: 3.75,   estado: 'Activo' },
  { id: 3, codigo: 'EUR', nombre: 'Euro',            simbolo: '€',   tipoCambio: 4.12,   estado: 'Activo' },
];
const DETRACCIONES: Detraccion[] = [
  { id: 1, codigoBien: '037', descripcion: 'Demás servicios gravados con el IGV', porcentaje: 12, montoMinimo: 700, cuentaDetraccion: '00-000-123456', estado: 'Activo' },
  { id: 2, codigoBien: '023', descripcion: 'Arrendamiento de bienes muebles',     porcentaje: 10, montoMinimo: 700, cuentaDetraccion: '00-000-123456', estado: 'Activo' },
  { id: 3, codigoBien: '012', descripcion: 'Intermediación laboral y tercerización', porcentaje: 12, montoMinimo: 700, cuentaDetraccion: '00-000-123456', estado: 'Inactivo' },
];
const IGV_CONFIGS: IgvConfig[] = [
  { id: 1, porcentaje: 18, fechaDesde: '01/01/2012', estado: 'Activo' },
  { id: 2, porcentaje: 19, fechaDesde: '01/01/2003', estado: 'Inactivo' },
];
const SERIES: Serie[] = [
  { id: 1, serie: 'F001', tipoDocumento: 'Factura',       correlativoActual: 1542, sucursal: 'Sede Principal', estado: 'Activo' },
  { id: 2, serie: 'F002', tipoDocumento: 'Factura',       correlativoActual: 89,   sucursal: 'Sede Miraflores', estado: 'Activo' },
  { id: 3, serie: 'B001', tipoDocumento: 'Boleta',        correlativoActual: 312,  sucursal: 'Sede Principal', estado: 'Activo' },
  { id: 4, serie: 'NC01', tipoDocumento: 'Nota de Crédito', correlativoActual: 23, sucursal: 'Sede Principal', estado: 'Activo' },
];
const TIPOS_CLIENTE: TipoClienteParam[] = [
  { id: 1, nombre: 'Natural',   fijo: true,  estado: 'Activo' },
  { id: 2, nombre: 'Jurídica',  fijo: true,  estado: 'Activo' },
];
const TIPOS_DOC_IDENTIDAD: TipoDocIdentidad[] = [
  { id: 1, nombre: 'RUC',                  estado: 'Activo' },
  { id: 2, nombre: 'DNI',                  estado: 'Activo' },
  { id: 3, nombre: 'Pasaporte',            estado: 'Activo' },
  { id: 4, nombre: 'Carnet de Extranjería', estado: 'Activo' },
];
const RUBROS: Rubro[] = [
  { id: 1, nombre: 'Construcción',          estado: 'Activo' },
  { id: 2, nombre: 'Inmobiliaria',          estado: 'Activo' },
  { id: 3, nombre: 'Minería',               estado: 'Activo' },
  { id: 4, nombre: 'Servicios Profesionales', estado: 'Activo' },
  { id: 5, nombre: 'Consultoría',           estado: 'Activo' },
  { id: 6, nombre: 'Tecnología',            estado: 'Inactivo' },
];
const MOTIVOS_COBERTURA: MotivoCobertura[] = [
  { id: 1, nombre: 'Vacaciones',      estado: 'Activo' },
  { id: 2, nombre: 'Descanso Médico', estado: 'Activo' },
  { id: 3, nombre: 'Permiso',         estado: 'Activo' },
  { id: 4, nombre: 'Otro',            estado: 'Activo' },
];

@Injectable({ providedIn: 'root' })
export class MockTablasGeneralesService {
  monedas           = [...MONEDAS];
  detracciones      = [...DETRACCIONES];
  igvConfigs        = [...IGV_CONFIGS];
  series            = [...SERIES];
  tiposCliente      = [...TIPOS_CLIENTE];
  tiposDocIdentidad = [...TIPOS_DOC_IDENTIDAD];
  rubros            = [...RUBROS];
  motivosCobertura  = [...MOTIVOS_COBERTURA];

  getMonedas():           Observable<Moneda[]>           { return of(this.monedas); }
  getDetracciones():      Observable<Detraccion[]>        { return of(this.detracciones); }
  getIgvConfigs():        Observable<IgvConfig[]>         { return of(this.igvConfigs); }
  getSeries():            Observable<Serie[]>             { return of(this.series); }
  getTiposCliente():      Observable<TipoClienteParam[]>  { return of(this.tiposCliente); }
  getTiposDocIdentidad(): Observable<TipoDocIdentidad[]>  { return of(this.tiposDocIdentidad); }
  getRubros():            Observable<Rubro[]>             { return of(this.rubros); }
  getMotivosCobertura():  Observable<MotivoCobertura[]>   { return of(this.motivosCobertura); }
}
