import type { Documento, DashboardStats } from '../types/document';

export const documentosData: Documento[] = [
  {
    id: 1,
    nombre: "5S y Gestion Visual",
    firmanteActual: "Aurora Gomez",
    fechaEnvio: new Date(2025, 3, 29),
    fechaFirma: new Date(2025, 5, 16),
    diasAbiertos: 48,
    estatus: "Completado",
    fechaCapacitacion: new Date(2025, 7, 1),
    responsableCapacitacion: "Mejora Continua",
    evidenciaCapacitacion: true,
    comentarios: "",
    area: "Mejora Continua"
  },
  {
    id: 2,
    nombre: "Atención medica menores",
    firmanteActual: "Directora del Consejo",
    fechaEnvio: new Date(2025, 10, 3),
    fechaFirma: new Date(2025, 10, 27),
    diasAbiertos: 24,
    estatus: "Completado",
    fechaCapacitacion: new Date(2025, 11, 18),
    responsableCapacitacion: "EHS",
    evidenciaCapacitacion: true,
    comentarios: "",
    area: "EHS"
  },
  {
    id: 3,
    nombre: "Politica de Responsabilidad Social Empresarial",
    firmanteActual: "Dra. Aurora Goméz",
    fechaEnvio: new Date(2025, 4, 19),
    fechaFirma: new Date(2025, 6, 1),
    diasAbiertos: 43,
    estatus: "Completado",
    fechaCapacitacion: new Date(2025, 10, 3),
    responsableCapacitacion: "Mejora Continua",
    evidenciaCapacitacion: true,
    comentarios: "",
    area: "Mejora Continua"
  },
  {
    id: 4,
    nombre: "Cliente Acude",
    firmanteActual: "Aurora Gomez",
    fechaEnvio: new Date(2025, 4, 21),
    fechaFirma: new Date(2025, 5, 16),
    diasAbiertos: 26,
    estatus: "Completado",
    fechaCapacitacion: new Date(2025, 6, 1),
    responsableCapacitacion: "Logistica",
    evidenciaCapacitacion: true,
    comentarios: "",
    area: "Logística"
  },
  {
    id: 5,
    nombre: "IT-10-04 Programación de Embarques",
    firmanteActual: "Gerente de Planeación de la Demanda",
    fechaEnvio: new Date(2025, 9, 6),
    fechaFirma: null,
    diasAbiertos: null,
    estatus: "Declinado",
    fechaCapacitacion: null,
    responsableCapacitacion: "",
    evidenciaCapacitacion: false,
    comentarios: "La propuesta de calendario debe ir en función a la logística inversa...",
    area: "Logística"
  },
  {
    id: 6,
    nombre: "P-CH-PC-01 Política de Comunicación",
    firmanteActual: "Dra. Aurora Goméz",
    fechaEnvio: new Date(2025, 5, 2),
    fechaFirma: new Date(2025, 6, 1),
    diasAbiertos: 29,
    estatus: "Completado",
    fechaCapacitacion: new Date(2025, 7, 18),
    responsableCapacitacion: "Capital Humano",
    evidenciaCapacitacion: true,
    comentarios: "",
    area: "Capital Humano"
  },
  {
    id: 7,
    nombre: "Exportaciones",
    firmanteActual: "Dirección Comercial",
    fechaEnvio: new Date(2025, 9, 15),
    fechaFirma: null,
    diasAbiertos: 92,
    estatus: "Declinado",
    fechaCapacitacion: null,
    responsableCapacitacion: "",
    evidenciaCapacitacion: false,
    comentarios: "En el punto 8.1.5 la evidencia debe de ser fotografia y video...",
    area: "Comercial"
  },
  {
    id: 8,
    nombre: "E-commerce",
    firmanteActual: "Dirección Comercial",
    fechaEnvio: new Date(2025, 7, 1),
    fechaFirma: null,
    diasAbiertos: 167,
    estatus: "En proceso",
    fechaCapacitacion: null,
    responsableCapacitacion: "",
    evidenciaCapacitacion: false,
    comentarios: "",
    area: "Comercial"
  },
  {
    id: 9,
    nombre: "KAIZEN",
    firmanteActual: "Dirección Comercial",
    fechaEnvio: new Date(2025, 9, 23),
    fechaFirma: null,
    diasAbiertos: 84,
    estatus: "En proceso",
    fechaCapacitacion: null,
    responsableCapacitacion: "",
    evidenciaCapacitacion: false,
    comentarios: "",
    area: "Comercial"
  },
  {
    id: 10,
    nombre: "Procedimiento de Pedidos",
    firmanteActual: "Directora del Consejo",
    fechaEnvio: new Date(2025, 8, 9),
    fechaFirma: null,
    diasAbiertos: 45,
    estatus: "Completado",
    fechaCapacitacion: null,
    responsableCapacitacion: "Área Comercial",
    evidenciaCapacitacion: false,
    comentarios: "",
    area: "Comercial"
  },
  {
    id: 11,
    nombre: "Politica de Manejo de Residuos",
    firmanteActual: "Jefe de procesos corporativos",
    fechaEnvio: new Date(2025, 9, 28),
    fechaFirma: null,
    diasAbiertos: 79,
    estatus: "Declinado",
    fechaCapacitacion: null,
    responsableCapacitacion: "",
    evidenciaCapacitacion: false,
    comentarios: "Se modificara documento",
    area: "EHS"
  },
  {
    id: 12,
    nombre: "Diseño y emisión de Fichas Técnicas",
    firmanteActual: "Directora del Consejo",
    fechaEnvio: new Date(2025, 10, 13),
    fechaFirma: null,
    diasAbiertos: 63,
    estatus: "Completado",
    fechaCapacitacion: new Date(2025, 11, 16),
    responsableCapacitacion: "Marketing",
    evidenciaCapacitacion: true,
    comentarios: "",
    area: "Marketing"
  }
];

export const getDashboardStats = (): DashboardStats => {
  const total = documentosData.length;
  const completados = documentosData.filter(d => d.estatus === "Completado").length;
  const enProceso = documentosData.filter(d => d.estatus === "En proceso").length;
  const declinados = documentosData.filter(d => d.estatus === "Declinado").length;
  
  const diasAbiertosValidos = documentosData
    .filter(d => d.diasAbiertos && d.diasAbiertos < 1000)
    .map(d => d.diasAbiertos as number);
  
  return {
    totalDocumentos: total,
    completados,
    enProceso,
    declinados,
    tasaCompletados: Math.round((completados / total) * 100),
    promedioDiasAbiertos: diasAbiertosValidos.length > 0 
      ? Math.round(diasAbiertosValidos.reduce((a, b) => a + b, 0) / diasAbiertosValidos.length)
      : 0
  };
};

export const getStatusData = () => {
  const statusCount = documentosData.reduce((acc, doc) => {
    acc[doc.estatus] = (acc[doc.estatus] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return Object.entries(statusCount).map(([name, value]) => ({
    name,
    value,
    color: name === "Completado" ? "#4CAF50" : 
           name === "En proceso" ? "#FFC107" : 
           name === "Declinado" ? "#F44336" : "#2196F3"
  }));
};

export const getAreaData = () => {
  const areaCount = documentosData.reduce((acc, doc) => {
    const area = doc.area || "Sin área";
    acc[area] = (acc[area] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return Object.entries(areaCount).map(([name, value]) => ({
    name,
    value,
    color: `hsl(${Math.random() * 360}, 70%, 60%)`
  }));
};