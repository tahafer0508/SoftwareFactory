import React, { useEffect, useState } from 'react';
import { getAllLeaves, updateLeaveStatus } from '../api/leavesApi';
import AdminLeavesTable from '../components/AdminLeavesTable';

export default function AdminLeavesPage() {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadLeaves = async () => {
    try {
      setError('');
      setLoading(true);
      const data = await getAllLeaves();
      setLeaves(data);
    } catch (err) {
      const message = err?.response?.data?.message || 'Erreur lors du chargement des demandes.';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLeaves();
  }, []);

  const handleChangeStatus = async (id, status) => {
    const updated = await updateLeaveStatus(id, status);
    setLeaves((prev) => prev.map((l) => (l.id === updated.id ? updated : l)));
  };

  return (
    <div className="page">
      {error && (
        <div className="alert alert-error" style={{ marginBottom: 16 }}>
          {error}
        </div>
      )}
      {loading ? (
        <div className="card">Chargement…</div>
      ) : (
        <AdminLeavesTable leaves={leaves} onChangeStatus={handleChangeStatus} />
      )}
    </div>
  );
}
