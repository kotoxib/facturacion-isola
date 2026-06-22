import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { MockSeguridadService, HistorialCobertura } from './services/mock-seguridad.service';
import { UsuariosListComponent } from './usuarios/usuarios-list.component';
import { RolesListComponent } from './roles/roles-list.component';

type Seccion = 'usuarios' | 'roles' | 'historial';

@Component({
  selector: 'app-seguridad',
  standalone: true,
  imports: [
    CommonModule, RouterLink,
    TableModule, TagModule,
    UsuariosListComponent, RolesListComponent,
  ],
  template: `
<div class="dashboard-container" [class.sidebar-collapsed]="sidebarCollapsed">

  <!-- Sidebar -->
  <aside class="sidebar">
    <div class="sidebar-brand">
      <div class="brand-logo"><i class="pi pi-balance-scale"></i></div>
      <div class="brand-text">
        <span class="brand-name">ISOLA</span>
        <span class="brand-sub">Abogados</span>
      </div>
    </div>

    <button class="sidebar-toggle-btn" (click)="toggleSidebar()"
            [title]="sidebarCollapsed ? 'Expandir menú' : 'Colapsar menú'">
      <i class="pi pi-bars"></i>
    </button>

    <nav class="sidebar-nav">
      <!-- Inicio -->
      <a class="nav-item" routerLink="/">
        <i class="pi pi-home"></i><span>Inicio</span>
      </a>

      <!-- Operaciones -->
      <a class="nav-item">
        <i class="pi pi-file-edit"></i><span>Operaciones</span>
      </a>

      <!-- Mantenedor -->
      <a class="nav-item" routerLink="/mantenimiento">
        <i class="pi pi-cog"></i><span>Mantenedor</span>
      </a>

      <!-- Tablas Generales -->
      <a class="nav-item" routerLink="/tablas-generales">
        <i class="pi pi-table"></i><span>Tablas Generales</span>
      </a>

      <!-- Seguridad: grupo colapsable -->
      <div class="nav-group-header" (click)="toggleSeguridad()">
        <i class="pi pi-shield"></i>
        <span>Seguridad</span>
        <i class="pi pi-chevron-down nav-chevron"
           [class.nav-chevron-up]="seguridadExpandida"
           *ngIf="!sidebarCollapsed"></i>
      </div>

      <div class="nav-subitems" *ngIf="seguridadExpandida">
        <a class="nav-subitem" [class.active]="seccion === 'usuarios'"
           (click)="irA('usuarios')">
          <i class="pi pi-users"></i><span>Usuarios</span>
        </a>
        <a class="nav-subitem" [class.active]="seccion === 'roles'"
           (click)="irA('roles')">
          <i class="pi pi-lock"></i><span>Roles y Permisos</span>
        </a>
        <a class="nav-subitem" [class.active]="seccion === 'historial'"
           (click)="irA('historial')">
          <i class="pi pi-calendar-clock"></i><span>Historial de Coberturas</span>
        </a>
      </div>
    </nav>

    <div class="sidebar-user">
      <div class="user-avatar"><i class="pi pi-user"></i></div>
      <div class="user-info">
        <span class="user-name">Admin Sigcomt</span>
        <span class="user-role">Administrador</span>
      </div>
    </div>
  </aside>

  <!-- Main content -->
  <main class="main-content">

    <!-- Topbar -->
    <header class="topbar">
      <div class="topbar-title">
        <h1>{{ tituloSeccion }}</h1>
        <span class="topbar-sub">{{ subtituloSeccion }}</span>
      </div>
      <div class="topbar-actions">
        <button class="topbar-icon-btn notif" title="Notificaciones">
          <i class="pi pi-bell"></i>
          <span class="notif-badge">2</span>
        </button>
        <button class="topbar-icon-btn" title="Cerrar sesión">
          <i class="pi pi-sign-out"></i>
        </button>
      </div>
    </header>

    <!-- Contenido según sección -->
    <section class="seg-content">

      <app-usuarios-list *ngIf="seccion === 'usuarios'"/>
      <app-roles-list    *ngIf="seccion === 'roles'"/>

      <!-- Historial de Coberturas -->
      <div class="seg-section" *ngIf="seccion === 'historial'">
        <div class="seg-section-header">
          <span class="seg-section-title">
            <i class="pi pi-history"></i> Historial de Coberturas Temporales
          </span>
        </div>
        <p-table [value]="historial" [paginator]="true" [rows]="5"
                 [rowsPerPageOptions]="[5,10,20]" styleClass="p-datatable-sm"
                 [sortMode]="'multiple'">
          <ng-template pTemplate="header">
            <tr>
              <th pSortableColumn="quienCubre">Usuario que Cubrió <p-sortIcon field="quienCubre"/></th>
              <th pSortableColumn="cubierto">Usuario Cubierto <p-sortIcon field="cubierto"/></th>
              <th pSortableColumn="motivo">Motivo <p-sortIcon field="motivo"/></th>
              <th pSortableColumn="fechaInicio">Fecha Inicio <p-sortIcon field="fechaInicio"/></th>
              <th pSortableColumn="fechaFin">Fecha Fin <p-sortIcon field="fechaFin"/></th>
              <th style="text-align:center" pSortableColumn="estado">Estado <p-sortIcon field="estado"/></th>
            </tr>
          </ng-template>
          <ng-template pTemplate="body" let-h>
            <tr>
              <td><strong>{{ h.quienCubre }}</strong></td>
              <td>{{ h.cubierto }}</td>
              <td>{{ h.motivo }}</td>
              <td>{{ h.fechaInicio | date:'dd/MM/yyyy' }}</td>
              <td>{{ h.fechaFin    | date:'dd/MM/yyyy' }}</td>
              <td style="text-align:center">
                <p-tag [severity]="h.estado === 'Activa' ? 'success' : 'secondary'"
                       [value]="h.estado" [rounded]="true"/>
              </td>
            </tr>
          </ng-template>
          <ng-template pTemplate="emptymessage">
            <tr>
              <td colspan="6" style="text-align:center;padding:2rem;color:#64748b">
                No hay registros de coberturas.
              </td>
            </tr>
          </ng-template>
        </p-table>
      </div>

    </section>
  </main>
</div>
  `,
})
export class SeguridadComponent implements OnInit {
  private svc = inject(MockSeguridadService);

  sidebarCollapsed    = false;
  seguridadExpandida  = true;
  seccion: Seccion    = 'usuarios';
  historial: HistorialCobertura[] = [];

  get tituloSeccion(): string {
    const map: Record<Seccion, string> = {
      usuarios: 'Usuarios',
      roles:    'Roles y Permisos',
      historial:'Historial de Coberturas',
    };
    return map[this.seccion];
  }

  get subtituloSeccion(): string {
    const map: Record<Seccion, string> = {
      usuarios: 'Gestión de cuentas de acceso al sistema',
      roles:    'Matriz de permisos por módulo y acción',
      historial:'Registro de coberturas temporales entre usuarios',
    };
    return map[this.seccion];
  }

  ngOnInit() {
    this.svc.getHistorialCoberturas().subscribe(h => this.historial = h);
  }

  irA(s: Seccion) { this.seccion = s; }

  toggleSeguridad() { this.seguridadExpandida = !this.seguridadExpandida; }

  toggleSidebar() { this.sidebarCollapsed = !this.sidebarCollapsed; }
}
