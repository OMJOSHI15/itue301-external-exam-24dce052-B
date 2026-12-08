import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { api, calcFee, TIME_SLOTS } from '../api.js';

export default function BookAppointmentPage() {
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  const [doctors, setDoctors] = useState([]);
  const [loadingDoctors, setLoadingDoctors] = useState(true);
  // Controlled inputs
  const [doctorId, setDoctorId] = useState('');
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[0]);
  const [visitType, setVisitType] = useState('in-person');
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);

  useEffect(() => {
    api('/doctors')
      .then((res) => setDoctors(res.data))
      .catch(() => setResult({ type: 'error', text: 'Unable to load doctors.' }))
      .finally(() => setLoadingDoctors(false));
  }, []);

  // Derived during render, NOT stored in state
  const selectedDoctor = doctors.find((d) => d._id === doctorId);
  const payableFee = selectedDoctor ? calcFee(selectedDoctor.consultationFee, visitType) : 0;
  const today = new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD

  const handleSubmit = async (e) => {
    e.preventDefault();
    setResult(null);
    setSubmitting(true);
    try {
      const res = await api('/appointments', { token, method: 'POST', body: { doctorId, date, timeSlot, visitType } });
      setResult({ type: 'success', text: `Booked! Your appointment number is ${res.data.appointmentNo}` });
    } catch (err) {
      if (err.status === 401) {
        logout();
        navigate('/');
        return;
      }
      setResult({ type: 'error', text: err.message }); // e.g. 409 slot already taken
    } finally {
      setSubmitting(false);
    }
  };

  if (loadingDoctors) return <p className="loading">Loading doctors…</p>;

  return (
    <div className="panel narrow">
      <h2>Book an Appointment</h2>
      <form onSubmit={handleSubmit} className="form">
        <label>
          Doctor
          <select value={doctorId} onChange={(e) => setDoctorId(e.target.value)} required>
            <option value="">-- Select a doctor --</option>
            {doctors.map((d) => (
              <option key={d._id} value={d._id} disabled={!d.isAvailable}>
                {d.name} ({d.specialization}) - ₹{d.consultationFee}{d.isAvailable ? '' : ' - unavailable'}
              </option>
            ))}
          </select>
        </label>
        <label>
          Date
          <input type="date" value={date} min={today} onChange={(e) => setDate(e.target.value)} required />
        </label>
        <label>
          Time slot
          <select value={timeSlot} onChange={(e) => setTimeSlot(e.target.value)}>
            {TIME_SLOTS.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </label>
        <label>
          Visit type
          <select value={visitType} onChange={(e) => setVisitType(e.target.value)}>
            <option value="in-person">In-person</option>
            <option value="video">Video (20% off)</option>
          </select>
        </label>
        <p className="fee">Payable fee: ₹{payableFee}</p>
        <button type="submit" disabled={submitting}>{submitting ? 'Booking…' : 'Book Appointment'}</button>
      </form>
      {result && <p className={result.type}>{result.text}</p>}
    </div>
  );
}
