import { useEffect, useState } from "react";
import { getReservations, deleteReservation } from "./api.js";
import ReservationTable from "./components/ReservationTable.jsx";

export default function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    getReservations()
      .then((data) => setItems(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  async function handleDelete(id) {
    try {
      await deleteReservation(id);
      setItems(items.filter((item) => item.reservation_id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  const shown = items.filter((item) =>
    item.purpose.toLowerCase().includes(search.toLowerCase()) ||
    item.resident_name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <div className="container"><p>Loading reservations...</p></div>;
  if (error) return <div className="container"><p style={{ color: "red" }}>Error: {error}</p></div>;

  return (
    <div className="container" style={{ marginTop: "20px" }}>
      <h1>Barangay Reservations</h1>
      <div style={{ marginBottom: "1rem" }}>
        <input
          type="search"
          placeholder="Search purpose or resident..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ padding: "8px", width: "100%", maxWidth: "300px", border: "1px solid #ccc", borderRadius: "8px" }}
        />
      </div>
      <ReservationTable items={shown} onDelete={handleDelete} />
    </div>
  );
}