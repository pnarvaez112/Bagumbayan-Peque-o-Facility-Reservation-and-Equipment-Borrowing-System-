import { useState, useEffect } from "react";

export default function ReservationForm({ onClose, onSave, initialData, residents, facilities }) {
  const [formData, setFormData] = useState({
    resident_id: "",
    facility_id: "",
    purpose: "",
    start_ts: "",
    end_ts: "",
    status: "Pending"
  });
  const [error, setError] = useState("");

  // If editing, pre-fill the form
  useEffect(() => {
    if (initialData) {
      setFormData({
        resident_id: initialData.resident_id || "",
        facility_id: initialData.facility_id || "",
        purpose: initialData.purpose || "",
        start_ts: initialData.start_ts ? initialData.start_ts.slice(0, 16) : "", 
        end_ts: initialData.end_ts ? initialData.end_ts.slice(0, 16) : "",
        status: initialData.status || "Pending"
      });
    }
  }, [initialData]);

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    
    // Validation 1: End time must be after start time
    if (new Date(formData.end_ts) <= new Date(formData.start_ts)) {
      setError("End time must be after start time.");
      return;
    }
    // Validation 2: Purpose cannot be blank
    if (formData.purpose.trim() === "") {
      setError("Purpose cannot be empty.");
      return;
    }

    try {
      await onSave(formData);
    } catch (err) {
      setError(err.message || "Failed to save.");
    }
  }

  return (
    <div className="container" style={{ marginTop: "20px", maxWidth: "600px" }}>
      <h2 style={{ color: "var(--color-primary)", marginBottom: "1rem" }}>
        {initialData ? "Edit Reservation" : "Add Reservation"}
      </h2>
      
      {/* Top-level error message */}
      {error && <p style={{ color: "var(--color-error)", marginBottom: "10px", fontWeight: "bold" }}>{error}</p>}

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
        <div>
          <label style={{ fontWeight: "bold", display: "block", marginBottom: "5px" }}>Resident *</label>
          <select name="resident_id" value={formData.resident_id} onChange={handleChange} required style={{ width: "100%", padding: "8px", border: "1px solid #ccc", borderRadius: "8px" }}>
            <option value="">Choose a resident</option>
            {residents.map(r => <option key={r.resident_id} value={r.resident_id}>{r.first_name} {r.last_name}</option>)}
          </select>
        </div>

        <div>
          <label style={{ fontWeight: "bold", display: "block", marginBottom: "5px" }}>Facility *</label>
          <select name="facility_id" value={formData.facility_id} onChange={handleChange} required style={{ width: "100%", padding: "8px", border: "1px solid #ccc", borderRadius: "8px" }}>
            <option value="">Choose a facility</option>
            {facilities.map(f => <option key={f.facility_id} value={f.facility_id}>{f.facility_name}</option>)}
          </select>
        </div>

        <div>
          <label style={{ fontWeight: "bold", display: "block", marginBottom: "5px" }}>Purpose *</label>
          <input name="purpose" type="text" value={formData.purpose} onChange={handleChange} required maxLength="200" style={{ width: "100%", padding: "8px", border: "1px solid #ccc", borderRadius: "8px" }} />
        </div>

        <div style={{ display: "flex", gap: "10px" }}>
          <div style={{ flex: 1 }}>
            <label style={{ fontWeight: "bold", display: "block", marginBottom: "5px" }}>Start Time *</label>
            <input name="start_ts" type="datetime-local" value={formData.start_ts} onChange={handleChange} required style={{ width: "100%", padding: "8px", border: "1px solid #ccc", borderRadius: "8px" }} />
          </div>
          <div style={{ flex: 1 }}>
            <label style={{ fontWeight: "bold", display: "block", marginBottom: "5px" }}>End Time *</label>
            <input name="end_ts" type="datetime-local" value={formData.end_ts} onChange={handleChange} required style={{ width: "100%", padding: "8px", border: "1px solid #ccc", borderRadius: "8px" }} />
            {/* Inline error message specifically under End Time */}
            {error && <p style={{ color: "var(--color-error)", fontSize: "0.85rem", marginTop: "5px" }}>{error}</p>}
          </div>
        </div>

        <div>
          <label style={{ fontWeight: "bold", display: "block", marginBottom: "5px" }}>Status *</label>
          <select name="status" value={formData.status} onChange={handleChange} required style={{ width: "100%", padding: "8px", border: "1px solid #ccc", borderRadius: "8px" }}>
            <option value="Pending">Pending</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
            <option value="Cancelled">Cancelled</option>
            <option value="Completed">Completed</option>
          </select>
        </div>

        <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
          <button type="submit" style={{ padding: "10px 20px", backgroundColor: "var(--color-primary)", color: "white", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: "bold" }}>Save</button>
          <button type="button" onClick={onClose} style={{ padding: "10px 20px", backgroundColor: "#e5e7eb", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: "bold" }}>Cancel</button>
        </div>
      </form>
    </div>
  );
}