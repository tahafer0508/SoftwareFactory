import React, { useEffect, useState } from 'react';
import { createLeave, getMyLeaves } from '../api/leavesApi';
import LeaveForm from '../components/LeaveForm';
import LeavesTable from '../components/LeavesTable';

export default function MyLeavesPage() {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadLeaves = async () => {
    try {
      setError('');
      setLoading(true);
      const data = await getMyLeaves();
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

  const handleCreated = async (payload) => {
    const created = await createLeave(payload);
    setLeaves((prev) => [created, ...prev]);
  };

  return (
    <div className="page">
      <LeaveForm onCreated={handleCreated} />
      {error && (
        <div className="alert alert-error" style={{ marginTop: 16 }}>
          {error}
        </div>
      )}
      {loading ? <div className="card">Chargement…</div> : <LeavesTable leaves={leaves} />}
    </div>
  );
}
