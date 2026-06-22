import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { DialogModule } from 'primeng/dialog';
import { TagModule } from 'primeng/tag';
import { ToastModule } from 'primeng/toast';
import { TooltipModule } from 'primeng/tooltip';
import { MessageService } from 'primeng/api';
import { MockMantenimientoService, CarteraUsuario, ClienteAsignado } from '../services/mock-mantenimiento.service';

@Component({
  selector: 'app-cartera-clientes',
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    TableModule, ButtonModule, InputTextModule, DialogModule,
    TagModule, ToastModule, TooltipModule,
  ],
  providers: [MessageService],
  template: `
    <p-toast position="bottom-right"/>
    <div class="seg-section">
      <div class="seg-section-header">
        <div class="seg-filters">
          <div class="filter-group">
            <label class="filter-label">Buscar usuario</label>
            <input pInputText [(ngModel)]="buscar" placeholder="Nombre del facturador..."
                   (input)="filtrar()" style="width:240px;font-size:0.85rem"/>
          </div>
        </div>
      </div>

      <p-table [value]="filtrados" [paginator]="true" [rows]="8"
               styleClass="p-datatable-sm" [sortMode]="'multiple'">
        <ng-template pTemplate="header">
          <tr>
            <th pSortableColumn="usuario">Usuario (Facturador) <p-sortIcon field="usuario"/></th>
            <th pSortableColumn="cantidadClientes" style="text-align:center">Clientes Asignados <p-sortIcon field="cantidadClientes"/></th>
            <th pSortableColumn="ultimaActualizacion">Última Actualización <p-sortIcon field="ultimaActualizacion"/></th>
            <th style="text-align:center">Acciones</th>
          </tr>
        </ng-template>
        <ng-template pTemplate="body" let-cu>
          <tr>
            <td>
              <div style="display:flex;align-items:center;gap:8px">
                <div style="width:32px;height:32px;border-radius:50%;background:var(--p-primary-100,#e0e7ff);display:flex;align-items:center;justify-content:center;color:var(--p-primary-500,#1b368c);font-weight:700;font-size:0.8rem;flex-shrink:0">
                  {{ cu.usuario.charAt(0) }}
                </div>
                <strong>{{ cu.usuario }}</strong>
              </div>
            </td>
            <td style="text-align:center">
              <span class="rol-badge">{{ cu.cantidadClientes }} cliente{{ cu.cantidadClientes !== 1 ? 's' : '' }}</span>
            </td>
            <td>{{ cu.ultimaActualizacion }}</td>
            <td style="text-align:center">
              <div class="action-buttons">
                <p-button icon="pi pi-pencil" [rounded]="true" [text]="true"
                          severity="secondary" (onClick)="abrirEditar(cu)"
                          pTooltip="Editar cartera" tooltipPosition="top"/>
              </div>
            </td>
          </tr>
        </ng-template>
        <ng-template pTemplate="emptymessage">
          <tr><td colspan="4" style="text-align:center;padding:2rem;color:#64748b">
            No se encontraron registros.
          </td></tr>
        </ng-template>
      </p-table>
    </div>

    <!-- Dialog edición de cartera -->
    <p-dialog
      [header]="'Cartera de: ' + (carteraEditar?.usuario ?? '')"
      [(visible)]="showDialog"
      [modal]="true" [style]="{'width':'640px'}"
      [draggable]="false" [resizable]="false">

      <div *ngIf="carteraEditar">

        <!-- Clientes asignados -->
        <div class="cartera-section-title">Clientes asignados</div>
        <div class="cartera-asignados">
          <p-table [value]="carteraEditar.clientes" styleClass="p-datatable-sm"
                   [scrollable]="true" scrollHeight="200px">
            <ng-template pTemplate="header">
              <tr>
                <th>Cliente</th>
                <th style="width:110px">Tipo</th>
                <th style="width:80px;text-align:center">Quitar</th>
              </tr>
            </ng-template>
            <ng-template pTemplate="body" let-ca>
              <tr>
                <td>{{ ca.nombre }}</td>
                <td><p-tag [severity]="ca.tipoCliente === 'Jurídica' ? 'info' : 'secondary'" [value]="ca.tipoCliente" [rounded]="true"/></td>
                <td style="text-align:center">
                  <p-button icon="pi pi-times" [rounded]="true" [text]="true" severity="danger"
                            (onClick)="quitarCliente(ca)" pTooltip="Quitar de cartera" tooltipPosition="top"/>
                </td>
              </tr>
            </ng-template>
            <ng-template pTemplate="emptymessage">
              <tr><td colspan="3" style="text-align:center;padding:1rem;color:#64748b;font-size:0.82rem">
                Sin clientes asignados.
              </td></tr>
            </ng-template>
          </p-table>
        </div>

        <!-- Agregar cliente -->
        <div class="cartera-busqueda">
          <div class="cartera-section-title">Agregar cliente disponible</div>
          <div style="display:flex;gap:8px;margin-bottom:0.5rem">
            <input pInputText [(ngModel)]="buscarSinAsignar" placeholder="Buscar cliente sin asignar..."
                   (input)="filtrarSinAsignar()" style="flex:1;font-size:0.85rem"/>
          </div>
          <p-table [value]="sinAsignarFiltrados" styleClass="p-datatable-sm"
                   [scrollable]="true" scrollHeight="180px">
            <ng-template pTemplate="header">
              <tr>
                <th>Cliente</th>
                <th style="width:110px">Tipo</th>
                <th style="width:80px;text-align:center">Agregar</th>
              </tr>
            </ng-template>
            <ng-template pTemplate="body" let-ca>
              <tr>
                <td>{{ ca.nombre }}</td>
                <td><p-tag [severity]="ca.tipoCliente === 'Jurídica' ? 'info' : 'secondary'" [value]="ca.tipoCliente" [rounded]="true"/></td>
                <td style="text-align:center">
                  <p-button icon="pi pi-plus" [rounded]="true" [text]="true" severity="success"
                            (onClick)="agregarCliente(ca)" pTooltip="Agregar a cartera" tooltipPosition="top"/>
                </td>
              </tr>
            </ng-template>
            <ng-template pTemplate="emptymessage">
              <tr><td colspan="3" style="text-align:center;padding:1rem;color:#64748b;font-size:0.82rem">
                Todos los clientes están asignados.
              </td></tr>
            </ng-template>
          </p-table>
        </div>
      </div>

      <ng-template pTemplate="footer">
        <div style="display:flex;justify-content:flex-end">
          <p-button label="Cerrar" severity="secondary" [outlined]="true" (onClick)="cerrarDialog()"/>
        </div>
      </ng-template>
    </p-dialog>
  `,
})
export class CarteraClientesComponent implements OnInit {
  private svc = inject(MockMantenimientoService);
  private msg = inject(MessageService);

  todos: CarteraUsuario[] = [];
  filtrados: CarteraUsuario[] = [];
  buscar = '';

  showDialog = false;
  carteraEditar: CarteraUsuario | null = null;

  sinAsignarTodos: ClienteAsignado[] = [];
  sinAsignarFiltrados: ClienteAsignado[] = [];
  buscarSinAsignar = '';

  ngOnInit() {
    this.svc.getCartera().subscribe(c => { this.todos = c; this.filtrar(); });
  }

  filtrar() {
    const q = this.buscar.toLowerCase();
    this.filtrados = this.todos.filter(c => !q || c.usuario.toLowerCase().includes(q));
  }

  abrirEditar(cu: CarteraUsuario) {
    this.carteraEditar = { ...cu, clientes: [...cu.clientes] };
    this.sinAsignarTodos = this.svc.getSinAsignar().filter(sa => !this.carteraEditar!.clientes.find(c => c.id === sa.id));
    this.sinAsignarFiltrados = [...this.sinAsignarTodos];
    this.buscarSinAsignar = '';
    this.showDialog = true;
  }

  filtrarSinAsignar() {
    const q = this.buscarSinAsignar.toLowerCase();
    this.sinAsignarFiltrados = this.sinAsignarTodos.filter(c => !q || c.nombre.toLowerCase().includes(q));
  }

  quitarCliente(ca: ClienteAsignado) {
    if (!this.carteraEditar) return;
    this.carteraEditar.clientes = this.carteraEditar.clientes.filter(c => c.id !== ca.id);
    this.sinAsignarTodos = [...this.sinAsignarTodos, ca];
    this.filtrarSinAsignar();
    this.carteraEditar.cantidadClientes = this.carteraEditar.clientes.length;
    this.msg.add({ severity: 'info', summary: 'Cliente quitado', detail: `${ca.nombre} retirado de la cartera.`, life: 2500 });
  }

  agregarCliente(ca: ClienteAsignado) {
    if (!this.carteraEditar) return;
    this.carteraEditar.clientes = [...this.carteraEditar.clientes, ca];
    this.sinAsignarTodos = this.sinAsignarTodos.filter(c => c.id !== ca.id);
    this.filtrarSinAsignar();
    this.carteraEditar.cantidadClientes = this.carteraEditar.clientes.length;
    this.msg.add({ severity: 'success', summary: 'Cliente agregado', detail: `${ca.nombre} asignado a la cartera.`, life: 2500 });
  }

  cerrarDialog() {
    this.showDialog = false;
    this.carteraEditar = null;
    this.svc.getCartera().subscribe(c => { this.todos = c; this.filtrar(); });
  }
}
