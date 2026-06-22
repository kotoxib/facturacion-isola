import { Component, Input, Output, EventEmitter, OnChanges, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DialogModule } from 'primeng/dialog';
import { ButtonModule } from 'primeng/button';
import { TableModule } from 'primeng/table';
import { CheckboxModule } from 'primeng/checkbox';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { Rol, PermisoFila, MockSeguridadService } from '../services/mock-seguridad.service';

@Component({
  selector: 'app-rol-permisos',
  standalone: true,
  imports: [CommonModule, FormsModule, DialogModule, ButtonModule, TableModule, CheckboxModule, ToastModule],
  providers: [MessageService],
  template: `
    <p-toast position="bottom-right"/>

    <p-dialog
      [header]="'Permisos — ' + (rol?.nombre ?? '')"
      [visible]="_visible"
      (onHide)="cerrar()"
      [modal]="true"
      [style]="{'width':'760px'}"
      [closable]="true"
      [draggable]="false"
      [resizable]="false">

      <p style="font-size:0.8rem;color:#64748b;margin-bottom:1rem">
        <i class="pi pi-info-circle" style="margin-right:4px"></i>
        Marca o desmarca los permisos y pulsa <strong>Guardar Cambios</strong> para aplicar.
      </p>

      <p-table [value]="permisos" styleClass="p-datatable-sm">
        <ng-template pTemplate="header">
          <tr>
            <th style="min-width:175px">Módulo</th>
            <th class="perm-matrix-header">Ver</th>
            <th class="perm-matrix-header">Crear</th>
            <th class="perm-matrix-header">Editar</th>
            <th class="perm-matrix-header">Eliminar</th>
            <th>Restricciones / Alcance</th>
          </tr>
        </ng-template>
        <ng-template pTemplate="body" let-p>
          <tr>
            <td><strong>{{ p.modulo }}</strong></td>
            <td style="text-align:center">
              <p-checkbox [(ngModel)]="p.ver"      [binary]="true" (onChange)="markDirty()"/>
            </td>
            <td style="text-align:center">
              <p-checkbox [(ngModel)]="p.crear"    [binary]="true" (onChange)="markDirty()"/>
            </td>
            <td style="text-align:center">
              <p-checkbox [(ngModel)]="p.editar"   [binary]="true" (onChange)="markDirty()"/>
            </td>
            <td style="text-align:center">
              <p-checkbox [(ngModel)]="p.eliminar" [binary]="true" (onChange)="markDirty()"/>
            </td>
            <td>
              <span *ngIf="p.nota" class="perm-nota">
                <i class="pi pi-info-circle" style="margin-right:4px;opacity:.55"></i>{{ p.nota }}
              </span>
              <span *ngIf="!p.nota" class="no-cartera">—</span>
            </td>
          </tr>
        </ng-template>
        <ng-template pTemplate="emptymessage">
          <tr>
            <td colspan="6" style="text-align:center;padding:2rem">Sin datos de permisos.</td>
          </tr>
        </ng-template>
      </p-table>

      <ng-template pTemplate="footer">
        <div style="display:flex;align-items:center;justify-content:space-between;width:100%">
          <span class="perm-dirty-hint" *ngIf="dirty">
            <i class="pi pi-circle-fill"
               style="font-size:0.55rem;color:#f59e0b;margin-right:5px;vertical-align:middle"></i>
            Hay cambios sin guardar
          </span>
          <span *ngIf="!dirty"></span>
          <div style="display:flex;gap:8px">
            <p-button label="Cancelar" severity="secondary" [outlined]="true" (onClick)="cerrar()"/>
            <p-button label="Guardar Cambios" severity="primary"
                      icon="pi pi-save" [disabled]="!dirty" (onClick)="guardar()"/>
          </div>
        </div>
      </ng-template>
    </p-dialog>
  `,
})
export class RolPermisosComponent implements OnChanges {
  @Input() visible = false;
  @Input() rol: Rol | null = null;
  @Output() closed = new EventEmitter<void>();

  private svc = inject(MockSeguridadService);
  private msg = inject(MessageService);

  _visible = false;
  dirty    = false;
  permisos: PermisoFila[] = [];

  ngOnChanges() {
    this._visible = this.visible;
    if (this.visible && this.rol) {
      this.dirty = false;
      this.svc.getPermisos(this.rol.id).subscribe(p => {
        this.permisos = p.map(row => ({ ...row }));
      });
    }
  }

  markDirty() { this.dirty = true; }

  guardar() {
    if (this.rol) {
      const rolId = this.rol.id;
      this.svc.permisosMatrix[rolId] = this.permisos.map(p => ({ ...p }));
    }
    this.dirty = false;
    this.msg.add({
      severity: 'success',
      summary: 'Permisos actualizados',
      detail: `Los permisos del rol "${this.rol?.nombre}" fueron guardados.`,
      life: 3500,
    });
  }

  cerrar() {
    this._visible = false;
    this.dirty    = false;
    this.closed.emit();
  }
}
