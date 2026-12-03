export default function ReservationRow({ item, onDelete, onEdit }) {
  function handleDelete() {
    if (window.confirm(`Delete "${item.purpose}"?`)) onDelete(item.reservation_id);
  }
  
  return (
    <tr>
      <td>{item.purpose}</td>
      <td>{item.facility_name}</td>
      <td>{item.resident_name}</td>
      <td><span className={`badge ${item.status}`}>{item.status}</span></td>
      <td>
        <button onClick={() => onEdit(item)} style={{ padding: "6px 12px", marginRight: "8px", borderRadius: "8px", border: "1px solid #ccc", cursor: "pointer", backgroundColor: "white" }}>
          Edit
        </button>
        <button className="btn-danger" onClick={handleDelete}>Delete</button>
      </td>
    </tr>
  );
}