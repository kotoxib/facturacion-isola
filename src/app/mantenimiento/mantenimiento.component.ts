import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ClienteListComponent } from './cliente/cliente-list.component';
import { TipoServicioListComponent } from './tipo-servicio/tipo-servicio-list.component';
import { CarteraClientesComponent } from './cartera-clientes/cartera-clientes.component';

type SeccionMant = 'clientes' | 'tipoServicio' | 'cartera';

@Component({
  selector: 'app-mantenimiento',
  standalone: true,
  imports: [
    CommonModule, RouterLink,
    ClienteListComponent, TipoServicioListComponent, CarteraClientesComponent,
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
      <a class="nav-item" routerLink="/">
        <i class="pi pi-home"></i><span>Inicio</span>
      </a>
      <a class="nav-item">
        <i class="pi pi-file-edit"></i><span>Operaciones</span>
      </a>

      <!-- Mantenimiento: grupo activo -->
      <div class="nav-group-header" (click)="toggleExpanded()">
        <i class="pi pi-cog"></i>
        <span>Mantenedor</span>
        <i class="pi pi-chevron-down nav-chevron"
           [class.nav-chevron-up]="expanded"
           *ngIf="!sidebarCollapsed"></i>
      </div>

      <div class="nav-subitems" *ngIf="expanded">
        <a class="nav-subitem" [class.active]="seccion === 'clientes'" (click)="irA('clientes')">
          <i class="pi pi-building"></i><span>Clientes</span>
        </a>
        <a class="nav-subitem" [class.active]="seccion === 'tipoServicio'" (click)="irA('tipoServicio')">
          <i class="pi pi-briefcase"></i><span>Tipo de Servicio</span>
        </a>
        <a class="nav-subitem" [class.active]="seccion === 'cartera'" (click)="irA('cartera')">
          <i class="pi pi-users"></i><span>Cartera de Clientes</span>
        </a>
      </div>

      <a class="nav-item" routerLink="/tablas-generales">
        <i class="pi pi-table"></i><span>Tablas Generales</span>
      </a>
      <a class="nav-item" routerLink="/seguridad">
        <i class="pi pi-shield"></i><span>Seguridad</span>
      </a>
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

    <section class="seg-content">
      <app-cliente-list      *ngIf="seccion === 'clientes'"/>
      <app-tipo-servicio-list *ngIf="seccion === 'tipoServicio'"/>
      <app-cartera-clientes  *ngIf="seccion === 'cartera'"/>
    </section>
  </main>
</div>
  `,
})
export class MantenimientoComponent {
  sidebarCollapsed = false;
  expanded = true;
  seccion: SeccionMant = 'clientes';

  get tituloSeccion(): string {
    const map: Record<SeccionMant, string> = {
      clientes:     'Clientes',
      tipoServicio: 'Tipo de Servicio',
      cartera:      'Cartera de Clientes',
    };
    return map[this.seccion];
  }

  get subtituloSeccion(): string {
    const map: Record<SeccionMant, string> = {
      clientes:     'Registro y mantenimiento de clientes del estudio',
      tipoServicio: 'Catálogo de tipos de servicio (antes "Producto")',
      cartera:      'Asignación de clientes a facturadores',
    };
    return map[this.seccion];
  }

  irA(s: SeccionMant) { this.seccion = s; }
  toggleExpanded()    { this.expanded = !this.expanded; }
  toggleSidebar()     { this.sidebarCollapsed = !this.sidebarCollapsed; }
}
