// Presentational only: receives data + onCancel, never calls the API itself
const STATUS_COLORS = {
  booked: '#2563eb', // blue
  'checked-in': '#0d9488', // teal
  'in-consultation': '#ea580c', // orange
  completed: '#16a34a', // green
  cancelled: '#6b7280', // grey
};

// Dates are stored at midnight UTC, so read the UTC parts
const formatDate = (value) => {
  const d = new Date(value);
  const dd = String(d.getUTCDate()).padStart(2, '0');
  const mm = String(d.getUTCMonth() + 1).padStart(2, '0');
  return `${dd}/${mm}/${d.getUTCFullYear()}`;
};

export default function AppointmentCard({ appointmentNo, doctorName, date, timeSlot, visitType, status, fee, onCancel }) {
  return (
    <div className="card">
      <div className="card-head">
        <strong>{appointmentNo}</strong>
        <span className="badge" style={{ backgroundColor: STATUS_COLORS[status] }}>{status}</span>
        {visitType === 'video' && <span className="tag">VIDEO</span>}
      </div>
      <p><b>Doctor:</b> {doctorName}</p>
      <p><b>Date:</b> {formatDate(date)}</p>
      <p><b>Time slot:</b> {timeSlot}</p>
      <p><b>Visit type:</b> {visitType}</p>
      <p><b>Fee:</b> ₹{fee}</p>
      {status === 'booked' && (
        <button className="btn-danger" onClick={() => onCancel(appointmentNo)}>Cancel</button>
      )}
    </div>
  );
}
