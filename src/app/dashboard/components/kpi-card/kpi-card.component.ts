import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';

@Component({
  selector: 'app-kpi-card',
  standalone: true,
  imports: [CommonModule, CardModule],
  template: `
    <div class="kpi-card" [class.kpi-warn]="warnIfPositive && value > 0" [class.kpi-danger]="dangerIfPositive && value > 0">
      <div class="kpi-icon-wrap">
        <i [class]="icon"></i>
      </div>
      <div class="kpi-body">
        <div class="kpi-label">{{ label }}</div>
        <div class="kpi-value">{{ prefix }}{{ value | number:'1.0-0' }}{{ suffix }}</div>
        <div class="kpi-sub" *ngIf="subValue !== undefined">
          <span class="kpi-sub-amount">S/ {{ subValue | number:'1.2-2' }}</span>
        </div>
        <div class="kpi-variation" [class.positive]="variation > 0" [class.negative]="variation < 0">
          <i [class]="variation >= 0 ? 'pi pi-arrow-up' : 'pi pi-arrow-down'"></i>
          {{ variation | number:'1.1-1' }}% vs mes anterior
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class KpiCardComponent {
  @Input() label = '';
  @Input() value = 0;
  @Input() variation = 0;
  @Input() icon = 'pi pi-chart-line';
  @Input() prefix = '';
  @Input() suffix = '';
  @Input() subValue?: number;
  @Input() warnIfPositive = false;
  @Input() dangerIfPositive = false;
}
