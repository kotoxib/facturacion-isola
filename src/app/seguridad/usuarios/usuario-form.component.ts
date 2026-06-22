import { Component, Input, Output, EventEmitter, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DialogModule } from 'primeng/dialog';
import { ButtonModule } from 'primeng/button';
import { SelectModule } from 'primeng/select';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { UsuarioSeg, RolNombre } from '../services/mock-seguridad.service';

interface FormModel {
  nombres: string;
  apellidos: string;
  email: string;
  contrasena: string;
  rol: RolNombre | '';
  estado: 'Activo' | 'Inactivo';
}

@Component({
  selector: 'app-usuario-form',
  standalone: true,
  imports: [CommonModule, FormsModule, DialogModule, ButtonModule, SelectModule, InputTextModule, PasswordModule],
  template: `
    <p-dialog
      [header]="usuario ? 'Editar Usuario' : 'Nuevo Usuario'"
      [visible]="_visible"
      (onHide)="cerrar()"
      [modal]="true"
      [style]="{'width':'500px'}"
      [closable]="true"
      [draggable]="false"
      [resizable]="false">

      <!-- Nombre y Apellido en fila -->
      <div class="form-row-2">
        <div class="form-field">
          <label>Nombres *</label>
          <input pInputText [(ngModel)]="form.nombres"
                 placeholder="Ej. Carlos Alberto" class="full-input"/>
        </div>
        <div class="form-field">
          <label>Apellidos *</label>
          <input pInputText [(ngModel)]="form.apellidos"
                 placeholder="Ej. Mendoza Huanca" class="full-input"/>
        </div>
      </div>

      <div class="form-field">
        <label>Correo electrónico *</label>
        <input pInputText [(ngModel)]="form.email"
               type="email" placeholder="correo@isolaabogados.com" class="full-input"/>
      </div>

      <div class="form-field">
        <label>{{ usuario ? 'Nueva Contraseña' : 'Contraseña *' }}</label>
        <p-password
          [(ngModel)]="form.contrasena"
          [placeholder]="usuario ? 'Dejar vacío para no cambiar' : 'Mínimo 8 caracteres'"
          [feedback]="true"
          [toggleMask]="true"
          styleClass="full-select"/>
      </div>

      <div class="form-row-2">
        <div class="form-field">
          <label>Rol *</label>
          <p-select [options]="rolesOptions" [(ngModel)]="form.rol"
                    placeholder="Seleccionar rol..." styleClass="full-select"/>
        </div>
        <div class="form-field">
          <label>Estado *</label>
          <p-select [options]="estadosOptions" [(ngModel)]="form.estado"
                    styleClass="full-select"/>
        </div>
      </div>

      <ng-template pTemplate="footer">
        <div style="display:flex;gap:8px;justify-content:flex-end">
          <p-button label="Cancelar" severity="secondary" [outlined]="true" (onClick)="cerrar()"/>
          <p-button [label]="usuario ? 'Guardar Cambios' : 'Crear Usuario'"
                    severity="primary" (onClick)="guardar()"/>
        </div>
      </ng-template>
    </p-dialog>
  `,
})
export class UsuarioFormComponent implements OnChanges {
  @Input() visible = false;
  @Input() usuario: UsuarioSeg | null = null;
  @Output() saved  = new EventEmitter<void>();
  @Output() closed = new EventEmitter<void>();

  _visible = false;

  rolesOptions: RolNombre[] = [
    'Administrador',
    'Facturador',
    'Supervisor de Facturación',
    'Gestor de Cobranza',
  ];
  estadosOptions = ['Activo', 'Inactivo'];

  form: FormModel = { nombres: '', apellidos: '', email: '', contrasena: '', rol: '', estado: 'Activo' };

  ngOnChanges() {
    this._visible = this.visible;
    if (this.visible) {
      this.form = this.usuario
        ? { nombres: this.usuario.nombres, apellidos: this.usuario.apellidos,
            email: this.usuario.email, contrasena: '',
            rol: this.usuario.rol, estado: this.usuario.estado }
        : { nombres: '', apellidos: '', email: '', contrasena: '', rol: '', estado: 'Activo' };
    }
  }

  guardar() {
    const esNuevo = !this.usuario;
    if (!this.form.nombres || !this.form.apellidos || !this.form.email || !this.form.rol) return;
    if (esNuevo && !this.form.contrasena) return;
    this.saved.emit();
    this.cerrar();
  }

  cerrar() {
    this._visible = false;
    this.closed.emit();
  }
}
