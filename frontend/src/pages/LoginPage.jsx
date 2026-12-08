import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { api } from '../api.js';

export default function LoginPage() {
  const { token, user, login } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(false);

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(null);
    setLoading(true);
    try {
      if (mode === 'register') {
        await api('/auth/register', { method: 'POST', body: form });
        setMode('login');
        setMessage({ type: 'success', text: 'Registered! Please log in.' });
      } else {
        const data = await api('/auth/login', { method: 'POST', body: { email: form.email, password: form.password } });
        login(data.token, data.user);
        navigate(data.user.role === 'doctor' ? '/doctor' : '/my-appointments');
      }
    } catch (err) {
      setMessage({ type: 'error', text: err.message });
    } finally {
      setLoading(false);
    }
  };

  if (token) {
    return <p>You are logged in as <b>{user?.name}</b>. Use the menu above.</p>;
  }

  return (
    <div className="panel narrow">
      <h2>{mode === 'login' ? 'Login' : 'Register as a patient'}</h2>
      <form onSubmit={handleSubmit} className="form">
        {mode === 'register' && (
          <>
            <label>Name <input name="name" value={form.name} onChange={update} required /></label>
            <label>Phone (10 digits) <input name="phone" value={form.phone} onChange={update} pattern="\d{10}" required /></label>
          </>
        )}
        <label>Email <input type="email" name="email" value={form.email} onChange={update} required /></label>
        <label>Password <input type="password" name="password" value={form.password} onChange={update} minLength={6} required /></label>
        <button type="submit" disabled={loading}>{loading ? 'Please wait…' : mode === 'login' ? 'Login' : 'Register'}</button>
      </form>
      {message && <p className={message.type}>{message.text}</p>}
      <button className="btn-link" onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); setMessage(null); }}>
        {mode === 'login' ? 'New patient? Register' : 'Already registered? Login'}
      </button>
    </div>
  );
}
