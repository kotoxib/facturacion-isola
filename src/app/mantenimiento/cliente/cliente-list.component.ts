import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SelectButtonModule } from 'primeng/selectbutton';
import { ToggleSwitchModule } from 'primeng/toggleswitch';
import { ToastModule } from 'primeng/toast';
import { TooltipModule } from 'primeng/tooltip';
import { MessageService } from 'primeng/api';
import { MockMantenimientoService, Cliente } from '../services/mock-mantenimiento.service';
import { ClienteFormComponent } from './cliente-form.component';

@Component({
  selector: 'app-cliente-list',
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    TableModule, TagModule, ButtonModule, InputTextModule,
    SelectButtonModule, ToggleSwitchModule, ToastModule, TooltipModule,
    ClienteFormComponent,
  ],
  providers: [MessageService],
  template: `
    <p-toast position="bottom-right"/>
    <div class="seg-section">
      <div class="seg-section-header">
        <div class="seg-filters">

          <div class="filter-group">
            <label class="filter-label">Buscar</label>
            <input pInputText [(ngModel)]="buscar" placeholder="Nombre, email, N° doc..."
                   (input)="filtrar()" style="width:220px;font-size:0.85rem"/>
          </div>

          <div class="filter-group">
            <label class="filter-label">Tipo de Cliente</label>
            <p-selectbutton [options]="tipoOpts" [(ngModel)]="tipoFiltro"
                            (onChange)="filtrar()" styleClass="seg-sb"/>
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
        <p-button label="+ Nuevo Cliente" severity="primary" (onClick)="abrirNuevo()"/>
      </div>

      <p-table [value]="filtrados" [paginator]="true" [rows]="8"
               [rowsPerPageOptions]="[8,15,30]" styleClass="p-datatable-sm"
               [sortMode]="'multiple'">
        <ng-template pTemplate="header">
          <tr>
            <th pSortableColumn="id" style="width:60px">ID <p-sortIcon field="id"/></th>
            <th pSortableColumn="nombreCompleto">Nombre Completo <p-sortIcon field="nombreCompleto"/></th>
            <th pSortableColumn="tipoCliente" style="width:120px">Tipo <p-sortIcon field="tipoCliente"/></th>
            <th pSortableColumn="email">Email <p-sortIcon field="email"/></th>
            <th pSortableColumn="facturador" style="width:150px">Facturador <p-sortIcon field="facturador"/></th>
            <th style="text-align:center;width:110px">Estado</th>
            <th style="text-align:center;width:80px">Acciones</th>
          </tr>
        </ng-template>
        <ng-template pTemplate="body" let-c>
          <tr>
            <td><span style="color:#64748b;font-size:0.8rem">#{{ c.id }}</span></td>
            <td>
              <strong>{{ c.nombreCompleto }}</strong><br>
              <span class="email-cell" *ngIf="c.nombreComercial">{{ c.nombreComercial }}</span>
            </td>
            <td>
              <p-tag [severity]="c.tipoCliente === 'Jurídica' ? 'info' : 'secondary'"
                     [value]="c.tipoCliente" [rounded]="true"/>
            </td>
            <td class="email-cell">{{ c.email }}</td>
            <td>
              <span *ngIf="c.facturador" class="rol-badge">{{ c.facturador }}</span>
              <span *ngIf="!c.facturador" class="no-cartera">—</span>
            </td>
            <td style="text-align:center">
              <div style="display:flex;align-items:center;justify-content:center;gap:6px">
                <p-toggleswitch
                  [ngModel]="c.estado === 'Activo'"
                  (ngModelChange)="onEstadoChange(c, $event)"
                  [pTooltip]="c.estado === 'Activo' ? 'Desactivar' : 'Activar'"
                  tooltipPosition="top"/>
                <span style="font-size:0.75rem;color:#64748b">{{ c.estado }}</span>
              </div>
            </td>
            <td style="text-align:center">
              <p-button icon="pi pi-pencil" [rounded]="true" [text]="true"
                        severity="secondary" (onClick)="editar(c)"
                        pTooltip="Editar cliente" tooltipPosition="top"/>
            </td>
          </tr>
        </ng-template>
        <ng-template pTemplate="emptymessage">
          <tr><td colspan="7" style="text-align:center;padding:2rem;color:#64748b">
            No se encontraron clientes con los filtros aplicados.
          </td></tr>
        </ng-template>
      </p-table>
    </div>

    <app-cliente-form
      [visible]="showForm"
      [cliente]="seleccionado"
      (saved)="onGuardado()"
      (closed)="showForm = false"/>
  `,
})
export class ClienteListComponent implements OnInit {
  private svc = inject(MockMantenimientoService);
  private msg = inject(MessageService);

  todos: Cliente[] = [];
  filtrados: Cliente[] = [];
  buscar     = '';
  tipoFiltro = 'Todos';
  soloActivos = true;
  showForm = false;
  seleccionado: Cliente | null = null;

  tipoOpts = ['Todos', 'Natural', 'Jurídica'];

  ngOnInit() {
    this.svc.getClientes().subscribe(c => { this.todos = c; this.filtrar(); });
  }

  filtrar() {
    const q   = this.buscar.toLowerCase();
    const est = this.soloActivos ? 'Activo' : 'Inactivo';
    this.filtrados = this.todos.filter(c => {
      const matchQ    = !q || c.nombreCompleto.toLowerCase().includes(q) || c.email.toLowerCase().includes(q) || c.numeroDocumento.includes(q);
      const matchTipo = this.tipoFiltro === 'Todos' || c.tipoCliente === this.tipoFiltro;
      return matchQ && matchTipo && c.estado === est;
    });
  }

  abrirNuevo()     { this.seleccionado = null; this.showForm = true; }
  editar(c: Cliente) { this.seleccionado = c; this.showForm = true; }

  onEstadoChange(c: Cliente, activo: boolean) {
    c.estado = activo ? 'Activo' : 'Inactivo';
    this.filtrar();
    this.msg.add({ severity: 'info', summary: 'Estado actualizado', detail: `${c.nombreCompleto} → ${c.estado}`, life: 2500 });
  }

  onGuardado() {
    this.svc.getClientes().subscribe(c => { this.todos = c; this.filtrar(); });
    this.msg.add({ severity: 'success', summary: 'Cliente guardado', detail: 'Los datos del cliente se guardaron correctamente.', life: 3500 });
  }
}
