const TIME_SLOTS = ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '12:00', '12:30'];
const VISIT_TYPES = ['in-person', 'video'];
const STATUSES = ['booked', 'checked-in', 'in-consultation', 'completed', 'cancelled'];
// Forward-only order used by PATCH /appointments/:id/status
const STATUS_FLOW = ['booked', 'checked-in', 'in-consultation', 'completed'];

// Fee rule: full consultationFee, or 80% (rounded to nearest rupee) for a video visit
const calcFee = (consultationFee, visitType) =>
  visitType === 'video' ? Math.round(consultationFee * 0.8) : consultationFee;

// Store dates at midnight UTC so two bookings on the same day compare equal
const toUtcMidnight = (value) => {
  const d = new Date(value);
  return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
};

module.exports = { TIME_SLOTS, VISIT_TYPES, STATUSES, STATUS_FLOW, calcFee, toUtcMidnight };
