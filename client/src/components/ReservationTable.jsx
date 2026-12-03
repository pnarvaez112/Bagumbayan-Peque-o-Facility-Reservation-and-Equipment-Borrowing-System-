import ReservationRow from "./ReservationRow.jsx";

export default function ReservationTable({ items, onDelete, onEdit }) {
  if (items.length === 0) {
    return <div style={{ padding: "20px", textAlign: "center" }}>No reservations match.</div>;
  }
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr><th>Purpose</th><th>Facility</th><th>Resident</th><th>Status</th><th style={{ width: "160px" }}>Actions</th></tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <ReservationRow key={item.reservation_id} item={item} onDelete={onDelete} onEdit={onEdit} />
          ))}
        </tbody>
      </table>
    </div>
  );
}