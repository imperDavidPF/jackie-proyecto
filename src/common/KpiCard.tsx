import React from 'react';
import '../index.css';


interface KpiCardProps {
  title: string;
  value: string | number;
  icon: string;
  color: string;
  subtitle?: string;
}

const KpiCard: React.FC<KpiCardProps> = ({ title, value, icon, color, subtitle }) => {
  return (
    <div className="kpi-card">
      <div className="kpi-content">
        <div className="kpi-info">
          <div className="kpi-title">{title}</div>
          <div className="kpi-value">{value}</div>
          {subtitle && <div className="kpi-subtitle">{subtitle}</div>}
        </div>
        <div className="kpi-icon" style={{ backgroundColor: `${color}15`, color }}>
          {icon}
        </div>
      </div>
    </div>
  );
};

export default KpiCard;