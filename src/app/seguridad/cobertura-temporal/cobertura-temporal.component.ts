import { Component, Input, Output, EventEmitter, OnChanges, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DialogModule } from 'primeng/dialog';
import { ButtonModule } from 'primeng/button';
import { SelectModule } from 'primeng/select';
import { DatePickerModule } from 'primeng/datepicker';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { UsuarioSeg } from '../services/mock-seguridad.service';

interface CoberturaForm {
  usuarioCubierto: UsuarioSeg | null;
  motivo: string;
  fechaInicio: Date | null;
  fechaFin: Date | null;
}

@Component({
  selector: 'app-cobertura-temporal',
  standalone: true,
  imports: [CommonModule, FormsModule, DialogModule, ButtonModule, SelectModule, DatePickerModule, ToastModule],
  providers: [MessageService],
  template: `
    <p-toast position="bottom-right"/>

    <p-dialog
      header="Cobertura Temporal"
      [visible]="_visible"
      (onHide)="cerrar()"
      [modal]="true"
      [style]="{'width':'530px'}"
      [closable]="true"
      [draggable]="false"
      [resizable]="false">

      <p class="modal-help-text">
        Permite que <strong>{{ usuario?.nombreCompleto ?? 'el usuario seleccionado' }}</strong>
        cubra temporalmente los casos de otro usuario durante su ausencia.
      </p>

      <div class="form-field">
        <label>Usuario a Cubrir *</label>
        <p-select
          [options]="usuariosDisponibles"
          [(ngModel)]="form.usuarioCubierto"
          optionLabel="nombreCompleto"
          placeholder="Seleccionar usuario..."
          [showClear]="true"
          styleClass="full-select"/>
      </div>

      <div class="form-field">
        <label>Motivo *</label>
        <p-select
          [options]="motivoOptions"
          [(ngModel)]="form.motivo"
          placeholder="Seleccionar motivo..."
          [showClear]="true"
          styleClass="full-select"/>
      </div>

      <div class="form-row-2">
        <div class="form-field">
          <label>Fecha Inicio *</label>
          <p-datepicker [(ngModel)]="form.fechaInicio" dateFormat="dd/mm/yy"
                        [showIcon]="true" styleClass="full-select"/>
        </div>
        <div class="form-field">
          <label>Fecha Fin *</label>
          <p-datepicker [(ngModel)]="form.fechaFin" dateFormat="dd/mm/yy"
                        [showIcon]="true" styleClass="full-select"/>
        </div>
      </div>

      <div class="modal-footer-help">
        <i class="pi pi-info-circle"></i>
        Al iniciar sesión dentro de este período, el sistema ofrecerá cubrir los casos
        del usuario seleccionado.
      </div>

      <ng-template pTemplate="footer">
        <div style="display:flex;gap:8px;justify-content:flex-end">
          <p-button label="Cerrar" severity="secondary" [outlined]="true" (onClick)="cerrar()"/>
          <p-button label="Registrar Cobertura" severity="primary" (onClick)="registrar()"/>
        </div>
      </ng-template>
    </p-dialog>
  `,
})
export class CoberturaTemporalComponent implements OnChanges {
  @Input() visible = false;
  @Input() usuario: UsuarioSeg | null = null;
  @Input() todosUsuarios: UsuarioSeg[] = [];
  @Output() registrado = new EventEmitter<void>();
  @Output() closed     = new EventEmitter<void>();

  private msg = inject(MessageService);

  _visible = false;

  motivoOptions = ['Vacaciones', 'Descanso Médico', 'Permiso', 'Otro'];

  form: CoberturaForm = { usuarioCubierto: null, motivo: '', fechaInicio: null, fechaFin: null };

  get usuariosDisponibles(): UsuarioSeg[] {
    return this.todosUsuarios.filter(u => u.id !== this.usuario?.id);
  }

  ngOnChanges() {
    this._visible = this.visible;
    if (this.visible) {
      this.form = { usuarioCubierto: null, motivo: '', fechaInicio: null, fechaFin: null };
    }
  }

  registrar() {
    if (!this.form.usuarioCubierto || !this.form.motivo || !this.form.fechaInicio || !this.form.fechaFin) {
      this.msg.add({ severity: 'warn', summary: 'Campos requeridos', detail: 'Complete todos los campos antes de registrar.' });
      return;
    }
    this.msg.add({
      severity: 'success',
      summary: 'Cobertura Registrada',
      detail: `${this.usuario?.nombreCompleto} cubrirá a ${this.form.usuarioCubierto.nombreCompleto}.`,
      life: 4000,
    });
    this.registrado.emit();
    this.cerrar();
  }

  cerrar() {
    this._visible = false;
    this.closed.emit();
  }
}
