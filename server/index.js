import express from "express";
import cors from "cors";
import "dotenv/config";
import { pool } from "./db.js";

const app = express();
app.use(express.json());
app.use(cors());

// --- GET ALL RESERVATIONS ---
app.get("/api/reservations", async (req, res) => {
  try {
    const { rows } = await pool.query(`
      SELECT r.reservation_id, r.purpose, r.status, r.start_ts, r.end_ts,
             r.resident_id, r.facility_id,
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

// --- GET FACILITIES FOR DROPDOWN ---
app.get("/api/facilities", async (req, res) => {
  try {
    const { rows } = await pool.query("SELECT facility_id, facility_name FROM brgy.facility ORDER BY facility_name");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: "Could not load facilities" });
  }
});

// --- GET RESIDENTS FOR DROPDOWN ---
app.get("/api/residents", async (req, res) => {
  try {
    const { rows } = await pool.query("SELECT resident_id, first_name, last_name FROM brgy.resident ORDER BY last_name");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: "Could not load residents" });
  }
});

// --- CREATE (POST) ---
app.post("/api/reservations", async (req, res) => {
  const { resident_id, facility_id, purpose, start_ts, end_ts, status } = req.body;
  try {
    const { rows } = await pool.query(`
      INSERT INTO brgy.reservation (resident_id, facility_id, purpose, start_ts, end_ts, status)
      VALUES ($1, $2, $3, $4, $5, $6) RETURNING *
    `, [resident_id, facility_id, purpose, start_ts, end_ts, status || 'Pending']);
    res.status(201).json(rows[0]);
  } catch (err) {
    if (err.code === "23P01") return res.status(400).json({ errors: ["Time slot overlaps with an existing booking."] });
    console.error(err);
    res.status(500).json({ error: "Could not save" });
  }
});

// --- UPDATE (PUT) ---
app.put("/api/reservations/:id", async (req, res) => {
  const { resident_id, facility_id, official_id, purpose, start_ts, end_ts, status } = req.body;
  try {
    const { rows, rowCount } = await pool.query(`
      UPDATE brgy.reservation
      SET resident_id = $1, facility_id = $2, official_id = $3,
          purpose = $4, start_ts = $5, end_ts = $6, status = $7
      WHERE reservation_id = $8
      RETURNING *
    `, [resident_id, facility_id, official_id || null, purpose, start_ts, end_ts, status, req.params.id]);
    
    if (rowCount === 0) return res.status(404).json({ error: "Reservation not found" });
    res.json(rows[0]);
  } catch (err) {
    if (err.code === "23P01") return res.status(400).json({ errors: ["Time slot overlaps with an existing booking."] });
    console.error(err);
    res.status(500).json({ error: "Could not update reservation" });
  }
});

// --- DELETE ---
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

if (!process.env.VERCEL) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => console.log(`API running at http://localhost:${PORT}`));
}
export default app;