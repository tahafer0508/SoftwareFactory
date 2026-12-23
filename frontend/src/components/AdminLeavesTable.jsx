import React, { useState } from 'react';
import dayjs from 'dayjs';

function formatDate(date) {
  if (!date) return '';
  return dayjs(date).format('DD/MM/YYYY');
}

function statusLabel(status) {
  switch (status) {
    case 'approved':
      return 'Approuvée';
    case 'refused':
      return 'Refusée';
    case 'pending':
    default:
      return 'En attente';
  }
}

const STATUS_OPTIONS = [
  { value: 'pending', label: 'En attente' },
  { value: 'approved', label: 'Approuvée' },
  { value: 'refused', label: 'Refusée' },
];

export default function AdminLeavesTable({ leaves, onChangeStatus }) {
  const [updatingId, setUpdatingId] = useState(null);
  const [error, setError] = useState('');

  const handleChange = async (id, newStatus) => {
    setError('');
    try {
      setUpdatingId(id);
      await onChangeStatus(id, newStatus);
    } catch (err) {
      const message = err?.response?.data?.message || 'Erreur lors de la mise à jour du statut.';
      setError(message);
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="card">
      <h2>Gestion des demandes</h2>
      {error && <div className="alert alert-error">{error}</div>}
      <div className="table-wrapper">
        <table className="leaves-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Utilisateur</th>
              <th>Début</th>
              <th>Fin</th>
              <th>Type</th>
              <th>Motif</th>
              <th>Statut</th>
              <th>Créée le</th>
            </tr>
          </thead>
          <tbody>
            {leaves.length === 0 && (
              <tr>
                <td colSpan={8} style={{ textAlign: 'center' }}>
                  Aucune demande.
                </td>
              </tr>
            )}
            {leaves.map((leave) => (
              <tr key={leave.id}>
                <td>{leave.id}</td>
                <td>{leave.user_id}</td>
                <td>{formatDate(leave.start_date || leave.startDate)}</td>
                <td>{formatDate(leave.end_date || leave.endDate)}</td>
                <td>{leave.type}</td>
                <td>{leave.reason || '-'}</td>
                <td>
                  <select
                    value={leave.status}
                    onChange={(e) => handleChange(leave.id, e.target.value)}
                    disabled={updatingId === leave.id}
                  >
                    {STATUS_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  <span className={`status-pill status-${leave.status}`} style={{ marginLeft: 8 }}>
                    {statusLabel(leave.status)}
                  </span>
                </td>
                <td>{formatDate(leave.created_at || leave.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
