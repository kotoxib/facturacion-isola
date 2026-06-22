import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export type RolNombre =
  | 'Administrador'
  | 'Facturador'
  | 'Supervisor de Facturación'
  | 'Gestor de Cobranza';

export interface UsuarioSeg {
  id: string;
  nombres: string;
  apellidos: string;
  nombreCompleto: string;
  email: string;
  contrasena: string;
  rol: RolNombre;
  cartera: number;
  estado: 'Activo' | 'Inactivo';
  coberturaActiva: boolean;
}

export interface Rol {
  id: string;
  nombre: RolNombre;
  descripcion: string;
  usuariosCount: number;
}

export interface PermisoFila {
  modulo: string;
  ver: boolean;
  crear: boolean;
  editar: boolean;
  eliminar: boolean;
  nota?: string;
}

export interface HistorialCobertura {
  id: string;
  quienCubre: string;
  cubierto: string;
  motivo: string;
  fechaInicio: Date;
  fechaFin: Date;
  estado: 'Activa' | 'Finalizada';
}

@Injectable({ providedIn: 'root' })
export class MockSeguridadService {

  private usuarios: UsuarioSeg[] = [
    // Administrador (1)
    { id: '1', nombres: 'Admin', apellidos: 'Sigcomt',
      nombreCompleto: 'Admin Sigcomt',
      email: 'admin@isolaabogados.com', contrasena: '********',
      rol: 'Administrador', cartera: 0, estado: 'Activo', coberturaActiva: false },

    // Facturadores (3)
    { id: '2', nombres: 'Carlos Alberto', apellidos: 'Mendoza Huanca',
      nombreCompleto: 'Carlos Alberto Mendoza Huanca',
      email: 'cmendoza@isolaabogados.com', contrasena: '********',
      rol: 'Facturador', cartera: 18, estado: 'Activo', coberturaActiva: true },
    { id: '3', nombres: 'Luciana', apellidos: 'Fernández Ríos',
      nombreCompleto: 'Luciana Fernández Ríos',
      email: 'lfernandez@isolaabogados.com', contrasena: '********',
      rol: 'Facturador', cartera: 22, estado: 'Activo', coberturaActiva: false },
    { id: '4', nombres: 'Diego Alonso', apellidos: 'Vargas Torres',
      nombreCompleto: 'Diego Alonso Vargas Torres',
      email: 'dvargas@isolaabogados.com', contrasena: '********',
      rol: 'Facturador', cartera: 15, estado: 'Inactivo', coberturaActiva: false },

    // Supervisores de Facturación (2)
    { id: '5', nombres: 'Roberto Enrique', apellidos: 'Salas Condori',
      nombreCompleto: 'Roberto Enrique Salas Condori',
      email: 'rsalas@isolaabogados.com', contrasena: '********',
      rol: 'Supervisor de Facturación', cartera: 0, estado: 'Activo', coberturaActiva: true },
    { id: '6', nombres: 'Sandra Luz', apellidos: 'Cárdenas Poma',
      nombreCompleto: 'Sandra Luz Cárdenas Poma',
      email: 'scardenas@isolaabogados.com', contrasena: '********',
      rol: 'Supervisor de Facturación', cartera: 0, estado: 'Activo', coberturaActiva: false },

    // Gestor de Cobranza (1)
    { id: '7', nombres: 'Ana Claudia', apellidos: 'Herrera Zúñiga',
      nombreCompleto: 'Ana Claudia Herrera Zúñiga',
      email: 'aherrera@isolaabogados.com', contrasena: '********',
      rol: 'Gestor de Cobranza', cartera: 0, estado: 'Activo', coberturaActiva: false },
  ];

  private roles: Rol[] = [
    { id: '1', nombre: 'Administrador',            descripcion: 'Acceso total a todos los módulos, incluida la configuración de roles y seguridad.',                               usuariosCount: 1 },
    { id: '2', nombre: 'Facturador',               descripcion: 'Gestión exclusiva de su propia cartera: clientes, pedidos, facturas y visualización de sus pagos.',               usuariosCount: 3 },
    { id: '3', nombre: 'Supervisor de Facturación',descripcion: 'Vista global de todos los módulos; crea y edita solo sobre su propia cartera. Sin acceso a Seguridad ni Pagos.', usuariosCount: 2 },
    { id: '4', nombre: 'Gestor de Cobranza',       descripcion: 'Vista global de facturas, pedidos y carteras. Acceso total al módulo de Registro de Pagos.',                     usuariosCount: 1 },
  ];

  permisosMatrix: { [rolId: string]: PermisoFila[] } = {
    '1': [
      { modulo: 'Dashboard',            ver: true,  crear: true,  editar: true,  eliminar: true  },
      { modulo: 'Clientes',             ver: true,  crear: true,  editar: true,  eliminar: true  },
      { modulo: 'Pedidos de Servicio',  ver: true,  crear: true,  editar: true,  eliminar: true  },
      { modulo: 'Documentos de Venta',  ver: true,  crear: true,  editar: true,  eliminar: true  },
      { modulo: 'Registro de Pagos',    ver: true,  crear: true,  editar: true,  eliminar: true  },
      { modulo: 'Tipos de Servicio',    ver: true,  crear: true,  editar: true,  eliminar: true  },
      { modulo: 'Seguridad',            ver: true,  crear: true,  editar: true,  eliminar: true  },
    ],
    '2': [
      { modulo: 'Dashboard',            ver: true,  crear: false, editar: false, eliminar: false, nota: 'Solo su cartera' },
      { modulo: 'Clientes',             ver: true,  crear: false, editar: true,  eliminar: false, nota: 'Solo su cartera' },
      { modulo: 'Pedidos de Servicio',  ver: true,  crear: true,  editar: true,  eliminar: false, nota: 'Solo su cartera' },
      { modulo: 'Documentos de Venta',  ver: true,  crear: true,  editar: false, eliminar: false, nota: 'Solo su cartera' },
      { modulo: 'Registro de Pagos',    ver: true,  crear: false, editar: false, eliminar: false, nota: 'Solo ver sus registros' },
      { modulo: 'Tipos de Servicio',    ver: true,  crear: false, editar: false, eliminar: false },
      { modulo: 'Seguridad',            ver: false, crear: false, editar: false, eliminar: false },
    ],
    '3': [
      { modulo: 'Dashboard',            ver: true,  crear: false, editar: false, eliminar: false, nota: 'Vista global' },
      { modulo: 'Clientes',             ver: true,  crear: false, editar: true,  eliminar: false, nota: 'Editar solo cartera propia' },
      { modulo: 'Pedidos de Servicio',  ver: true,  crear: true,  editar: true,  eliminar: false, nota: 'Crear/editar solo cartera propia' },
      { modulo: 'Documentos de Venta',  ver: true,  crear: true,  editar: true,  eliminar: false, nota: 'Crear/editar solo cartera propia' },
      { modulo: 'Registro de Pagos',    ver: true,  crear: false, editar: false, eliminar: false, nota: 'Vista global sin registrar' },
      { modulo: 'Tipos de Servicio',    ver: true,  crear: false, editar: false, eliminar: false },
      { modulo: 'Seguridad',            ver: false, crear: false, editar: false, eliminar: false },
    ],
    '4': [
      { modulo: 'Dashboard',            ver: true,  crear: false, editar: false, eliminar: false, nota: 'Vista global' },
      { modulo: 'Clientes',             ver: true,  crear: false, editar: false, eliminar: false, nota: 'Vista global (carteras)' },
      { modulo: 'Pedidos de Servicio',  ver: true,  crear: false, editar: false, eliminar: false, nota: 'Vista global' },
      { modulo: 'Documentos de Venta',  ver: true,  crear: false, editar: false, eliminar: false, nota: 'Vista global' },
      { modulo: 'Registro de Pagos',    ver: true,  crear: true,  editar: true,  eliminar: false, nota: 'Función principal' },
      { modulo: 'Tipos de Servicio',    ver: true,  crear: false, editar: false, eliminar: false },
      { modulo: 'Seguridad',            ver: false, crear: false, editar: false, eliminar: false },
    ],
  };

  private historialCoberturas: HistorialCobertura[] = [
    { id: '1', quienCubre: 'Carlos Alberto Mendoza Huanca', cubierto: 'Luciana Fernández Ríos',        motivo: 'Vacaciones',     fechaInicio: new Date('2026-06-15'), fechaFin: new Date('2026-06-28'), estado: 'Activa'     },
    { id: '2', quienCubre: 'Roberto Enrique Salas Condori', cubierto: 'Sandra Luz Cárdenas Poma',      motivo: 'Descanso Médico',fechaInicio: new Date('2026-06-18'), fechaFin: new Date('2026-06-25'), estado: 'Activa'     },
    { id: '3', quienCubre: 'Diego Alonso Vargas Torres',    cubierto: 'Carlos Alberto Mendoza Huanca', motivo: 'Permiso',        fechaInicio: new Date('2026-05-01'), fechaFin: new Date('2026-05-10'), estado: 'Finalizada' },
    { id: '4', quienCubre: 'Sandra Luz Cárdenas Poma',      cubierto: 'Roberto Enrique Salas Condori', motivo: 'Vacaciones',     fechaInicio: new Date('2026-04-10'), fechaFin: new Date('2026-04-20'), estado: 'Finalizada' },
  ];

  getUsuarios(): Observable<UsuarioSeg[]>                    { return of(this.usuarios); }
  getRoles(): Observable<Rol[]>                              { return of(this.roles); }
  getPermisos(rolId: string): Observable<PermisoFila[]>     { return of(this.permisosMatrix[rolId] ?? []); }
  getHistorialCoberturas(): Observable<HistorialCobertura[]> { return of(this.historialCoberturas); }
  getRolesNombres(): RolNombre[]                             { return this.roles.map(r => r.nombre); }
}
