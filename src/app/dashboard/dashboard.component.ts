import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { SelectModule } from 'primeng/select';
import { DatePickerModule } from 'primeng/datepicker';
import { SelectButtonModule } from 'primeng/selectbutton';
import { KpiCardComponent } from './components/kpi-card/kpi-card.component';
import { ChartsSectionComponent } from './components/charts-section/charts-section.component';
import { AlertTableComponent } from './components/alert-table/alert-table.component';
import { MockDashboardService, KpiData } from './services/mock-dashboard.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule, FormsModule, RouterLink,
    SelectModule, DatePickerModule, SelectButtonModule,
    KpiCardComponent, ChartsSectionComponent, AlertTableComponent
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
  private svc = inject(MockDashboardService);

  kpis: KpiData | null = null;
  usuarios: string[] = [];

  sidebarCollapsed   = false;
  seguridadExpandida = false;
  periodoActivo      = 'anio';

  fechaRango: Date[] | null = null;
  usuarioSeleccionado: string | null = null;
  tipoCliente: string = 'Todos';

  tiposCliente = [
    { label: 'Todos',      value: 'Todos'     },
    { label: 'Nacional',   value: 'Nacional'   },
    { label: 'Extranjero', value: 'Extranjero' },
  ];

  periodoOptions = [
    { label: 'Día',    value: 'dia'    },
    { label: 'Semana', value: 'semana' },
    { label: 'Mes',    value: 'mes'    },
    { label: 'Año',    value: 'anio'   },
  ];

  rangoPersonalizado = false;

  ngOnInit() {
    this.svc.getKpis().subscribe(k => this.kpis = k);
    this.svc.getUsuarios().subscribe(u => {
      this.usuarios = ['Todos', ...u];
      this.usuarioSeleccionado = 'Todos';
    });
  }

  toggleSidebar()    { this.sidebarCollapsed    = !this.sidebarCollapsed; }
  toggleSeguridad()  { this.seguridadExpandida  = !this.seguridadExpandida; }

  onFechaRangoChange(range: Date[] | null) {
    if (!range) {
      this.rangoPersonalizado = false;
      this.periodoActivo = 'anio';
    } else if (Array.isArray(range) && range[0] && range[1]) {
      this.rangoPersonalizado = true;
      this.periodoActivo = '';
    }
  }

  setRapido(periodo: string) {
    this.rangoPersonalizado = false;
    this.periodoActivo = periodo;
    const hoy = new Date();
    const inicio = new Date();
    if (periodo === 'dia') {
      this.fechaRango = [hoy, hoy];
    } else if (periodo === 'semana') {
      inicio.setDate(hoy.getDate() - hoy.getDay());
      this.fechaRango = [inicio, hoy];
    } else if (periodo === 'mes') {
      inicio.setDate(1);
      this.fechaRango = [inicio, hoy];
    } else if (periodo === 'anio') {
      inicio.setMonth(0, 1);
      this.fechaRango = [inicio, hoy];
    }
  }
}
