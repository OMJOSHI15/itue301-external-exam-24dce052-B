import { useAuth } from '../context/AuthContext.jsx';
import { ClockIcon } from '../components/Icons.jsx';

// Lazy-loaded page (separate bundle chunk). Only role "doctor" can reach it.
export default function DoctorPanel() {
  const { user } = useAuth();
  return (
    <div className="tb-page">
      <header className="tb-page-head">
        <div>
          <h1 className="tb-h1">Doctor Panel</h1>
          <p className="tb-lede">Signed in as {user?.name}.</p>
        </div>
      </header>
      <section className="tb-surface tb-placeholder">
        <ClockIcon size={22} />
        <div>
          <h2 className="tb-h2">Status updates</h2>
          <p className="tb-muted">
            Moving patients through booked → checked-in → in-consultation → completed will live here.
            The API is ready: <code>PATCH /api/v1/appointments/:id/status</code>.
          </p>
        </div>
      </section>
    </div>
  );
}
