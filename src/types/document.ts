export interface Documento {
  id: number;
  nombre: string;
  firmanteActual: string;
  fechaEnvio: Date;
  fechaFirma: Date | null;
  diasAbiertos: number | null;
  estatus: 'Completado' | 'En proceso' | 'Declinado' | 'En actualización';
  fechaCapacitacion: Date | null;
  responsableCapacitacion: string;
  evidenciaCapacitacion: boolean;
  comentarios: string;
  area?: string;
}

export interface DashboardStats {
  totalDocumentos: number;
  completados: number;
  enProceso: number;
  declinados: number;
  tasaCompletados: number;
  promedioDiasAbiertos: number;
}

export interface StatusData {
  name: string;
  value: number;
  color: string;
}

export interface ChartData {
  name: string;
  value: number;
}