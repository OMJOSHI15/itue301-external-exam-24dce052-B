import { useAuth } from '../context/AuthContext.jsx';

// Lazy-loaded page (separate bundle chunk). Only role "doctor" can reach it.
export default function DoctorPanel() {
  const { user } = useAuth();
  return (
    <div className="panel">
      <h2>Doctor Panel</h2>
      <p>Welcome, {user?.name}.</p>
      <div className="placeholder">
        Status updates coming soon: move patients through booked → checked-in → in-consultation → completed
        (API ready: PATCH /api/v1/appointments/:id/status).
      </div>
    </div>
  );
}
