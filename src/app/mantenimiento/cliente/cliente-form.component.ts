import { Component, Input, Output, EventEmitter, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DialogModule } from 'primeng/dialog';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { RadioButtonModule } from 'primeng/radiobutton';
import { ToggleSwitchModule } from 'primeng/toggleswitch';
import { MessageModule } from 'primeng/message';
import { TabsModule } from 'primeng/tabs';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { TextareaModule } from 'primeng/textarea';
import { InputNumberModule } from 'primeng/inputnumber';
import { ConfirmPopupModule } from 'primeng/confirmpopup';
import { ConfirmationService } from 'primeng/api';
import {
  Cliente, Contacto, SubClienteEntry, ReferenciaBancaria,
  TipoCliente, Nacionalidad, TipoDocumento, TipoDireccion, TipoPago,
  DEPARTAMENTOS, PROVINCIAS, DISTRITOS, RUBROS, MONEDAS_OPT,
  BANCOS_OPT, TIPOS_CUENTA, TIPOS_PAGO, TIPOS_DOCS,
  FACTURADORES, PAISES, CURRENT_USER_ROLE, CURRENT_USER_NAME,
} from '../services/mock-mantenimiento.service';

interface FormModel {
  tipoCliente: TipoCliente;
  nacionalidad: Nacionalidad;
  pais: string;
  estado: 'Activo' | 'Inactivo';
  nombreCompleto: string;
  nombreComercial: string;
  email: string;
  rubro: string;
  tipoDocumento: TipoDocumento | '';
  numeroDocumento: string;
  movil: string;
  telefono: string;
  paginaWeb: string;
  tipoDireccion: TipoDireccion;
  direccion: string;
  departamento: string;
  provincia: string;
  distrito: string;
  facturador: string;
}

interface ContactoForm {
  nombres: string; apellidos: string; email: string; telefono: string; cargo: string;
}
interface SubClienteForm {
  nombre: string; telefono: string; direccion: string;
}

const BLANK_FORM: FormModel = {
  tipoCliente: 'Natural', nacionalidad: 'Nacional', pais: 'Perú', estado: 'Activo',
  nombreCompleto: '', nombreComercial: '', email: '',
  rubro: '', tipoDocumento: '', numeroDocumento: '',
  movil: '', telefono: '', paginaWeb: '',
  tipoDireccion: 'Propia', direccion: '',
  departamento: '', provincia: '', distrito: '',
  facturador: '',
};

@Component({
  selector: 'app-cliente-form',
  standalone: true,
  providers: [ConfirmationService],
  imports: [
    CommonModule, FormsModule,
    DialogModule, ButtonModule, InputTextModule, SelectModule,
    RadioButtonModule, ToggleSwitchModule, MessageModule,
    TabsModule, TableModule, TagModule, TextareaModule,
    InputNumberModule, ConfirmPopupModule,
  ],
  template: `
    <p-confirmpopup/>

    <!-- ── Diálogo principal ──────────────────────────────── -->
    <p-dialog
      [header]="cliente ? 'Editar Cliente' : 'Nuevo Cliente'"
      [visible]="_visible" (onHide)="cerrar()"
      [modal]="true" [style]="{'width':'900px'}"
      [contentStyle]="{'overflow-y':'auto','max-height':'72vh'}"
      [closable]="true" [draggable]="false" [resizable]="false">

      <!-- Tipo / Nacionalidad / Estado -->
      <div class="form-row-top">
        <div class="form-field" style="margin-bottom:0">
          <label>Tipo de cliente *</label>
          <div class="mant-radio-group">
            <div class="mant-radio-item">
              <p-radiobutton name="tipoCli" value="Natural"  [(ngModel)]="form.tipoCliente" inputId="tipNat"/>
              <label for="tipNat">Natural</label>
            </div>
            <div class="mant-radio-item">
              <p-radiobutton name="tipoCli" value="Jurídica" [(ngModel)]="form.tipoCliente" inputId="tipJur"/>
              <label for="tipJur">Jurídica</label>
            </div>
          </div>
        </div>
        <div class="form-field" style="margin-bottom:0">
          <label>Nacionalidad *</label>
          <div class="mant-radio-group">
            <div class="mant-radio-item">
              <p-radiobutton name="nac" value="Nacional"   [(ngModel)]="form.nacionalidad" inputId="nacNac" (onClick)="onNacChange('Nacional')"/>
              <label for="nacNac">Nacional</label>
            </div>
            <div class="mant-radio-item">
              <p-radiobutton name="nac" value="Extranjero" [(ngModel)]="form.nacionalidad" inputId="nacExt" (onClick)="onNacChange('Extranjero')"/>
              <label for="nacExt">Extranjero</label>
            </div>
          </div>
        </div>
        <div class="form-field" style="margin-bottom:0">
          <label>Estado</label>
          <div class="estado-toggle-row">
            <span class="toggle-side-label" [class.dim]="estadoActivo">Inactivo</span>
            <p-toggleswitch [(ngModel)]="estadoActivo"/>
            <span class="toggle-side-label" [class.dim]="!estadoActivo">Activo</span>
          </div>
        </div>
      </div>

      <!-- Aviso exportación -->
      <div class="mant-aviso-exportacion" *ngIf="form.nacionalidad === 'Extranjero'">
        <p-message severity="info"
          text="Este cliente se facturará como exportación de servicios (sin IGV). Verificar moneda y tipo de cambio."/>
      </div>

      <!-- Campos principales -->
      <div class="form-row-2">
        <div class="form-field">
          <label>Nombre completo *</label>
          <input pInputText [(ngModel)]="form.nombreCompleto" placeholder="Nombre o razón social" class="full-input"/>
        </div>
        <div class="form-field">
          <label>Nombre comercial</label>
          <input pInputText [(ngModel)]="form.nombreComercial" placeholder="Nombre comercial (opcional)" class="full-input"/>
        </div>
      </div>

      <div class="form-row-2">
        <div class="form-field">
          <label>Rubro</label>
          <p-select [options]="rubrosOpt" [(ngModel)]="form.rubro"
                    placeholder="Seleccionar rubro..." [showClear]="true" styleClass="full-select"/>
        </div>
        <div class="form-field">
          <label>Email *</label>
          <input pInputText [(ngModel)]="form.email" type="email" placeholder="correo@ejemplo.com" class="full-input"/>
        </div>
      </div>

      <div class="form-row-2">
        <div class="form-field">
          <label>Tipo de Documento *</label>
          <p-select [options]="tiposDocOpt" [(ngModel)]="form.tipoDocumento"
                    placeholder="Seleccionar..." styleClass="full-select"/>
        </div>
        <div class="form-field">
          <label>Número de Documento *</label>
          <input pInputText [(ngModel)]="form.numeroDocumento" placeholder="N° documento" class="full-input"/>
        </div>
      </div>

      <div class="form-row-2">
        <div class="form-field">
          <label>Móvil</label>
          <input pInputText [(ngModel)]="form.movil" placeholder="+51 999 999 999" class="full-input"/>
        </div>
        <div class="form-field">
          <label>Teléfono</label>
          <input pInputText [(ngModel)]="form.telefono" placeholder="01 234-5678" class="full-input"/>
        </div>
      </div>

      <div class="form-row-2">
        <div class="form-field">
          <label>Página web</label>
          <input pInputText [(ngModel)]="form.paginaWeb" placeholder="www.ejemplo.com" class="full-input"/>
        </div>
        <div class="form-field">
          <label>País *</label>
          <input *ngIf="form.nacionalidad === 'Nacional'"
                 pInputText [ngModel]="'Perú'" [disabled]="true" class="full-input"
                 style="background:#f4f6fa;color:#64748b;cursor:not-allowed"/>
          <p-select *ngIf="form.nacionalidad === 'Extranjero'"
                    [options]="paisesOpt" [(ngModel)]="form.pais"
                    placeholder="Seleccionar país..." styleClass="full-select"/>
        </div>
      </div>

      <div class="form-row-2">
        <div class="form-field">
          <label>Tipo de Dirección</label>
          <p-select [options]="tiposDirecOpt" [(ngModel)]="form.tipoDireccion" styleClass="full-select"/>
        </div>
        <div class="form-field">
          <label>Dirección</label>
          <input pInputText [(ngModel)]="form.direccion" placeholder="Av. / Jr. / Calle..." class="full-input"/>
        </div>
      </div>

      <div class="form-row-3">
        <div class="form-field">
          <label>Departamento</label>
          <p-select [options]="departamentosOpt" [(ngModel)]="form.departamento"
                    placeholder="Seleccionar..." [showClear]="true"
                    (onChange)="onDeptChange()" styleClass="full-select"/>
        </div>
        <div class="form-field">
          <label>Provincia</label>
          <p-select [options]="provinciasOpt" [(ngModel)]="form.provincia"
                    placeholder="Seleccionar..." [showClear]="true" [disabled]="!form.departamento"
                    (onChange)="onProvChange()" styleClass="full-select"/>
        </div>
        <div class="form-field">
          <label>Distrito</label>
          <p-select [options]="distritosOpt" [(ngModel)]="form.distrito"
                    placeholder="Seleccionar..." [showClear]="true" [disabled]="!form.provincia"
                    styleClass="full-select"/>
        </div>
      </div>

      <!-- Facturador -->
      <div class="form-row-2">
        <div class="form-field">
          <label>Facturador asignado</label>
          <input *ngIf="esFacturador"
                 pInputText [ngModel]="currentUserName" [disabled]="true" class="full-input"
                 style="background:#f4f6fa;color:#64748b;cursor:not-allowed"/>
          <p-select *ngIf="!esFacturador"
                    [options]="facturadoresOpt" [(ngModel)]="form.facturador"
                    placeholder="Asignar facturador..." [showClear]="true" styleClass="full-select"/>
        </div>
      </div>

      <!-- ── Tabs ─────────────────────────────────────────── -->
      <div class="form-tabs-section">
        <p-tabs value="contacto">
          <p-tablist>
            <p-tab value="contacto">Contacto</p-tab>
            <p-tab value="subcliente">Sub Cliente</p-tab>
            <p-tab value="refbancaria">Ref. Bancaria</p-tab>
            <p-tab value="cobranza">Cond. Cobranza</p-tab>
          </p-tablist>
          <p-tabpanels>

            <!-- Tab: Contacto -->
            <p-tabpanel value="contacto">
              <div class="tab-table-header">
                <p-button label="Nuevo Contacto" icon="pi pi-plus" severity="primary" size="small"
                          (onClick)="abrirContactoDialog(null)"/>
              </div>
              <p-table [value]="contactos" styleClass="p-datatable-sm">
                <ng-template pTemplate="header">
                  <tr>
                    <th>Nombre Completo</th>
                    <th>Email</th>
                    <th>Teléfono</th>
                    <th>Cargo</th>
                    <th style="text-align:center;width:90px">Acciones</th>
                  </tr>
                </ng-template>
                <ng-template pTemplate="body" let-ct>
                  <tr>
                    <td><strong>{{ ct.nombres }} {{ ct.apellidos }}</strong></td>
                    <td class="email-cell">{{ ct.email }}</td>
                    <td>{{ ct.telefono || '—' }}</td>
                    <td>{{ ct.cargo || '—' }}</td>
                    <td style="text-align:center">
                      <div class="action-buttons">
                        <p-button icon="pi pi-pencil" [rounded]="true" [text]="true"
                                  severity="secondary" (onClick)="abrirContactoDialog(ct)"
                                  pTooltip="Editar" tooltipPosition="top"/>
                        <p-button icon="pi pi-trash" [rounded]="true" [text]="true"
                                  severity="danger" (onClick)="confirmarEliminarContacto($event, ct)"
                                  pTooltip="Eliminar" tooltipPosition="top"/>
                      </div>
                    </td>
                  </tr>
                </ng-template>
                <ng-template pTemplate="emptymessage">
                  <tr><td colspan="5" style="text-align:center;padding:1.25rem;color:#64748b;font-size:0.82rem">
                    Sin contactos registrados. Haz clic en "Nuevo Contacto" para agregar.
                  </td></tr>
                </ng-template>
              </p-table>
            </p-tabpanel>

            <!-- Tab: Sub Cliente -->
            <p-tabpanel value="subcliente">
              <div class="tab-table-header">
                <p-button label="Nuevo Sub Cliente" icon="pi pi-plus" severity="primary" size="small"
                          (onClick)="abrirSubClienteDialog(null)"/>
              </div>
              <p-table [value]="subClientes" styleClass="p-datatable-sm">
                <ng-template pTemplate="header">
                  <tr>
                    <th>Nombre / Razón Social</th>
                    <th>Teléfono</th>
                    <th>Dirección</th>
                    <th style="text-align:center;width:90px">Acciones</th>
                  </tr>
                </ng-template>
                <ng-template pTemplate="body" let-sc>
                  <tr>
                    <td><strong>{{ sc.nombre }}</strong></td>
                    <td>{{ sc.telefono || '—' }}</td>
                    <td>{{ sc.direccion || '—' }}</td>
                    <td style="text-align:center">
                      <div class="action-buttons">
                        <p-button icon="pi pi-pencil" [rounded]="true" [text]="true"
                                  severity="secondary" (onClick)="abrirSubClienteDialog(sc)"
                                  pTooltip="Editar" tooltipPosition="top"/>
                        <p-button icon="pi pi-trash" [rounded]="true" [text]="true"
                                  severity="danger" (onClick)="confirmarEliminarSubCliente($event, sc)"
                                  pTooltip="Eliminar" tooltipPosition="top"/>
                      </div>
                    </td>
                  </tr>
                </ng-template>
                <ng-template pTemplate="emptymessage">
                  <tr><td colspan="4" style="text-align:center;padding:1.25rem;color:#64748b;font-size:0.82rem">
                    Sin sub clientes registrados.
                  </td></tr>
                </ng-template>
              </p-table>
            </p-tabpanel>

            <!-- Tab: Referencia bancaria -->
            <p-tabpanel value="refbancaria">
              <div class="tab-table-header">
                <p-button label="Nueva Referencia" icon="pi pi-plus" severity="primary" size="small"
                          (onClick)="addRefBancaria()"/>
              </div>
              <p-table [value]="referenciasBancarias" styleClass="p-datatable-sm">
                <ng-template pTemplate="header">
                  <tr>
                    <th>Banco</th><th>N° de Cuenta</th><th>Tipo de Cuenta</th><th>Moneda</th><th style="width:60px;text-align:center"></th>
                  </tr>
                </ng-template>
                <ng-template pTemplate="body" let-rb>
                  <tr>
                    <td><strong>{{ rb.banco }}</strong></td>
                    <td style="font-family:monospace;font-size:0.82rem">{{ rb.numeroCuenta }}</td>
                    <td>{{ rb.tipoCuenta }}</td>
                    <td><span class="rol-badge">{{ rb.moneda }}</span></td>
                    <td style="text-align:center">
                      <p-button icon="pi pi-trash" [rounded]="true" [text]="true" severity="danger"
                                (onClick)="confirmarEliminarRef($event, rb)"
                                pTooltip="Eliminar" tooltipPosition="top"/>
                    </td>
                  </tr>
                </ng-template>
                <ng-template pTemplate="emptymessage">
                  <tr><td colspan="5" style="text-align:center;padding:1.25rem;color:#64748b;font-size:0.82rem">
                    Sin referencias bancarias.
                  </td></tr>
                </ng-template>
              </p-table>
            </p-tabpanel>

            <!-- Tab: Condiciones de cobranza -->
            <p-tabpanel value="cobranza">
              <div class="cobranza-form">
                <div class="form-field">
                  <label>Tipo de Pago</label>
                  <div class="cobranza-tipo-row">
                    <div class="cobranza-tipo-item" *ngFor="let tp of tiposPagoOpt">
                      <p-radiobutton name="tipoPago" [value]="tp" [(ngModel)]="cond.tipoPago" [inputId]="'tp_'+tp"/>
                      <label [for]="'tp_'+tp">{{ tp }}</label>
                    </div>
                  </div>
                </div>
                <div class="form-row-2">
                  <div class="form-field">
                    <label>Forma de Pago</label>
                    <input pInputText [(ngModel)]="cond.formaPago" placeholder="Ej. Transferencia bancaria" class="full-input"/>
                  </div>
                  <div class="form-field">
                    <label>Cantidad (días)</label>
                    <p-inputnumber [(ngModel)]="cond.cantidad" [min]="0" styleClass="full-select"/>
                  </div>
                </div>
                <div class="form-row-2">
                  <div class="form-field">
                    <label>Moneda de Factura</label>
                    <p-select [options]="monedasOpt" [(ngModel)]="cond.monedaFactura" styleClass="full-select"/>
                  </div>
                  <div class="form-field">
                    <label>Descripción Adicional</label>
                    <textarea pTextarea [(ngModel)]="cond.descripcionAdicional" rows="2"
                              placeholder="Notas adicionales" class="full-input"></textarea>
                  </div>
                </div>
              </div>
            </p-tabpanel>

          </p-tabpanels>
        </p-tabs>
      </div>

      <ng-template pTemplate="footer">
        <div style="display:flex;gap:8px;justify-content:flex-end">
          <p-button label="Cancelar" severity="secondary" [outlined]="true" (onClick)="cerrar()"/>
          <p-button [label]="cliente ? 'Guardar Cambios' : 'Crear Cliente'"
                    severity="primary" (onClick)="guardar()"/>
        </div>
      </ng-template>
    </p-dialog>

    <!-- ── Modal: Contacto ───────────────────────────────── -->
    <p-dialog
      [header]="contactoEditando ? 'Editar Contacto' : 'Nuevo Contacto'"
      [visible]="showContactoDialog" (onHide)="closeContactoDialog()"
      [modal]="true" [style]="{'width':'600px'}"
      [closable]="true" [draggable]="false" [resizable]="false">

      <div class="form-row-2">
        <div class="form-field">
          <label>Nombres *</label>
          <input pInputText [(ngModel)]="contactoForm.nombres" placeholder="Nombres" class="full-input"/>
        </div>
        <div class="form-field">
          <label>Apellidos *</label>
          <input pInputText [(ngModel)]="contactoForm.apellidos" placeholder="Apellidos" class="full-input"/>
        </div>
      </div>
      <div class="form-row-3">
        <div class="form-field">
          <label>Email</label>
          <input pInputText [(ngModel)]="contactoForm.email" type="email" placeholder="correo@ejemplo.com" class="full-input"/>
        </div>
        <div class="form-field">
          <label>Teléfono</label>
          <input pInputText [(ngModel)]="contactoForm.telefono" placeholder="01 234-5678" class="full-input"/>
        </div>
        <div class="form-field">
          <label>Cargo</label>
          <input pInputText [(ngModel)]="contactoForm.cargo" placeholder="Ej. Gerente Legal" class="full-input"/>
        </div>
      </div>

      <ng-template pTemplate="footer">
        <div style="display:flex;gap:8px;justify-content:flex-end">
          <p-button label="Cancelar" severity="secondary" [outlined]="true" (onClick)="closeContactoDialog()"/>
          <p-button [label]="contactoEditando ? 'Guardar Cambios' : 'Agregar Contacto'"
                    severity="primary" (onClick)="guardarContacto()"/>
        </div>
      </ng-template>
    </p-dialog>

    <!-- ── Modal: Sub Cliente ────────────────────────────── -->
    <p-dialog
      [header]="subClienteEditando ? 'Editar Sub Cliente' : 'Nuevo Sub Cliente'"
      [visible]="showSubClienteDialog" (onHide)="closeSubClienteDialog()"
      [modal]="true" [style]="{'width':'540px'}"
      [closable]="true" [draggable]="false" [resizable]="false">

      <div class="form-field">
        <label>Nombre o Razón Social *</label>
        <input pInputText [(ngModel)]="subClienteForm.nombre" placeholder="Nombre o Razón Social" class="full-input"/>
      </div>
      <div class="form-row-2">
        <div class="form-field">
          <label>Teléfono</label>
          <input pInputText [(ngModel)]="subClienteForm.telefono" placeholder="01 234-5678" class="full-input"/>
        </div>
        <div class="form-field">
          <label>Dirección</label>
          <input pInputText [(ngModel)]="subClienteForm.direccion" placeholder="Dirección completa" class="full-input"/>
        </div>
      </div>

      <ng-template pTemplate="footer">
        <div style="display:flex;gap:8px;justify-content:flex-end">
          <p-button label="Cancelar" severity="secondary" [outlined]="true" (onClick)="closeSubClienteDialog()"/>
          <p-button [label]="subClienteEditando ? 'Guardar Cambios' : 'Agregar Sub Cliente'"
                    severity="primary" (onClick)="guardarSubCliente()"/>
        </div>
      </ng-template>
    </p-dialog>
  `,
})
export class ClienteFormComponent implements OnChanges {
  @Input() visible = false;
  @Input() cliente: Cliente | null = null;
  @Output() saved  = new EventEmitter<void>();
  @Output() closed = new EventEmitter<void>();

  _visible = false;

  form: FormModel = { ...BLANK_FORM };
  contactos:           Contacto[]           = [];
  subClientes:         SubClienteEntry[]    = [];
  referenciasBancarias: ReferenciaBancaria[] = [];
  cond = { tipoPago: 'Contado' as TipoPago, formaPago: '', cantidad: 0, monedaFactura: 'PEN', descripcionAdicional: '' };

  // Contacto dialog
  showContactoDialog = false;
  contactoEditando: Contacto | null = null;
  contactoForm: ContactoForm = { nombres: '', apellidos: '', email: '', telefono: '', cargo: '' };

  // Sub Cliente dialog
  showSubClienteDialog = false;
  subClienteEditando: SubClienteEntry | null = null;
  subClienteForm: SubClienteForm = { nombre: '', telefono: '', direccion: '' };

  // Options
  rubrosOpt        = [...RUBROS];
  tiposDocOpt      = [...TIPOS_DOCS];
  tiposDirecOpt    = ['Propia', 'Trabajo'];
  departamentosOpt = [...DEPARTAMENTOS];
  provinciasOpt:   string[] = [];
  distritosOpt:    string[] = [];
  monedasOpt       = [...MONEDAS_OPT];
  bancosOpt        = [...BANCOS_OPT];
  tiposCuentaOpt   = [...TIPOS_CUENTA];
  tiposPagoOpt     = [...TIPOS_PAGO];
  facturadoresOpt  = [...FACTURADORES];
  paisesOpt        = [...PAISES];

  readonly esFacturador  = CURRENT_USER_ROLE === 'Facturador';
  readonly currentUserName = CURRENT_USER_NAME;

  constructor(private confirmationService: ConfirmationService) {}

  get estadoActivo(): boolean { return this.form.estado === 'Activo'; }
  set estadoActivo(v: boolean) { this.form.estado = v ? 'Activo' : 'Inactivo'; }

  ngOnChanges() {
    this._visible = this.visible;
    if (this.visible) {
      if (this.cliente) {
        this.form = {
          tipoCliente: this.cliente.tipoCliente, nacionalidad: this.cliente.nacionalidad,
          pais: this.cliente.pais || 'Perú', estado: this.cliente.estado,
          nombreCompleto: this.cliente.nombreCompleto, nombreComercial: this.cliente.nombreComercial,
          email: this.cliente.email, rubro: this.cliente.rubro,
          tipoDocumento: this.cliente.tipoDocumento, numeroDocumento: this.cliente.numeroDocumento,
          movil: this.cliente.movil, telefono: this.cliente.telefono,
          paginaWeb: this.cliente.paginaWeb, tipoDireccion: this.cliente.tipoDireccion,
          direccion: this.cliente.direccion, departamento: this.cliente.departamento,
          provincia: this.cliente.provincia, distrito: this.cliente.distrito,
          facturador: this.esFacturador ? CURRENT_USER_NAME : this.cliente.facturador,
        };
        this.contactos            = this.cliente.contactos.map(c => ({ ...c }));
        this.subClientes          = this.cliente.subClientes.map(s => ({ ...s }));
        this.referenciasBancarias = this.cliente.referenciasBancarias.map(r => ({ ...r }));
        this.cond                 = { ...this.cliente.condicionCobranza };
        this.onDeptChange();
        this.onProvChange();
      } else {
        this.form = { ...BLANK_FORM, facturador: this.esFacturador ? CURRENT_USER_NAME : '' };
        this.contactos = []; this.subClientes = []; this.referenciasBancarias = [];
        this.cond = { tipoPago: 'Contado', formaPago: '', cantidad: 0, monedaFactura: 'PEN', descripcionAdicional: '' };
        this.provinciasOpt = []; this.distritosOpt = [];
      }
    }
  }

  onNacChange(nac: Nacionalidad) {
    if (nac === 'Nacional') { this.form.pais = 'Perú'; }
    else if (this.form.pais === 'Perú') { this.form.pais = ''; }
  }
  onDeptChange() {
    this.provinciasOpt = PROVINCIAS[this.form.departamento] ?? [];
    if (!this.provinciasOpt.includes(this.form.provincia)) { this.form.provincia = ''; this.form.distrito = ''; }
    this.distritosOpt = [];
  }
  onProvChange() {
    this.distritosOpt = DISTRITOS[this.form.provincia] ?? [];
    if (!this.distritosOpt.includes(this.form.distrito)) { this.form.distrito = ''; }
  }

  // ── Contacto dialog ──────────────────────────────────────
  abrirContactoDialog(ct: Contacto | null) {
    this.contactoEditando = ct;
    this.contactoForm = ct
      ? { nombres: ct.nombres, apellidos: ct.apellidos, email: ct.email, telefono: ct.telefono, cargo: ct.cargo }
      : { nombres: '', apellidos: '', email: '', telefono: '', cargo: '' };
    this.showContactoDialog = true;
  }
  closeContactoDialog() { this.showContactoDialog = false; this.contactoEditando = null; }
  guardarContacto() {
    if (!this.contactoForm.nombres || !this.contactoForm.apellidos) return;
    if (this.contactoEditando) {
      Object.assign(this.contactoEditando, this.contactoForm);
      this.contactos = [...this.contactos];
    } else {
      this.contactos = [...this.contactos, { id: Date.now(), ...this.contactoForm }];
    }
    this.closeContactoDialog();
  }
  confirmarEliminarContacto(event: Event, ct: Contacto) {
    this.confirmationService.confirm({
      target: event.currentTarget as EventTarget,
      message: '¿Eliminar este contacto?',
      acceptLabel: 'Sí, eliminar',
      rejectLabel: 'Cancelar',
      accept: () => { this.contactos = this.contactos.filter(c => c !== ct); },
    });
  }

  // ── Sub Cliente dialog ───────────────────────────────────
  abrirSubClienteDialog(sc: SubClienteEntry | null) {
    this.subClienteEditando = sc;
    this.subClienteForm = sc
      ? { nombre: sc.nombre, telefono: sc.telefono, direccion: sc.direccion }
      : { nombre: '', telefono: '', direccion: '' };
    this.showSubClienteDialog = true;
  }
  closeSubClienteDialog() { this.showSubClienteDialog = false; this.subClienteEditando = null; }
  guardarSubCliente() {
    if (!this.subClienteForm.nombre) return;
    if (this.subClienteEditando) {
      Object.assign(this.subClienteEditando, this.subClienteForm);
      this.subClientes = [...this.subClientes];
    } else {
      this.subClientes = [...this.subClientes, { id: Date.now(), ...this.subClienteForm }];
    }
    this.closeSubClienteDialog();
  }
  confirmarEliminarSubCliente(event: Event, sc: SubClienteEntry) {
    this.confirmationService.confirm({
      target: event.currentTarget as EventTarget,
      message: '¿Eliminar este sub cliente?',
      acceptLabel: 'Sí, eliminar',
      rejectLabel: 'Cancelar',
      accept: () => { this.subClientes = this.subClientes.filter(s => s !== sc); },
    });
  }

  // ── Ref. Bancaria ────────────────────────────────────────
  addRefBancaria() {
    this.referenciasBancarias = [...this.referenciasBancarias, { id: Date.now(), banco: '', numeroCuenta: '', tipoCuenta: 'Corriente', moneda: 'PEN' }];
  }
  confirmarEliminarRef(event: Event, rb: ReferenciaBancaria) {
    this.confirmationService.confirm({
      target: event.currentTarget as EventTarget,
      message: '¿Eliminar esta referencia bancaria?',
      acceptLabel: 'Sí, eliminar',
      rejectLabel: 'Cancelar',
      accept: () => { this.referenciasBancarias = this.referenciasBancarias.filter(r => r !== rb); },
    });
  }

  guardar() {
    if (!this.form.nombreCompleto || !this.form.email || !this.form.tipoDocumento) return;
    this.saved.emit();
    this.cerrar();
  }
  cerrar() { this._visible = false; this.closed.emit(); }
}
