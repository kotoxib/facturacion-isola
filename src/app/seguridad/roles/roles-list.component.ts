import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { TooltipModule } from 'primeng/tooltip';
import { MockSeguridadService, Rol } from '../services/mock-seguridad.service';
import { RolPermisosComponent } from './rol-permisos.component';

@Component({
  selector: 'app-roles-list',
  standalone: true,
  imports: [CommonModule, TableModule, ButtonModule, TagModule, TooltipModule, RolPermisosComponent],
  template: `
    <div class="seg-section">
      <div class="seg-section-header">
        <span class="seg-section-title">
          <i class="pi pi-shield"></i> Roles del Sistema
        </span>
        <span style="font-size:0.78rem;color:#64748b">
          Haz clic en "Ver / Editar Permisos" para gestionar la matriz de accesos de cada rol.
        </span>
      </div>

      <p-table [value]="roles" styleClass="p-datatable-sm" [sortMode]="'single'">
        <ng-template pTemplate="header">
          <tr>
            <th pSortableColumn="nombre">Rol <p-sortIcon field="nombre"/></th>
            <th>Descripción</th>
            <th style="text-align:center" pSortableColumn="usuariosCount">
              Usuarios <p-sortIcon field="usuariosCount"/>
            </th>
            <th style="text-align:center">Acciones</th>
          </tr>
        </ng-template>
        <ng-template pTemplate="body" let-r>
          <tr>
            <td>
              <div style="display:flex;align-items:center;gap:8px">
                <i [class]="getRolIcon(r.nombre)" style="color:#1b368c;font-size:1rem"></i>
                <strong>{{ r.nombre }}</strong>
              </div>
            </td>
            <td class="rol-desc">{{ r.descripcion }}</td>
            <td style="text-align:center">
              <p-tag
                [value]="r.usuariosCount + ' usuario' + (r.usuariosCount !== 1 ? 's' : '')"
                severity="secondary" [rounded]="true"/>
            </td>
            <td style="text-align:center">
              <p-button
                icon="pi pi-sliders-h"
                label="Ver / Editar Permisos"
                [text]="true"
                severity="primary"
                (onClick)="verPermisos(r)"
                pTooltip="Ver y editar la matriz de permisos"
                tooltipPosition="top"/>
            </td>
          </tr>
        </ng-template>
      </p-table>
    </div>

    <app-rol-permisos
      [visible]="showPermisos"
      [rol]="rolSeleccionado"
      (closed)="showPermisos = false"/>
  `,
})
export class RolesListComponent implements OnInit {
  private svc = inject(MockSeguridadService);

  roles: Rol[] = [];
  showPermisos    = false;
  rolSeleccionado: Rol | null = null;

  ngOnInit() {
    this.svc.getRoles().subscribe(r => this.roles = r);
  }

  verPermisos(r: Rol) {
    this.rolSeleccionado = r;
    this.showPermisos = true;
  }

  getRolIcon(nombre: string): string {
    if (nombre === 'Administrador')            return 'pi pi-star';
    if (nombre === 'Facturador')               return 'pi pi-file-edit';
    if (nombre === 'Supervisor de Facturación')return 'pi pi-eye';
    if (nombre === 'Gestor de Cobranza')       return 'pi pi-wallet';
    return 'pi pi-user';
  }
}
