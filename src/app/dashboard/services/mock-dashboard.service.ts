import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface Factura {
  id: string;
  cliente: string;
  numeroFactura: string;
  estadoSunat: 'Generado' | 'Pendiente de Envío' | 'Enviado' | 'Aceptado' | 'Rechazado';
  estadoPago: 'Pagado' | 'Pago Parcial' | 'Pendiente' | 'Vencido';
  fechaVencimiento: Date;
  monto: number;
  usuario: string;
  tipoCliente: 'Nacional' | 'Extranjero';
  tipoServicio: 'Judicial' | 'Administrativo';
}

export interface KpiData {
  facturacionMes: number;  facturacionMesVariacion: number;
  facturasPendientesSunat: number; facturasPendientesSunatVariacion: number;
  cuentasPorCobrar: number; cuentasPorCobrarVariacion: number;
  facturasVencidas: number; montoVencido: number; facturasVencidasVariacion: number;
  clientesActivos: number; clientesActivosVariacion: number;
  clientesFacturados: number; clientesFacturadosVariacion: number;
}

export interface LineData {
  titulo: string;
  labels: string[];
  data: (number | null)[];
  facturas: (number | null)[];
}

@Injectable({ providedIn: 'root' })
export class MockDashboardService {

  private facturas: Factura[] = [
    { id: '1',  cliente: 'Supermercados Peruanos S.A.',   numeroFactura: 'F001-00123', estadoSunat: 'Aceptado',           estadoPago: 'Pagado',       fechaVencimiento: new Date('2026-05-10'), monto: 12500.00,  usuario: 'Juan Pérez',    tipoCliente: 'Nacional',   tipoServicio: 'Judicial'       },
    { id: '2',  cliente: 'Banco Interbank',               numeroFactura: 'F001-00124', estadoSunat: 'Aceptado',           estadoPago: 'Pagado',       fechaVencimiento: new Date('2026-05-15'), monto: 28000.00,  usuario: 'María López',   tipoCliente: 'Nacional',   tipoServicio: 'Administrativo' },
    { id: '3',  cliente: 'Negocios Portales S.A.C.',      numeroFactura: 'F001-00125', estadoSunat: 'Pendiente de Envío', estadoPago: 'Pendiente',    fechaVencimiento: new Date('2026-06-25'), monto: 7800.50,   usuario: 'Carlos Rojas',  tipoCliente: 'Nacional',   tipoServicio: 'Judicial'       },
    { id: '4',  cliente: 'Telefónica del Perú S.A.A.',    numeroFactura: 'F001-00126', estadoSunat: 'Aceptado',           estadoPago: 'Vencido',      fechaVencimiento: new Date('2026-04-30'), monto: 15200.00,  usuario: 'Juan Pérez',    tipoCliente: 'Nacional',   tipoServicio: 'Administrativo' },
    { id: '5',  cliente: 'Saga Falabella Perú S.A.',      numeroFactura: 'F001-00127', estadoSunat: 'Enviado',            estadoPago: 'Pago Parcial', fechaVencimiento: new Date('2026-06-20'), monto: 9400.00,   usuario: 'María López',   tipoCliente: 'Nacional',   tipoServicio: 'Judicial'       },
    { id: '6',  cliente: 'Cencosud Retail Perú S.A.',     numeroFactura: 'F001-00128', estadoSunat: 'Aceptado',           estadoPago: 'Vencido',      fechaVencimiento: new Date('2026-04-15'), monto: 22100.00,  usuario: 'Carlos Rojas',  tipoCliente: 'Nacional',   tipoServicio: 'Administrativo' },
    { id: '7',  cliente: 'Minera Barrick Misquichilca',   numeroFactura: 'F001-00129', estadoSunat: 'Generado',           estadoPago: 'Pendiente',    fechaVencimiento: new Date('2026-07-01'), monto: 45000.00,  usuario: 'Ana Castillo',  tipoCliente: 'Extranjero', tipoServicio: 'Judicial'       },
    { id: '8',  cliente: 'Rímac Seguros y Reaseguros',    numeroFactura: 'F001-00130', estadoSunat: 'Aceptado',           estadoPago: 'Pagado',       fechaVencimiento: new Date('2026-05-20'), monto: 6300.00,   usuario: 'Juan Pérez',    tipoCliente: 'Nacional',   tipoServicio: 'Judicial'       },
    { id: '9',  cliente: 'Tottus S.A.',                   numeroFactura: 'F001-00131', estadoSunat: 'Rechazado',          estadoPago: 'Pendiente',    fechaVencimiento: new Date('2026-06-22'), monto: 11750.00,  usuario: 'María López',   tipoCliente: 'Nacional',   tipoServicio: 'Administrativo' },
    { id: '10', cliente: 'AFP Integra',                   numeroFactura: 'F001-00132', estadoSunat: 'Pendiente de Envío', estadoPago: 'Pendiente',    fechaVencimiento: new Date('2026-06-23'), monto: 8900.00,   usuario: 'Carlos Rojas',  tipoCliente: 'Nacional',   tipoServicio: 'Judicial'       },
    { id: '11', cliente: 'Scotiabank Perú',               numeroFactura: 'F001-00133', estadoSunat: 'Aceptado',           estadoPago: 'Pagado',       fechaVencimiento: new Date('2026-05-28'), monto: 33500.00,  usuario: 'Ana Castillo',  tipoCliente: 'Nacional',   tipoServicio: 'Administrativo' },
    { id: '12', cliente: 'Alicorp S.A.A.',                numeroFactura: 'F001-00134', estadoSunat: 'Aceptado',           estadoPago: 'Vencido',      fechaVencimiento: new Date('2026-04-20'), monto: 18700.00,  usuario: 'Juan Pérez',    tipoCliente: 'Nacional',   tipoServicio: 'Judicial'       },
    { id: '13', cliente: 'Ferreyros S.A.',                numeroFactura: 'F001-00135', estadoSunat: 'Enviado',            estadoPago: 'Pago Parcial', fechaVencimiento: new Date('2026-06-18'), monto: 27600.00,  usuario: 'María López',   tipoCliente: 'Nacional',   tipoServicio: 'Administrativo' },
    { id: '14', cliente: 'Hunt Oil Company Perú',         numeroFactura: 'F001-00136', estadoSunat: 'Generado',           estadoPago: 'Pendiente',    fechaVencimiento: new Date('2026-06-30'), monto: 52000.00,  usuario: 'Carlos Rojas',  tipoCliente: 'Extranjero', tipoServicio: 'Judicial'       },
    { id: '15', cliente: 'Cosapi S.A.',                   numeroFactura: 'F001-00137', estadoSunat: 'Aceptado',           estadoPago: 'Pagado',       fechaVencimiento: new Date('2026-05-05'), monto: 14300.00,  usuario: 'Ana Castillo',  tipoCliente: 'Nacional',   tipoServicio: 'Judicial'       },
    { id: '16', cliente: 'Grupo Breca',                   numeroFactura: 'F001-00138', estadoSunat: 'Pendiente de Envío', estadoPago: 'Pendiente',    fechaVencimiento: new Date('2026-06-24'), monto: 9800.00,   usuario: 'Juan Pérez',    tipoCliente: 'Nacional',   tipoServicio: 'Administrativo' },
    { id: '17', cliente: 'ENTEL Perú S.A.',               numeroFactura: 'F001-00139', estadoSunat: 'Aceptado',           estadoPago: 'Vencido',      fechaVencimiento: new Date('2026-04-25'), monto: 7650.00,   usuario: 'María López',   tipoCliente: 'Nacional',   tipoServicio: 'Judicial'       },
    { id: '18', cliente: 'Southern Peru Copper Corp.',    numeroFactura: 'F001-00140', estadoSunat: 'Aceptado',           estadoPago: 'Pagado',       fechaVencimiento: new Date('2026-05-12'), monto: 68000.00,  usuario: 'Carlos Rojas',  tipoCliente: 'Extranjero', tipoServicio: 'Administrativo' },
    { id: '19', cliente: 'Claro Perú S.A.C.',             numeroFactura: 'F001-00141', estadoSunat: 'Rechazado',          estadoPago: 'Pendiente',    fechaVencimiento: new Date('2026-06-21'), monto: 5400.00,   usuario: 'Ana Castillo',  tipoCliente: 'Nacional',   tipoServicio: 'Judicial'       },
    { id: '20', cliente: 'Backus y Johnston S.A.A.',      numeroFactura: 'F001-00142', estadoSunat: 'Aceptado',           estadoPago: 'Pago Parcial', fechaVencimiento: new Date('2026-06-15'), monto: 16800.00,  usuario: 'Juan Pérez',    tipoCliente: 'Nacional',   tipoServicio: 'Administrativo' },
  ];

  getFacturas(): Observable<Factura[]> { return of(this.facturas); }

  getKpis(): Observable<KpiData> {
    return of({
      facturacionMes: 184250.00, facturacionMesVariacion: 12.4,
      facturasPendientesSunat: 4, facturasPendientesSunatVariacion: -25.0,
      cuentasPorCobrar: 218650.50, cuentasPorCobrarVariacion: 8.7,
      facturasVencidas: 4, montoVencido: 63650.00, facturasVencidasVariacion: -5.3,
      clientesActivos: 20, clientesActivosVariacion: 3.2,
      clientesFacturados: 15, clientesFacturadosVariacion: 5.8,
    });
  }

  // ── Hoy: horas 8:00–18:00, null para horas futuras ───────
  getFacturacionHoy(): Observable<LineData> {
    const hoy = new Date();
    const horaActual = hoy.getHours();
    const fechaStr = hoy.toLocaleDateString('es-PE', { weekday: 'long', day: 'numeric', month: 'long' });
    const titulo = `Hoy — ${fechaStr.charAt(0).toUpperCase() + fechaStr.slice(1)}`;

    const horasNum = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18];
    const labels   = ['8:00','9:00','10:00','11:00','12:00','13:00','14:00','15:00','16:00','17:00','18:00'];
    const montos   = [8200,  12500, 18900,  14300,   7800,   9600,  22100,  16800,  11400,  13200,  6500 ];
    const cantFact = [2,      4,     6,      5,       3,      3,      7,      5,      4,      4,      2   ];

    return of({
      titulo,
      labels,
      data:     horasNum.map((h, i) => h <= horaActual ? montos[i]   : null),
      facturas: horasNum.map((h, i) => h <= horaActual ? cantFact[i] : null),
    });
  }

  // ── Esta semana: Lun–Dom con fecha real ───────────────────
  getFacturacionSemanal(): Observable<LineData> {
    const hoy = new Date();
    const dow  = hoy.getDay(); // 0=Dom
    const lunes = new Date(hoy);
    lunes.setDate(hoy.getDate() - (dow === 0 ? 6 : dow - 1));

    const diasNom = ['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'];
    const montos  = [45200, 38700, 52100, 29800, 61400, 43900, 17200];
    const cantFact= [12,    9,     14,    8,     16,    11,    5    ];

    const labels:   string[]           = [];
    const data:     (number | null)[]  = [];
    const facturas: (number | null)[]  = [];

    for (let i = 0; i < 7; i++) {
      const d = new Date(lunes);
      d.setDate(lunes.getDate() + i);
      labels.push(`${diasNom[d.getDay()]} ${d.getDate()}`);

      const esHoyOAntes = d <= hoy;
      data.push(esHoyOAntes ? montos[i] : null);
      facturas.push(esHoyOAntes ? cantFact[i] : null);
    }

    return of({ titulo: 'Facturación — Esta semana', labels, data, facturas });
  }

  // ── Este mes: días 1..N ───────────────────────────────────
  getFacturacionMensual(): Observable<LineData> {
    const hoy = new Date();
    const year = hoy.getFullYear();
    const month = hoy.getMonth();
    const meses = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const seed  = [4200,1800,6500,3100,7800,2400,5600,8900,3300,6100,4700,9200,2100,7400,5800,3900,8200,1600,6700,4300,7100,2800,5400,8600,3600,6900,4100,7500,2300,5900,8100];
    const fSeed = [2,   1,   3,   2,   4,   1,   3,   5,   2,   3,   2,   4,  1,   3,   2,   2,   4,   1,   3,   2,   3,   1,   2,   4,   2,   3,   2,   4,   1,   3,   4  ];

    const data:     number[] = [];
    const facturas: number[] = [];
    for (let i = 0; i < daysInMonth; i++) {
      data.push(Math.round(3500 + Math.sin(i * 0.45) * 2000 + seed[i % seed.length]));
      facturas.push(fSeed[i % fSeed.length]);
    }

    return of({
      titulo: `Facturación diaria — ${meses[month]} ${year}`,
      labels: Array.from({ length: daysInMonth }, (_, i) => `${i + 1}`),
      data,
      facturas,
    });
  }

  // ── Último año: 12 meses ──────────────────────────────────
  getFacturacionAnual(): Observable<LineData> {
    return of({
      titulo: 'Facturación Mensual — Últimos 12 meses',
      labels:   ['Jul','Ago','Sep','Oct','Nov','Dic','Ene','Feb','Mar','Abr','May','Jun'],
      data:     [95000,112000,98500,145000,132000,178000,88000,124000,156000,141000,167000,184250],
      facturas: [22,   28,   24,   35,    31,    42,   20,   29,   37,   33,   39,   45  ],
    });
  }

  getDistribucionServicios(): Observable<{ labels: string[]; data: number[] }> {
    return of({ labels: ['Judicial', 'Administrativo'], data: [11, 9] });
  }

  getTopClientes(): Observable<{ labels: string[]; data: number[] }> {
    const top = this.facturas.reduce((acc: { [k: string]: number }, f) => {
      acc[f.cliente] = (acc[f.cliente] || 0) + f.monto;
      return acc;
    }, {});
    const sorted = Object.entries(top).sort((a, b) => b[1] - a[1]).slice(0, 10);
    return of({ labels: sorted.map(e => e[0]), data: sorted.map(e => e[1]) });
  }

  getCarteraUsuario(): Observable<{ labels: string[]; data: number[] }> {
    const agg = this.facturas.reduce((acc: { [k: string]: number }, f) => {
      acc[f.usuario] = (acc[f.usuario] || 0) + 1;
      return acc;
    }, {});
    return of({ labels: Object.keys(agg), data: Object.values(agg) });
  }

  getEstadoCobranza(): Observable<{ labels: string[]; data: number[] }> {
    const order = ['Pagado', 'Pago Parcial', 'Pendiente', 'Vencido'];
    const agg: { [k: string]: number } = { Pagado: 0, 'Pago Parcial': 0, Pendiente: 0, Vencido: 0 };
    this.facturas.forEach(f => { agg[f.estadoPago]++; });
    return of({ labels: order, data: order.map(k => agg[k]) });
  }

  getUsuarios(): Observable<string[]> {
    return of([...new Set(this.facturas.map(f => f.usuario))]);
  }
}
