import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { ToggleSwitchModule } from 'primeng/toggleswitch';
import { ToastModule } from 'primeng/toast';
import { TooltipModule } from 'primeng/tooltip';
import { MessageService } from 'primeng/api';
import { MockSeguridadService, UsuarioSeg, RolNombre } from '../services/mock-seguridad.service';
import { UsuarioFormComponent } from './usuario-form.component';
import { CoberturaTemporalComponent } from '../cobertura-temporal/cobertura-temporal.component';
import { RestablecerContrasenaComponent } from './restablecer-contrasena.component';

@Component({
  selector: 'app-usuarios-list',
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    TableModule, TagModule, ButtonModule, InputTextModule,
    SelectModule, ToggleSwitchModule, ToastModule, TooltipModule,
    UsuarioFormComponent, CoberturaTemporalComponent, RestablecerContrasenaComponent,
  ],
  providers: [MessageService],
  template: `
    <p-toast position="bottom-right"/>

    <div class="seg-section">

      <!-- Filtros + botón nuevo -->
      <div class="seg-section-header">
        <div class="seg-filters">

          <div class="filter-group">
            <label class="filter-label">Buscar</label>
            <input pInputText [(ngModel)]="buscar" placeholder="Nombre o email…"
                   (input)="filtrar()" style="width:210px; font-size:0.85rem"/>
          </div>

          <div class="filter-group">
            <label class="filter-label">Rol</label>
            <p-select [options]="rolesOptions" [(ngModel)]="rolFiltro"
                      placeholder="Todos los roles" [showClear]="true"
                      (onChange)="filtrar()" styleClass="filter-select"/>
          </div>

          <div class="filter-group">
            <label class="filter-label">Estado</label>
            <div class="estado-toggle-row">
              <span class="toggle-side-label" [class.dim]="soloActivos">Inactivo</span>
              <p-toggleswitch [(ngModel)]="soloActivos" (onChange)="filtrar()"/>
              <span class="toggle-side-label" [class.dim]="!soloActivos">Activo</span>
            </div>
          </div>

        </div>
        <p-button label="+ Nuevo Usuario" severity="primary" (onClick)="abrirNuevo()"/>
      </div>

      <!-- Tabla -->
      <p-table [value]="usuariosFiltrados" [paginator]="true" [rows]="5"
               [rowsPerPageOptions]="[5,10,20]" styleClass="p-datatable-sm"
               [sortMode]="'multiple'">
        <ng-template pTemplate="header">
          <tr>
            <th pSortableColumn="nombreCompleto">Nombre Completo <p-sortIcon field="nombreCompleto"/></th>
            <th pSortableColumn="email">Email <p-sortIcon field="email"/></th>
            <th pSortableColumn="rol">Rol <p-sortIcon field="rol"/></th>
            <th style="text-align:center">Cartera</th>
            <th style="text-align:center" pSortableColumn="estado">Estado <p-sortIcon field="estado"/></th>
            <th style="text-align:center">En Cobertura</th>
            <th style="text-align:center">Acciones</th>
          </tr>
        </ng-template>
        <ng-template pTemplate="body" let-u>
          <tr>
            <td><strong>{{ u.nombreCompleto }}</strong></td>
            <td class="email-cell">{{ u.email }}</td>
            <td><span class="rol-badge">{{ u.rol }}</span></td>
            <td style="text-align:center">
              <span *ngIf="u.cartera > 0">{{ u.cartera }} clientes</span>
              <span *ngIf="u.cartera === 0" class="no-cartera">—</span>
            </td>
            <td style="text-align:center">
              <p-tag [severity]="u.estado === 'Activo' ? 'success' : 'secondary'"
                     [value]="u.estado" [rounded]="true"/>
            </td>
            <td style="text-align:center">
              <span *ngIf="u.coberturaActiva" class="cobertura-badge">
                <i class="pi pi-calendar"></i> Sí
              </span>
            </td>
            <td style="text-align:center">
              <div class="action-buttons">
                <p-button icon="pi pi-pencil" [rounded]="true" [text]="true"
                          severity="secondary" (onClick)="editar(u)"
                          pTooltip="Editar usuario" tooltipPosition="top"/>
                <p-button icon="pi pi-key" [rounded]="true" [text]="true"
                          severity="warn" (onClick)="abrirRestablecer(u)"
                          pTooltip="Restablecer contraseña" tooltipPosition="top"/>
                <p-button icon="pi pi-calendar-plus" [rounded]="true" [text]="true"
                          severity="info" (onClick)="asignarCobertura(u)"
                          pTooltip="Asignar / Quitar Cobertura" tooltipPosition="top"/>
              </div>
            </td>
          </tr>
        </ng-template>
        <ng-template pTemplate="emptymessage">
          <tr>
            <td colspan="7" style="text-align:center;padding:2rem;color:#64748b">
              No se encontraron usuarios con los filtros aplicados.
            </td>
          </tr>
        </ng-template>
      </p-table>
    </div>

    <!-- Modals -->
    <app-usuario-form
      [visible]="showForm"
      [usuario]="usuarioSeleccionado"
      (saved)="onUsuarioGuardado()"
      (closed)="showForm = false"/>

    <app-restablecer-contrasena
      [visible]="showRestablecer"
      [usuario]="usuarioRestablecer"
      (restablecido)="onRestablecido()"
      (closed)="showRestablecer = false"/>

    <app-cobertura-temporal
      [visible]="showCobertura"
      [usuario]="usuarioCobertura"
      [todosUsuarios]="todos"
      (registrado)="onCoberturaRegistrada()"
      (closed)="showCobertura = false"/>
  `,
})
export class UsuariosListComponent implements OnInit {
  private svc = inject(MockSeguridadService);
  private msg = inject(MessageService);

  todos: UsuarioSeg[] = [];
  usuariosFiltrados: UsuarioSeg[] = [];

  buscar      = '';
  rolFiltro: RolNombre | null = null;
  soloActivos = true;

  showForm        = false;
  showRestablecer = false;
  showCobertura   = false;

  usuarioSeleccionado: UsuarioSeg | null = null;
  usuarioRestablecer: UsuarioSeg | null  = null;
  usuarioCobertura: UsuarioSeg | null    = null;

  rolesOptions: RolNombre[] = [
    'Administrador',
    'Facturador',
    'Supervisor de Facturación',
    'Gestor de Cobranza',
  ];

  ngOnInit() {
    this.svc.getUsuarios().subscribe(u => {
      this.todos = u;
      this.filtrar();
    });
  }

  filtrar() {
    const q = this.buscar.toLowerCase();
    const estadoTarget = this.soloActivos ? 'Activo' : 'Inactivo';
    this.usuariosFiltrados = this.todos.filter(u => {
      const matchQ   = !q || u.nombreCompleto.toLowerCase().includes(q) || u.email.toLowerCase().includes(q);
      const matchRol = !this.rolFiltro || u.rol === this.rolFiltro;
      return matchQ && matchRol && u.estado === estadoTarget;
    });
  }

  abrirNuevo() {
    this.usuarioSeleccionado = null;
    this.showForm = true;
  }

  editar(u: UsuarioSeg) {
    this.usuarioSeleccionado = u;
    this.showForm = true;
  }

  abrirRestablecer(u: UsuarioSeg) {
    this.usuarioRestablecer = u;
    this.showRestablecer = true;
  }

  asignarCobertura(u: UsuarioSeg) {
    this.usuarioCobertura = u;
    this.showCobertura = true;
  }

  onUsuarioGuardado() {
    this.msg.add({
      severity: 'success',
      summary: this.usuarioSeleccionado ? 'Usuario actualizado' : 'Usuario creado',
      detail: 'Los datos se guardaron correctamente.',
      life: 3500,
    });
  }

  onRestablecido() {
    this.msg.add({
      severity: 'success',
      summary: 'Contraseña restablecida',
      detail: `La contraseña de ${this.usuarioRestablecer?.nombreCompleto} fue actualizada exitosamente.`,
      life: 4000,
    });
  }

  onCoberturaRegistrada() {
    this.msg.add({
      severity: 'success',
      summary: 'Cobertura registrada',
      detail: 'La cobertura temporal fue registrada exitosamente.',
      life: 3500,
    });
  }
}
