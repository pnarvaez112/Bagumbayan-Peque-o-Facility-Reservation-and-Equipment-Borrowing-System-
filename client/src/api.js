const API = "http://localhost:3000/api";

async function request(url, options) {
  const res = await fetch(url, options);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.status === 204 ? null : res.json();
}

export const getReservations = () => request(`${API}/reservations`);
export const deleteReservation = (id) => request(`${API}/reservations/${id}`, { method: "DELETE" });