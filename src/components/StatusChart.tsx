import React from 'react';
import '../index.css';


import { getStatusData } from '../data/mockData';

const StatusChart: React.FC = () => {
  const data = getStatusData();
  const total = data.reduce((sum, item) => sum + item.value, 0);
  
  let cumulativeAngle = 0;
  const segments = data.map((item) => {
    const percentage = item.value / total;
    const angle = percentage * 360;
    const segment = {
      ...item,
      startAngle: cumulativeAngle,
      endAngle: cumulativeAngle + angle,
      percentage: (percentage * 100).toFixed(1)
    };
    cumulativeAngle += angle;
    return segment;
  });

  return (
    <div className="chart-container">
      <div className="chart-header">
        <h3 className="chart-title">Distribución por Estatus</h3>
      </div>
      <div className="chart-wrapper">
        <div className="status-chart">
          <div className="pie-chart">
            {segments.map((segment, index) => (
              <div
                key={segment.name}
                className="pie-segment"
                style={{
                  backgroundColor: segment.color,
                  clipPath: `conic-gradient(${segment.color} 0% ${segment.percentage}%, transparent ${segment.percentage}% 100%)`,
                  transform: `rotate(${segment.startAngle}deg)`
                }}
              />
            ))}
          </div>
          <div className="chart-legend">
            {segments.map((segment) => (
              <div key={segment.name} className="legend-item">
                <div 
                  className="legend-color" 
                  style={{ backgroundColor: segment.color }}
                />
                <span className="legend-label">{segment.name}</span>
                <span className="legend-value">
                  {segment.value} ({segment.percentage}%)
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatusChart;