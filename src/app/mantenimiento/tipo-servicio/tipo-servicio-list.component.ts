import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SelectButtonModule } from 'primeng/selectbutton';
import { ToastModule } from 'primeng/toast';
import { TooltipModule } from 'primeng/tooltip';
import { MessageService } from 'primeng/api';
import { MockMantenimientoService, TipoServicio } from '../services/mock-mantenimiento.service';
import { TipoServicioFormComponent } from './tipo-servicio-form.component';

@Component({
  selector: 'app-tipo-servicio-list',
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    TableModule, TagModule, ButtonModule, InputTextModule,
    SelectButtonModule, ToastModule, TooltipModule,
    TipoServicioFormComponent,
  ],
  providers: [MessageService],
  template: `
    <p-toast position="bottom-right"/>
    <div class="seg-section">
      <div class="seg-section-header">
        <div class="seg-filters">
          <div class="filter-group">
            <label class="filter-label">Buscar</label>
            <input pInputText [(ngModel)]="buscar" placeholder="Código o nombre..."
                   (input)="filtrar()" style="width:200px;font-size:0.85rem"/>
          </div>
          <div class="filter-group">
            <label class="filter-label">Tipo</label>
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
        <p-button label="+ Nuevo Tipo de Servicio" severity="primary" (onClick)="abrirNuevo()"/>
      </div>

      <p-table [value]="filtrados" [paginator]="true" [rows]="8"
               [rowsPerPageOptions]="[8,15,30]" styleClass="p-datatable-sm"
               [sortMode]="'multiple'">
        <ng-template pTemplate="header">
          <tr>
            <th pSortableColumn="codigo" style="width:110px">Código <p-sortIcon field="codigo"/></th>
            <th pSortableColumn="nombre">Nombre <p-sortIcon field="nombre"/></th>
            <th pSortableColumn="tipo" style="width:160px">Tipo <p-sortIcon field="tipo"/></th>
            <th pSortableColumn="moneda" style="width:90px">Moneda <p-sortIcon field="moneda"/></th>
            <th pSortableColumn="montoReferencial" style="width:150px">Monto Referencial <p-sortIcon field="montoReferencial"/></th>
            <th style="text-align:center;width:100px">Estado</th>
            <th style="text-align:center;width:100px">Acciones</th>
          </tr>
        </ng-template>
        <ng-template pTemplate="body" let-ts>
          <tr>
            <td><span class="rol-badge" style="font-family:monospace">{{ ts.codigo }}</span></td>
            <td><strong>{{ ts.nombre }}</strong><br>
              <span class="email-cell" *ngIf="ts.descripcion">{{ ts.descripcion }}</span>
            </td>
            <td>
              <p-tag [value]="ts.tipo" [rounded]="true"
                     [severity]="ts.tipo === 'Judicial' ? 'info' : 'warn'"/>
            </td>
            <td>{{ ts.moneda || '—' }}</td>
            <td>
              <span *ngIf="ts.montoReferencial !== null">
                {{ ts.moneda === 'USD' ? '$' : 'S/' }} {{ ts.montoReferencial | number:'1.2-2' }}
              </span>
              <span *ngIf="ts.montoReferencial === null" class="email-cell">—</span>
            </td>
            <td style="text-align:center">
              <p-tag [severity]="ts.estado === 'Activo' ? 'success' : 'secondary'"
                     [value]="ts.estado" [rounded]="true"/>
            </td>
            <td style="text-align:center">
              <div class="action-buttons">
                <p-button icon="pi pi-pencil" [rounded]="true" [text]="true"
                          severity="secondary" (onClick)="editar(ts)"
                          pTooltip="Editar" tooltipPosition="top"/>
                <p-button icon="pi pi-power-off" [rounded]="true" [text]="true"
                          [severity]="ts.estado === 'Activo' ? 'danger' : 'success'"
                          (onClick)="toggleEstado(ts)"
                          [pTooltip]="ts.estado === 'Activo' ? 'Desactivar' : 'Activar'"
                          tooltipPosition="top"/>
              </div>
            </td>
          </tr>
        </ng-template>
        <ng-template pTemplate="emptymessage">
          <tr><td colspan="7" style="text-align:center;padding:2rem;color:#64748b">
            No se encontraron tipos de servicio.
          </td></tr>
        </ng-template>
      </p-table>
    </div>

    <app-tipo-servicio-form
      [visible]="showForm"
      [tipoServicio]="seleccionado"
      (saved)="onGuardado()"
      (closed)="showForm = false"/>
  `,
})
export class TipoServicioListComponent implements OnInit {
  private svc = inject(MockMantenimientoService);
  private msg = inject(MessageService);

  todos: TipoServicio[] = [];
  filtrados: TipoServicio[] = [];
  buscar = '';
  tipoFiltro = 'Todos';
  soloActivos = true;
  showForm = false;
  seleccionado: TipoServicio | null = null;

  tipoOpts = ['Todos', 'Judicial', 'Administrativo'];

  ngOnInit() {
    this.svc.getTiposServicio().subscribe(ts => { this.todos = ts; this.filtrar(); });
  }

  filtrar() {
    const q = this.buscar.toLowerCase();
    const est = this.soloActivos ? 'Activo' : 'Inactivo';
    this.filtrados = this.todos.filter(ts => {
      const matchQ    = !q || ts.nombre.toLowerCase().includes(q) || ts.codigo.toLowerCase().includes(q);
      const matchTipo = this.tipoFiltro === 'Todos' || ts.tipo === this.tipoFiltro;
      return matchQ && matchTipo && ts.estado === est;
    });
  }

  abrirNuevo() { this.seleccionado = null; this.showForm = true; }
  editar(ts: TipoServicio) { this.seleccionado = ts; this.showForm = true; }

  toggleEstado(ts: TipoServicio) {
    ts.estado = ts.estado === 'Activo' ? 'Inactivo' : 'Activo';
    this.filtrar();
    this.msg.add({ severity: 'info', summary: 'Estado actualizado', detail: `${ts.nombre} → ${ts.estado}`, life: 3000 });
  }

  onGuardado() {
    this.svc.getTiposServicio().subscribe(ts => { this.todos = ts; this.filtrar(); });
    this.msg.add({ severity: 'success', summary: 'Guardado', detail: 'Tipo de servicio guardado correctamente.', life: 3500 });
  }
}
