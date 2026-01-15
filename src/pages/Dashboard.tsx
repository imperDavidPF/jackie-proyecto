import React from 'react';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import '../index.css';

import StatusChart from '../components/StatusChart';
import TimelineChart from '../components/TimelineChart';
import DocumentsTable from '../components/DocumentsTable';
import FilterBar from '../components/FilterBar';
import { getDashboardStats } from '../data/mockData';
import KpiCard from '../common/KpiCard';

const Dashboard: React.FC = () => {
  const stats = getDashboardStats();

  const handleFilterChange = (filters: any) => {
    console.log('Filtros aplicados:', filters);
    // Aquí implementarías la lógica de filtrado real
  };

  return (
    <div className="app">
      <Sidebar />
      <div className="main-content">
        <Header />
        <main className="container">
          <FilterBar onFilterChange={handleFilterChange} />
          
          <div className="kpi-grid">
            <KpiCard
              title="Total Documentos"
              value={stats.totalDocumentos}
              icon="📊"
              color="#2196F3"
            />
            <KpiCard
              title="Completados"
              value={stats.completados}
              icon="✅"
              color="#4CAF50"
              subtitle={`${stats.tasaCompletados}% del total`}
            />
            <KpiCard
              title="En Proceso"
              value={stats.enProceso}
              icon="⏳"
              color="#FFC107"
            />
            <KpiCard
              title="Declinados"
              value={stats.declinados}
              icon="❌"
              color="#F44336"
              subtitle={`Promedio: ${stats.promedioDiasAbiertos} días`}
            />
          </div>

          <div className="charts-grid">
            <StatusChart />
            <TimelineChart />
          </div>

          <div className="mt-4">
            <DocumentsTable />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;