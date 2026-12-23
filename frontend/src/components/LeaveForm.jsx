import React, { useState } from 'react';

const LEAVE_TYPES = ['CP', 'RTT', 'Sans solde', 'Maladie'];

export default function LeaveForm({ onCreated }) {
  const [form, setForm] = useState({
    startDate: '',
    endDate: '',
    type: LEAVE_TYPES[0],
    reason: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!form.startDate || !form.endDate || !form.type) {
      setError('Merci de renseigner les dates et le type de congé.');
      return;
    }

    if (form.endDate < form.startDate) {
      setError('La date de fin doit être postérieure à la date de début.');
      return;
    }

    try {
      setSubmitting(true);
      await onCreated(form);
      setForm({ startDate: '', endDate: '', type: LEAVE_TYPES[0], reason: '' });
    } catch (err) {
      const message = err?.response?.data?.message || 'Erreur lors de la création de la demande.';
      setError(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>Nouvelle demande de congé</h2>
      {error && <div className="alert alert-error">{error}</div>}
      <div className="form-row">
        <label htmlFor="startDate">Date de début</label>
        <input
          id="startDate"
          name="startDate"
          type="date"
          value={form.startDate}
          onChange={handleChange}
          required
        />
      </div>
      <div className="form-row">
        <label htmlFor="endDate">Date de fin</label>
        <input
          id="endDate"
          name="endDate"
          type="date"
          value={form.endDate}
          onChange={handleChange}
          required
        />
      </div>
      <div className="form-row">
        <label htmlFor="type">Type</label>
        <select id="type" name="type" value={form.type} onChange={handleChange} required>
          {LEAVE_TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>
      <div className="form-row">
        <label htmlFor="reason">Motif (optionnel)</label>
        <textarea id="reason" name="reason" value={form.reason} onChange={handleChange} rows={3} />
      </div>
      <div className="form-actions">
        <button type="submit" className="btn-primary" disabled={submitting}>
          {submitting ? 'Envoi en cours…' : 'Soumettre la demande'}
        </button>
      </div>
    </form>
  );
}
