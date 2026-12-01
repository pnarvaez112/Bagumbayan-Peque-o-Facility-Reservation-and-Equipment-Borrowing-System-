import express from "express";
import cors from "cors";
import "dotenv/config";
import { pool } from "./db.js";

const app = express();
app.use(express.json());
app.use(cors({ origin: "http://localhost:5173" }));

app.get("/api/reservations", async (req, res) => {
  try {
    const { rows } = await pool.query(`
      SELECT r.reservation_id, r.purpose, r.status, r.start_ts, r.end_ts,
             f.facility_name,
             res.first_name || ' ' || res.last_name AS resident_name
      FROM brgy.reservation r
      JOIN brgy.facility f ON f.facility_id = r.facility_id
      JOIN brgy.resident res ON res.resident_id = r.resident_id
      ORDER BY r.start_ts DESC
    `);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Could not load reservations" });
  }
});

app.delete("/api/reservations/:id", async (req, res) => {
  try {
    const { rowCount } = await pool.query(
      "DELETE FROM brgy.reservation WHERE reservation_id = $1",
      [req.params.id]
    );
    if (rowCount === 0) return res.status(404).json({ error: "Not found" });
    res.status(204).end();
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Could not delete" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`API running at http://localhost:${PORT}`));