const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1';

// Small fetch wrapper: adds JSON + Bearer token, throws an Error carrying the HTTP status on failure
export async function api(path, { token, method = 'GET', body } = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.message || `Request failed (${res.status})`);
    err.status = res.status;
    throw err;
  }
  return data;
}

// Same fee rule as the server, used only for the live "Payable fee" preview
export const calcFee = (consultationFee, visitType) =>
  visitType === 'video' ? Math.round(consultationFee * 0.8) : consultationFee;

export const TIME_SLOTS = ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '12:00', '12:30'];
