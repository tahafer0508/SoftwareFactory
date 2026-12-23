import React from 'react';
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

export default function LeavesTable({ leaves, showUser = false }) {
  return (
    <div className="card">
      <h2>Liste des demandes</h2>
      <div className="table-wrapper">
        <table className="leaves-table">
          <thead>
            <tr>
              <th>ID</th>
              {showUser && <th>Utilisateur</th>}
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
                <td colSpan={showUser ? 8 : 7} style={{ textAlign: 'center' }}>
                  Aucune demande.
                </td>
              </tr>
            )}
            {leaves.map((leave) => (
              <tr key={leave.id}>
                <td>{leave.id}</td>
                {showUser && <td>{leave.user_id}</td>}
                <td>{formatDate(leave.start_date || leave.startDate)}</td>
                <td>{formatDate(leave.end_date || leave.endDate)}</td>
                <td>{leave.type}</td>
                <td>{leave.reason || '-'}</td>
                <td>
                  <span className={`status-pill status-${leave.status}`}>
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
