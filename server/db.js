import pg from "pg";
import "dotenv/config";

export const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
  max: 3,
});


pool.on('connect', (client) => {
  client.query('SET search_path TO brgy, public');
});