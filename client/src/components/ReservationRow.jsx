export default function ReservationRow({ item, onDelete }) {
  function handleClick() {
    if (window.confirm(`Delete "${item.purpose}"?`)) onDelete(item.reservation_id);
  }
  return (
    <tr>
      <td>{item.purpose}</td>
      <td>{item.facility_name}</td>
      <td>{item.resident_name}</td>
      <td><span className={`badge ${item.status}`}>{item.status}</span></td>
      <td><button className="btn-danger" onClick={handleClick}>Delete</button></td>
    </tr>
  );
}