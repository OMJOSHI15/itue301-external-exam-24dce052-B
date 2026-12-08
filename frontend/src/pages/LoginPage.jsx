import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { api, TIME_SLOTS } from '../api.js';
import { AlertIcon, CheckIcon, ClockIcon, VideoIcon, ClinicIcon } from '../components/Icons.jsx';

export default function LoginPage() {
  const { token, user, role, login } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const switchMode = (next) => { setMode(next); setMessage(null); };

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(null);
    setLoading(true);
    try {
      if (mode === 'register') {
        await api('/auth/register', { method: 'POST', body: form });
        setMode('login');
        setMessage({ type: 'success', text: 'Account created. Log in with your email and password.' });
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
    return (
      <section className="tb-surface tb-narrow">
        <h1 className="tb-h1">You're signed in</h1>
        <p className="tb-lede">Signed in as <b>{user?.name}</b>.</p>
        <Link className="tb-btn tb-btn-primary" to={role === 'doctor' ? '/doctor' : '/my-appointments'}>
          {role === 'doctor' ? 'Open Doctor Panel' : 'View my appointments'}
        </Link>
      </section>
    );
  }

  return (
    <div className="tb-login">
      <section className="tb-board" aria-label="Today's consultation slots">
        <h1 className="tb-board-title">One slot.<br />One patient.</h1>
        <p className="tb-board-copy">
          Book a consultation at MediSlot and hold your token. Once a doctor's slot is taken, nobody else can book it.
        </p>
        <ul className="tb-board-facts">
          <li><ClinicIcon size={18} /><span><b>Clash-proof slots</b>A held slot returns "already booked" to anyone else.</span></li>
          <li><VideoIcon size={18} /><span><b>In-person or video</b>Video consultations cost 20% less.</span></li>
          <li><ClockIcon size={18} /><span><b>Track every visit</b>Booked, checked-in, in consultation, completed.</span></li>
        </ul>
        <ul className="tb-board-slots">
          {TIME_SLOTS.map((s) => <li key={s}>{s}</li>)}
        </ul>
        <p className="tb-board-foot">Consultations 09:00–12:30 · 30-minute slots · Video visits 20% off</p>
      </section>

      <section className="tb-surface tb-auth">
        <div className="tb-tabs" role="tablist" aria-label="Account">
          <button type="button" role="tab" aria-selected={mode === 'login'} onClick={() => switchMode('login')}>Log in</button>
          <button type="button" role="tab" aria-selected={mode === 'register'} onClick={() => switchMode('register')}>New patient</button>
        </div>
        <h2 className="tb-h2">{mode === 'login' ? 'Log in' : 'Create a patient account'}</h2>
        <p className="tb-muted">{mode === 'login' ? 'Use the email you registered with.' : 'You can book as soon as your account exists.'}</p>
        <form onSubmit={handleSubmit} className="tb-form">
          {mode === 'register' && (
            <>
              <label className="tb-field">Full name<input name="name" value={form.name} onChange={update} autoComplete="name" required /></label>
              <label className="tb-field">Mobile number
                <input name="phone" value={form.phone} onChange={update} inputMode="numeric" pattern="\d{10}" placeholder="10 digits" autoComplete="tel" required />
              </label>
            </>
          )}
          <label className="tb-field">Email<input type="email" name="email" value={form.email} onChange={update} autoComplete="email" required /></label>
          <label className="tb-field">Password
            <span className="tb-pw">
              <input type={showPassword ? 'text' : 'password'} name="password" value={form.password} onChange={update} minLength={6}
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'} required />
              <button type="button" className="tb-pw-toggle" onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? 'Hide' : 'Show'}</button>
            </span>
          </label>
          <button type="submit" className="tb-btn tb-btn-primary tb-btn-block" disabled={loading}>
            {loading ? 'Please wait…' : mode === 'login' ? 'Log in' : 'Create account'}
          </button>
        </form>
        {message && (
          <p className={`tb-alert tb-alert-${message.type}`} role={message.type === 'error' ? 'alert' : 'status'}>
            {message.type === 'error' ? <AlertIcon size={16} /> : <CheckIcon size={16} />}{message.text}
          </p>
        )}
      </section>
    </div>
  );
}
