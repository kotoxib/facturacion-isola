import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { InputTextModule } from 'primeng/inputtext';
import { FormsModule } from '@angular/forms';
import { Factura, MockDashboardService } from '../../services/mock-dashboard.service';

@Component({
  selector: 'app-alert-table',
  standalone: true,
  imports: [CommonModule, TableModule, TagModule, InputTextModule, FormsModule],
  template: `
    <div class="alert-table-wrap">
      <div class="section-header">
        <span><i class="pi pi-exclamation-triangle"></i> Facturas que Requieren Atención</span>
        <input pInputText type="text" [(ngModel)]="globalFilter" placeholder="Buscar..." class="table-search" (input)="dt.filterGlobal(globalFilter, 'contains')" />
      </div>

      <p-table #dt [value]="facturas" [paginator]="true" [rows]="5"
               [sortMode]="'multiple'" [globalFilterFields]="['cliente','numeroFactura','estadoSunat','estadoPago','usuario']"
               [rowsPerPageOptions]="[5,10,20]" styleClass="p-datatable-sm">
        <ng-template pTemplate="header">
          <tr>
            <th pSortableColumn="cliente">Cliente <p-sortIcon field="cliente"/></th>
            <th pSortableColumn="numeroFactura">N° Factura <p-sortIcon field="numeroFactura"/></th>
            <th pSortableColumn="estadoSunat">Estado SUNAT <p-sortIcon field="estadoSunat"/></th>
            <th pSortableColumn="estadoPago">Estado Pago <p-sortIcon field="estadoPago"/></th>
            <th pSortableColumn="fechaVencimiento">Vencimiento <p-sortIcon field="fechaVencimiento"/></th>
            <th pSortableColumn="monto" style="text-align:right">Monto <p-sortIcon field="monto"/></th>
          </tr>
        </ng-template>
        <ng-template pTemplate="body" let-f>
          <tr>
            <td>{{ f.cliente }}</td>
            <td><span class="factura-num">{{ f.numeroFactura }}</span></td>
            <td><p-tag [severity]="getSunatSeverity(f.estadoSunat)" [value]="f.estadoSunat" [rounded]="true"/></td>
            <td><p-tag [severity]="getPagoSeverity(f.estadoPago)" [value]="f.estadoPago" [rounded]="true"/></td>
            <td [class.fecha-vencida]="isVencida(f.fechaVencimiento)">{{ f.fechaVencimiento | date:'dd/MM/yyyy' }}</td>
            <td style="text-align:right"><strong>S/ {{ f.monto | number:'1.2-2' }}</strong></td>
          </tr>
        </ng-template>
        <ng-template pTemplate="emptymessage">
          <tr><td colspan="6" style="text-align:center;padding:2rem;">Sin facturas que requieran atención.</td></tr>
        </ng-template>
      </p-table>
    </div>
  `,
  styles: []
})
export class AlertTableComponent implements OnInit {
  private svc = inject(MockDashboardService);
  facturas: Factura[] = [];
  globalFilter = '';

  ngOnInit() {
    this.svc.getFacturas().subscribe(data => {
      const priority = (f: Factura) => {
        if (f.estadoPago === 'Vencido') return 0;
        if (f.estadoSunat === 'Rechazado') return 1;
        if (f.estadoSunat === 'Pendiente de Envío') return 2;
        if (f.estadoPago === 'Pago Parcial') return 3;
        return 4;
      };
      this.facturas = [...data].sort((a, b) => priority(a) - priority(b));
    });
  }

  getSunatSeverity(estado: string): 'success' | 'warn' | 'danger' | 'info' | 'secondary' {
    switch (estado) {
      case 'Aceptado': return 'success';
      case 'Enviado': return 'info';
      case 'Pendiente de Envío': return 'warn';
      case 'Rechazado': return 'danger';
      default: return 'secondary';
    }
  }

  getPagoSeverity(estado: string): 'success' | 'warn' | 'danger' | 'info' | 'secondary' {
    switch (estado) {
      case 'Pagado': return 'success';
      case 'Pago Parcial': return 'warn';
      case 'Pendiente': return 'info';
      case 'Vencido': return 'danger';
      default: return 'secondary';
    }
  }

  isVencida(fecha: Date): boolean {
    return new Date(fecha) < new Date();
  }
}
