import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { api, calcFee, TIME_SLOTS } from '../api.js';
import { AlertIcon, CalendarIcon, CheckIcon, ClinicIcon, VideoIcon } from '../components/Icons.jsx';

const initials = (name) => name.replace(/^Dr\.?\s*/i, '').split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase();
const formatLong = (iso) =>
  iso ? new Date(`${iso}T00:00:00`).toLocaleDateString('en-IN', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' }) : 'Pick a date';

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
  const [taken, setTaken] = useState([]); // "doctorId|date|slot" keys the server answered 409 for

  useEffect(() => {
    api('/doctors')
      .then((res) => setDoctors(res.data))
      .catch(() => setResult({ type: 'error', text: 'Unable to load doctors. Check that the API is running.' }))
      .finally(() => setLoadingDoctors(false));
  }, []);

  // Derived during render, NOT stored in state
  const selectedDoctor = doctors.find((d) => d._id === doctorId);
  const payableFee = selectedDoctor ? calcFee(selectedDoctor.consultationFee, visitType) : 0;
  const today = new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD
  const isTaken = (slot) => taken.includes(`${doctorId}|${date}|${slot}`);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setResult(null);
    setSubmitting(true);
    try {
      const res = await api('/appointments', { token, method: 'POST', body: { doctorId, date, timeSlot, visitType } });
      setTaken((t) => [...t, `${doctorId}|${date}|${timeSlot}`]); // the slot is now held, so block a duplicate press
      setResult({ type: 'success', text: res.data.appointmentNo });
    } catch (err) {
      if (err.status === 401) {
        logout();
        navigate('/');
        return;
      }
      if (err.status === 409) setTaken((t) => [...t, `${doctorId}|${date}|${timeSlot}`]);
      setResult({ type: 'error', text: err.message }); // e.g. 409 slot already taken
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="tb-page">
      <header className="tb-page-head">
        <div>
          <h1 className="tb-h1">Book an appointment</h1>
          <p className="tb-lede">Choose a doctor, a date and a 30-minute slot. The fee is confirmed by the clinic when you book.</p>
        </div>
      </header>

      <form className="tb-book" onSubmit={handleSubmit}>
        <div className="tb-book-steps">
          <fieldset className="tb-surface tb-step">
            <legend className="tb-step-title"><ClinicIcon /> Doctor</legend>
            {loadingDoctors ? (
              <div className="tb-skeleton-list" aria-busy="true"><span className="tb-sr">Loading doctors…</span><i /><i /><i /></div>
            ) : (
              <div className="tb-doctors" role="radiogroup">
                {doctors.map((d) => (
                  <label key={d._id} className={`tb-doctor${!d.isAvailable ? ' is-off' : ''}`}>
                    <input type="radio" name="doctor" value={d._id} checked={doctorId === d._id}
                      disabled={!d.isAvailable} onChange={(e) => setDoctorId(e.target.value)} required />
                    <span className="tb-avatar" aria-hidden="true">{initials(d.name)}</span>
                    <span className="tb-doctor-text">
                      <b>{d.name}</b>
                      <span>{d.specialization}</span>
                    </span>
                    <span className="tb-doctor-fee">
                      {d.isAvailable ? <span className="tb-num">₹{d.consultationFee}</span> : <span className="tb-off">Not available</span>}
                    </span>
                  </label>
                ))}
              </div>
            )}
          </fieldset>

          <fieldset className="tb-surface tb-step">
            <legend className="tb-step-title"><CalendarIcon /> Date and time</legend>
            <label className="tb-field tb-field-date">Date
              <input type="date" value={date} min={today} onChange={(e) => setDate(e.target.value)} required />
            </label>
            <div className="tb-slots" role="radiogroup" aria-label="Time slot">
              {TIME_SLOTS.map((s) => (
                <label key={s} className={`tb-slot${isTaken(s) ? ' is-taken' : ''}`}>
                  <input type="radio" name="slot" value={s} checked={timeSlot === s} onChange={(e) => setTimeSlot(e.target.value)} />
                  <span className="tb-slot-time">{s}</span>
                  <span className="tb-slot-state">{isTaken(s) ? 'Taken' : timeSlot === s ? 'Selected' : 'Open'}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="tb-surface tb-step">
            <legend className="tb-step-title"><VideoIcon /> Visit type</legend>
            <div className="tb-segment" role="radiogroup">
              <label><input type="radio" name="visit" value="in-person" checked={visitType === 'in-person'} onChange={(e) => setVisitType(e.target.value)} />
                <span>In-person</span></label>
              <label><input type="radio" name="visit" value="video" checked={visitType === 'video'} onChange={(e) => setVisitType(e.target.value)} />
                <span>Video <small>20% off</small></span></label>
            </div>
          </fieldset>
        </div>

        <aside className={`tb-summary${result?.type === 'success' ? ' is-issued' : ''}`} aria-live="polite" aria-label="Your token">
          <p className="tb-summary-time" key={timeSlot}>{timeSlot}</p>
          <dl className="tb-summary-facts">
            <div><dt>Doctor</dt><dd>{selectedDoctor ? selectedDoctor.name : 'Not selected'}</dd></div>
            <div><dt>Date</dt><dd>{formatLong(date)}</dd></div>
            <div><dt>Visit</dt><dd>{visitType === 'video' ? 'Video consultation' : 'In-person at clinic'}</dd></div>
          </dl>
          <p className="tb-fee">Payable fee: ₹{payableFee}</p>
          <button type="submit" className="tb-btn tb-btn-primary tb-btn-block" disabled={submitting || loadingDoctors || isTaken(timeSlot)}>
            {submitting ? 'Booking…' : 'Book appointment'}
          </button>

          {result?.type === 'success' && (
            <div className="tb-issued" role="status" key={result.text}>
              <span className="tb-issued-stamp"><CheckIcon size={14} /> Token issued</span>
              <span>Booked. Your appointment number is <b className="tb-mono">{result.text}</b>.</span>
              <Link to="/my-appointments">View my appointments</Link>
            </div>
          )}
          {result?.type === 'error' && (
            <p className="tb-alert tb-alert-error" role="alert"><AlertIcon size={16} />{result.text}</p>
          )}
        </aside>
      </form>
    </div>
  );
}
