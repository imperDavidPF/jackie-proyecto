import React from 'react';
import '../index.css';


import { documentosData } from '../data/mockData';

const TimelineChart: React.FC = () => {
  // Agrupar por mes
  const monthlyData = documentosData.reduce((acc, doc) => {
    const month = doc.fechaEnvio.toLocaleDateString('es-ES', { month: 'short' });
    const year = doc.fechaEnvio.getFullYear();
    const key = `${month} ${year}`;
    
    if (!acc[key]) {
      acc[key] = {
        month: key,
        Completado: 0,
        'En proceso': 0,
        Declinado: 0
      };
    }
    
    acc[key][doc.estatus]++;
    return acc;
  }, {} as Record<string, any>);

  const data = Object.values(monthlyData);
  const maxValue = Math.max(...data.map(d => 
    (d.Completado || 0) + (d['En proceso'] || 0) + (d.Declinado || 0)
  ));

  const colors = {
    'Completado': '#4CAF50',
    'En proceso': '#FFC107',
    'Declinado': '#F44336'
  };

  return (
    <div className="chart-container">
      <div className="chart-header">
        <h3 className="chart-title">Evolución Temporal</h3>
      </div>
      <div className="chart-wrapper">
        <div className="timeline-chart">
          <div className="bar-chart">
            {data.map((item, index) => (
              <div key={index} className="bar-group">
                <div className="bar-stack" style={{ height: '100%' }}>
                  {['Declinado', 'En proceso', 'Completado'].map((status) => {
                    const value = item[status] || 0;
                    const height = maxValue > 0 ? (value / maxValue) * 100 : 0;
                    
                    return (
                      <div
                        key={status}
                        className="bar-segment"
                        style={{
                          height: `${height}%`,
                          backgroundColor: colors[status as keyof typeof colors],
                          minHeight: value > 0 ? '2px' : '0'
                        }}
                        title={`${status}: ${value}`}
                      />
                    );
                  })}
                </div>
                <div className="bar-label">{item.month}</div>
              </div>
            ))}
          </div>
          <div className="x-axis">
            <div className="x-tick">Inicio</div>
            <div className="x-tick">Medio</div>
            <div className="x-tick">Fin</div>
          </div>
          <div className="legend" style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
            {Object.entries(colors).map(([status, color]) => (
              <div key={status} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <div style={{ width: '12px', height: '12px', backgroundColor: color }} />
                <span style={{ fontSize: '0.875rem' }}>{status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TimelineChart;