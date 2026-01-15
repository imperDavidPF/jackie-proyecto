import React from 'react';
import '../index.css';



const Sidebar: React.FC = () => {
  const menuItems = [
    { icon: '📊', label: 'Dashboard', active: true },
    { icon: '📄', label: 'Documentos' },
    { icon: '📈', label: 'Analítica' },
    { icon: '⚙️', label: 'Configuración' },
    { icon: '👥', label: 'Usuarios' },
    { icon: '📋', label: 'Reportes' },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2 className="sidebar-title">Gestión Documental</h2>
      </div>
      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <a
            key={item.label}
            href="#"
            className={`nav-item ${item.active ? 'active' : ''}`}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </a>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;