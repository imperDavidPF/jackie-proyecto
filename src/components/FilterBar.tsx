import React, { useState } from 'react';
import '../index.css';



interface FilterBarProps {
  onFilterChange: (filters: any) => void;
}

const FilterBar: React.FC<FilterBarProps> = ({ onFilterChange }) => {
  const [selectedStatus, setSelectedStatus] = useState<string[]>([]);
  const [selectedArea, setSelectedArea] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const statusOptions = ['Completado', 'En proceso', 'Declinado', 'En actualización'];
  const areaOptions = [
    { value: 'all', label: 'Todas las áreas' },
    { value: 'Comercial', label: 'Comercial' },
    { value: 'Mejora Continua', label: 'Mejora Continua' },
    { value: 'EHS', label: 'EHS' },
    { value: 'Marketing', label: 'Marketing' },
    { value: 'Logística', label: 'Logística' },
    { value: 'Capital Humano', label: 'Capital Humano' }
  ];

  const handleStatusChange = (status: string) => {
    const newStatus = selectedStatus.includes(status)
      ? selectedStatus.filter(s => s !== status)
      : [...selectedStatus, status];
    
    setSelectedStatus(newStatus);
    onFilterChange({ status: newStatus, area: selectedArea, search: searchTerm });
  };

  const handleAreaChange = (area: string) => {
    setSelectedArea(area);
    onFilterChange({ status: selectedStatus, area, search: searchTerm });
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const term = e.target.value;
    setSearchTerm(term);
    onFilterChange({ status: selectedStatus, area: selectedArea, search: term });
  };

  const removeStatus = (status: string) => {
    const newStatus = selectedStatus.filter(s => s !== status);
    setSelectedStatus(newStatus);
    onFilterChange({ status: newStatus, area: selectedArea, search: searchTerm });
  };

  return (
    <div className="filter-bar">
      <div className="filter-content">
        <div className="filter-group">
          <span className="filter-label">Filtrar por:</span>
          <div className="filter-select-wrapper">
            <select
              className="filter-select"
              value={selectedArea}
              onChange={(e) => handleAreaChange(e.target.value)}
            >
              {areaOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="filter-group">
          <span className="filter-label">Estatus:</span>
          <div className="filter-chips">
            {selectedStatus.length === 0 && (
              <span style={{ color: '#999', fontSize: '0.875rem' }}>
                Todos los estatus
              </span>
            )}
            {selectedStatus.map(status => (
              <div key={status} className="filter-chip">
                <span>{status}</span>
                <button
                  className="filter-chip-remove"
                  onClick={() => removeStatus(status)}
                >
                  ×
                </button>
              </div>
            ))}
          </div>
          <select
            className="filter-select"
            multiple
            value={selectedStatus}
            onChange={(e) => {
              const selected = Array.from(e.target.selectedOptions, option => option.value);
              setSelectedStatus(selected);
              onFilterChange({ status: selected, area: selectedArea, search: searchTerm });
            }}
            style={{ display: 'none' }}
          >
            {statusOptions.map(status => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
          <div className="filter-dropdown">
            {statusOptions.map(status => (
              <label key={status} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <input
                  type="checkbox"
                  checked={selectedStatus.includes(status)}
                  onChange={() => handleStatusChange(status)}
                />
                <span>{status}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="filter-search">
          <input
            type="text"
            className="search-input"
            placeholder="Buscar documento..."
            value={searchTerm}
            onChange={handleSearchChange}
          />
        </div>
      </div>
    </div>
  );
};

export default FilterBar;