import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../state/AuthContext';

export default function LoginPage() {
  const [username, setUsername] = useState('user1');
  const [role, setRole] = useState('user');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    login(username, role);
    if (role === 'admin') {
      navigate('/admin', { replace: true });
    } else {
      navigate('/', { replace: true });
    }
  };

  return (
    <div className="auth-page">
      <form className="card auth-card" onSubmit={handleSubmit}>
        <h1>Connexion</h1>
        <p className="muted">
          Cette application suppose une authentification externe. Utilisez ce formulaire pour simuler un
          utilisateur et générer un jeton envoyé dans l&apos;en-tête Authorization.
        </p>
        <div className="form-row">
          <label htmlFor="username">Nom d&apos;utilisateur</label>
          <input
            id="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>
        <div className="form-row">
          <label htmlFor="role">Rôle</label>
          <select id="role" value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="user">Utilisateur</option>
            <option value="admin">Administrateur</option>
          </select>
        </div>
        <div className="form-actions">
          <button type="submit" className="btn-primary">
            Se connecter
          </button>
        </div>
      </form>
    </div>
  );
}
