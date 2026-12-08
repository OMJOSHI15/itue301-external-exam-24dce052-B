import { VideoIcon } from './Icons.jsx';

// Presentational only: receives data + onCancel, never calls the API itself
const STATUS_COLORS = {
  booked: '#1D5FD1', // blue
  'checked-in': '#0E7C74', // teal
  'in-consultation': '#C2560C', // orange
  completed: '#16803C', // green
  cancelled: '#6B7480', // grey
};

// Dates are stored at midnight UTC, so read the UTC parts
const formatDate = (value) => {
  const d = new Date(value);
  const dd = String(d.getUTCDate()).padStart(2, '0');
  const mm = String(d.getUTCMonth() + 1).padStart(2, '0');
  return `${dd}/${mm}/${d.getUTCFullYear()}`;
};

export default function AppointmentCard({
  appointmentNo, doctorName, specialization, date, timeSlot, visitType, status, fee, onCancel,
}) {
  return (
    <article className={`tb-appt${status === 'cancelled' ? ' is-cancelled' : ''}`}>
      <div className="tb-token" aria-label={`Slot ${timeSlot} on ${formatDate(date)}`}>
        <span className="tb-token-time">{timeSlot}</span>
        <span className="tb-token-date">{formatDate(date)}</span>
      </div>

      <div className="tb-appt-main">
        <h3 className="tb-appt-doctor">{doctorName}</h3>
        <p className="tb-appt-meta">
          {specialization && <span>{specialization}</span>}
          <span className="tb-mono">{appointmentNo}</span>
        </p>
      </div>

      <dl className="tb-appt-facts">
        <div><dt>Visit</dt><dd className="tb-visit">{visitType === 'video' ? 'Video' : 'In-person'}
          {visitType === 'video' && <span className="tb-tag"><VideoIcon size={12} />VIDEO</span>}</dd></div>
        <div><dt>Fee</dt><dd className="tb-num">₹{fee}</dd></div>
      </dl>

      <div className="tb-appt-actions">
        <span className="tb-pill" style={{ backgroundColor: STATUS_COLORS[status] }}>{status}</span>
        {status === 'booked' && (
          <button type="button" className="tb-btn tb-btn-danger" onClick={() => onCancel(appointmentNo)}>
            Cancel
          </button>
        )}
      </div>
    </article>
  );
}
