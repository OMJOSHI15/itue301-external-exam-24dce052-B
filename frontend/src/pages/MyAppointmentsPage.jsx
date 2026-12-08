import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { api } from '../api.js';
import AppointmentCard from '../components/AppointmentCard.jsx';
import { AlertIcon, PlusIcon } from '../components/Icons.jsx';

const STATUS_OPTIONS = ['All', 'booked', 'checked-in', 'in-consultation', 'completed', 'cancelled'];
const TYPE_OPTIONS = ['All', 'in-person', 'video'];

export default function MyAppointmentsPage() {
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [status, setStatus] = useState('All');
  const [type, setType] = useState('All');

  const handleUnauthorized = () => {
    logout();
    navigate('/');
  };

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api('/appointments/my', { token });
        setAppointments(res.data);
      } catch (err) {
        if (err.status === 401) return handleUnauthorized();
        setError('Unable to load your appointments. Please try again.');
      } finally {
        setLoading(false);
      }
    };
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  // Card gives us appointmentNo; find the _id, call the API, replace that one item (no re-fetch)
  const handleCancel = async (appointmentNo) => {
    const target = appointments.find((a) => a.appointmentNo === appointmentNo);
    if (!target) return;
    try {
      const res = await api(`/appointments/${target._id}/cancel`, { token, method: 'PATCH' });
      setAppointments((prev) => prev.map((a) => (a._id === res.data._id ? res.data : a)));
    } catch (err) {
      if (err.status === 401) return handleUnauthorized();
      setError(err.message);
    }
  };

  // Both filters combine on the already-fetched array, no new request
  const visible = appointments.filter(
    (a) => (status === 'All' || a.status === status) && (type === 'All' || a.visitType === type)
  );
  const filtered = status !== 'All' || type !== 'All';

  return (
    <div className="tb-page">
      <header className="tb-page-head">
        <div>
          <h1 className="tb-h1">My appointments</h1>
          <p className="tb-lede">Every slot you hold, newest first. You can cancel a booking until you're checked in.</p>
        </div>
        <Link to="/book" className="tb-btn tb-btn-primary"><PlusIcon size={16} /> Book appointment</Link>
      </header>

      <div className="tb-toolbar">
        <label className="tb-field tb-field-inline">Status
          <select value={status} onChange={(e) => setStatus(e.target.value)} disabled={loading}>
            {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </label>
        <label className="tb-field tb-field-inline">Visit type
          <select value={type} onChange={(e) => setType(e.target.value)} disabled={loading}>
            {TYPE_OPTIONS.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </label>
        <span className="tb-count tb-num">{loading ? '…' : `${visible.length} of ${appointments.length} shown`}</span>
      </div>

      {loading ? (
        <div className="tb-skeleton-list tb-skeleton-appts" aria-busy="true">
          <span className="tb-sr">Loading your appointments…</span><i /><i /><i />
        </div>
      ) : error ? (
        <p className="tb-alert tb-alert-error" role="alert"><AlertIcon size={16} />{error}</p>
      ) : visible.length === 0 ? (
        <div className="tb-empty">
          {filtered ? (
            <>
              <h2 className="tb-h2">No appointments match these filters</h2>
              <p className="tb-muted">Try a different status or visit type.</p>
              <button type="button" className="tb-btn tb-btn-secondary" onClick={() => { setStatus('All'); setType('All'); }}>Clear filters</button>
            </>
          ) : (
            <>
              <h2 className="tb-h2">No appointments yet</h2>
              <p className="tb-muted">Pick a doctor, a date and a slot. Your token will appear here.</p>
              <Link to="/book" className="tb-btn tb-btn-primary"><PlusIcon size={16} /> Book your first appointment</Link>
            </>
          )}
        </div>
      ) : (
        <div className="tb-appt-list">
          {visible.map((a) => (
            <AppointmentCard
              key={a._id}
              appointmentNo={a.appointmentNo}
              doctorName={a.doctorId?.name || 'Unknown doctor'}
              specialization={a.doctorId?.specialization}
              date={a.date}
              timeSlot={a.timeSlot}
              visitType={a.visitType}
              status={a.status}
              fee={a.fee}
              onCancel={handleCancel}
            />
          ))}
        </div>
      )}
    </div>
  );
}
