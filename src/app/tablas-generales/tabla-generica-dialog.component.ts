import { Component, Input, Output, EventEmitter, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DialogModule } from 'primeng/dialog';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { InputNumberModule } from 'primeng/inputnumber';

export interface FieldDef {
  key: string;
  label: string;
  type: 'text' | 'number' | 'select';
  options?: string[];
  required?: boolean;
  readonly?: boolean;
  helpText?: string;
}

@Component({
  selector: 'app-tabla-generica-dialog',
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    DialogModule, ButtonModule, InputTextModule, SelectModule, InputNumberModule,
  ],
  template: `
    <p-dialog
      [header]="header"
      [visible]="_visible" (onHide)="cerrar()"
      [modal]="true" [style]="{'width':'440px'}"
      [closable]="true" [draggable]="false" [resizable]="false">

      <div *ngFor="let f of fields" class="form-field">
        <label>{{ f.label }}<span *ngIf="f.required" style="color:#ef4444"> *</span></label>

        <input *ngIf="f.type === 'text' && !f.readonly"
               pInputText [(ngModel)]="data[f.key]" class="full-input"
               [placeholder]="'Ingrese ' + f.label.toLowerCase()"/>

        <span *ngIf="f.type === 'text' && f.readonly"
              style="font-family:monospace;font-weight:700;color:#1b368c">
          {{ data[f.key] }}
        </span>

        <p-inputnumber *ngIf="f.type === 'number'"
                       [(ngModel)]="data[f.key]"
                       [min]="0" [minFractionDigits]="0" [maxFractionDigits]="4"
                       styleClass="full-select"
                       [placeholder]="'Ingrese ' + f.label.toLowerCase()"/>

        <p-select *ngIf="f.type === 'select'"
                  [options]="f.options ?? []" [(ngModel)]="data[f.key]"
                  [placeholder]="'Seleccionar ' + f.label.toLowerCase() + '...'"
                  styleClass="full-select"/>

        <span *ngIf="f.helpText" class="field-help">{{ f.helpText }}</span>
      </div>

      <ng-template pTemplate="footer">
        <div style="display:flex;gap:8px;justify-content:flex-end">
          <p-button label="Cancelar" severity="secondary" [outlined]="true" (onClick)="cerrar()"/>
          <p-button [label]="isNew ? 'Agregar' : 'Guardar Cambios'"
                    severity="primary" (onClick)="guardar()"/>
        </div>
      </ng-template>
    </p-dialog>
  `,
})
export class TablaGenericaDialogComponent implements OnChanges {
  @Input() visible  = false;
  @Input() header   = 'Registro';
  @Input() fields:  FieldDef[] = [];
  @Input() data:    Record<string, any> = {};
  @Input() isNew    = true;
  @Output() saved   = new EventEmitter<Record<string, any>>();
  @Output() closed  = new EventEmitter<void>();

  _visible = false;

  ngOnChanges() {
    this._visible = this.visible;
  }

  guardar() {
    const hasRequired = this.fields.filter(f => f.required).every(f => !!this.data[f.key]);
    if (!hasRequired) return;
    this.saved.emit({ ...this.data });
    this.cerrar();
  }

  cerrar() { this._visible = false; this.closed.emit(); }
}
