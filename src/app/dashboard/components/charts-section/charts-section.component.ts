import { Component, Input, OnChanges, OnInit, SimpleChanges, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChartModule } from 'primeng/chart';
import { MockDashboardService, LineData } from '../../services/mock-dashboard.service';

const COLOR_SUCCESS = '#22c55e';
const COLOR_WARN    = '#f59e0b';
const COLOR_INFO    = '#3b82f6';
const COLOR_DANGER  = '#ef4444';
const PRIMARY       = '#1b368c';
const PRIMARY_SHADES = ['#1b368c','#213277','#3d5fc4','#4a6bb8','#6b8de8','#7a9de0','#9ab2f0','#aabce8','#c8d5f8','#d4dff5'];

@Component({
  selector: 'app-charts-section',
  standalone: true,
  imports: [CommonModule, ChartModule],
  template: `
    <div class="charts-grid">

      <div class="chart-card chart-wide">
        <div class="chart-header">
          <i class="pi pi-chart-line"></i>
          <span>{{ lineTitle }}</span>
        </div>
        <p-chart type="line" [data]="lineData" [options]="lineOptions" height="220px"/>
      </div>

      <div class="chart-card">
        <div class="chart-header"><i class="pi pi-chart-pie"></i> Servicios</div>
        <p-chart type="doughnut" [data]="donutServData" [options]="donutOptions" height="220px"/>
      </div>

      <div class="chart-card">
        <div class="chart-header"><i class="pi pi-chart-pie"></i> Estado de Cobranza</div>
        <p-chart type="doughnut" [data]="donutCobrData" [options]="donutOptions" height="220px"/>
      </div>

      <div class="chart-card chart-wide">
        <div class="chart-header"><i class="pi pi-users"></i> Top 10 Clientes por Facturación</div>
        <p-chart type="bar" [data]="barClientesData" [options]="barHorizOptions" height="280px"/>
      </div>

      <div class="chart-card chart-half">
        <div class="chart-header"><i class="pi pi-user"></i> Cartera por Usuario</div>
        <p-chart type="bar" [data]="barUsuarioData" [options]="barVertOptions" height="220px"/>
      </div>

    </div>
  `,
  styles: []
})
export class ChartsSectionComponent implements OnInit, OnChanges {
  @Input() periodo = 'anio';

  private svc = inject(MockDashboardService);

  lineTitle  = '';
  lineData:  any = {};
  lineOptions: any = {};
  donutServData: any = {};
  donutCobrData: any = {};
  donutOptions:  any = {};
  barClientesData: any = {};
  barHorizOptions: any = {};
  barUsuarioData:  any = {};
  barVertOptions:  any = {};

  ngOnInit() {
    this.loadLineChart();
    this.loadStaticCharts();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['periodo'] && !changes['periodo'].firstChange) {
      this.loadLineChart();
    }
  }

  // ── Gráfico de línea (dinámico por periodo) ───────────────
  private loadLineChart() {
    const source$ =
      this.periodo === 'hoy'    ? this.svc.getFacturacionHoy()      :
      this.periodo === 'semana' ? this.svc.getFacturacionSemanal()   :
      this.periodo === 'mes'    ? this.svc.getFacturacionMensual()   :
                                  this.svc.getFacturacionAnual();

    source$.subscribe((d: LineData) => {
      this.lineTitle = d.titulo;

      // Guardamos facturas como propiedad custom del dataset para el tooltip
      this.lineData = {
        labels: d.labels,
        datasets: [{
          label: 'Facturación',
          data: d.data,
          _facturas: d.facturas,        // propiedad custom accesible en tooltip
          fill: true,
          borderColor: PRIMARY,
          backgroundColor: 'rgba(27,54,140,0.09)',
          tension: 0.4,
          spanGaps: false,              // la línea se corta donde hay null (ej. Hoy)
          pointBackgroundColor: PRIMARY,
          pointBorderColor: '#fff',
          pointBorderWidth: 2,
          pointRadius: 4,
          pointHoverRadius: 7,
        }]
      };

      const isHourly = this.periodo === 'hoy';
      const isDaily  = this.periodo === 'mes';

      this.lineOptions = {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: 'rgba(15, 23, 42, 0.92)',
            titleColor: '#e2e8f0',
            bodyColor: '#cbd5e1',
            padding: 12,
            cornerRadius: 8,
            displayColors: false,
            callbacks: {
              title: (items: any[]) => {
                const label = items[0]?.label ?? '';
                if (isHourly)      return `Hora: ${label}`;
                if (isDaily)       return `Día ${label}`;
                if (this.periodo === 'semana') return label;
                return label;
              },
              label: (ctx: any) => {
                const monto    = ctx.parsed?.y;
                const facturas = (ctx.dataset as any)._facturas?.[ctx.dataIndex];

                if (monto === null || monto === undefined) return '  Sin actividad aún';

                const montoFmt = monto.toLocaleString('es-PE', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
                const cantFact = facturas ?? 0;
                const factLabel = cantFact === 1 ? '1 factura' : `${cantFact} facturas`;

                return [
                  `  Monto:    S/ ${montoFmt}`,
                  `  Facturas: ${factLabel}`,
                ];
              },
            },
          },
        },
        scales: {
          x: {
            grid: { color: 'rgba(0,0,0,0.04)' },
            ticks: {
              maxTicksLimit: isHourly ? 11 : isDaily ? 16 : 12,
              font: { size: 11 },
            },
          },
          y: {
            grid: { color: 'rgba(0,0,0,0.04)' },
            beginAtZero: true,
            ticks: {
              font: { size: 11 },
              callback: (v: number) => {
                if (v === 0) return '0';
                return v >= 1000 ? `S/ ${(v / 1000).toFixed(0)}k` : `S/ ${v}`;
              }
            },
          },
        },
      };
    });
  }

  // ── Gráficos estáticos ────────────────────────────────────
  private loadStaticCharts() {
    this.donutOptions = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: 'bottom', labels: { font: { size: 12 }, padding: 12 } },
        tooltip: {
          backgroundColor: 'rgba(15,23,42,0.92)',
          titleColor: '#e2e8f0',
          bodyColor: '#cbd5e1',
          padding: 10,
          cornerRadius: 8,
          displayColors: true,
        },
      },
      cutout: '65%',
    };

    this.svc.getDistribucionServicios().subscribe(d => {
      this.donutServData = {
        labels: d.labels,
        datasets: [{ data: d.data, backgroundColor: [PRIMARY, '#6b8de8'], borderWidth: 2, borderColor: '#fff' }]
      };
    });

    // Colores exactamente iguales a los p-tag de la tabla
    this.svc.getEstadoCobranza().subscribe(d => {
      this.donutCobrData = {
        labels: d.labels,
        datasets: [{
          data: d.data,
          backgroundColor: [COLOR_SUCCESS, COLOR_WARN, COLOR_INFO, COLOR_DANGER],
          borderWidth: 2, borderColor: '#fff',
        }]
      };
    });

    this.svc.getTopClientes().subscribe(d => {
      this.barClientesData = {
        labels: d.labels.map((l: string) => l.length > 28 ? l.slice(0, 28) + '…' : l),
        datasets: [{
          label: 'Facturación S/',
          data: d.data,
          backgroundColor: PRIMARY_SHADES.slice(0, d.data.length),
          borderRadius: 4,
        }]
      };
      this.barHorizOptions = {
        responsive: true,
        maintainAspectRatio: false,
        indexAxis: 'y',
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: 'rgba(15,23,42,0.92)',
            titleColor: '#e2e8f0',
            bodyColor: '#cbd5e1',
            padding: 10,
            cornerRadius: 8,
            displayColors: false,
            callbacks: {
              label: (ctx: any) => `  S/ ${ctx.parsed.x.toLocaleString('es-PE')}`
            }
          },
        },
        scales: {
          x: {
            grid: { color: 'rgba(0,0,0,0.04)' },
            ticks: { callback: (v: number) => 'S/ ' + (v / 1000).toFixed(0) + 'k' }
          },
          y: { grid: { display: false } }
        }
      };
    });

    this.svc.getCarteraUsuario().subscribe(d => {
      this.barUsuarioData = {
        labels: d.labels,
        datasets: [{
          label: 'Facturas asignadas',
          data: d.data,
          backgroundColor: [PRIMARY, '#3d5fc4', '#6b8de8', '#9ab2f0'],
          borderRadius: 4,
        }]
      };
      this.barVertOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { grid: { display: false } },
          y: { grid: { color: 'rgba(0,0,0,0.04)' }, ticks: { stepSize: 1 } }
        }
      };
    });
  }
}
