const API = (import.meta.env.VITE_API_URL || "http://localhost:3000") + "/api";

async function request(url, options) {
  const res = await fetch(url, options);
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.errors ? body.errors[0] : (body.error || `HTTP ${res.status}`));
  }
  return res.status === 204 ? null : res.json();
}

export const getReservations = () => request(`${API}/reservations`);
export const deleteReservation = (id) => request(`${API}/reservations/${id}`, { method: "DELETE" });

// New routes for Week 17
export const getFacilities = () => request(`${API}/facilities`);
export const getResidents = () => request(`${API}/residents`);
export const createReservation = (data) => request(`${API}/reservations`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
export const updateReservation = (id, data) => request(`${API}/reservations/${id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });