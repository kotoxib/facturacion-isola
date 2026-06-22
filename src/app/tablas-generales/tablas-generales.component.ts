import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { ButtonModule } from 'primeng/button';
import { ToastModule } from 'primeng/toast';
import { TooltipModule } from 'primeng/tooltip';
import { TabsModule } from 'primeng/tabs';
import { MessageService } from 'primeng/api';
import {
  MockTablasGeneralesService, EstadoItem,
  Moneda, Detraccion, IgvConfig, Serie, TipoClienteParam, TipoDocIdentidad, Rubro, MotivoCobertura,
} from './services/mock-tablas-generales.service';
import { TablaGenericaDialogComponent, FieldDef } from './tabla-generica-dialog.component';

const TIPOS_DOC_OPTS = ['Factura', 'Boleta', 'Nota de Crédito', 'Nota de Débito'];

@Component({
  selector: 'app-tablas-generales',
  standalone: true,
  imports: [
    CommonModule, RouterLink, FormsModule,
    TableModule, TagModule, ButtonModule, ToastModule, TooltipModule,
    TabsModule, TablaGenericaDialogComponent,
  ],
  providers: [MessageService],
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
    <button class="sidebar-toggle-btn" (click)="toggleSidebar()">
      <i class="pi pi-bars"></i>
    </button>
    <nav class="sidebar-nav">
      <a class="nav-item" routerLink="/">
        <i class="pi pi-home"></i><span>Inicio</span>
      </a>
      <a class="nav-item">
        <i class="pi pi-file-edit"></i><span>Operaciones</span>
      </a>
      <a class="nav-item" routerLink="/mantenimiento">
        <i class="pi pi-cog"></i><span>Mantenedor</span>
      </a>
      <a class="nav-item tg-active">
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

  <!-- Main -->
  <main class="main-content">
    <header class="topbar">
      <div class="topbar-title">
        <h1>Tablas Generales</h1>
        <span class="topbar-sub">Configuración de parámetros del sistema (solo Administrador)</span>
      </div>
      <div class="topbar-actions">
        <button class="topbar-icon-btn notif" title="Notificaciones">
          <i class="pi pi-bell"></i><span class="notif-badge">2</span>
        </button>
        <button class="topbar-icon-btn" title="Cerrar sesión">
          <i class="pi pi-sign-out"></i>
        </button>
      </div>
    </header>

    <section class="seg-content">
      <div class="seg-section">
        <p-tabs value="monedas" [scrollable]="true">
          <p-tablist>
            <p-tab value="monedas">Monedas</p-tab>
            <p-tab value="detraccion">Detracción</p-tab>
            <p-tab value="igv">IGV</p-tab>
            <p-tab value="series">Series</p-tab>
            <p-tab value="tipoCliente">Tipo de Cliente</p-tab>
            <p-tab value="tipoDocId">Tipo Doc. Identidad</p-tab>
            <p-tab value="rubro">Rubro</p-tab>
            <p-tab value="motivoCobertura">Motivo de Cobertura</p-tab>
          </p-tablist>
          <p-tabpanels>

            <!-- ── Monedas ── -->
            <p-tabpanel value="monedas">
              <div class="tg-section-header">
                <span class="seg-section-title"><i class="pi pi-money-bill"></i> Monedas</span>
                <p-button label="Nueva Moneda" icon="pi pi-plus" severity="primary" size="small" (onClick)="openDialog('monedas')"/>
              </div>
              <p-table [value]="monedas" styleClass="p-datatable-sm">
                <ng-template pTemplate="header"><tr>
                  <th>Código</th><th>Nombre</th><th>Símbolo</th><th>T.C. Referencial</th><th style="text-align:center">Estado</th><th style="text-align:center">Acciones</th>
                </tr></ng-template>
                <ng-template pTemplate="body" let-m>
                  <tr>
                    <td><span class="rol-badge" style="font-family:monospace">{{ m.codigo }}</span></td>
                    <td><strong>{{ m.nombre }}</strong></td>
                    <td style="font-size:1rem;font-weight:700">{{ m.simbolo }}</td>
                    <td>{{ m.tipoCambio !== null ? (m.tipoCambio | number:'1.2-4') : '—' }}</td>
                    <td style="text-align:center"><p-tag [severity]="m.estado==='Activo'?'success':'secondary'" [value]="m.estado" [rounded]="true"/></td>
                    <td style="text-align:center">
                      <div class="action-buttons">
                        <p-button icon="pi pi-pencil" [rounded]="true" [text]="true" severity="secondary" (onClick)="editDialog('monedas', m)" pTooltip="Editar" tooltipPosition="top"/>
                        <p-button icon="pi pi-power-off" [rounded]="true" [text]="true" [severity]="m.estado==='Activo'?'danger':'success'" (onClick)="toggleEstado(m)" [pTooltip]="m.estado==='Activo'?'Desactivar':'Activar'" tooltipPosition="top"/>
                      </div>
                    </td>
                  </tr>
                </ng-template>
              </p-table>
            </p-tabpanel>

            <!-- ── Detracción ── -->
            <p-tabpanel value="detraccion">
              <div class="tg-section-header">
                <span class="seg-section-title"><i class="pi pi-percentage"></i> Detracción</span>
                <p-button label="Nueva Detracción" icon="pi pi-plus" severity="primary" size="small" (onClick)="openDialog('detraccion')"/>
              </div>
              <p-table [value]="detracciones" styleClass="p-datatable-sm">
                <ng-template pTemplate="header"><tr>
                  <th>Cód. SUNAT</th><th>Descripción</th><th style="text-align:center">Porcentaje</th><th>Monto Mínimo</th><th>Cuenta Detracción</th><th style="text-align:center">Estado</th><th style="text-align:center">Acciones</th>
                </tr></ng-template>
                <ng-template pTemplate="body" let-d>
                  <tr>
                    <td><span class="rol-badge">{{ d.codigoBien }}</span></td>
                    <td>{{ d.descripcion }}</td>
                    <td style="text-align:center;font-weight:700">{{ d.porcentaje }}%</td>
                    <td>S/ {{ d.montoMinimo | number }}</td>
                    <td style="font-family:monospace;font-size:0.8rem">{{ d.cuentaDetraccion }}</td>
                    <td style="text-align:center"><p-tag [severity]="d.estado==='Activo'?'success':'secondary'" [value]="d.estado" [rounded]="true"/></td>
                    <td style="text-align:center">
                      <div class="action-buttons">
                        <p-button icon="pi pi-pencil" [rounded]="true" [text]="true" severity="secondary" (onClick)="editDialog('detraccion', d)" pTooltip="Editar" tooltipPosition="top"/>
                        <p-button icon="pi pi-power-off" [rounded]="true" [text]="true" [severity]="d.estado==='Activo'?'danger':'success'" (onClick)="toggleEstado(d)" [pTooltip]="d.estado==='Activo'?'Desactivar':'Activar'" tooltipPosition="top"/>
                      </div>
                    </td>
                  </tr>
                </ng-template>
              </p-table>
            </p-tabpanel>

            <!-- ── IGV ── -->
            <p-tabpanel value="igv">
              <div class="tg-section-header">
                <span class="seg-section-title"><i class="pi pi-receipt"></i> IGV</span>
                <p-button label="Nueva Tasa IGV" icon="pi pi-plus" severity="primary" size="small" (onClick)="openDialog('igv')"/>
              </div>
              <div class="tg-section-note">Solo puede haber una fila con Estado = Activo. Las demás quedan como histórico.</div>
              <p-table [value]="igvConfigs" styleClass="p-datatable-sm">
                <ng-template pTemplate="header"><tr>
                  <th style="text-align:center">Porcentaje Vigente</th><th>Fecha desde</th><th style="text-align:center">Estado</th><th style="text-align:center">Acciones</th>
                </tr></ng-template>
                <ng-template pTemplate="body" let-g>
                  <tr>
                    <td style="text-align:center;font-size:1.1rem;font-weight:700">{{ g.porcentaje }}%</td>
                    <td>{{ g.fechaDesde }}</td>
                    <td style="text-align:center"><p-tag [severity]="g.estado==='Activo'?'success':'secondary'" [value]="g.estado==='Activo'?'Vigente':'Histórico'" [rounded]="true"/></td>
                    <td style="text-align:center">
                      <div class="action-buttons">
                        <p-button icon="pi pi-pencil" [rounded]="true" [text]="true" severity="secondary" (onClick)="editDialog('igv', g)" pTooltip="Editar" tooltipPosition="top"/>
                        <p-button icon="pi pi-power-off" [rounded]="true" [text]="true" [severity]="g.estado==='Activo'?'danger':'success'" (onClick)="toggleEstado(g)" [pTooltip]="g.estado==='Activo'?'Archivar':'Activar'" tooltipPosition="top"/>
                      </div>
                    </td>
                  </tr>
                </ng-template>
              </p-table>
            </p-tabpanel>

            <!-- ── Series ── -->
            <p-tabpanel value="series">
              <div class="tg-section-header">
                <span class="seg-section-title"><i class="pi pi-list-check"></i> Series</span>
                <p-button label="Nueva Serie" icon="pi pi-plus" severity="primary" size="small" (onClick)="openDialog('series')"/>
              </div>
              <p-table [value]="series" styleClass="p-datatable-sm">
                <ng-template pTemplate="header"><tr>
                  <th>Serie</th><th>Tipo de Documento</th><th style="text-align:center">Correlativo Actual</th><th>Sucursal</th><th style="text-align:center">Estado</th><th style="text-align:center">Acciones</th>
                </tr></ng-template>
                <ng-template pTemplate="body" let-s>
                  <tr>
                    <td><span class="rol-badge" style="font-family:monospace">{{ s.serie }}</span></td>
                    <td>{{ s.tipoDocumento }}</td>
                    <td style="text-align:center;font-weight:700">{{ s.correlativoActual | number }}</td>
                    <td>{{ s.sucursal }}</td>
                    <td style="text-align:center"><p-tag [severity]="s.estado==='Activo'?'success':'secondary'" [value]="s.estado" [rounded]="true"/></td>
                    <td style="text-align:center">
                      <div class="action-buttons">
                        <p-button icon="pi pi-pencil" [rounded]="true" [text]="true" severity="secondary" (onClick)="editDialog('series', s)" pTooltip="Editar" tooltipPosition="top"/>
                        <p-button icon="pi pi-power-off" [rounded]="true" [text]="true" [severity]="s.estado==='Activo'?'danger':'success'" (onClick)="toggleEstado(s)" [pTooltip]="s.estado==='Activo'?'Desactivar':'Activar'" tooltipPosition="top"/>
                      </div>
                    </td>
                  </tr>
                </ng-template>
              </p-table>
            </p-tabpanel>

            <!-- ── Tipo de Cliente ── -->
            <p-tabpanel value="tipoCliente">
              <div class="tg-section-header">
                <span class="seg-section-title"><i class="pi pi-id-card"></i> Tipo de Cliente</span>
              </div>
              <div class="tg-section-note">Los tipos Natural y Jurídica son fijos del sistema y no pueden eliminarse.</div>
              <p-table [value]="tiposCliente" styleClass="p-datatable-sm">
                <ng-template pTemplate="header"><tr>
                  <th>Nombre</th><th style="text-align:center">Fijo</th><th style="text-align:center">Estado</th><th style="text-align:center">Acciones</th>
                </tr></ng-template>
                <ng-template pTemplate="body" let-tc>
                  <tr>
                    <td><strong>{{ tc.nombre }}</strong></td>
                    <td style="text-align:center"><i [class]="tc.fijo ? 'pi pi-lock' : 'pi pi-unlock'" [style]="{'color': tc.fijo ? '#1b368c' : '#64748b'}"></i></td>
                    <td style="text-align:center"><p-tag [severity]="tc.estado==='Activo'?'success':'secondary'" [value]="tc.estado" [rounded]="true"/></td>
                    <td style="text-align:center">
                      <div class="action-buttons">
                        <p-button icon="pi pi-power-off" [rounded]="true" [text]="true" [severity]="tc.estado==='Activo'?'danger':'success'" (onClick)="toggleEstado(tc)" [disabled]="tc.fijo" [pTooltip]="tc.fijo ? 'Tipo fijo del sistema' : (tc.estado==='Activo'?'Desactivar':'Activar')" tooltipPosition="top"/>
                      </div>
                    </td>
                  </tr>
                </ng-template>
              </p-table>
            </p-tabpanel>

            <!-- ── Tipo Doc. Identidad ── -->
            <p-tabpanel value="tipoDocId">
              <div class="tg-section-header">
                <span class="seg-section-title"><i class="pi pi-credit-card"></i> Tipo de Documento de Identidad</span>
                <p-button label="Nuevo Tipo Doc." icon="pi pi-plus" severity="primary" size="small" (onClick)="openDialog('tipoDocId')"/>
              </div>
              <p-table [value]="tiposDocIdentidad" styleClass="p-datatable-sm">
                <ng-template pTemplate="header"><tr>
                  <th>Nombre</th><th style="text-align:center">Estado</th><th style="text-align:center">Acciones</th>
                </tr></ng-template>
                <ng-template pTemplate="body" let-td>
                  <tr>
                    <td><strong>{{ td.nombre }}</strong></td>
                    <td style="text-align:center"><p-tag [severity]="td.estado==='Activo'?'success':'secondary'" [value]="td.estado" [rounded]="true"/></td>
                    <td style="text-align:center">
                      <div class="action-buttons">
                        <p-button icon="pi pi-pencil" [rounded]="true" [text]="true" severity="secondary" (onClick)="editDialog('tipoDocId', td)" pTooltip="Editar" tooltipPosition="top"/>
                        <p-button icon="pi pi-power-off" [rounded]="true" [text]="true" [severity]="td.estado==='Activo'?'danger':'success'" (onClick)="toggleEstado(td)" [pTooltip]="td.estado==='Activo'?'Desactivar':'Activar'" tooltipPosition="top"/>
                      </div>
                    </td>
                  </tr>
                </ng-template>
              </p-table>
            </p-tabpanel>

            <!-- ── Rubro ── -->
            <p-tabpanel value="rubro">
              <div class="tg-section-header">
                <span class="seg-section-title"><i class="pi pi-briefcase"></i> Rubro</span>
                <p-button label="Nuevo Rubro" icon="pi pi-plus" severity="primary" size="small" (onClick)="openDialog('rubro')"/>
              </div>
              <p-table [value]="rubros" styleClass="p-datatable-sm">
                <ng-template pTemplate="header"><tr>
                  <th>Nombre del Rubro</th><th style="text-align:center">Estado</th><th style="text-align:center">Acciones</th>
                </tr></ng-template>
                <ng-template pTemplate="body" let-r>
                  <tr>
                    <td><strong>{{ r.nombre }}</strong></td>
                    <td style="text-align:center"><p-tag [severity]="r.estado==='Activo'?'success':'secondary'" [value]="r.estado" [rounded]="true"/></td>
                    <td style="text-align:center">
                      <div class="action-buttons">
                        <p-button icon="pi pi-pencil" [rounded]="true" [text]="true" severity="secondary" (onClick)="editDialog('rubro', r)" pTooltip="Editar" tooltipPosition="top"/>
                        <p-button icon="pi pi-power-off" [rounded]="true" [text]="true" [severity]="r.estado==='Activo'?'danger':'success'" (onClick)="toggleEstado(r)" [pTooltip]="r.estado==='Activo'?'Desactivar':'Activar'" tooltipPosition="top"/>
                      </div>
                    </td>
                  </tr>
                </ng-template>
              </p-table>
            </p-tabpanel>

            <!-- ── Motivo de Cobertura ── -->
            <p-tabpanel value="motivoCobertura">
              <div class="tg-section-header">
                <span class="seg-section-title"><i class="pi pi-calendar-clock"></i> Motivo de Cobertura</span>
                <p-button label="Nuevo Motivo" icon="pi pi-plus" severity="primary" size="small" (onClick)="openDialog('motivoCobertura')"/>
              </div>
              <div class="tg-section-note">Estos motivos alimentan el selector del módulo de Cobertura Temporal en Seguridad.</div>
              <p-table [value]="motivosCobertura" styleClass="p-datatable-sm">
                <ng-template pTemplate="header"><tr>
                  <th>Nombre</th><th style="text-align:center">Estado</th><th style="text-align:center">Acciones</th>
                </tr></ng-template>
                <ng-template pTemplate="body" let-mc>
                  <tr>
                    <td><strong>{{ mc.nombre }}</strong></td>
                    <td style="text-align:center"><p-tag [severity]="mc.estado==='Activo'?'success':'secondary'" [value]="mc.estado" [rounded]="true"/></td>
                    <td style="text-align:center">
                      <div class="action-buttons">
                        <p-button icon="pi pi-pencil" [rounded]="true" [text]="true" severity="secondary" (onClick)="editDialog('motivoCobertura', mc)" pTooltip="Editar" tooltipPosition="top"/>
                        <p-button icon="pi pi-power-off" [rounded]="true" [text]="true" [severity]="mc.estado==='Activo'?'danger':'success'" (onClick)="toggleEstado(mc)" [pTooltip]="mc.estado==='Activo'?'Desactivar':'Activar'" tooltipPosition="top"/>
                      </div>
                    </td>
                  </tr>
                </ng-template>
              </p-table>
            </p-tabpanel>

          </p-tabpanels>
        </p-tabs>
      </div>
    </section>
  </main>
</div>

<app-tabla-generica-dialog
  [visible]="dialogVisible"
  [header]="dialogHeader"
  [fields]="dialogFields"
  [data]="dialogData"
  [isNew]="dialogIsNew"
  (saved)="onDialogSaved($event)"
  (closed)="dialogVisible = false"/>
  `,
})
export class TablasGeneralesComponent implements OnInit {
  private svc = inject(MockTablasGeneralesService);
  private msg = inject(MessageService);

  sidebarCollapsed = false;

  monedas:          Moneda[]           = [];
  detracciones:     Detraccion[]       = [];
  igvConfigs:       IgvConfig[]        = [];
  series:           Serie[]            = [];
  tiposCliente:     TipoClienteParam[] = [];
  tiposDocIdentidad: TipoDocIdentidad[] = [];
  rubros:           Rubro[]            = [];
  motivosCobertura: MotivoCobertura[]  = [];

  dialogVisible  = false;
  dialogHeader   = '';
  dialogFields:  FieldDef[] = [];
  dialogData:    Record<string, any> = {};
  dialogIsNew    = true;
  dialogTable    = '';

  ngOnInit() {
    this.svc.getMonedas().subscribe(d => this.monedas = d);
    this.svc.getDetracciones().subscribe(d => this.detracciones = d);
    this.svc.getIgvConfigs().subscribe(d => this.igvConfigs = d);
    this.svc.getSeries().subscribe(d => this.series = d);
    this.svc.getTiposCliente().subscribe(d => this.tiposCliente = d);
    this.svc.getTiposDocIdentidad().subscribe(d => this.tiposDocIdentidad = d);
    this.svc.getRubros().subscribe(d => this.rubros = d);
    this.svc.getMotivosCobertura().subscribe(d => this.motivosCobertura = d);
  }

  toggleSidebar() { this.sidebarCollapsed = !this.sidebarCollapsed; }

  toggleEstado(item: { estado: EstadoItem }) {
    item.estado = item.estado === 'Activo' ? 'Inactivo' : 'Activo';
    this.msg.add({ severity: 'info', summary: 'Estado actualizado', detail: `Estado cambiado a ${item.estado}.`, life: 2500 });
  }

  private FIELD_CONFIGS: Record<string, FieldDef[]> = {
    monedas: [
      { key: 'codigo', label: 'Código', type: 'text', required: true },
      { key: 'nombre', label: 'Nombre', type: 'text', required: true },
      { key: 'simbolo', label: 'Símbolo', type: 'text', required: true },
      { key: 'tipoCambio', label: 'Tipo de cambio referencial', type: 'number' },
    ],
    detraccion: [
      { key: 'codigoBien', label: 'Código de bien/servicio (SUNAT)', type: 'text', required: true },
      { key: 'descripcion', label: 'Descripción', type: 'text', required: true },
      { key: 'porcentaje', label: 'Porcentaje (%)', type: 'number', required: true },
      { key: 'montoMinimo', label: 'Monto mínimo para aplicar', type: 'number' },
      { key: 'cuentaDetraccion', label: 'Cuenta de detracción', type: 'text' },
    ],
    igv: [
      { key: 'porcentaje', label: 'Porcentaje vigente (%)', type: 'number', required: true },
      { key: 'fechaDesde', label: 'Fecha desde la que aplica', type: 'text', required: true },
    ],
    series: [
      { key: 'serie',             label: 'Serie',                  type: 'text',   required: true },
      { key: 'tipoDocumento',     label: 'Tipo de Documento',      type: 'select', options: TIPOS_DOC_OPTS, required: true },
      { key: 'correlativoActual', label: 'Correlativo actual',     type: 'number' },
      { key: 'sucursal',          label: 'Sucursal asociada',      type: 'text' },
    ],
    tipoDocId: [
      { key: 'nombre', label: 'Nombre del documento', type: 'text', required: true },
    ],
    rubro: [
      { key: 'nombre', label: 'Nombre del rubro', type: 'text', required: true },
    ],
    motivoCobertura: [
      { key: 'nombre', label: 'Nombre del motivo', type: 'text', required: true },
    ],
  };

  private HEADERS_NEW: Record<string, string> = {
    monedas: 'Nueva Moneda', detraccion: 'Nueva Detracción', igv: 'Nueva Tasa IGV',
    series: 'Nueva Serie', tipoDocId: 'Nuevo Tipo de Documento', rubro: 'Nuevo Rubro', motivoCobertura: 'Nuevo Motivo',
  };
  private HEADERS_EDIT: Record<string, string> = {
    monedas: 'Editar Moneda', detraccion: 'Editar Detracción', igv: 'Editar Tasa IGV',
    series: 'Editar Serie', tipoDocId: 'Editar Tipo de Documento', rubro: 'Editar Rubro', motivoCobertura: 'Editar Motivo',
  };

  openDialog(table: string) {
    this.dialogTable  = table;
    this.dialogFields = this.FIELD_CONFIGS[table] ?? [];
    this.dialogHeader = this.HEADERS_NEW[table] ?? 'Nuevo';
    this.dialogData   = { estado: 'Activo' };
    this.dialogIsNew  = true;
    this.dialogVisible = true;
  }

  editDialog(table: string, item: any) {
    this.dialogTable  = table;
    this.dialogFields = this.FIELD_CONFIGS[table] ?? [];
    this.dialogHeader = this.HEADERS_EDIT[table] ?? 'Editar';
    this.dialogData   = { ...item };
    this.dialogIsNew  = false;
    this.dialogVisible = true;
  }

  onDialogSaved(data: Record<string, any>) {
    const action = this.dialogIsNew ? 'agregado' : 'actualizado';
    this.msg.add({ severity: 'success', summary: 'Guardado', detail: `Registro ${action} correctamente.`, life: 3000 });
  }
}
