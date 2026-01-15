import React, { useState } from 'react';
import '../index.css';


import { documentosData } from '../data/mockData';

const DocumentsTable: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);

  const totalPages = Math.ceil(documentosData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = documentosData.slice(startIndex, startIndex + itemsPerPage);

  const formatDate = (date: Date | null) => {
    if (!date) return '-';
    return date.toLocaleDateString('es-ES');
  };

  const getStatusClass = (status: string) => {
    switch (status) {
      case 'Completado': return 'completed';
      case 'En proceso': return 'in-progress';
      case 'Declinado': return 'declined';
      default: return '';
    }
  };

  const getDaysClass = (days: number | null) => {
    if (!days || days > 1000) return '';
    return days > 30 ? 'delayed' : 'normal';
  };

  return (
    <div className="table-container">
      <div className="table-header">
        <h3 className="table-title">Lista de Documentos</h3>
      </div>
      <div className="table-scroll">
        <table className="table">
          <thead>
            <tr>
              <th>Documento</th>
              <th>Firmante</th>
              <th>Fecha Envío</th>
              <th>Fecha Firma</th>
              <th>Estatus</th>
              <th>Días Abiertos</th>
              <th>Responsable</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {currentItems.map((doc) => (
              <tr key={doc.id}>
                <td style={{ fontWeight: 500 }}>{doc.nombre}</td>
                <td>{doc.firmanteActual}</td>
                <td>{formatDate(doc.fechaEnvio)}</td>
                <td>{formatDate(doc.fechaFirma)}</td>
                <td>
                  <span className={`status-badge ${getStatusClass(doc.estatus)}`}>
                    {doc.estatus}
                  </span>
                </td>
                <td>
                  {doc.diasAbiertos && doc.diasAbiertos < 1000 ? (
                    <span className={`days-badge ${getDaysClass(doc.diasAbiertos)}`}>
                      {doc.diasAbiertos} días
                    </span>
                  ) : '-'}
                </td>
                <td>{doc.responsableCapacitacion || '-'}</td>
                <td>
                  <div className="table-actions">
                    <button className="action-button" title="Ver detalles">
                      👁️
                    </button>
                    <button className="action-button" title="Editar">
                      ✏️
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="table-pagination">
        <div className="pagination-info">
          Mostrando {startIndex + 1}-{Math.min(startIndex + itemsPerPage, documentosData.length)} de {documentosData.length} documentos
        </div>
        <div className="pagination-controls">
          <button
            className="pagination-button"
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
          >
            Anterior
          </button>
          <span className="pagination-page">
            Página {currentPage} de {totalPages}
          </span>
          <button
            className="pagination-button"
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
          >
            Siguiente
          </button>
        </div>
      </div>
    </div>
  );
};

export default DocumentsTable;