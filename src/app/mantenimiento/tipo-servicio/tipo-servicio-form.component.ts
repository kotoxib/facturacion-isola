import { Component, Input, Output, EventEmitter, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DialogModule } from 'primeng/dialog';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { RadioButtonModule } from 'primeng/radiobutton';
import { ToggleSwitchModule } from 'primeng/toggleswitch';
import { InputNumberModule } from 'primeng/inputnumber';
import { TextareaModule } from 'primeng/textarea';
import { TipoServicio, TipoServicioTipo, MONEDAS_OPT } from '../services/mock-mantenimiento.service';

interface FormModel {
  tipo: TipoServicioTipo;
  nombre: string;
  descripcion: string;
  moneda: string;
  montoReferencial: number | null;
  estado: 'Activo' | 'Inactivo';
}

const NEXT_CODE: Record<TipoServicioTipo, string> = {
  'Judicial':       'TJ0005',
  'Administrativo': 'TA0004',
};

@Component({
  selector: 'app-tipo-servicio-form',
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    DialogModule, ButtonModule, InputTextModule, SelectModule,
    RadioButtonModule, ToggleSwitchModule, InputNumberModule, TextareaModule,
  ],
  template: `
    <p-dialog
      [header]="tipoServicio ? 'Editar Tipo de Servicio' : 'Nuevo Tipo de Servicio'"
      [visible]="_visible" (onHide)="cerrar()"
      [modal]="true" [style]="{'width':'540px'}"
      [closable]="true" [draggable]="false" [resizable]="false">

      <!-- Tipo + código simulado -->
      <div class="form-field">
        <label>Tipo *</label>
        <div class="mant-radio-group">
          <div class="mant-radio-item">
            <p-radiobutton name="tipo" value="Judicial" [(ngModel)]="form.tipo" inputId="tipJud"/>
            <label for="tipJud">Judicial</label>
          </div>
          <div class="mant-radio-item">
            <p-radiobutton name="tipo" value="Administrativo" [(ngModel)]="form.tipo" inputId="tipAdm"/>
            <label for="tipAdm">Administrativo</label>
          </div>
        </div>
      </div>

      <div class="form-field" *ngIf="!tipoServicio">
        <label>Próximo código</label>
        <span class="codigo-preview-badge">
          <i class="pi pi-tag"></i> {{ codigoPreview }}
        </span>
      </div>

      <div class="form-field" *ngIf="tipoServicio">
        <label>Código asignado</label>
        <span class="codigo-preview-badge">
          <i class="pi pi-tag"></i> {{ tipoServicio.codigo }}
        </span>
      </div>

      <div class="form-field">
        <label>Nombre *</label>
        <input pInputText [(ngModel)]="form.nombre" placeholder="Nombre del servicio" class="full-input"/>
      </div>

      <div class="form-field">
        <label>Descripción</label>
        <textarea pTextarea [(ngModel)]="form.descripcion" rows="2"
                  placeholder="Descripción opcional del servicio" class="full-input"></textarea>
      </div>

      <div class="form-row-2">
        <div class="form-field">
          <label>Tipo de Moneda</label>
          <p-select [options]="monedasOpt" [(ngModel)]="form.moneda"
                    placeholder="Seleccionar..." [showClear]="true" styleClass="full-select"/>
        </div>
        <div class="form-field">
          <label>Monto Referencial</label>
          <p-inputnumber [(ngModel)]="form.montoReferencial" [min]="0"
                         placeholder="0.00" styleClass="full-select"/>
          <span class="field-help">Precio sugerido, editable al momento de crear el Pedido de Servicio.</span>
        </div>
      </div>

      <div class="form-row-2">
        <div class="form-field">
          <label>Estado</label>
          <div class="estado-toggle-row">
            <span class="toggle-side-label" [class.dim]="form.estado === 'Activo'">Inactivo</span>
            <p-toggleswitch [(ngModel)]="estadoActivo"/>
            <span class="toggle-side-label" [class.dim]="form.estado !== 'Activo'">Activo</span>
          </div>
        </div>
      </div>

      <ng-template pTemplate="footer">
        <div style="display:flex;gap:8px;justify-content:flex-end">
          <p-button label="Cancelar" severity="secondary" [outlined]="true" (onClick)="cerrar()"/>
          <p-button [label]="tipoServicio ? 'Guardar Cambios' : 'Crear Tipo de Servicio'"
                    severity="primary" (onClick)="guardar()"/>
        </div>
      </ng-template>
    </p-dialog>
  `,
})
export class TipoServicioFormComponent implements OnChanges {
  @Input() visible      = false;
  @Input() tipoServicio: TipoServicio | null = null;
  @Output() saved  = new EventEmitter<void>();
  @Output() closed = new EventEmitter<void>();

  _visible = false;
  monedasOpt = [...MONEDAS_OPT];

  form: FormModel = { tipo: 'Judicial', nombre: '', descripcion: '', moneda: '', montoReferencial: null, estado: 'Activo' };

  get estadoActivo(): boolean { return this.form.estado === 'Activo'; }
  set estadoActivo(v: boolean) { this.form.estado = v ? 'Activo' : 'Inactivo'; }

  get codigoPreview(): string { return NEXT_CODE[this.form.tipo]; }

  ngOnChanges() {
    this._visible = this.visible;
    if (this.visible) {
      this.form = this.tipoServicio
        ? { tipo: this.tipoServicio.tipo, nombre: this.tipoServicio.nombre, descripcion: this.tipoServicio.descripcion, moneda: this.tipoServicio.moneda, montoReferencial: this.tipoServicio.montoReferencial, estado: this.tipoServicio.estado }
        : { tipo: 'Judicial', nombre: '', descripcion: '', moneda: '', montoReferencial: null, estado: 'Activo' };
    }
  }

  guardar() {
    if (!this.form.nombre) return;
    this.saved.emit();
    this.cerrar();
  }

  cerrar() { this._visible = false; this.closed.emit(); }
}
