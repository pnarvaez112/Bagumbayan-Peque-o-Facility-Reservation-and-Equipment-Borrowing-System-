import { useEffect, useState } from "react";
import { getReservations, deleteReservation, getFacilities, getResidents, createReservation, updateReservation } from "./api.js";
import ReservationTable from "./components/ReservationTable.jsx";
import ReservationForm from "./components/ReservationForm.jsx";

export default function App() {
  const [items, setItems] = useState([]);
  const [residents, setResidents] = useState([]);
  const [facilities, setFacilities] = useState([]);
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  
  // Form state
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  // Load data when page opens
  useEffect(() => {
    Promise.all([getReservations(), getResidents(), getFacilities()])
      .then(([resData, resList, facList]) => {
        setItems(resData);
        setResidents(resList);
        setFacilities(facList);
      })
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

  async function handleSave(formData) {
    try {
      if (editingItem) {
        // Update
        const updated = await updateReservation(editingItem.reservation_id, formData);
        // Refresh the list from server to get the joined names
        const freshData = await getReservations();
        setItems(freshData);
      } else {
        // Create
        await createReservation(formData);
        const freshData = await getReservations();
        setItems(freshData);
      }
      setIsFormOpen(false);
      setEditingItem(null);
    } catch (err) {
      throw err; // Pass to the form to display the error
    }
  }

  function handleEdit(item) {
    setEditingItem(item);
    setIsFormOpen(true);
  }

  const shown = items.filter((item) =>
    item.purpose.toLowerCase().includes(search.toLowerCase()) ||
    item.resident_name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <div className="container"><p>Loading reservations...</p></div>;
  if (error) return <div className="container"><p style={{ color: "red" }}>Error: {error}</p></div>;

  return (
    <div className="container" style={{ marginTop: "20px" }}>
      
      {/* Navigation / Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
        <h1 style={{ margin: 0 }}>Barangay Reservations</h1>
        {!isFormOpen && (
          <button 
            onClick={() => { setEditingItem(null); setIsFormOpen(true); }} 
            style={{ padding: "10px 20px", backgroundColor: "var(--color-primary)", color: "white", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: "bold" }}
          >
            + Add Reservation
          </button>
        )}
      </div>

      {isFormOpen ? (
        <ReservationForm 
          onClose={() => { setIsFormOpen(false); setEditingItem(null); }} 
          onSave={handleSave}
          initialData={editingItem}
          residents={residents}
          facilities={facilities}
        />
      ) : (
        <>
          <div style={{ marginBottom: "1rem" }}>
            <input
              type="search"
              placeholder="Search purpose or resident..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ padding: "8px", width: "100%", maxWidth: "300px", border: "1px solid #ccc", borderRadius: "8px" }}
            />
          </div>
          <ReservationTable items={shown} onDelete={handleDelete} onEdit={handleEdit} />
        </>
      )}
    </div>
  );
}