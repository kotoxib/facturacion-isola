import { Component, Input, Output, EventEmitter, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DialogModule } from 'primeng/dialog';
import { ButtonModule } from 'primeng/button';
import { PasswordModule } from 'primeng/password';
import { UsuarioSeg } from '../services/mock-seguridad.service';

@Component({
  selector: 'app-restablecer-contrasena',
  standalone: true,
  imports: [CommonModule, FormsModule, DialogModule, ButtonModule, PasswordModule],
  template: `
    <p-dialog
      header="Restablecer Contraseña"
      [visible]="_visible"
      (onHide)="cerrar()"
      [modal]="true"
      [style]="{'width':'440px'}"
      [closable]="true"
      [draggable]="false"
      [resizable]="false">

      <div class="modal-help-text" *ngIf="usuario">
        Establece una nueva contraseña para
        <strong>{{ usuario.nombreCompleto }}</strong>.
      </div>

      <div class="form-field">
        <label>Nueva Contraseña *</label>
        <p-password
          [(ngModel)]="nuevaPass"
          [toggleMask]="true"
          [feedback]="true"
          placeholder="Mínimo 8 caracteres"
          styleClass="full-select"/>
      </div>

      <div class="form-field">
        <label>Confirmar Contraseña *</label>
        <p-password
          [(ngModel)]="confirmarPass"
          [toggleMask]="true"
          [feedback]="false"
          placeholder="Repite la contraseña"
          styleClass="full-select"/>
      </div>

      <div class="pass-mismatch" *ngIf="mismatch">
        <i class="pi pi-exclamation-triangle"></i>
        Las contraseñas no coinciden.
      </div>

      <div class="pass-mismatch" *ngIf="vacia && !mismatch">
        <i class="pi pi-exclamation-triangle"></i>
        Ingresa una contraseña para continuar.
      </div>

      <ng-template pTemplate="footer">
        <div style="display:flex;gap:8px;justify-content:flex-end">
          <p-button label="Cancelar" severity="secondary" [outlined]="true"
                    (onClick)="cerrar()"/>
          <p-button label="Guardar" severity="primary"
                    icon="pi pi-check" (onClick)="guardar()"/>
        </div>
      </ng-template>
    </p-dialog>
  `,
})
export class RestablecerContrasenaComponent implements OnChanges {
  @Input() visible  = false;
  @Input() usuario: UsuarioSeg | null = null;
  @Output() restablecido = new EventEmitter<void>();
  @Output() closed       = new EventEmitter<void>();

  _visible      = false;
  nuevaPass     = '';
  confirmarPass = '';
  mismatch      = false;
  vacia         = false;

  ngOnChanges() {
    this._visible = this.visible;
    if (this.visible) {
      this.nuevaPass     = '';
      this.confirmarPass = '';
      this.mismatch      = false;
      this.vacia         = false;
    }
  }

  guardar() {
    this.vacia    = !this.nuevaPass;
    this.mismatch = !!this.nuevaPass && this.nuevaPass !== this.confirmarPass;
    if (this.vacia || this.mismatch) return;
    this.restablecido.emit();
    this.cerrar();
  }

  cerrar() {
    this._visible = false;
    this.closed.emit();
  }
}
