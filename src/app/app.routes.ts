import { Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { SeguridadComponent } from './seguridad/seguridad.component';
import { MantenimientoComponent } from './mantenimiento/mantenimiento.component';
import { TablasGeneralesComponent } from './tablas-generales/tablas-generales.component';

export const routes: Routes = [
  { path: '',                 component: DashboardComponent },
  { path: 'seguridad',        component: SeguridadComponent },
  { path: 'mantenimiento',    component: MantenimientoComponent },
  { path: 'tablas-generales', component: TablasGeneralesComponent },
  { path: '**',               redirectTo: '' },
];
